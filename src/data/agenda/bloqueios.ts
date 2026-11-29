// Bloqueios da Agenda em `public.bloqueios` (RF-07, RN-03, RN-04, RN-08; plan.md §4.3 e §5.4; ADR 0006 · D3;
// ADR 0007 · D9, D10). Lê e grava com o token da pessoa (`ctx.banco`): a trava por estúdio e as políticas valem.
//
// Hora de parede do estúdio, sem fuso (E74). A conversão de ida e volta mora AQUI, só com texto, sem `Date`:
// - ida: `AAAA-MM-DDTHH:MM` → `AAAA-MM-DDTHH:MM:00` (sem deslocamento: num `timestamp` sem fuso o Postgres ignora calado
//   um deslocamento escrito, ADR 0007 · D10; quem recusa texto com fuso é o esquema do servidor, porta 4);
// - volta: o PostgREST devolve o `timestamp` como `"2026-10-25T01:00:00"`; corta para `AAAA-MM-DDTHH:MM`. Com
//   deslocamento, `Z`, fração ou segundos diferentes de `00` → erro_interno (falha fechada).
// Toda leitura filtra por `org_id` = o estúdio da sessão (`ctx.orgId`, porta 2), nunca um valor do pedido (ADR 0007 ·
// D9), além da trava. Nunca envia `org_id` nem `criado_por` (vêm dos `default`); nunca lê `criado_por` (ADR 0006 · D8).
// Gravação recusada pela política (`42501`: a pessoa deixou de ser coluna ou a chave não deixa) → sem_permissao; pela
// ligação com `membros` (`23503`: o vínculo sumiu entre a conferência e a gravação) → conflito (achado F1 da revisão).
import { z } from 'zod'
import { clienteDoBanco, type Banco } from '@/data/cliente'
import { ErroDoBanco, codigoDoPostgrest } from '@/data/erros'

/** Data e hora de parede do estúdio, `AAAA-MM-DDTHH:MM`, sem fuso (24:00 vai como 00:00 do dia seguinte). */
export type HoraLocal = string

export type BloqueioLido = {
  readonly id: string
  readonly profissionalId: string
  readonly inicio: HoraLocal
  readonly fim: HoraLocal
  readonly motivo: string | null
}

export type DadosParaGravar = {
  readonly profissionalId: string
  readonly inicio: HoraLocal
  readonly fim: HoraLocal
  readonly motivo: string | null
}

const FORMA_DA_HORA_LOCAL = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/
const FORMA_DO_BANCO = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}):00$/
const FORMA_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** Ida: `AAAA-MM-DDTHH:MM` → texto do `timestamp` com `:00`. Outra forma → erro_interno (o servidor já conferiu). */
export function horaParaOBanco(hora: HoraLocal): string {
  if (!FORMA_DA_HORA_LOCAL.test(hora)) throw new ErroDoBanco('erro_interno')
  return `${hora}:00`
}

/** Volta: texto do PostgREST `AAAA-MM-DDTHH:MM:00` → `AAAA-MM-DDTHH:MM`. Outra forma → erro_interno. */
export function horaDoBanco(texto: unknown): HoraLocal {
  const m = typeof texto === 'string' ? FORMA_DO_BANCO.exec(texto) : null
  if (!m) throw new ErroDoBanco('erro_interno')
  return m[1]!
}

// Só o que a Agenda usa; nunca `criado_por` nem `org_id`.
const COLUNAS_LIDAS = 'id, profissional_id, inicio, fim, motivo'

const linhaDoBloqueio = z.object({
  id: z.uuid(),
  profissional_id: z.uuid(),
  inicio: z.string(),
  fim: z.string(),
  motivo: z.string().max(200).nullable(),
})

function lerLinhas(resposta: { data: unknown; error: unknown }, limite: number): BloqueioLido[] {
  if (resposta.error) throw new ErroDoBanco(codigoDoPostgrest(resposta.error))
  const lido = z.array(linhaDoBloqueio).max(limite).safeParse(resposta.data)
  if (!lido.success) throw new ErroDoBanco('erro_interno')
  return lido.data.map(({ id, profissional_id, inicio, fim, motivo }) => ({
    id,
    profissionalId: profissional_id,
    inicio: horaDoBanco(inicio),
    fim: horaDoBanco(fim),
    motivo,
  }))
}

// Só nas gravações de bloqueio (F1): o resto segue a lista comum de src/data/erros.ts.
const RECUSA_DA_GRAVACAO: Readonly<Record<string, 'sem_permissao' | 'conflito'>> = {
  '42501': 'sem_permissao',
  '23503': 'conflito',
}

/** Erro de uma gravação de bloqueio → código; `42501` e `23503` pela tabela acima. */
export function codigoDaGravacao(erro: unknown): ReturnType<typeof codigoDoPostgrest> {
  const codigo = (erro as { code?: unknown } | null)?.code
  return (typeof codigo === 'string' && RECUSA_DA_GRAVACAO[codigo]) || codigoDoPostgrest(erro)
}

const lerIds = (resposta: { data: unknown; error: unknown }): string[] => {
  if (resposta.error) throw new ErroDoBanco(codigoDaGravacao(resposta.error))
  const lido = z.array(z.object({ id: z.uuid() })).max(1).safeParse(resposta.data)
  if (!lido.success) throw new ErroDoBanco('erro_interno')
  return lido.data.map(({ id }) => id)
}

const ehUuid = (valor: string) => FORMA_UUID.test(valor)

