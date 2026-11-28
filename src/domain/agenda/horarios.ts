// Horários do seletor de Início e Fim, na hora de parede do estúdio (RN-09, RN-10, RF-15, RF-23; plan.md §5.2).
// Regra do dono (E74, 28/11/2026): todo dia tem 24 h e 96 horários de 15 min, também nos dias de troca de horário;
// cada hora uma vez só; Fim = Início + 1 h, parando em 24:00 (ADR 0006 · D20). TypeScript puro (ARCHITECTURE.md §3).
import { rotuloNoDia, textoDoMomento } from './dia'
import type { DiaDoEstudio, Intervalo, MomentoLocal } from './tipos'

/** Passo fixo do seletor (spec Assumption 1, RN-09). */
export const PASSO_MINUTOS = 15

const MINUTO = 60_000
const PASSO = PASSO_MINUTOS * MINUTO
const UMA_HORA = 60 * MINUTO
/** Início da faixa da grade e do Início padrão em outro dia (E59·A; RF-23). */
const OITO_HORAS = 8 * UMA_HORA

/** Uma opção do seletor. `texto` é o que vai ao servidor (sem fuso, E74); `borda` = 24:00 (só Fim). */
export type HorarioOferecido = {
  readonly momento: MomentoLocal
  readonly rotulo: string
  readonly texto: string
  readonly borda: boolean
}

/** As 96 opções do dia (00:00 a 23:45) mais a borda 24:00 (RN-09). */
export function horariosDoDia(dia: DiaDoEstudio): readonly HorarioOferecido[] {
  const lista: HorarioOferecido[] = []
  for (let momento = dia.inicio; momento <= dia.fim; momento += PASSO) {
    lista.push({ momento, rotulo: rotuloNoDia(momento, dia), texto: textoDoMomento(momento), borda: momento === dia.fim })
  }
  return lista
}

/** Opções do Início: o dia sem a borda 24:00. */
export const opcoesDeInicio = (dia: DiaDoEstudio): readonly HorarioOferecido[] =>
  horariosDoDia(dia).filter((h) => !h.borda)

/** Opções do Fim: só depois do Início (RF-15, E72·1·A), até 24:00. */
export const opcoesDeFim = (dia: DiaDoEstudio, inicio: MomentoLocal): readonly HorarioOferecido[] =>
  horariosDoDia(dia).filter((h) => h.momento > inicio)

/** Momento no passo de 15 min e dentro do dia, de 00:00 a 24:00 inclusive (RN-09; o servidor recusa o resto, CA-15). */
export function estaNoPasso(momento: MomentoLocal, dia: Intervalo): boolean {
  return Number.isInteger(momento) && momento >= dia.inicio && momento <= dia.fim && (momento - dia.inicio) % PASSO === 0
}

/**
 * Fim sugerido (RN-10): com um Fim que ainda está depois do Início, ele fica; sem Fim (bloqueio novo) ou com o Início
 * que passou dele, Início + 1 h. Nunca passa de 24:00 do dia.
 */
export function fimSugerido(inicio: MomentoLocal, fimAtual: MomentoLocal | null, dia: Intervalo): MomentoLocal {
  if (fimAtual !== null && fimAtual > inicio) return fimAtual
  return Math.min(inicio + UMA_HORA, dia.fim)
}

/**
 * Início e Fim de "Bloquear horário" sem hora tocada (RF-23; ADR 0006 · D20). No dia de hoje (`agora` dentro do dia,
 * na hora de parede): o próximo quarto de hora depois de agora (estrito), no máximo 23:45. Em outro dia: 08:00.
 * Fim pelo `fimSugerido` (23:45 → 24:00).
 */
export function inicioPadrao(dia: DiaDoEstudio, agora: MomentoLocal): Intervalo {
  const ultimo = dia.fim - PASSO
  let inicio = dia.inicio + OITO_HORAS
  if (agora >= dia.inicio && agora < dia.fim) {
    inicio = Math.min(dia.inicio + (Math.floor((agora - dia.inicio) / PASSO) + 1) * PASSO, ultimo)
  }
  return { inicio, fim: fimSugerido(inicio, null, dia) }
}
