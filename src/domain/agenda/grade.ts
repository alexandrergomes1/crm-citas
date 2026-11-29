// Grade do dia: faixa de horas, rolagem, lado a lado, filtros e tetos (RN-05, RN-06, RN-08, RN-11, RF-06;
// plan.md §3.2 e §5.2; ADR 0006 · D3, D17). Hora de parede do estúdio, todo dia com 24 h (E74). TypeScript puro
// (ARCHITECTURE.md §3): a tela só desenha o que sai daqui.
import { ocupaOHorario } from './bloqueio'
import { cortarNoDia, rotuloNoDia } from './dia'
import { PASSO_MINUTOS } from './horarios'
import {
  STATUS_DO_AGENDAMENTO,
  type DiaDoEstudio,
  type Intervalo,
  type ItemDaGrade,
  type MomentoLocal,
  type StatusDoAgendamento,
} from './tipos'

const MINUTO = 60_000
const HORA = 60 * MINUTO
const PASSO = PASSO_MINUTOS * MINUTO

/** Faixa fixa da v1 (E59·A): 08:00 a 20:00. */
const FAIXA_INICIO_HORAS = 8
const FAIXA_FIM_HORAS = 20

/** Itens que se cruzam ficam lado a lado, no máximo 3; com 4 ou mais, o 3º lugar vira "+N" (DESIGN.md §7b·5). */
export const MAXIMO_LADO_A_LADO = 3
/** Tetos da leitura do dia (RN-08; ADR 0006 · D3). */
export const TETO_ITENS = 500
export const TETO_COLUNAS = 200

// ---------------------------------------------------------------------------------------------------------------
// Faixa de horas (RN-11; ADR 0006 · D17).

/** Faixa à vista e `abertura` (08:00 do dia), onde a grade abre. */
export type FaixaDaGrade = Intervalo & { readonly abertura: MomentoLocal }

const horaCheiaAntes = (dia: Intervalo, m: MomentoLocal) => dia.inicio + Math.floor((m - dia.inicio) / HORA) * HORA
const horaCheiaDepois = (dia: Intervalo, m: MomentoLocal) => dia.inicio + Math.ceil((m - dia.inicio) / HORA) * HORA

/**
 * 08:00 a 20:00, alargada até a hora cheia antes do primeiro item e depois do último; no dia de hoje (`agora` dentro
 * do dia), também até a hora atual. Nunca passa de 00:00 a 24:00 do dia (RN-01, RN-02: item é cortado na borda).
 * Em outro dia, passe `agora` de qualquer jeito: fora do dia ele não conta.
 */
export function faixaVisivel(dia: DiaDoEstudio, itens: readonly Intervalo[], agora: MomentoLocal | null): FaixaDaGrade {
  const abertura = dia.inicio + FAIXA_INICIO_HORAS * HORA
  let inicio = abertura
  let fim = dia.inicio + FAIXA_FIM_HORAS * HORA
  for (const item of itens) {
    const cortado = cortarNoDia(item, dia)
    if (!cortado) continue
    inicio = Math.min(inicio, cortado.inicio)
    fim = Math.max(fim, cortado.fim)
  }
  if (agora !== null && agora >= dia.inicio && agora < dia.fim) {
    inicio = Math.min(inicio, agora)
    fim = Math.max(fim, agora)
  }
  return {
    inicio: Math.max(dia.inicio, horaCheiaAntes(dia, inicio)),
    fim: Math.min(dia.fim, horaCheiaDepois(dia, fim)),
    abertura,
  }
}

/** Horas cheias da coluna das horas, da faixa inteira, bordas inclusive; cada hora uma vez só (E74). */
export function horasDaFaixa(faixa: Intervalo, dia: Intervalo): { momento: MomentoLocal; rotulo: string }[] {
  const horas: { momento: MomentoLocal; rotulo: string }[] = []
  for (let momento = faixa.inicio; momento <= faixa.fim; momento += HORA) horas.push({ momento, rotulo: rotuloNoDia(momento, dia) })
  return horas
}

