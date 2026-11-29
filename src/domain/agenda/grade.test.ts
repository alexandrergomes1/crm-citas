// Grade do dia (RN-05, RN-06, RN-08, RN-11, RF-06, RF-14; ADR 0006 · D3, D17; plan.md §3.2 e §5.2; CA-01).
import { describe, expect, it } from 'vitest'
import { diaDoEstudio, lerMomento } from './dia'
import {
  FILTROS_PADRAO,
  MAXIMO_LADO_A_LADO,
  TETO_COLUNAS,
  TETO_ITENS,
  aplicarFiltros,
  aplicarTeto,
  arrumarLadoALado,
  contarFiltrosLigados,
  faixaVisivel,
  horasDaFaixa,
  minutosNaFaixa,
  primeiroLivre,
  proximoLivre,
  quartoLivre,
  rolagemInicial,
} from './grade'
import { STATUS_DO_AGENDAMENTO, type ItemDaGrade, type StatusDoAgendamento } from './tipos'

const dia = diaDoEstudio('2026-06-01')!
const h = (hora: string) => lerMomento(`2026-06-01T${hora}:00`)!
const intervalo = (inicio: string, fim: string) => ({ inicio: h(inicio), fim: h(fim) })

const bloqueio = (id: string, inicio: string, fim: string): ItemDaGrade => ({
  tipo: 'bloqueio',
  id,
  profissionalId: 'ana',
  motivo: null,
  ...intervalo(inicio, fim),
})
const agendamento = (id: string, status: StatusDoAgendamento): ItemDaGrade => ({
  tipo: 'agendamento',
  id,
  profissionalId: 'ana',
  status,
  ...intervalo('10:00', '11:00'),
})

describe('faixa visível: 08:00 a 20:00 que se alarga (RN-11; E59·A; ADR 0006 · D17)', () => {
  it('sem item e em outro dia: 08:00 a 20:00, abrindo em 08:00', () => {
    expect(faixaVisivel(dia, [], null)).toEqual({ inicio: h('08:00'), fim: h('20:00'), abertura: h('08:00') })
  })

  it('item às 06:30 abre às 06:00; item até 21:15 fecha às 22:00', () => {
    expect(faixaVisivel(dia, [intervalo('06:30', '07:00')], null)).toMatchObject({ inicio: h('06:00'), fim: h('20:00') })
    expect(faixaVisivel(dia, [intervalo('19:00', '21:15')], null)).toMatchObject({ inicio: h('08:00'), fim: h('22:00') })
  })

  it('item na hora cheia não alarga além dela', () => {
    expect(faixaVisivel(dia, [intervalo('07:00', '21:00')], null)).toMatchObject({ inicio: h('07:00'), fim: h('21:00') })
  })

  it('hoje às 21:40 fecha às 22:00; às 05:10 abre às 05:00', () => {
    expect(faixaVisivel(dia, [], h('21:40'))).toMatchObject({ inicio: h('08:00'), fim: h('22:00') })
    expect(faixaVisivel(dia, [], h('05:10'))).toMatchObject({ inicio: h('05:00'), fim: h('20:00') })
  })

  it('outro dia às 21:40 (agora fora do dia) fica 08:00 a 20:00', () => {
    const outroDia = lerMomento('2026-06-02T21:40:00')!
    expect(faixaVisivel(dia, [], outroDia)).toMatchObject({ inicio: h('08:00'), fim: h('20:00') })
  })

  it('nunca passa do dia: item que cruza a meia-noite é cortado na borda (RN-02)', () => {
    const cruzaAntes = { inicio: lerMomento('2026-05-31T22:00:00')!, fim: h('01:30') }
    const cruzaDepois = { inicio: h('23:00'), fim: lerMomento('2026-06-02T02:00:00')! }
    expect(faixaVisivel(dia, [cruzaAntes, cruzaDepois], null)).toMatchObject({ inicio: dia.inicio, fim: dia.fim })
  })

  it('a coluna das horas tem cada hora uma vez só, da abertura ao fim da faixa (E74)', () => {
    const faixa = faixaVisivel(dia, [], null)
    const horas = horasDaFaixa(faixa, dia)
    expect(horas.map((x) => x.rotulo)).toEqual(['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'])
    expect(horas[0]?.momento).toBe(h('08:00'))
    const inteira = horasDaFaixa(faixaVisivel(dia, [{ inicio: dia.inicio, fim: dia.fim }], null), dia)
    expect(inteira).toHaveLength(25)
    expect(inteira.at(-1)?.rotulo).toBe('24:00')
    expect(new Set(inteira.map((x) => x.rotulo)).size).toBe(25)
  })

  it('minutos na faixa', () => {
    const faixa = faixaVisivel(dia, [], null)
    expect(minutosNaFaixa(faixa, h('08:00'))).toBe(0)
    expect(minutosNaFaixa(faixa, h('10:30'))).toBe(150)
  })
})

