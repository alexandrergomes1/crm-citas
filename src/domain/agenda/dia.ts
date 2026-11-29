// Dia do estúdio na hora de parede (RN-01, RN-02, RF-01, RF-02, RF-14; plan.md §5.2).
// Regra do dono (E74, 28/11/2026): a agenda trabalha na hora de parede do estúdio, fixa; todo dia tem 24 h, de 00:00 a
// 24:00, também nos dias de troca de horário. O fuso do estúdio só serve para saber "hoje" e "agora", com
// `Intl.DateTimeFormat` (ADR 0006 · D2). TypeScript puro (ARCHITECTURE.md §3): fuso e "agora" chegam por parâmetro.
import type { DataLocal, DiaDoEstudio, Intervalo, MomentoLocal } from './tipos'

/** Janela de datas aceita (ADR 0006 · D15): fora dela, nada de dia. */
export const JANELA_PRIMEIRO_DIA: DataLocal = '2000-01-01'
export const JANELA_ULTIMO_DIA: DataLocal = '2099-12-31'

const MINUTO = 60_000
const DIA = 24 * 60 * MINUTO

const doisDigitos = (n: number) => String(n).padStart(2, '0')
const textoDaData = (ano: number, mes: number, dia: number): DataLocal =>
  `${String(ano).padStart(4, '0')}-${doisDigitos(mes)}-${doisDigitos(dia)}`

// ---------------------------------------------------------------------------------------------------------------
// Fuso: só para "hoje" e "agora" (E74).

const formatadores = new Map<string, Intl.DateTimeFormat>()

function formatador(fuso: string): Intl.DateTimeFormat {
  let f = formatadores.get(fuso)
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: fuso,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    formatadores.set(fuso, f)
  }
  return f
}

/** Texto é um fuso que o `Intl` conhece? (falha fechada) */
export function ehFuso(fuso: unknown): fuso is string {
  if (typeof fuso !== 'string' || fuso === '') return false
  try {
    formatador(fuso)
    return true
  } catch {
    return false
  }
}

/**
 * "Agora" na hora de parede do estúdio (RF-14, RF-23): o que o relógio do fuso mostra no instante real `agora`
 * (milissegundos UTC, como `Date.now()`), até o segundo.
 */
export function agoraNoFuso(agora: number, fuso: string): MomentoLocal {
  const p: Record<string, number> = {}
  for (const { type, value } of formatador(fuso).formatToParts(agora)) if (type !== 'literal') p[type] = Number(value)
  return Date.UTC(p.year ?? Number.NaN, (p.month ?? Number.NaN) - 1, p.day, p.hour, p.minute, p.second)
}

/** Hoje no fuso do estúdio (RF-01). */
export const hojeNoFuso = (agora: number, fuso: string): DataLocal => dataDoMomento(agoraNoFuso(agora, fuso))

// ---------------------------------------------------------------------------------------------------------------
// Datas e dias, sem fuso.

const FORMA_DA_DATA = /^(\d{4})-(\d{2})-(\d{2})$/

/** `AAAA-MM-DD` que existe no calendário, sem olhar a janela → meia-noite da data. */
function meiaNoite(texto: unknown): MomentoLocal | null {
  if (typeof texto !== 'string') return null
  const m = FORMA_DA_DATA.exec(texto)
  if (!m) return null
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const d = new Date(Date.UTC(ano, mes - 1, dia))
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null
  return d.getTime()
}

/** Data `AAAA-MM-DD` que existe e está na janela de 2000-01-01 a 2099-12-31. */
export function ehDataLocal(texto: unknown): texto is DataLocal {
  return meiaNoite(texto) !== null && (texto as string) >= JANELA_PRIMEIRO_DIA && (texto as string) <= JANELA_ULTIMO_DIA
}

/** Data do momento. */
export function dataDoMomento(momento: MomentoLocal): DataLocal {
  const d = new Date(momento)
  return textoDaData(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())
}

/** O dia do estúdio (RN-01): de 00:00 a 24:00, sempre 24 h. Data fora da janela ou que não existe → null. */
export function diaDoEstudio(data: unknown): DiaDoEstudio | null {
  if (!ehDataLocal(data)) return null
  const inicio = meiaNoite(data)!
  return { data, inicio, fim: inicio + DIA }
}

/** O dia que contém o momento (24:00 é do dia seguinte); fora da janela → null. */
export function diaDoMomento(momento: MomentoLocal): DiaDoEstudio | null {
  return Number.isFinite(momento) ? diaDoEstudio(dataDoMomento(momento)) : null
}

/** Dia anterior (RF-02); fora da janela → null. */
export function diaAnterior(data: DataLocal): DataLocal | null {
  const d = diaDoEstudio(data)
  return d ? (diaDoMomento(d.inicio - DIA)?.data ?? null) : null
}

/** Dia seguinte (RF-02); fora da janela → null. */
export function diaSeguinte(data: DataLocal): DataLocal | null {
  const d = diaDoEstudio(data)
  return d ? (diaDoMomento(d.fim)?.data ?? null) : null
}

/** Parte do intervalo dentro do dia (RN-02: o que cruza a meia-noite aparece nos dois dias, cortado na borda). */
export function cortarNoDia(intervalo: Intervalo, dia: Intervalo): Intervalo | null {
  const inicio = Math.max(intervalo.inicio, dia.inicio)
  const fim = Math.min(intervalo.fim, dia.fim)
  return inicio < fim ? { inicio, fim } : null
}

/** Linha do agora (RF-14): minutos inteiros desde 00:00 do dia. Agora fora do dia (o dia não é hoje) → null. */
export function posicaoDoAgora(dia: Intervalo, agora: MomentoLocal): number | null {
  if (!(agora >= dia.inicio && agora < dia.fim)) return null
  return Math.floor((agora - dia.inicio) / MINUTO)
}

// ---------------------------------------------------------------------------------------------------------------
// Texto do momento: o que vai e volta entre a tela e o servidor (sem fuso, sem deslocamento; E74).

const FORMA_DO_MOMENTO = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})$/

/** Momento como `AAAA-MM-DDTHH:MM:SS`, sem fuso (24:00 sai como 00:00:00 do dia seguinte). */
export function textoDoMomento(momento: MomentoLocal): string {
  return new Date(momento).toISOString().slice(0, 19)
}

/**
 * Lê `AAAA-MM-DDTHH:MM:SS` sem fuso. Qualquer outra forma (com `Z`, com deslocamento, sem segundos, hora 24, data
 * fora da janela) → null. O passo de 15 min é conferido à parte (`estaNoPasso`).
 */
export function lerMomento(texto: unknown): MomentoLocal | null {
  if (typeof texto !== 'string') return null
  const m = FORMA_DO_MOMENTO.exec(texto)
  if (!m || !ehDataLocal(m[1])) return null
  const [hora, minuto, segundo] = [Number(m[2]), Number(m[3]), Number(m[4])]
  if (hora > 23 || minuto > 59 || segundo > 59) return null
  return meiaNoite(m[1])! + ((hora * 60 + minuto) * 60 + segundo) * 1000
}

/** Rótulo `HH:MM` do momento dentro do dia; a borda do fim do dia é `24:00`. */
export function rotuloNoDia(momento: MomentoLocal, dia: Intervalo): string {
  const minutos = Math.floor((momento - dia.inicio) / MINUTO)
  return `${doisDigitos(Math.floor(minutos / 60))}:${doisDigitos(minutos % 60)}`
}