/** Minutos desde o começo da faixa (posição vertical; a tela converte em px). */
export const minutosNaFaixa = (faixa: Intervalo, momento: MomentoLocal): number => (momento - faixa.inicio) / MINUTO

/**
 * Rolagem inicial, em minutos de grade a partir do alto da faixa (DESIGN.md §7b·2; ADR 0006 · D17): abre em 08:00 se a
 * hora atual cabe na primeira tela (ou se não há hora atual, outro dia); senão, a hora atual a um terço do alto. Nunca
 * passa do fim da grade nem do começo. `alturaVisivel` também em minutos de grade.
 */
export function rolagemInicial(faixa: FaixaDaGrade, agora: MomentoLocal | null, alturaVisivel: number): number {
  const total = minutosNaFaixa(faixa, faixa.fim)
  const maximo = Math.max(0, total - alturaVisivel)
  const prender = (v: number) => Math.min(Math.max(v, 0), maximo)
  const oito = minutosNaFaixa(faixa, faixa.abertura)
  if (agora === null || agora < faixa.inicio || agora > faixa.fim) return prender(oito)
  const posicao = minutosNaFaixa(faixa, agora)
  if (posicao >= oito && posicao < oito + alturaVisivel) return prender(oito)
  return prender(posicao - alturaVisivel / 3)
}

// ---------------------------------------------------------------------------------------------------------------
// Horário livre na coluna (RF-13: ↑ e ↓ andam pelos quartos de hora livres; RN-04: só conta o que ocupa o horário).

const cruza = (a: Intervalo, b: Intervalo) => a.inicio < b.fim && b.inicio < a.fim

/**
 * O quarto de hora `[momento, momento + 15 min)` está livre na coluna: nenhum item que ocupa o horário o cruza
 * (`ocupaOHorario`: Cancelado e Ausência não ocupam). Passe todos os itens da coluna, mesmo os escondidos pelo filtro.
 */
export function quartoLivre(itens: readonly ItemDaGrade[], momento: MomentoLocal): boolean {
  const quarto = { inicio: momento, fim: momento + PASSO }
  return !itens.some((item) => ocupaOHorario(item) && cruza(item, quarto))
}

/** Próximo quarto livre da coluna, andando `passo` (+1 desce, −1 sobe) a partir de `de`, dentro da faixa; nenhum → null. */
export function proximoLivre(
  faixa: Intervalo,
  itens: readonly ItemDaGrade[],
  de: MomentoLocal,
  passo: 1 | -1,
): MomentoLocal | null {
  for (let m = de + passo * PASSO; m >= faixa.inicio && m + PASSO <= faixa.fim; m += passo * PASSO) {
    if (quartoLivre(itens, m)) return m
  }
  return null
}

/** Primeiro quarto livre a partir da abertura (08:00) e, sem nenhum depois dela, o mais perto antes; nenhum → null. */
export function primeiroLivre(faixa: FaixaDaGrade, itens: readonly ItemDaGrade[]): MomentoLocal | null {
  const inicio = Math.max(faixa.inicio, faixa.abertura)
  if (inicio + PASSO <= faixa.fim && quartoLivre(itens, inicio)) return inicio
  return proximoLivre(faixa, itens, inicio, 1) ?? proximoLivre(faixa, itens, inicio, -1)
}

// ---------------------------------------------------------------------------------------------------------------
// Lado a lado (RN-05).

export type CartaoNaGrade = { readonly item: ItemDaGrade; readonly lugar: number; readonly lugares: number }
/** Cartão "+N": os itens que não couberam nos 3 lugares; a tela abre a lista deles (nenhum fica escondido, RN-05). */
export type MaisNaGrade = Intervalo & { readonly lugar: number; readonly lugares: number; readonly itens: readonly ItemDaGrade[] }

const ordemNaGrade = (a: ItemDaGrade, b: ItemDaGrade) =>
  a.inicio - b.inicio || b.fim - a.fim || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)