describe('rolagem inicial (DESIGN.md §7b·2; ADR 0006 · D17)', () => {
  const faixa = faixaVisivel(dia, [], null) // 08–20, 720 min
  const altura = 300 // minutos de grade à vista

  it('sem agora (outro dia): abre em 08:00', () => {
    expect(rolagemInicial(faixa, null, altura)).toBe(0)
  })

  it('hora atual cabe na primeira tela: abre em 08:00', () => {
    expect(rolagemInicial(faixa, h('09:00'), altura)).toBe(0)
    expect(rolagemInicial(faixa, h('12:59'), altura)).toBe(0)
  })

  it('senão, a hora atual a um terço do alto', () => {
    expect(rolagemInicial(faixa, h('15:00'), altura)).toBe(420 - 100)
  })

  it('sem passar do fim da grade', () => {
    expect(rolagemInicial(faixa, h('19:50'), altura)).toBe(720 - 300)
  })

  it('faixa alargada antes das 08:00: abre em 08:00, não no começo', () => {
    const larga = faixaVisivel(dia, [intervalo('06:30', '07:00')], null)
    expect(rolagemInicial(larga, null, altura)).toBe(120)
    expect(rolagemInicial(larga, h('06:10'), altura)).toBe(0) // agora acima de 08:00: a um terço, preso em 0
  })

  it('grade menor que a tela: 0', () => {
    expect(rolagemInicial(faixa, h('19:00'), 1000)).toBe(0)
  })
})

