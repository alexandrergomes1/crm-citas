// `agenda.dia.ler` com o banco falso por trás do cliente real (`criarCliente({ fetch })`, src/data/cliente.ts), que
// responde e conta os pedidos a /rest/v1/ (plan.md §5.3; ADR 0006 · D3, D8, D11; CA-04, CA-13, RN-08, RNF-02).
import { describe, expect, it, vi } from 'vitest'
import { criarCliente, type Banco } from '@/data/cliente'
import type { Conexao } from '@/data/sessao'
import { acoesDoCatalogo } from '../portas/catalogo'
import { codigoDoErro } from '../portas/erros'
import { executar } from '../portas/executar'
import type { Alcance, Chave, ContextoEstudio, Infra } from '../portas/tipos'
import { entradaDeLerDia } from './esquemas'
import { trabalhoDeLerDia } from './ler-dia'

const ORG = '11111111-2222-4333-8444-555555555555'
const EU = '0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const ANA = '1a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const BIA = '2a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d'
const PEDIDO = '6f1c2d3e-4a5b-4c6d-8e7f-8a9b0c1d2e3f'
const ambiente = {
  supabaseUrl: 'http://127.0.0.1:54321',
  chavePublica: 'sb_publishable_ficticia',
  segredoTentativas: 's'.repeat(32),
  chaveServidor: 'c'.repeat(32),
}

type Pedido = { metodo: string; tabela: string; busca: URLSearchParams; url: string; corpo: unknown }
type Responder = (p: Pedido) => { status?: number; corpo: unknown }

/** Banco falso: o cliente real do Supabase com `fetch` falso; anota cada pedido a /rest/v1/. */
function bancoFalso(responder: Responder) {
  const pedidos: Pedido[] = []
  const fetch: typeof globalThis.fetch = async (entrada, init) => {
    const url = new URL(entrada instanceof Request ? entrada.url : String(entrada))
    const metodo = (init?.method ?? 'GET').toUpperCase()
    const corpo = typeof init?.body === 'string' ? (JSON.parse(init.body) as unknown) : undefined
    const pedido = { metodo, tabela: url.pathname.replace('/rest/v1/', ''), busca: url.searchParams, url: url.href, corpo }
    if (url.pathname.startsWith('/rest/v1/')) pedidos.push(pedido)
    const { status = 200, corpo: resposta } = responder(pedido)
    return new Response(JSON.stringify(resposta), { status, headers: { 'content-type': 'application/json' } })
  }
  const cliente = criarCliente({ ambiente, cookies: [], cabecalhos: { pedidoId: PEDIDO, acao: 'agenda.dia.ler' }, fetch })
  cliente.iniciarTrabalho(false)
  return { cliente, pedidos }
}

const membro = (id: string, nome: string | null, papel = 'profissional', ativo = true) => ({
  user_id: id,
  papel,
  ativo,
  nome_exibicao: nome,
})
const bloqueio = (id: string, profissional: string, inicio: string, fim: string, motivo: string | null = null) => ({
  id,
  profissional_id: profissional,
  inicio,
  fim,
  motivo,
})
const uuidN = (n: number, prefixo = 'b') => `${prefixo}${String(n).padStart(7, '0')}-0000-4000-8000-000000000000`

const EQUIPE = [membro(ANA, 'Ana Fictícia'), membro(BIA, 'Bia Fictícia'), membro(EU, 'Eu Fictícia', 'dona')]

/** Responde membros e bloqueios pelos conjuntos dados (sem filtrar: o servidor é que tem de pedir e conferir). */
const responderCom =
  (membros: unknown[], bloqueios: unknown[] = []): Responder =>
  ({ tabela }) => ({ corpo: tabela === 'membros' ? membros : tabela === 'bloqueios' ? bloqueios : [] })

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

const codigo = async (promessa: Promise<unknown>) => {
  try {
    await promessa
    return 'ok'
  } catch (erro) {
    return codigoDoErro(erro)
  }
}

const DIA = { dia: '2026-10-25', escondidas: [] as string[] }
const doTipo = (pedidos: Pedido[], tabela: string) => pedidos.filter((p) => p.tabela === tabela)