/**
 * Arruma os itens de uma coluna: grupos de itens que se cruzam (encostar não é cruzar) dividem a largura em lugares;
 * cada item no primeiro lugar livre. Grupo com até 3 lugares: todos à vista. Com mais, os lugares 1 e 2 ficam e o 3º
 * vira "+N" com os itens que sobraram.
 */
export function arrumarLadoALado(itens: readonly ItemDaGrade[]): { cartoes: CartaoNaGrade[]; mais: MaisNaGrade[] } {
  const cartoes: CartaoNaGrade[] = []
  const mais: MaisNaGrade[] = []
  const ordenados = [...itens].sort(ordemNaGrade)

  let grupo: { item: ItemDaGrade; lugar: number }[] = []
  let fimDosLugares: MomentoLocal[] = []
  let fimDoGrupo = -Infinity

  const fecharGrupo = () => {
    const lugares = fimDosLugares.length
    if (lugares <= MAXIMO_LADO_A_LADO) {
      for (const { item, lugar } of grupo) cartoes.push({ item, lugar, lugares })
    } else {
      const sobra: ItemDaGrade[] = []
      for (const { item, lugar } of grupo) {
        if (lugar < MAXIMO_LADO_A_LADO - 1) cartoes.push({ item, lugar, lugares: MAXIMO_LADO_A_LADO })
        else sobra.push(item)
      }
      mais.push({
        lugar: MAXIMO_LADO_A_LADO - 1,
        lugares: MAXIMO_LADO_A_LADO,
        inicio: Math.min(...sobra.map((x) => x.inicio)),
        fim: Math.max(...sobra.map((x) => x.fim)),
        itens: sobra,
      })
    }
    grupo = []
    fimDosLugares = []
  }

  for (const item of ordenados) {
    if (grupo.length > 0 && item.inicio >= fimDoGrupo) fecharGrupo()
    let lugar = fimDosLugares.findIndex((fim) => fim <= item.inicio)
    if (lugar === -1) lugar = fimDosLugares.push(item.fim) - 1
    else fimDosLugares[lugar] = item.fim
    grupo.push({ item, lugar })
    fimDoGrupo = grupo.length === 1 ? item.fim : Math.max(fimDoGrupo, item.fim)
  }
  if (grupo.length > 0) fecharGrupo()
  return { cartoes, mais }
}

// ---------------------------------------------------------------------------------------------------------------
// Filtros (RN-06, RF-06).

/** Status mostrados e se os bloqueios aparecem. */
export type FiltrosDaGrade = {
  readonly status: readonly StatusDoAgendamento[]
  readonly bloqueios: boolean
}

/** Padrão: todo status menos Cancelado (RN-06), bloqueios à vista. "Limpar filtros" volta a ele. */
export const FILTROS_PADRAO: FiltrosDaGrade = Object.freeze({
  status: Object.freeze(STATUS_DO_AGENDAMENTO.filter((s) => s !== 'cancelado')),
  bloqueios: true,
})

export function aplicarFiltros(itens: readonly ItemDaGrade[], filtros: FiltrosDaGrade): ItemDaGrade[] {
  return itens.filter((item) => (item.tipo === 'bloqueio' ? filtros.bloqueios : filtros.status.includes(item.status)))
}

const mesmoConjunto = (a: readonly string[], b: readonly string[]) => {
  const x = new Set(a)
  const y = new Set(b)
  return x.size === y.size && [...x].every((v) => y.has(v))
}

/** Pílula do contador: quantos grupos de filtro (status, bloqueio) estão fora do padrão; 0 = nenhum ligado. */
export function contarFiltrosLigados(filtros: FiltrosDaGrade): number {
  return (mesmoConjunto(filtros.status, FILTROS_PADRAO.status) ? 0 : 1) + (filtros.bloqueios === FILTROS_PADRAO.bloqueios ? 0 : 1)
}

// ---------------------------------------------------------------------------------------------------------------
// Tetos (RN-08; o servidor lê com `limit teto + 1` e passa a lista aqui).

export function aplicarTeto<T>(lista: readonly T[], teto: number): { itens: T[]; passou: boolean } {
  return { itens: lista.slice(0, teto), passou: lista.length > teto }
}
