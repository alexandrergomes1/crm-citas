// Agenda pelas 6 portas reais, com o Auth e o banco locais (plan.md §5.5; ADR 0006 · D3, D8; CA-03, CA-04, CA-09,
// CA-13, CA-15; E74). Dados fictícios, criados a cada rodada; nomes de exibição postos no banco local por `sql`.
import { beforeAll, describe, expect, it } from 'vitest'
import { ehColuna } from '@/domain/agenda/acesso'
import '@/server/agenda/bloqueios'
import '@/server/agenda/ler-dia'
import { acoesDoCatalogo } from '@/server/portas/catalogo'
import '@/server/sessao/acoes'
import { Navegador, bancoPronto, criarEstudio, criarPessoa, emailFicticio, sql, uuid, vincular } from './preparo'

const SENHA = 'senha-ficticia-de-teste-agenda'
const def = (nome: string) => acoesDoCatalogo().find((d) => d.nome === nome)!
const LER = 'agenda.dia.ler'
const CRIAR = 'agenda.bloqueio.criar'
const ALTERAR = 'agenda.bloqueio.alterar'
const EXCLUIR = 'agenda.bloqueio.excluir'

type Coluna = { id: string; nome: string | null; pode: { criar: boolean; editar: boolean; remover: boolean } }
type Item = { id: string; profissionalId: string; inicio: string; fim: string; motivo: string | null }
type Dia = { dia: string; colunas: Coluna[]; escondidas: string[]; itens: Item[]; passouDoTeto: boolean; passouDoTetoColunas: boolean }
type Resultado<S> = { ok: true; valor: S } | { ok: false; codigo: string }

async function entrar(email: string): Promise<Navegador> {
  const n = new Navegador()
  const r = await n.chamar(def('sessao.entrar'), { dados: { email, senha: SENHA } })
  expect(r.resultado).toEqual({ ok: true, valor: { destino: 'inicio' } })
  return n
}

const nomear = (orgId: string, userId: string, nome: string) =>
  sql(`update public.membros set nome_exibicao = '${nome.replaceAll("'", "''")}' where org_id = ${uuid(orgId)} and user_id = ${uuid(userId)}`)