describe('agenda.dia.ler · entrada (porta 4; CA-04; ADR 0006 · D3, D15)', () => {
  it('campo de estúdio em dados → recusado', () => {
    for (const campo of ['orgId', 'org_id', 'estudioDaTela', 'estudio']) {
      expect(entradaDeLerDia.safeParse({ ...DIA, [campo]: ORG }).success, campo).toBe(false)
    }
  })

  it('escondidas: até 200 uuid sem repetir; 201, uuid inválido ou repetido → recusado', () => {
    const lista = (n: number) => Array.from({ length: n }, (_, i) => uuidN(i, 'c'))
    expect(entradaDeLerDia.safeParse({ escondidas: lista(200) }).success).toBe(true)
    expect(entradaDeLerDia.safeParse({ escondidas: lista(201) }).success).toBe(false)
    expect(entradaDeLerDia.safeParse({ escondidas: ['nao-e-uuid'] }).success).toBe(false)
    expect(entradaDeLerDia.safeParse({ escondidas: [ANA, ANA] }).success).toBe(false)
    expect(entradaDeLerDia.safeParse({}).success).toBe(false)
  })

  it('dia de 2000-01-01 a 2099-12-31, que existe; fora → recusado', () => {
    for (const dia of ['2000-01-01', '2026-10-25', '2099-12-31']) {
      expect(entradaDeLerDia.safeParse({ dia, escondidas: [] }).success, dia).toBe(true)
    }
    for (const dia of ['1999-12-31', '2100-01-01', '2026-02-30', '2026-10-25T00:00', '25/10/2026', '']) {
      expect(entradaDeLerDia.safeParse({ dia, escondidas: [] }).success, dia).toBe(false)
    }
  })

  it('pelas portas reais: campo de estúdio em dados → entrada_invalida, nenhum pedido ao banco do módulo', async () => {
    await import('./ler-dia')
    const def = acoesDoCatalogo().find((d) => d.nome === 'agenda.dia.ler')!
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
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
    const pedido = (dados: unknown) => ({
      metodo: 'POST',
      corpo: { estudioDaTela: ORG, dados },
      cookies: [],
      cabecalho: () => null,
      ip: null,
    })
    const recusada = await executar(def, pedido({ ...DIA, orgId: ORG }), infra)
    expect(recusada.resultado).toEqual({ ok: false, codigo: 'entrada_invalida' })
    expect(pedidos).toEqual([])
    expect(conexao.iniciarTrabalho).not.toHaveBeenCalled()

    // Sem o campo, a mesma chamada passa (prova de que a recusa foi pelo campo).
    const aceita = await executar(def, pedido(DIA), infra)
    expect(aceita.resultado.ok).toBe(true)
  })
})

