// Criar, alterar e excluir bloqueio com o banco falso por trás do cliente real (`criarCliente({ fetch })`), que
// responde e conta os pedidos a /rest/v1/ (plan.md §5.3; ADR 0006 · D6, D11, D15; CA-09, CA-15; RNF-02; E74).
import { describe, expect, it, vi } from 'vitest'
import { criarCliente, type Banco } from '@/data/cliente'
import type { Conexao } from '@/data/sessao'
import { acoesDoCatalogo } from '../portas/catalogo'
import { codigoDoErro } from '../portas/erros'
import { executar } from '../portas/executar'
import type { Alcance, Chave, ContextoEstudio, Infra } from '../portas/tipos'
import {
  trabalhoDeAlterarBloqueio,
  trabalhoDeCriarBloqueio,
  trabalhoDeExcluirBloqueio,
} from './bloqueios'
import { entradaDeAlterarBloqueio, entradaDeCriarBloqueio, entradaDeExcluirBloqueio } from './esquemas'

const ORG = '11111111-2222-4333-8444-555555555555'
const EU = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const ANA = '1a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const PEDIDO = '6f1c2d3e-4a5b-4c6d-8e7f-8a9b0c1d2e3f'
const ID = '3a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const NOVO = '4a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const MOTIVO = 'Consulta fictícia da Ana'
const ambiente = {
  supabaseUrl: 'http://127.0.0.1:54321',
  chavePublica: 'sb_publishable_ficticia',
  segredoTentativas: 's'.repeat(32),
  chaveServidor: 'c'.repeat(32),
}

type Pedido = { metodo: string; tabela: string; busca: URLSearchParams; url: string; corpo: unknown }
type Linha = { id: string; profissional_id: string; inicio: string; fim: string; motivo: string | null }

/**
 * Banco falso com uma tabela de bloqueios em memória (sem trava: o servidor é que tem de conferir). Lê devolve as
 * linhas pedidas pelo `id` ou pela coluna; grava responde com o `id`. `erroAoGravar` simula o banco recusando.
 */
function bancoFalso(linhas: Linha[] = [], erroAoGravar?: { status: number; code: string }) {
  const pedidos: Pedido[] = []
  const fetch: typeof globalThis.fetch = async (entrada, init) => {
    const url = new URL(entrada instanceof Request ? entrada.url : String(entrada))
    const metodo = (init?.method ?? 'GET').toUpperCase()
    const corpo = typeof init?.body === 'string' ? (JSON.parse(init.body) as unknown) : undefined
    const pedido = { metodo, tabela: url.pathname.replace('/rest/v1/', ''), busca: url.searchParams, url: url.href, corpo }
    if (url.pathname.startsWith('/rest/v1/')) pedidos.push(pedido)
    const json = (dados: unknown, status = 200) =>
      new Response(JSON.stringify(dados), { status, headers: { 'content-type': 'application/json' } })
    if (metodo !== 'GET' && erroAoGravar) return json({ code: erroAoGravar.code, message: `falhou: ${MOTIVO}` }, erroAoGravar.status)
    const id = url.searchParams.get('id')?.replace(/^eq\./, '')
    if (metodo === 'GET') {
      const ou = url.searchParams.get('or')
      const col = url.searchParams.get('profissional_id')?.replace(/^in\.\(|\)$/g, '').split(',')
      return json(
        linhas.filter(
          (l) => (id && l.id === id) || (ou && (ou.includes(`id.eq.${l.id}`) || ou.includes(`profissional_id.eq.${l.profissional_id}`))) || (col && col.includes(l.profissional_id)),
        ),
      )
    }
    if (metodo === 'POST') return json([{ id: NOVO }], 201)
    return json(linhas.filter((l) => l.id === id).map((l) => ({ id: l.id })))
  }
  const cliente = criarCliente({ ambiente, cookies: [], cabecalhos: { pedidoId: PEDIDO, acao: 'agenda.bloqueio.criar' }, fetch })
  cliente.iniciarTrabalho(true)
  const leituras = () => pedidos.filter((p) => p.metodo === 'GET')
  const gravacoes = () => pedidos.filter((p) => p.metodo !== 'GET')
  return { cliente, pedidos, leituras, gravacoes }
}