export type PedidoDoDia = {
  /** Estúdio da sessão (porta 2). */
  readonly orgId: string
  /** Lista permitida montada no servidor (colunas visíveis menos as escondidas); nunca a lista do navegador. */
  readonly profissionais: readonly string[]
  /** `AAAA-MM-DDT00:00` do dia. */
  readonly inicioDoDia: HoraLocal
  /** `AAAA-MM-DDT00:00` do dia seguinte. */
  readonly fimDoDia: HoraLocal
  /** Teto + 1 (ADR 0006 · D3: 501). */
  readonly limite: number
}

/**
 * Bloqueios do dia das colunas pedidas, numa ida (ADR 0007 · D9): `profissional_id in (...)`, `inicio >= dia 00:00 and
 * inicio < dia seguinte 00:00` (com `bloqueios_mesmo_dia`, todo bloqueio do dia começa nele), `order by inicio, id`,
 * `limit`. Lista vazia → nenhum pedido.
 */
export async function lerBloqueiosDoDia(banco: Banco, pedido: PedidoDoDia): Promise<BloqueioLido[]> {
  if (pedido.profissionais.length === 0 || pedido.limite < 1) return []
  if (!pedido.profissionais.every(ehUuid)) throw new ErroDoBanco('erro_interno')
  const resposta = await clienteDoBanco(banco)
    .from('bloqueios')
    .select(COLUNAS_LIDAS)
    .eq('org_id', pedido.orgId)
    .in('profissional_id', [...pedido.profissionais])
    .gte('inicio', horaParaOBanco(pedido.inicioDoDia))
    .lt('inicio', horaParaOBanco(pedido.fimDoDia))
    .order('inicio', { ascending: true })
    .order('id', { ascending: true })
    .limit(pedido.limite)
  return lerLinhas(resposta, pedido.limite)
}

/**
 * Ao alterar, numa ida só (ADR 0006 · D3: 1 leitura + 1 gravação): a linha antiga (`id`) **ou** os bloqueios da coluna
 * nova no dia novo. `antigo` = null quando a trava não a entrega (de outra pessoa ou inexistente).
 */
export async function lerParaAlterar(
  banco: Banco,
  pedido: {
    /** Estúdio da sessão (porta 2). */
    readonly orgId: string
    readonly id: string
    readonly profissionalId: string
    readonly inicioDoDia: HoraLocal
    readonly fimDoDia: HoraLocal
    readonly limite: number
  },
): Promise<{ antigo: BloqueioLido | null; itens: BloqueioLido[] }> {
  // Os valores entram no filtro `or` como texto: só uuid conferido e hora na forma fixa, entre aspas.
  if (!ehUuid(pedido.id) || !ehUuid(pedido.profissionalId)) throw new ErroDoBanco('erro_interno')
  const desde = horaParaOBanco(pedido.inicioDoDia)
  const ate = horaParaOBanco(pedido.fimDoDia)
  const resposta = await clienteDoBanco(banco)
    .from('bloqueios')
    .select(COLUNAS_LIDAS)
    .eq('org_id', pedido.orgId)
    .or(`id.eq.${pedido.id},and(profissional_id.eq.${pedido.profissionalId},inicio.gte."${desde}",inicio.lt."${ate}")`)
    .order('inicio', { ascending: true })
    .order('id', { ascending: true })
    .limit(pedido.limite)
  const itens = lerLinhas(resposta, pedido.limite)
  return { antigo: itens.find((b) => b.id === pedido.id) ?? null, itens }
}

/** Um bloqueio pelo `id`, no estúdio da sessão; null quando a trava não o entrega (de outra pessoa ou inexistente). */
export async function lerBloqueio(banco: Banco, orgId: string, id: string): Promise<BloqueioLido | null> {
  const resposta = await clienteDoBanco(banco)
    .from('bloqueios')
    .select(COLUNAS_LIDAS)
    .eq('org_id', orgId)
    .eq('id', id)
    .limit(1)
  return lerLinhas(resposta, 1)[0] ?? null
}

const paraGravar = ({ profissionalId, inicio, fim, motivo }: DadosParaGravar) => ({
  profissional_id: profissionalId,
  inicio: horaParaOBanco(inicio),
  fim: horaParaOBanco(fim),
  motivo,
})

/** Cria (1 gravação). `org_id` e `criado_por` vêm dos `default` do banco. Devolve o `id` novo. */
export async function criarBloqueio(banco: Banco, dados: DadosParaGravar): Promise<string> {
  const resposta = await clienteDoBanco(banco).from('bloqueios').insert(paraGravar(dados)).select('id')
  const [id] = lerIds(resposta)
  if (!id) throw new ErroDoBanco('erro_interno')
  return id
}

/** Altera pelo `id` (1 gravação). false = nenhuma linha mudou (a trava não a entregou). */
export async function alterarBloqueio(banco: Banco, id: string, dados: DadosParaGravar): Promise<boolean> {
  const resposta = await clienteDoBanco(banco).from('bloqueios').update(paraGravar(dados)).eq('id', id).select('id')
  return lerIds(resposta).length === 1
}

/** Apaga pelo `id` (1 gravação). false = nenhuma linha saiu (a trava não a entregou). */
export async function apagarBloqueio(banco: Banco, id: string): Promise<boolean> {
  const resposta = await clienteDoBanco(banco).from('bloqueios').delete().eq('id', id).select('id')
  return lerIds(resposta).length === 1
}