describe('agenda.dia.ler · colunas e itens (RF-03, RF-04, RF-10, RN-08; ADR 0006 · D3, D8)', () => {
  it('todos: lê as colunas do estúdio da sessão, ativas e com papel de coluna, por nome e id, até 201', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
    await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    const [colunas] = doTipo(pedidos, 'membros')
    expect(colunas!.busca.get('org_id')).toBe(`eq.${ORG}`)
    expect(colunas!.busca.get('ativo')).toBe('eq.true')
    expect(colunas!.busca.get('papel')).toBe('in.(dona,profissional)')
    expect(colunas!.busca.get('user_id')).toBeNull()
    expect(colunas!.busca.get('order')).toBe('nome_exibicao.asc.nullslast,user_id.asc')
    expect(colunas!.busca.get('limit')).toBe('201')
    expect(colunas!.busca.get('select')).not.toMatch(/email/)
  })

  it('forma exata de cada coluna (id, nome, pode) e de cada item (sem criado_por); papel das colegas não sai', async () => {
    const { cliente } = bancoFalso(
      responderCom(EQUIPE, [
        { ...bloqueio(uuidN(1), ANA, '2026-10-25T01:00:00', '2026-10-25T02:00:00', 'Almoço'), criado_por: EU },
      ]),
    )
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    for (const coluna of lido.colunas) expect(Object.keys(coluna).sort()).toEqual(['id', 'nome', 'pode'])
    expect(lido.itens).toEqual([
      { tipo: 'bloqueio', id: uuidN(1), profissionalId: ANA, inicio: '2026-10-25T01:00', fim: '2026-10-25T02:00', motivo: 'Almoço' },
    ])
    expect(Object.keys(lido).sort()).toEqual([
      'colunas',
      'criarSoNaPropria',
      'dia',
      'escondidas',
      'fuso',
      'itens',
      'passouDoTeto',
      'passouDoTetoColunas',
    ])
    const texto = JSON.stringify(lido)
    expect(texto).not.toMatch(/criado_por|criadoPor|papel|"dona"|"profissional"|ativo/)
  })

  it('"é coluna" pelo ehColuna também na volta: recepção e inativa que viessem do banco não viram coluna', async () => {
    const { cliente } = bancoFalso(
      responderCom([...EQUIPE, membro(uuidN(9, 'd'), 'Recepção', 'recepcao'), membro(uuidN(8, 'd'), 'Inativa', 'profissional', false)]),
    )
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    expect(lido.colunas.map((c) => c.id)).toEqual([ANA, BIA, EU])
  })

  it('CA-13: com "próprios", pede só a própria coluna e devolve só ela, mesmo se o banco mandasse outras', async () => {
    const { cliente, pedidos } = bancoFalso(
      responderCom(EQUIPE, [
        bloqueio(uuidN(1), EU, '2026-10-25T09:00:00', '2026-10-25T10:00:00'),
        bloqueio(uuidN(2), ANA, '2026-10-25T09:00:00', '2026-10-25T10:00:00', 'Pessoal'),
      ]),
    )
    const lido = await trabalhoDeLerDia(proprios(cliente.banco), DIA)
    expect(doTipo(pedidos, 'membros')[0]!.busca.get('user_id')).toBe(`eq.${EU}`)
    expect(doTipo(pedidos, 'bloqueios')[0]!.busca.get('profissional_id')).toBe(`in.(${EU})`)
    expect(lido.colunas.map((c) => c.id)).toEqual([EU])
    expect(lido.itens.map((i) => i.profissionalId)).toEqual([EU])
    const texto = JSON.stringify(lido)
    for (const outra of [ANA, BIA, 'Ana Fictícia', 'Bia Fictícia', 'Pessoal']) expect(texto).not.toContain(outra)
  })

  it('"próprios" e a pessoa não é coluna: nenhuma coluna e nenhum pedido de bloqueios', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom([]))
    const lido = await trabalhoDeLerDia(proprios(cliente.banco), DIA)
    expect(lido.colunas).toEqual([])
    expect(doTipo(pedidos, 'bloqueios')).toEqual([])
  })

  it('RN-08: colunas escondidas não são pedidas ao banco; a lista vai com in.(...), nunca not.in', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), { dia: '2026-10-25', escondidas: [BIA, uuidN(5, 'e')] })
    const [lidos] = doTipo(pedidos, 'bloqueios')
    expect(lidos!.busca.get('profissional_id')).toBe(`in.(${ANA},${EU})`)
    expect(lidos!.url).not.toMatch(/not\.in|not%2Ein|not\./)
    expect(lidos!.url).not.toContain(BIA)
    // o uuid que não é coluna visível é ignorado
    expect(lido.escondidas).toEqual([BIA])
    expect(lido.colunas.map((c) => c.id)).toEqual([ANA, BIA, EU])
  })

  it('todas escondidas: nenhuma ida de bloqueios (1 leitura só)', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), { dia: '2026-10-25', escondidas: [ANA, BIA, EU] })
    expect(pedidos.map((p) => p.tabela)).toEqual(['membros'])
    expect(lido.itens).toEqual([])
  })

  it('R6: com M ≤ 1, escondidas é ignorada inteira (a própria coluna continua à vista)', async () => {
    for (const [nome, contexto, membros] of [
      ['próprios', proprios, EQUIPE],
      ['dona única coluna', ctx, [membro(EU, 'Eu Fictícia', 'dona')]],
    ] as const) {
      const { cliente, pedidos } = bancoFalso(responderCom([...membros]))
      const lido = await trabalhoDeLerDia(contexto(cliente.banco), { dia: '2026-10-25', escondidas: [EU] })
      expect(lido.escondidas, nome).toEqual([])
      expect(lido.colunas.map((c) => c.id), nome).toEqual([EU])
      expect(doTipo(pedidos, 'bloqueios')[0]!.busca.get('profissional_id'), nome).toBe(`in.(${EU})`)
    }
  })

  it('teto de 200 colunas: 201 → 200 e passouDoTetoColunas', async () => {
    const muitas = Array.from({ length: 201 }, (_, i) => membro(uuidN(i, 'a'), `Pessoa ${String(i).padStart(3, '0')}`))
    const { cliente, pedidos } = bancoFalso(responderCom(muitas))
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    expect(lido.colunas).toHaveLength(200)
    expect(lido.passouDoTetoColunas).toBe(true)
    expect(doTipo(pedidos, 'bloqueios')[0]!.busca.get('profissional_id')!.split(',')).toHaveLength(200)

    const { cliente: outro } = bancoFalso(responderCom(muitas.slice(0, 200)))
    expect((await trabalhoDeLerDia(ctx(outro.banco), DIA)).passouDoTetoColunas).toBe(false)
  })

  it('teto de 500 itens: lê com limit 501, order by inicio, id, e a janela do dia em hora de parede', async () => {
    const muitos = Array.from({ length: 501 }, (_, i) =>
      bloqueio(uuidN(i), [ANA, BIA, EU][i % 3]!, '2026-10-25T10:00:00', '2026-10-25T10:15:00'),
    )
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE, muitos))
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    expect(lido.itens).toHaveLength(500)
    expect(lido.passouDoTeto).toBe(true)
    const [lidos] = doTipo(pedidos, 'bloqueios')
    expect(lidos!.busca.get('limit')).toBe('501')
    // ADR 0007 · D9 (B2): o estúdio da sessão no filtro, além da trava
    expect(lidos!.busca.get('org_id')).toBe(`eq.${ORG}`)
    expect(lidos!.busca.get('order')).toBe('inicio.asc,id.asc')
    expect(lidos!.busca.getAll('inicio')).toEqual(['gte.2026-10-25T00:00:00', 'lt.2026-10-26T00:00:00'])
    expect(lidos!.busca.get('select')).toBe('id,profissional_id,inicio,fim,motivo')
  })

  it('RNF-02: no máximo 2 leituras e nenhuma gravação, com qualquer número de itens', async () => {
    const { cliente, pedidos } = bancoFalso(
      responderCom(EQUIPE, [bloqueio(uuidN(1), ANA, '2026-10-25T10:00:00', '2026-10-25T11:00:00')]),
    )
    await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    expect(pedidos).toHaveLength(2)
    expect(pedidos.every((p) => p.metodo === 'GET')).toBe(true)
    expect(cliente.violou).toBe(false)
  })

  it('E74: 2026-10-25T01:00 (dia de troca em Europe/Lisbon) volta igual; 23:45–24:00 volta com o fim às 00:00 do dia seguinte', async () => {
    const { cliente } = bancoFalso(
      responderCom(EQUIPE, [
        bloqueio(uuidN(1), ANA, '2026-10-25T01:00:00', '2026-10-25T02:00:00'),
        bloqueio(uuidN(2), ANA, '2026-10-25T23:45:00', '2026-10-26T00:00:00'),
      ]),
    )
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    expect(lido.itens.map((i) => [i.inicio, i.fim])).toEqual([
      ['2026-10-25T01:00', '2026-10-25T02:00'],
      ['2026-10-25T23:45', '2026-10-26T00:00'],
    ])
  })

  it.each(['2026-10-25T01:00:00+00:00', '2026-10-25T01:00:00Z', '2026-10-25T01:00:30', '2026-10-25T01:00:00.5', '2026-10-25 01:00'])(
    'texto do banco fora da forma (%s) → erro_interno',
    async (inicio) => {
      const { cliente } = bancoFalso(responderCom(EQUIPE, [bloqueio(uuidN(1), ANA, inicio, '2026-10-25T02:00:00')]))
      expect(await codigo(trabalhoDeLerDia(ctx(cliente.banco), DIA))).toBe('erro_interno')
    },
  )

  it('sem dia: hoje no fuso do estúdio (o fuso só para "hoje"; E74)', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
    const agora = Date.UTC(2026, 10, 28, 23, 30)
    const lido = await trabalhoDeLerDia(ctx(cliente.banco, { fuso: 'America/Sao_Paulo' }), { escondidas: [] }, agora)
    expect(lido.dia).toBe('2026-11-28')
    expect(doTipo(pedidos, 'bloqueios')[0]!.busca.getAll('inicio')).toEqual(['gte.2026-11-28T00:00:00', 'lt.2026-11-29T00:00:00'])
    const lisboa = await trabalhoDeLerDia(ctx(bancoFalso(responderCom(EQUIPE)).cliente.banco), { escondidas: [] }, agora)
    expect(lisboa.dia).toBe('2026-11-28')
  })

  it('a resposta traz o fuso do contexto da sessão, sem ida nova ao banco (ADR 0006 · D2)', async () => {
    for (const fuso of ['Europe/Lisbon', 'America/Sao_Paulo']) {
      const { cliente, pedidos } = bancoFalso(
        responderCom(EQUIPE, [bloqueio(uuidN(1), ANA, '2026-10-25T10:00:00', '2026-10-25T11:00:00')]),
      )
      const lido = await trabalhoDeLerDia(ctx(cliente.banco, { fuso }), DIA)
      expect(lido.fuso).toBe(fuso)
      expect(pedidos.length).toBeLessThanOrEqual(2)
      expect(pedidos.map((p) => p.tabela)).toEqual(['membros', 'bloqueios'])
    }
  })

  it('sem dia e fuso inválido → erro_interno, sem ir ao banco', async () => {
    const { cliente, pedidos } = bancoFalso(responderCom(EQUIPE))
    expect(await codigo(trabalhoDeLerDia(ctx(cliente.banco, { fuso: 'Lua/Base' }), { escondidas: [] }))).toBe('erro_interno')
    expect(pedidos).toEqual([])
  })

  it('erro do banco → só o código', async () => {
    const { cliente } = bancoFalso(() => ({ status: 401, corpo: { code: 'PGRST301', message: 'jwt Ana Fictícia' } }))
    expect(await codigo(trabalhoDeLerDia(ctx(cliente.banco), DIA))).toBe('sem_login')
  })
})