const linha = (id: string, profissional: string, inicio: string, fim: string, motivo: string | null = null): Linha => ({
  id,
  profissional_id: profissional,
  inicio,
  fim,
  motivo,
})

const TODOS: Partial<Record<Chave, Alcance>> = {
  'agenda.ver': 'todos',
  'agenda.criar': 'todos',
  'agenda.editar': 'todos',
  'agenda.remover': 'todos',
}
const PROPRIOS: Partial<Record<Chave, Alcance>> = {
  'agenda.ver': 'proprios',
  'agenda.criar': 'proprios',
  'agenda.editar': 'proprios',
  'agenda.remover': 'proprios',
}

const ctx = (banco: Banco, mudar: Partial<ContextoEstudio> = {}): ContextoEstudio => ({
  pedidoId: PEDIDO,
  usuarioId: EU,
  orgId: ORG,
  alcance: 'todos',
  alcances: TODOS,
  idioma: 'pt',
  fuso: 'Europe/Lisbon',
  moeda: 'EUR',
  banco,
  ...mudar,
})
const proprios = (banco: Banco) => ctx(banco, { alcance: 'proprios', alcances: PROPRIOS })

/** Código da recusa e a mensagem do erro (para provar que o motivo não vai junto; CA-09). */
const recusa = async (promessa: Promise<unknown>) => {
  try {
    await promessa
    return { codigo: 'ok', texto: '' }
  } catch (erro) {
    return { codigo: codigoDoErro(erro), texto: `${String(erro)} ${JSON.stringify(erro)}` }
  }
}

const CERTO = { profissionalId: EU, inicio: '2026-10-25T01:00', fim: '2026-10-25T02:00', motivo: MOTIVO }

describe('bloqueio · entrada (porta 4; CA-04, CA-15; ADR 0006 · D15)', () => {
  it.each([
    ['com deslocamento', '2026-10-25T01:00+01:00'],
    ['com Z', '2026-10-25T01:00Z'],
    ['com segundos', '2026-10-25T01:00:00'],
    ['com segundos e Z', '2026-10-25T01:00:00Z'],
    ['com espaço', '2026-10-25 01:00'],
    ['só a hora', '01:00'],
    ['número', 1_793_000_000_000],
  ])('hora %s → recusada, ao criar e ao alterar', (_nome, hora) => {
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, inicio: hora }).success).toBe(false)
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, fim: hora }).success).toBe(false)
    expect(entradaDeAlterarBloqueio.safeParse({ ...CERTO, id: ID, inicio: hora }).success).toBe(false)
    expect(entradaDeAlterarBloqueio.safeParse({ ...CERTO, id: ID, fim: hora }).success).toBe(false)
  })

  it('campo de estúdio, de autor ou a mais → recusado', () => {
    for (const campo of ['orgId', 'org_id', 'estudioDaTela', 'criado_por', 'criadoPor']) {
      expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, [campo]: ORG }).success, campo).toBe(false)
      expect(entradaDeAlterarBloqueio.safeParse({ ...CERTO, id: ID, [campo]: ORG }).success, campo).toBe(false)
      expect(entradaDeExcluirBloqueio.safeParse({ id: ID, [campo]: ORG }).success, campo).toBe(false)
    }
  })

  it('motivo até 200 caracteres (por ponto de código), opcional ou nulo', () => {
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, motivo: 'é'.repeat(200) }).success).toBe(true)
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, motivo: '😀'.repeat(200) }).success).toBe(true)
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, motivo: 'x'.repeat(201) }).success).toBe(false)
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, motivo: null }).success).toBe(true)
    const semMotivo = { profissionalId: CERTO.profissionalId, inicio: CERTO.inicio, fim: CERTO.fim }
    expect(entradaDeCriarBloqueio.safeParse(semMotivo).success).toBe(true)
  })

  it('id e profissional só uuid', () => {
    expect(entradaDeCriarBloqueio.safeParse({ ...CERTO, profissionalId: 'ana' }).success).toBe(false)
    expect(entradaDeExcluirBloqueio.safeParse({ id: '1' }).success).toBe(false)
  })

  it('pelas portas reais: hora com deslocamento → entrada_invalida, sem ir ao banco do módulo', async () => {
    await import('./bloqueios')
    const def = acoesDoCatalogo().find((d) => d.nome === 'agenda.bloqueio.criar')!
    const { cliente, pedidos } = bancoFalso()
    const conexao = {
      quemE: async () => ({ usuarioId: EU, sessaoId: PEDIDO }),
      contexto: async () => ({ usuarioId: EU, orgId: ORG, papel: 'dona', idioma: 'pt', fuso: 'Europe/Lisbon', moeda: 'EUR' }),
      registrarRecusa: vi.fn(async () => {}),
      banco: cliente.banco,
      iniciarTrabalho: vi.fn(),
      terminarTrabalho: vi.fn(),
      violou: false,
      saida: () => ({ cookies: [], cabecalhos: {} }),
    } as unknown as Conexao
    const infra: Infra = {
      ambiente: () => ambiente,
      abrirConexao: () => conexao,
      agora: () => 0,
      esperar: async () => {},
      novoPedidoId: () => PEDIDO,
    }
    for (const inicio of ['2026-10-25T01:00+01:00', '2026-10-25T01:00Z']) {
      const r = await executar(
        def,
        { metodo: 'POST', corpo: { estudioDaTela: ORG, dados: { ...CERTO, inicio } }, cookies: [], cabecalho: () => null, ip: null },
        infra,
      )
      expect(r.resultado).toEqual({ ok: false, codigo: 'entrada_invalida' })
    }
    expect(pedidos).toEqual([])
    expect(conexao.iniciarTrabalho).not.toHaveBeenCalled()
  })
})