describe('lado a lado (RN-05; DESIGN.md §7b·5)', () => {
  it('no máximo 3', () => {
    expect(MAXIMO_LADO_A_LADO).toBe(3)
  })

  it('item sozinho ocupa a coluna toda', () => {
    const a = bloqueio('a', '10:00', '11:00')
    expect(arrumarLadoALado([a])).toEqual({ cartoes: [{ item: a, lugar: 0, lugares: 1 }], mais: [] })
  })

  it('encostados não ficam lado a lado', () => {
    const a = bloqueio('a', '10:00', '11:00')
    const b = bloqueio('b', '11:00', '12:00')
    expect(arrumarLadoALado([b, a]).cartoes).toEqual([
      { item: a, lugar: 0, lugares: 1 },
      { item: b, lugar: 0, lugares: 1 },
    ])
  })

  it('dois e três que se cruzam: lado a lado, nenhum escondido', () => {
    const a = bloqueio('a', '10:00', '12:00')
    const b = bloqueio('b', '10:30', '11:00')
    const c = bloqueio('c', '10:45', '11:30')
    const { cartoes, mais } = arrumarLadoALado([c, a, b])
    expect(cartoes).toEqual([
      { item: a, lugar: 0, lugares: 3 },
      { item: b, lugar: 1, lugares: 3 },
      { item: c, lugar: 2, lugares: 3 },
    ])
    expect(mais).toEqual([])
  })

  it('o lugar livre é reusado: a corrente de três dá dois lugares', () => {
    const a = bloqueio('a', '10:00', '11:00')
    const b = bloqueio('b', '10:30', '11:30')
    const c = bloqueio('c', '11:00', '12:00')
    expect(arrumarLadoALado([a, b, c]).cartoes.map((x) => [x.item.id, x.lugar, x.lugares])).toEqual([
      ['a', 0, 2],
      ['b', 1, 2],
      ['c', 0, 2],
    ])
  })

  it('com 4 ou mais que se cruzam, o 3º lugar vira o cartão "+N" com os que não couberam', () => {
    const itens = ['a', 'b', 'c', 'd', 'e'].map((id, i) => bloqueio(id, `10:${String(i * 5).padStart(2, '0')}`, '11:00'))
    const { cartoes, mais } = arrumarLadoALado(itens)
    expect(cartoes.map((x) => [x.item.id, x.lugar, x.lugares])).toEqual([
      ['a', 0, 3],
      ['b', 1, 3],
    ])
    expect(mais).toEqual([{ lugar: 2, lugares: 3, inicio: h('10:10'), fim: h('11:00'), itens: [itens[2], itens[3], itens[4]] }])
    // Nenhum item some (RN-05): os mostrados mais os do "+N" são todos.
    expect(cartoes.length + mais[0]!.itens.length).toBe(itens.length)
  })

  it('cada grupo de itens que se cruzam conta à parte', () => {
    const manha = ['a', 'b', 'c', 'd'].map((id) => bloqueio(id, '09:00', '10:00'))
    const tarde = bloqueio('t', '14:00', '15:00')
    const { cartoes, mais } = arrumarLadoALado([...manha, tarde])
    expect(cartoes.find((x) => x.item.id === 't')).toEqual({ item: tarde, lugar: 0, lugares: 1 })
    expect(mais).toHaveLength(1)
    expect(mais[0]?.itens.map((x) => x.id)).toEqual(['c', 'd'])
  })
})

describe('filtros (RN-06, RF-06)', () => {
  const itens = [...STATUS_DO_AGENDAMENTO.map((s) => agendamento(s, s)), bloqueio('b', '12:00', '13:00')]

  it('padrão: Cancelados escondidos; o resto e os bloqueios à vista; nenhum filtro ligado', () => {
    expect(FILTROS_PADRAO.status).not.toContain('cancelado')
    expect(FILTROS_PADRAO.status).toHaveLength(STATUS_DO_AGENDAMENTO.length - 1)
    expect(FILTROS_PADRAO.bloqueios).toBe(true)
    expect(aplicarFiltros(itens, FILTROS_PADRAO).map((x) => x.id)).toEqual([
      'reservado',
      'confirmado',
      'chegou',
      'iniciado',
      'concluido',
      'ausencia',
      'b',
    ])
    expect(contarFiltrosLigados(FILTROS_PADRAO)).toBe(0)
  })

  it('o filtro de status mostra os Cancelados', () => {
    const filtros = { ...FILTROS_PADRAO, status: STATUS_DO_AGENDAMENTO }
    expect(aplicarFiltros(itens, filtros).map((x) => x.id)).toContain('cancelado')
    expect(contarFiltrosLigados(filtros)).toBe(1)
  })

  it('esconder bloqueios e mudar status: dois filtros ligados', () => {
    const filtros = { status: ['confirmado'] as const, bloqueios: false }
    expect(aplicarFiltros(itens, filtros).map((x) => x.id)).toEqual(['confirmado'])
    expect(contarFiltrosLigados(filtros)).toBe(2)
  })

  it('a mesma escolha do padrão em outra ordem não conta como ligado', () => {
    expect(contarFiltrosLigados({ status: [...FILTROS_PADRAO.status].reverse(), bloqueios: true })).toBe(0)
  })
})