describe('agenda.dia.ler · pode por coluna (RF-11; ADR 0006 · D11)', () => {
  it('todos: pode tudo em toda coluna', async () => {
    const { cliente } = bancoFalso(responderCom(EQUIPE))
    const lido = await trabalhoDeLerDia(ctx(cliente.banco), DIA)
    for (const c of lido.colunas) expect(c.pode).toEqual({ criar: true, editar: true, remover: true })
  })

  it('cada chave pelo seu alcance; chave ausente = não pode', async () => {
    const { cliente } = bancoFalso(responderCom(EQUIPE))
    const lido = await trabalhoDeLerDia(
      ctx(cliente.banco, { alcances: { 'agenda.ver': 'todos', 'agenda.criar': 'todos', 'agenda.editar': 'proprios' } }),
      DIA,
    )
    const porId = Object.fromEntries(lido.colunas.map((c) => [c.id, c.pode]))
    expect(porId[EU]).toEqual({ criar: true, editar: true, remover: false })
    expect(porId[ANA]).toEqual({ criar: true, editar: false, remover: false })
  })

  it('criarSoNaPropria: "próprios" em agenda.criar → true; "todos" ou chave ausente → false (ADR 0006 · D11)', async () => {
    const casos: [Partial<Record<Chave, Alcance>>, boolean][] = [
      [PROPRIOS, true],
      [{ ...TODOS, 'agenda.criar': 'proprios' }, true],
      [TODOS, false],
      [{ 'agenda.ver': 'todos' }, false],
      [{}, false],
    ]
    for (const [alcances, esperado] of casos) {
      const { cliente } = bancoFalso(responderCom(EQUIPE))
      const lido = await trabalhoDeLerDia(ctx(cliente.banco, { alcances }), DIA)
      expect(lido.criarSoNaPropria, JSON.stringify(alcances)).toBe(esperado)
    }
  })

  it('próprios: pode só na própria coluna', async () => {
    const { cliente } = bancoFalso(responderCom(EQUIPE))
    const lido = await trabalhoDeLerDia(proprios(cliente.banco), DIA)
    expect(lido.colunas).toEqual([{ id: EU, nome: 'Eu Fictícia', pode: { criar: true, editar: true, remover: true } }])
  })
})