describe('bloqueio · criar (RF-07, RN-03, RN-04, RN-09; CA-15)', () => {
  it('E74: 2026-10-25T01:00 (troca de horário em Europe/Lisbon) vai como 2026-10-25T01:00:00, sem org_id nem criado_por', async () => {
    const { cliente, leituras, gravacoes } = bancoFalso()
    expect(await trabalhoDeCriarBloqueio(ctx(cliente.banco), CERTO)).toEqual({ id: NOVO })
    const [gravou] = gravacoes()
    expect(gravou!.metodo).toBe('POST')
    expect(gravou!.tabela).toBe('bloqueios')
    expect(gravou!.corpo).toEqual({
      profissional_id: EU,
      inicio: '2026-10-25T01:00:00',
      fim: '2026-10-25T02:00:00',
      motivo: MOTIVO,
    })
    // a leitura do conflito: só a coluna, só o dia em hora de parede
    const [leu] = leituras()
    expect(leu!.busca.get('org_id')).toBe(`eq.${ORG}`)
    expect(leu!.busca.get('profissional_id')).toBe(`in.(${EU})`)
    expect(leu!.busca.getAll('inicio')).toEqual(['gte.2026-10-25T00:00:00', 'lt.2026-10-26T00:00:00'])
  })

  it('RNF-02: 1 leitura + 1 gravação; CA-09: o motivo nunca vai em endereço', async () => {
    const { cliente, pedidos, leituras, gravacoes } = bancoFalso()
    await trabalhoDeCriarBloqueio(ctx(cliente.banco), CERTO)
    expect(leituras()).toHaveLength(1)
    expect(gravacoes()).toHaveLength(1)
    expect(cliente.violou).toBe(false)
    for (const p of pedidos) expect(decodeURIComponent(p.url)).not.toContain(MOTIVO)
  })

  it('motivo com espaço nas pontas é aparado; vazio vira nulo', async () => {
    const um = bancoFalso()
    await trabalhoDeCriarBloqueio(ctx(um.cliente.banco), { ...CERTO, motivo: '  Almoço  ' })
    expect((um.gravacoes()[0]!.corpo as Linha).motivo).toBe('Almoço')
    const dois = bancoFalso()
    await trabalhoDeCriarBloqueio(ctx(dois.cliente.banco), { ...CERTO, motivo: '   ' })
    expect((dois.gravacoes()[0]!.corpo as Linha).motivo).toBeNull()
  })

  it('23:45–24:00 aceito (24:00 = 00:00 do dia seguinte), também em 31/12/2099', async () => {
    for (const [inicio, fim] of [
      ['2026-10-25T23:45', '2026-10-26T00:00'],
      ['2099-12-31T23:45', '2100-01-01T00:00'],
      ['2000-01-01T00:00', '2000-01-01T00:15'],
    ]) {
      const { cliente, gravacoes } = bancoFalso()
      expect((await recusa(trabalhoDeCriarBloqueio(ctx(cliente.banco), { ...CERTO, inicio: inicio!, fim: fim! }))).codigo, inicio).toBe('ok')
      expect(gravacoes()[0]!.corpo).toMatchObject({ inicio: `${inicio}:00`, fim: `${fim}:00` })
    }
  })

  it.each([
    ['fora do passo (10:07)', '2026-10-25T10:07', '2026-10-25T11:00'],
    ['fim fora do passo', '2026-10-25T10:00', '2026-10-25T10:50'],
    ['fim antes do início', '2026-10-25T11:00', '2026-10-25T10:00'],
    ['fim igual ao início', '2026-10-25T10:00', '2026-10-25T10:00'],
    ['fim em outro dia', '2026-10-25T23:00', '2026-10-26T00:15'],
    ['fim dois dias depois', '2026-10-25T10:00', '2026-10-27T00:00'],
    ['fim no dia anterior', '2026-10-25T10:00', '2026-10-24T11:00'],
    ['início antes de 2000', '1999-12-31T10:00', '1999-12-31T11:00'],
    ['início em 2100', '2100-01-01T00:00', '2100-01-01T01:00'],
    ['fim depois de 2100-01-01T00:00', '2099-12-31T23:45', '2100-01-01T00:15'],
    ['hora 24 escrita', '2026-10-25T23:00', '2026-10-25T24:00'],
    ['hora 25', '2026-10-25T25:00', '2026-10-25T26:00'],
    ['dia que não existe', '2026-02-30T10:00', '2026-02-30T11:00'],
  ])('%s → entrada_invalida, sem ir ao banco (CA-15)', async (_nome, inicio, fim) => {
    const { cliente, pedidos } = bancoFalso()
    expect((await recusa(trabalhoDeCriarBloqueio(ctx(cliente.banco), { ...CERTO, inicio, fim }))).codigo).toBe('entrada_invalida')
    expect(pedidos).toEqual([])
  })

  it('profissional em outra coluna com "próprios" → sem_permissao, sem ir ao banco (ADR 0006 · D6)', async () => {
    const { cliente, pedidos } = bancoFalso()
    expect((await recusa(trabalhoDeCriarBloqueio(proprios(cliente.banco), { ...CERTO, profissionalId: ANA }))).codigo).toBe(
      'sem_permissao',
    )
    expect(pedidos).toEqual([])
    // na própria coluna, passa
    expect((await recusa(trabalhoDeCriarBloqueio(proprios(cliente.banco), CERTO))).codigo).toBe('ok')
  })

  it('ordem: sem permissão vem antes da hora errada (nada é conferido de quem não pode)', async () => {
    const { cliente, pedidos } = bancoFalso()
    const r = await recusa(trabalhoDeCriarBloqueio(proprios(cliente.banco), { ...CERTO, profissionalId: ANA, inicio: '2026-10-25T10:07' }))
    expect(r.codigo).toBe('sem_permissao')
    expect(pedidos).toEqual([])
  })

  it('R4: só ctx.alcance autoriza; ctx.alcances diferente não muda nada', async () => {
    const a = bancoFalso()
    const prop = ctx(a.cliente.banco, { alcance: 'proprios', alcances: TODOS })
    expect((await recusa(trabalhoDeCriarBloqueio(prop, { ...CERTO, profissionalId: ANA }))).codigo).toBe('sem_permissao')
    expect(a.pedidos).toEqual([])
    const b = bancoFalso()
    const tod = ctx(b.cliente.banco, { alcance: 'todos', alcances: {} })
    expect((await recusa(trabalhoDeCriarBloqueio(tod, { ...CERTO, profissionalId: ANA }))).codigo).toBe('ok')
  })

  it('RN-04: cruzar outro bloqueio da coluna → conflito, sem gravar; encostar passa', async () => {
    const existentes = [linha(ID, EU, '2026-10-25T01:30:00', '2026-10-25T03:00:00', 'Outro')]
    const cruza = bancoFalso(existentes)
    expect((await recusa(trabalhoDeCriarBloqueio(ctx(cruza.cliente.banco), CERTO))).codigo).toBe('conflito')
    expect(cruza.gravacoes()).toEqual([])
    const encosta = bancoFalso(existentes)
    const antes = { ...CERTO, inicio: '2026-10-25T00:30', fim: '2026-10-25T01:30' }
    expect((await recusa(trabalhoDeCriarBloqueio(ctx(encosta.cliente.banco), antes))).codigo).toBe('ok')
  })

  it('banco recusa por sobreposição (23P01) → conflito; o motivo não vai no erro (CA-09)', async () => {
    const { cliente } = bancoFalso([], { status: 409, code: '23P01' })
    const r = await recusa(trabalhoDeCriarBloqueio(ctx(cliente.banco), CERTO))
    expect(r.codigo).toBe('conflito')
    expect(r.texto).not.toContain(MOTIVO)
  })

  it.each([
    ['42501 (a pessoa deixou de ser coluna)', 403, '42501', 'sem_permissao'],
    ['23503 (o vínculo sumiu)', 409, '23503', 'conflito'],
  ])('F1: banco recusa a gravação com %s → %s, sem o motivo', async (_nome, status, code, esperado) => {
    const { cliente } = bancoFalso([], { status, code })
    const r = await recusa(trabalhoDeCriarBloqueio(ctx(cliente.banco), CERTO))
    expect(r.codigo).toBe(esperado)
    expect(r.texto).not.toContain(MOTIVO)
  })

  it('banco recusa por regra (23514) → erro_interno, sem o motivo', async () => {
    const { cliente } = bancoFalso([], { status: 400, code: '23514' })
    const r = await recusa(trabalhoDeCriarBloqueio(ctx(cliente.banco), CERTO))
    expect(r.codigo).toBe('erro_interno')
    expect(r.texto).not.toContain(MOTIVO)
  })
})

