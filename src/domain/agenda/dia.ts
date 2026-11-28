// Dia do estúdio no fuso dele (RN-01, RN-02, RF-01, RF-02, RF-14; plan.md §5.2).
// Só `Intl.DateTimeFormat`, sem `Temporal` e sem biblioteca de datas (ADR 0006 · D2). TypeScript puro
// (ARCHITECTURE.md §3): o fuso e o "agora" chegam por parâmetro.
import type { DataLocal, DiaDoEstudio, Instante, Intervalo } from './tipos'

/** Janela de datas aceita (ADR 0006 · D15): fora dela, nada de dia. */
export const JANELA_PRIMEIRO_DIA: DataLocal = '2000-01-01'
export const JANELA_ULTIMO_DIA: DataLocal = '2099-12-31'

const SEGUNDO = 1000
const MINUTO = 60 * SEGUNDO
const HORA = 60 * MINUTO

type Parede = {
  readonly ano: number
  readonly mes: number
  readonly dia: number
  readonly hora: number
  readonly minuto: number
  readonly segundo: number
}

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

/** Texto é um fuso que o `Intl` conhece? (nome IANA; falha fechada) */
export function ehFuso(fuso: unknown): fuso is string {
  if (typeof fuso !== 'string' || fuso === '') return false
  try {
    formatador(fuso)
    return true
  } catch {
    return false
  }
}

/** Data e hora que o relógio do fuso mostra no instante (hora de 0 a 23). */
export function paredeLocal(instante: Instante, fuso: string): Parede {
  const partes: Record<string, number> = {}
  for (const { type, value } of formatador(fuso).formatToParts(instante)) {
    if (type !== 'literal') partes[type] = Number(value)
  }
  return {
    ano: partes.year ?? Number.NaN,
    mes: partes.month ?? Number.NaN,
    dia: partes.day ?? Number.NaN,
    hora: partes.hour ?? Number.NaN,
    minuto: partes.minute ?? Number.NaN,
    segundo: partes.second ?? Number.NaN,
  }
}

const doisDigitos = (n: number) => String(n).padStart(2, '0')
const textoDaData = (ano: number, mes: number, dia: number): DataLocal =>
  `${String(ano).padStart(4, '0')}-${doisDigitos(mes)}-${doisDigitos(dia)}`

/** Deslocamento do fuso no instante, em ms (hora local − UTC), a menos de frações de segundo. */
export function deslocamento(instante: Instante, fuso: string): number {
  const p = paredeLocal(instante, fuso)
  const parede = Date.UTC(p.ano, p.mes - 1, p.dia, p.hora, p.minuto, p.segundo)
  return parede - Math.floor(instante / SEGUNDO) * SEGUNDO
}

/** Data do calendário no fuso, no instante. */
export function dataNoFuso(instante: Instante, fuso: string): DataLocal {
  const p = paredeLocal(instante, fuso)
  return textoDaData(p.ano, p.mes, p.dia)
}

/** Hoje no fuso do estúdio (RF-01). */
export const hojeNoFuso = (agora: Instante, fuso: string): DataLocal => dataNoFuso(agora, fuso)

const FORMA_DA_DATA = /^(\d{4})-(\d{2})-(\d{2})$/

/** `AAAA-MM-DD` que existe no calendário, sem olhar a janela. */
function lerData(texto: unknown): { ano: number; mes: number; dia: number } | null {
  if (typeof texto !== 'string') return null
  const m = FORMA_DA_DATA.exec(texto)
  if (!m) return null
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])]
  const d = new Date(Date.UTC(ano, mes - 1, dia))
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null
  return { ano, mes, dia }
}

/** Data `AAAA-MM-DD` que existe e está na janela de 2000-01-01 a 2099-12-31. */
export function ehDataLocal(texto: unknown): texto is DataLocal {
  return lerData(texto) !== null && (texto as string) >= JANELA_PRIMEIRO_DIA && (texto as string) <= JANELA_ULTIMO_DIA
}

/** Soma dias pelo calendário, sem olhar a janela. */
function somarDias(data: DataLocal, dias: number): DataLocal | null {
  const d = lerData(data)
  if (!d) return null
  const novo = new Date(Date.UTC(d.ano, d.mes - 1, d.dia + dias))
  return textoDaData(novo.getUTCFullYear(), novo.getUTCMonth() + 1, novo.getUTCDate())
}