describe('tetos (RN-08; ADR 0006 · D3)', () => {
  it('500 itens por dia e 200 colunas', () => {
    expect([TETO_ITENS, TETO_COLUNAS]).toEqual([500, 200])
  })

  it('até o teto passa inteiro; passou, corta e avisa', () => {
    const lista = Array.from({ length: 501 }, (_, i) => i)
    expect(aplicarTeto(lista.slice(0, 500), TETO_ITENS)).toEqual({ itens: lista.slice(0, 500), passou: false })
    expect(aplicarTeto(lista, TETO_ITENS)).toEqual({ itens: lista.slice(0, 500), passou: true })
    expect(aplicarTeto(Array.from({ length: 201 }, (_, i) => i), TETO_COLUNAS).passou).toBe(true)
  })
})

describe('horário livre na coluna (RF-13; RN-04: Cancelado e Ausência não ocupam)', () => {
  const faixa = faixaVisivel(dia, [], null) // 08:00–20:00
  const ag = (id: string, inicio: string, fim: string, status: StatusDoAgendamento): ItemDaGrade => ({
    tipo: 'agendamento',
    id,
    profissionalId: 'ana',
    status,
    ...intervalo(inicio, fim),
  })

  it('quarto [m, m + 15) livre: nada o cruza; encostar não ocupa', () => {
    const itens = [bloqueio('b', '10:00', '11:00')]
    expect(quartoLivre(itens, h('09:45'))).toBe(true)
    expect(quartoLivre(itens, h('10:00'))).toBe(false)
    expect(quartoLivre(itens, h('10:45'))).toBe(false)
    expect(quartoLivre(itens, h('11:00'))).toBe(true)
    expect(quartoLivre([], h('10:00'))).toBe(true)
  })

  it('Cancelado e Ausência não ocupam; os outros status e o bloqueio ocupam', () => {
    expect(quartoLivre([ag('c', '10:00', '11:00', 'cancelado')], h('10:00'))).toBe(true)
    expect(quartoLivre([ag('a', '10:00', '11:00', 'ausencia')], h('10:00'))).toBe(true)
    for (const status of ['reservado', 'confirmado', 'chegou', 'iniciado', 'concluido'] as const) {
      expect(quartoLivre([ag('x', '10:00', '11:00', status)], h('10:00'))).toBe(false)
    }
  })

  it('próximo livre para baixo e para cima, pulando os ocupados', () => {
    const itens = [bloqueio('b', '10:15', '11:00')]
    expect(proximoLivre(faixa, itens, h('10:00'), 1)).toBe(h('11:00'))
    expect(proximoLivre(faixa, itens, h('11:00'), -1)).toBe(h('10:00'))
    expect(proximoLivre(faixa, [ag('c', '10:15', '11:00', 'cancelado')], h('10:00'), 1)).toBe(h('10:15'))
  })

  it('próximo livre fica dentro da faixa: depois do último quarto ou antes do primeiro → null', () => {
    expect(proximoLivre(faixa, [], h('19:45'), 1)).toBeNull()
    expect(proximoLivre(faixa, [], h('08:00'), -1)).toBeNull()
    expect(proximoLivre(faixa, [bloqueio('b', '18:00', '20:00')], h('17:45'), 1)).toBeNull()
  })

  it('primeiro livre: 08:00, ou o próximo depois dele, ou, sem nenhum, o de antes', () => {
    expect(primeiroLivre(faixa, [])).toBe(h('08:00'))
    expect(primeiroLivre(faixa, [bloqueio('b', '08:00', '09:30')])).toBe(h('09:30'))
    expect(primeiroLivre(faixa, [ag('c', '08:00', '09:30', 'cancelado')])).toBe(h('08:00'))
    const larga = faixaVisivel(dia, [intervalo('06:00', '07:00')], null) // 06:00–20:00
    expect(primeiroLivre(larga, [bloqueio('b', '07:00', '20:00')])).toBe(h('06:45'))
  })

  it('coluna toda ocupada: null', () => {
    expect(primeiroLivre(faixa, [bloqueio('b', '08:00', '20:00')])).toBeNull()
  })
})