describe('bloqueio · alterar (ADR 0006 · D6; CA-15)', () => {
  const MEU = linha(ID, EU, '2026-10-25T09:00:00', '2026-10-25T10:00:00', MOTIVO)
  const DA_ANA = linha(ID, ANA, '2026-10-25T09:00:00', '2026-10-25T10:00:00', MOTIVO)
  const ALTERAR = { ...CERTO, id: ID }

  it('1 leitura (linha antiga ou a coluna no dia, num pedido só) + 1 gravação, só pelo id', async () => {
    const { cliente, leituras, gravacoes } = bancoFalso([MEU])
    expect(await trabalhoDeAlterarBloqueio(ctx(cliente.banco), ALTERAR)).toEqual({ id: ID })
    expect(leituras()).toHaveLength(1)
    expect(leituras()[0]!.busca.get('org_id')).toBe(`eq.${ORG}`)
    expect(leituras()[0]!.busca.get('or')).toBe(
      `(id.eq.${ID},and(profissional_id.eq.${EU},inicio.gte."2026-10-25T00:00:00",inicio.lt."2026-10-26T00:00:00"))`,
    )
    const [gravou] = gravacoes()
    expect(gravacoes()).toHaveLength(1)
    expect(gravou!.metodo).toBe('PATCH')
    expect(gravou!.busca.get('id')).toBe(`eq.${ID}`)
    expect(gravou!.corpo).toEqual({ profissional_id: EU, inicio: '2026-10-25T01:00:00', fim: '2026-10-25T02:00:00', motivo: MOTIVO })
    expect(cliente.violou).toBe(false)
  })

  it('o próprio bloqueio não conta como conflito; outro da coluna conta', async () => {
    const sobre = { ...ALTERAR, inicio: '2026-10-25T09:30', fim: '2026-10-25T10:30' }
    const so = bancoFalso([MEU])
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(so.cliente.banco), sobre))).codigo).toBe('ok')
    const outro = bancoFalso([MEU, linha(NOVO, EU, '2026-10-25T10:15:00', '2026-10-25T11:00:00')])
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(outro.cliente.banco), sobre))).codigo).toBe('conflito')
    expect(outro.gravacoes()).toEqual([])
  })

  it('profissional: mover para a coluna de outra pessoa → sem_permissao sem ir ao banco; e de volta, passa', async () => {
    const { cliente, pedidos } = bancoFalso([MEU])
    expect((await recusa(trabalhoDeAlterarBloqueio(proprios(cliente.banco), { ...ALTERAR, profissionalId: ANA }))).codigo).toBe(
      'sem_permissao',
    )
    expect(pedidos).toEqual([])
    expect((await recusa(trabalhoDeAlterarBloqueio(proprios(cliente.banco), ALTERAR))).codigo).toBe('ok')
  })

  it('profissional: bloqueio de outra pessoa trazido para a própria coluna → sem_permissao, sem gravar', async () => {
    const { cliente, gravacoes } = bancoFalso([DA_ANA])
    expect((await recusa(trabalhoDeAlterarBloqueio(proprios(cliente.banco), ALTERAR))).codigo).toBe('sem_permissao')
    expect(gravacoes()).toEqual([])
  })

  it('R4: com alcances "todos" e alcance "próprios", a linha antiga de outra pessoa continua recusada', async () => {
    const { cliente, gravacoes } = bancoFalso([DA_ANA])
    const r = await recusa(trabalhoDeAlterarBloqueio(ctx(cliente.banco, { alcance: 'proprios', alcances: TODOS }), ALTERAR))
    expect(r.codigo).toBe('sem_permissao')
    expect(gravacoes()).toEqual([])
  })

  it('linha que a trava não entrega (outra pessoa ou inexistente) → sem_permissao, sem gravar', async () => {
    const { cliente, gravacoes } = bancoFalso([])
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(cliente.banco), ALTERAR))).codigo).toBe('sem_permissao')
    expect(gravacoes()).toEqual([])
  })

  it.each([
    ['fora do passo', '2026-10-25T09:05', '2026-10-25T10:00'],
    ['outro dia', '2026-10-25T23:00', '2026-10-26T00:30'],
    ['fora da janela', '2100-01-01T09:00', '2100-01-01T10:00'],
  ])('%s → entrada_invalida, sem ir ao banco', async (_nome, inicio, fim) => {
    const { cliente, pedidos } = bancoFalso([MEU])
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(cliente.banco), { ...ALTERAR, inicio, fim }))).codigo).toBe('entrada_invalida')
    expect(pedidos).toEqual([])
  })

  it('banco recusa por sobreposição (23P01) → conflito', async () => {
    const { cliente } = bancoFalso([MEU], { status: 409, code: '23P01' })
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(cliente.banco), ALTERAR))).codigo).toBe('conflito')
  })

  it.each([
    ['42501', 403, 'sem_permissao'],
    ['23503', 409, 'conflito'],
  ])('F1: banco recusa a alteração com %s → %s', async (code, status, esperado) => {
    const { cliente } = bancoFalso([MEU], { status, code })
    expect((await recusa(trabalhoDeAlterarBloqueio(ctx(cliente.banco), ALTERAR))).codigo).toBe(esperado)
  })
})