/** Dia anterior (RF-02); fora da janela → null. */
export function diaAnterior(data: DataLocal): DataLocal | null {
  const outro = ehDataLocal(data) ? somarDias(data, -1) : null
  return outro !== null && ehDataLocal(outro) ? outro : null
}

/** Dia seguinte (RF-02); fora da janela → null. */
export function diaSeguinte(data: DataLocal): DataLocal | null {
  const outro = ehDataLocal(data) ? somarDias(data, 1) : null
  return outro !== null && ehDataLocal(outro) ? outro : null
}

/**
 * Primeiro instante cuja data no fuso é `data` ou depois (ADR 0006 · D2). Busca binária por segundo entre
 * 00:00 "em UTC" − 15 h e + 13 h, que cobre todo deslocamento (−12 h a +14 h) e um salto de 1 h.
 * Supõe que a data local nunca volta para trás, o que vale para as regras de horário de verão conhecidas.
 */
function primeiroInstanteDaData(data: DataLocal, fuso: string): Instante {
  const d = lerData(data)!
  const meiaNoite = Date.UTC(d.ano, d.mes - 1, d.dia)
  let antes = (meiaNoite - 15 * HORA) / SEGUNDO // data local < data
  let depois = (meiaNoite + 13 * HORA) / SEGUNDO // data local >= data
  while (depois - antes > 1) {
    const meio = Math.floor((antes + depois) / 2)
    if (dataNoFuso(meio * SEGUNDO, fuso) >= data) depois = meio
    else antes = meio
  }
  return depois * SEGUNDO
}

/**
 * O dia do estúdio (RN-01): de 00:00 a 24:00 no fuso, com 23, 24 ou 25 h; se a meia-noite não existe, começa no
 * primeiro instante da data (ex.: 01:00). Data fora da janela, data que não existe no fuso ou fuso inválido → null.
 */
export function diaDoEstudio(data: unknown, fuso: unknown): DiaDoEstudio | null {
  if (!ehDataLocal(data) || !ehFuso(fuso)) return null
  const inicio = primeiroInstanteDaData(data, fuso)
  if (dataNoFuso(inicio, fuso) !== data) return null // a data foi pulada inteira no fuso
  const fim = primeiroInstanteDaData(somarDias(data, 1)!, fuso)
  return { data, fuso, inicio, fim }
}

/** O dia do estúdio que contém o instante; fora da janela → null. */
export function diaDoInstante(instante: Instante, fuso: string): DiaDoEstudio | null {
  if (!Number.isFinite(instante) || !ehFuso(fuso)) return null
  return diaDoEstudio(dataNoFuso(instante, fuso), fuso)
}

/** Parte do intervalo dentro do dia (RN-02: o que cruza a meia-noite aparece nos dois dias, cortado na borda). */
export function cortarNoDia(intervalo: Intervalo, dia: Intervalo): Intervalo | null {
  const inicio = Math.max(intervalo.inicio, dia.inicio)
  const fim = Math.min(intervalo.fim, dia.fim)
  return inicio < fim ? { inicio, fim } : null
}

/**
 * Posição da linha do agora (RF-14): minutos inteiros desde o início do dia, contados no tempo real (no dia de
 * 25 h, a hora a mais conta). Agora fora do dia (o dia não é hoje) → null.
 */
export function posicaoDoAgora(dia: Intervalo, agora: Instante): number | null {
  if (!(agora >= dia.inicio && agora < dia.fim)) return null
  return Math.floor((agora - dia.inicio) / MINUTO)
}

/**
 * Instante como ISO 8601 com o deslocamento do fuso (`2026-10-25T01:00:00+01:00`). No dia de 25 h é o
 * deslocamento que diz qual das duas passagens é a hora (ADR 0006 · D15).
 */
export function isoComDeslocamento(instante: Instante, fuso: string): string {
  const p = paredeLocal(instante, fuso)
  const minutos = Math.round(deslocamento(instante, fuso) / MINUTO)
  const sinal = minutos < 0 ? '-' : '+'
  const absoluto = Math.abs(minutos)
  return (
    `${textoDaData(p.ano, p.mes, p.dia)}T${doisDigitos(p.hora)}:${doisDigitos(p.minuto)}:${doisDigitos(p.segundo)}` +
    `${sinal}${doisDigitos(Math.floor(absoluto / 60))}:${doisDigitos(absoluto % 60)}`
  )
}