describe.skipIf(!bancoPronto)('Agenda (integração)', () => {
  let orgA: string
  let orgB: string
  const pessoas: Record<'dona' | 'recepcao' | 'ana' | 'bia' | 'inativa' | 'donaB', { id: string; email: string }> = {} as never
  const nav: Partial<Record<keyof typeof pessoas, Navegador>> = {}

  const chamar = async <S,>(quem: keyof typeof pessoas, acao: string, dados: unknown, org = orgA): Promise<Resultado<S>> =>
    (await nav[quem]!.chamar(def(acao), { estudioDaTela: org, dados })).resultado as Resultado<S>
  const lerDia = (quem: keyof typeof pessoas, dia: string, escondidas: string[] = []) =>
    chamar<Dia>(quem, LER, { dia, escondidas })
  const criar = (quem: keyof typeof pessoas, profissionalId: string, inicio: string, fim: string, motivo?: string) =>
    chamar<{ id: string }>(quem, CRIAR, { profissionalId, inicio, fim, ...(motivo ? { motivo } : {}) })

  beforeAll(async () => {
    orgA = await criarEstudio('Agenda A')
    orgB = await criarEstudio('Agenda B')
    for (const nome of Object.keys({ dona: 1, recepcao: 1, ana: 1, bia: 1, inativa: 1, donaB: 1 }) as (keyof typeof pessoas)[]) {
      const email = emailFicticio(`agenda-${nome}`)
      pessoas[nome] = { id: await criarPessoa(email, SENHA), email }
    }
    await vincular(orgA, pessoas.dona.id, 'dona')
    await vincular(orgA, pessoas.recepcao.id, 'recepcao')
    await vincular(orgA, pessoas.ana.id, 'profissional')
    await vincular(orgA, pessoas.bia.id, 'profissional')
    await vincular(orgB, pessoas.donaB.id, 'dona')
    nomear(orgA, pessoas.ana.id, 'Ana Fictícia')
    nomear(orgA, pessoas.bia.id, 'Bia Fictícia')
    nomear(orgB, pessoas.donaB.id, 'Dona B Fictícia')
    for (const quem of ['dona', 'recepcao', 'ana', 'bia', 'donaB'] as const) nav[quem] = await entrar(pessoas[quem].email)
    // A inativa entra ativa e é desligada depois: o vínculo fica, mas não é coluna (RN-07).
    await vincular(orgA, pessoas.inativa.id, 'profissional')
    nav.inativa = await entrar(pessoas.inativa.email)
    sql(`update public.membros set ativo = false where org_id = ${uuid(orgA)} and user_id = ${uuid(pessoas.inativa.id)}`)
  }, 120_000)

  it('CA-03: sem login, nenhuma ação da Agenda lê nem grava', async () => {
    for (const nome of [LER, CRIAR, ALTERAR, EXCLUIR]) {
      const r = await new Navegador().chamar(def(nome), { estudioDaTela: orgA, dados: {} })
      expect(r.resultado, nome).toEqual({ ok: false, codigo: 'sem_login' })
    }
  })

  it('CA-03: vínculo desligado (sem papel ativo no estúdio) não lê nem grava', async () => {
    // O pré-pedido não acha mais o estúdio da sessão com vínculo ativo: estudio_trocado (a tela recarrega uma vez).
    const lido = await chamar('inativa', LER, { dia: '2026-10-20', escondidas: [] })
    expect(lido).toEqual({ ok: false, codigo: 'estudio_trocado' })
    const criado = await chamar('inativa', CRIAR, { profissionalId: pessoas.inativa.id, inicio: '2026-10-20T10:00', fim: '2026-10-20T11:00' })
    expect(criado).toEqual({ ok: false, codigo: 'estudio_trocado' })
  })

  it('CA-04: estudioDaTela de outro estúdio → estudio_trocado, sem ler nem gravar', async () => {
    const antes = sql<{ n: string }>(`select count(*)::text as n from public.bloqueios where org_id = ${uuid(orgA)}`)[0]!.n
    expect(await chamar('donaB', LER, { dia: '2026-10-20', escondidas: [] }, orgA)).toEqual({ ok: false, codigo: 'estudio_trocado' })
    expect(
      await chamar('donaB', CRIAR, { profissionalId: pessoas.ana.id, inicio: '2026-10-20T10:00', fim: '2026-10-20T11:00' }, orgA),
    ).toEqual({ ok: false, codigo: 'estudio_trocado' })
    expect(sql<{ n: string }>(`select count(*)::text as n from public.bloqueios where org_id = ${uuid(orgA)}`)[0]!.n).toBe(antes)
  })

  it('CA-04: campo de estúdio dentro de dados → entrada_invalida', async () => {
    expect(await chamar('dona', LER, { dia: '2026-10-20', escondidas: [], orgId: orgB })).toEqual({
      ok: false,
      codigo: 'entrada_invalida',
    })
  })

  it('colunas: dona e profissionais ativas, por nome (sem nome por último); recepção e inativa não; nunca o e-mail', async () => {
    const r = await lerDia('recepcao', '2026-10-20')
    expect(r.ok).toBe(true)
    const { colunas } = (r as { valor: Dia }).valor
    expect(colunas.map((c) => [c.id, c.nome])).toEqual([
      [pessoas.ana.id, 'Ana Fictícia'],
      [pessoas.bia.id, 'Bia Fictícia'],
      [pessoas.dona.id, null],
    ])
    for (const c of colunas) expect(c.pode).toEqual({ criar: true, editar: true, remover: true })
    const texto = JSON.stringify(r)
    for (const p of Object.values(pessoas)) expect(texto).not.toContain(p.email)
    expect(texto).not.toContain(pessoas.donaB.id)
    expect(texto).not.toContain('Dona B')
  })

  it('CA-03: recepção grava em qualquer coluna; profissional só na própria', async () => {
    const dia = '2026-10-21'
    expect((await criar('recepcao', pessoas.ana.id, `${dia}T09:00`, `${dia}T10:00`)).ok).toBe(true)
    expect((await criar('recepcao', pessoas.bia.id, `${dia}T09:00`, `${dia}T10:00`)).ok).toBe(true)
    expect(await criar('ana', pessoas.bia.id, `${dia}T11:00`, `${dia}T12:00`)).toEqual({ ok: false, codigo: 'sem_permissao' })
    const meu = await criar('ana', pessoas.ana.id, `${dia}T11:00`, `${dia}T12:00`)
    expect(meu.ok).toBe(true)
    const id = (meu as { valor: { id: string } }).valor.id

    // mover para a coluna de outra pessoa → sem_permissao; e de volta (na própria), passa
    const mover = { id, inicio: `${dia}T11:00`, fim: `${dia}T12:00` }
    expect(await chamar('ana', ALTERAR, { ...mover, profissionalId: pessoas.bia.id })).toEqual({ ok: false, codigo: 'sem_permissao' })
    expect((await chamar('ana', ALTERAR, { ...mover, profissionalId: pessoas.ana.id, inicio: `${dia}T12:00`, fim: `${dia}T13:00` })).ok).toBe(true)

    // bloqueio de outra pessoa: nem alterar nem excluir
    const daBia = ((await lerDia('recepcao', dia)) as { valor: Dia }).valor.itens.find((i) => i.profissionalId === pessoas.bia.id)!
    expect(await chamar('ana', ALTERAR, { id: daBia.id, profissionalId: pessoas.ana.id, inicio: `${dia}T14:00`, fim: `${dia}T15:00` })).toEqual({
      ok: false,
      codigo: 'sem_permissao',
    })
    expect(await chamar('ana', EXCLUIR, { id: daBia.id })).toEqual({ ok: false, codigo: 'sem_permissao' })
    expect((await chamar('recepcao', EXCLUIR, { id: daBia.id })).ok).toBe(true)
    expect((await chamar('ana', EXCLUIR, { id })).ok).toBe(true)
  })

  it('CA-13: a profissional recebe só a própria coluna, sem item de outra', async () => {
    const dia = '2026-10-22'
    expect((await criar('recepcao', pessoas.bia.id, `${dia}T09:00`, `${dia}T10:00`, 'Pessoal da Bia')).ok).toBe(true)
    expect((await criar('recepcao', pessoas.ana.id, `${dia}T09:00`, `${dia}T10:00`)).ok).toBe(true)
    const r = await lerDia('ana', dia, [pessoas.ana.id])
    expect(r.ok).toBe(true)
    const valor = (r as { valor: Dia }).valor
    expect(valor.colunas.map((c) => c.id)).toEqual([pessoas.ana.id])
    // M = 1: a escolha de esconder a própria coluna não vale (R6)
    expect(valor.escondidas).toEqual([])
    expect(valor.itens.map((i) => i.profissionalId)).toEqual([pessoas.ana.id])
    const texto = JSON.stringify(r)
    for (const outro of [pessoas.bia.id, pessoas.dona.id, 'Bia Fictícia', 'Pessoal da Bia']) expect(texto).not.toContain(outro)
  })

  it('RN-08: escondidas tira a coluna da leitura de itens, mas M continua o mesmo', async () => {
    const dia = '2026-10-22'
    const r = (await lerDia('recepcao', dia, [pessoas.bia.id])) as { ok: true; valor: Dia }
    expect(r.valor.colunas).toHaveLength(3)
    expect(r.valor.escondidas).toEqual([pessoas.bia.id])
    expect(r.valor.itens.map((i) => i.profissionalId)).toEqual([pessoas.ana.id])
  })

  it('CA-15: hora fora do passo, com deslocamento ou Z → entrada_invalida, nada gravado', async () => {
    const dia = '2026-10-23'
    for (const [inicio, fim] of [
      [`${dia}T10:07`, `${dia}T11:00`],
      [`${dia}T10:00+01:00`, `${dia}T11:00+01:00`],
      [`${dia}T10:00Z`, `${dia}T11:00Z`],
      [`${dia}T10:00:00`, `${dia}T11:00:00`],
      [`${dia}T23:00`, '2026-10-24T00:15'],
    ]) {
      expect(await criar('dona', pessoas.ana.id, inicio!, fim!), inicio).toEqual({ ok: false, codigo: 'entrada_invalida' })
    }
    expect(sql<{ n: string }>(`select count(*)::text as n from public.bloqueios where org_id = ${uuid(orgA)} and inicio::date = '${dia}'`)[0]!.n).toBe('0')
  })

  it('RN-04: sobrepor na mesma coluna → conflito; encostar passa; alterar sobre outro → conflito', async () => {
    const dia = '2026-10-24'
    expect((await criar('dona', pessoas.ana.id, `${dia}T10:00`, `${dia}T11:00`)).ok).toBe(true)
    expect(await criar('dona', pessoas.ana.id, `${dia}T10:30`, `${dia}T11:30`)).toEqual({ ok: false, codigo: 'conflito' })
    const encosta = await criar('dona', pessoas.ana.id, `${dia}T11:00`, `${dia}T12:00`)
    expect(encosta.ok).toBe(true)
    const id = (encosta as { valor: { id: string } }).valor.id
    expect(await chamar('dona', ALTERAR, { id, profissionalId: pessoas.ana.id, inicio: `${dia}T10:45`, fim: `${dia}T12:00` })).toEqual({
      ok: false,
      codigo: 'conflito',
    })
    // o próprio bloqueio não conta: encolher passa
    expect((await chamar('dona', ALTERAR, { id, profissionalId: pessoas.ana.id, inicio: `${dia}T11:15`, fim: `${dia}T12:00` })).ok).toBe(true)
  })

  it('ADR 0006 · D8: "é coluna" igual em ehColuna e na gravação do banco', async () => {
    const membros = sql<{ user_id: string; papel: string; ativo: boolean }>(
      `select user_id::text, papel, ativo from public.membros where org_id = ${uuid(orgA)} order by user_id`,
    )
    expect(membros.map((m) => m.papel).sort()).toEqual(['dona', 'profissional', 'profissional', 'profissional', 'recepcao'])
    let hora = 0
    for (const m of membros) {
      const inicio = `2026-10-28T${String(hora).padStart(2, '0')}:00`
      const fim = `2026-10-28T${String(hora).padStart(2, '0')}:30`
      hora += 1
      const esperado = ehColuna({ usuarioId: m.user_id, papel: m.papel, ativo: m.ativo, nome: null })
      const r = await criar('dona', m.user_id, inicio, fim)
      expect(r.ok, `${m.papel} ativo=${m.ativo}`).toBe(esperado)
      // F1: quem não é coluna é recusado pela política (42501) → sem_permissao, nunca erro_interno
      if (!esperado) expect(r, `${m.papel} ativo=${m.ativo}`).toEqual({ ok: false, codigo: 'sem_permissao' })
    }
  })

  it('ADR 0006 · D3 e E74: 2026-10-25T01:00 vai e volta igual; 23:45–24:00 só no dia em que começa', async () => {
    const dia = '2026-10-25'
    expect((await criar('dona', pessoas.bia.id, `${dia}T01:00`, `${dia}T02:00`, 'Motivo fictício de ida e volta')).ok).toBe(true)
    expect((await criar('dona', pessoas.bia.id, `${dia}T23:45`, '2026-10-26T00:00')).ok).toBe(true)
    // no banco, a hora de parede como foi escrita, sem fuso
    expect(
      sql<{ inicio: string; fim: string }>(
        `select inicio::text, fim::text from public.bloqueios where org_id = ${uuid(orgA)} and profissional_id = ${uuid(pessoas.bia.id)} and inicio::date = '${dia}' order by inicio`,
      ),
    ).toEqual([
      { inicio: '2026-10-25 01:00:00', fim: '2026-10-25 02:00:00' },
      { inicio: '2026-10-25 23:45:00', fim: '2026-10-26 00:00:00' },
    ])
    const no25 = (await lerDia('dona', dia)) as { ok: true; valor: Dia }
    expect(no25.valor.itens.filter((i) => i.profissionalId === pessoas.bia.id).map((i) => [i.inicio, i.fim, i.motivo])).toEqual([
      ['2026-10-25T01:00', '2026-10-25T02:00', 'Motivo fictício de ida e volta'],
      ['2026-10-25T23:45', '2026-10-26T00:00', null],
    ])
    const no26 = (await lerDia('dona', '2026-10-26')) as { ok: true; valor: Dia }
    expect(no26.valor.itens.filter((i) => i.profissionalId === pessoas.bia.id)).toEqual([])
  })

  it('CA-09: o motivo nunca vai ao registro', async () => {
    const motivo = 'Motivo fictício que não pode ir ao registro'
    const r = await criar('dona', pessoas.ana.id, '2026-10-27T10:00', '2026-10-27T11:00', motivo)
    expect(r.ok).toBe(true)
    const id = (r as { valor: { id: string } }).valor.id
    expect((await chamar('dona', ALTERAR, { id, profissionalId: pessoas.ana.id, inicio: '2026-10-27T10:00', fim: '2026-10-27T11:00', motivo: `${motivo} 2` })).ok).toBe(true)
    expect((await chamar('dona', EXCLUIR, { id })).ok).toBe(true)
    const achados = sql<{ n: string }>(`select count(*)::text as n from app.registro r where r::text like '%Motivo fictício que não pode%'`)
    expect(achados[0]!.n).toBe('0')
    const linhas = sql<{ n: string }>(`select count(*)::text as n from app.registro r where r::text like '%${id}%'`)
    expect(Number(linhas[0]!.n)).toBeGreaterThanOrEqual(3)
  })

  it('sem dia: hoje no fuso do estúdio', async () => {
    const r = (await chamar<Dia>('dona', LER, { escondidas: [] })) as { ok: true; valor: Dia }
    expect(r.ok).toBe(true)
    expect(r.valor.dia).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})