describe('bloqueio · excluir', () => {
  const MEU = linha(ID, EU, '2026-10-25T09:00:00', '2026-10-25T10:00:00', MOTIVO)

  it('1 leitura + 1 gravação (DELETE pelo id)', async () => {
    const { cliente, leituras, gravacoes } = bancoFalso([MEU])
    expect(await trabalhoDeExcluirBloqueio(proprios(cliente.banco), { id: ID })).toBeNull()
    expect(leituras()).toHaveLength(1)
    expect(leituras()[0]!.busca.get('org_id')).toBe(`eq.${ORG}`)
    expect(leituras()[0]!.busca.get('id')).toBe(`eq.${ID}`)
    expect(gravacoes().map((g) => [g.metodo, g.busca.get('id')])).toEqual([['DELETE', `eq.${ID}`]])
    expect(cliente.violou).toBe(false)
  })

  it('de outra pessoa com "próprios" → sem_permissao, sem gravar', async () => {
    const { cliente, gravacoes } = bancoFalso([{ ...MEU, profissional_id: ANA }])
    const r = await recusa(trabalhoDeExcluirBloqueio(proprios(cliente.banco), { id: ID }))
    expect(r.codigo).toBe('sem_permissao')
    expect(r.texto).not.toContain(MOTIVO)
    expect(gravacoes()).toEqual([])
  })

  it('inexistente ou escondido pela trava → sem_permissao, sem gravar', async () => {
    const { cliente, gravacoes } = bancoFalso([])
    expect((await recusa(trabalhoDeExcluirBloqueio(ctx(cliente.banco), { id: ID }))).codigo).toBe('sem_permissao')
    expect(gravacoes()).toEqual([])
  })
})
