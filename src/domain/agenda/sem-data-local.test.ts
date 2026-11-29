// Nenhuma data lida pelo fuso da máquina em src/domain/agenda (E74; ADR 0006 · D2; plan.md §5.2).
// A agenda trabalha na hora de parede do estúdio (MomentoLocal): só inteiros, texto, Date.UTC, getUTC* e
// new Date(número). Este teste lê os .ts da pasta, menos os de teste, e falha se achar um padrão proibido.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const NOMES = 'FullYear|Month|Date|Day|Hours|Minutes|Seconds|Milliseconds|TimezoneOffset|Year'

/** Padrões proibidos, com o motivo. As expressões não casam com o próprio texto delas. */
const PROIBIDOS: readonly (readonly [RegExp, string])[] = [
  [new RegExp(`\\.(get|set)(${NOMES})\\(`), 'método no fuso da máquina (get/set sem UTC)'],
  [/\.toLocale[A-Za-z]*\(/, 'texto no fuso da máquina (toLocale…)'],
  [/\bDate\.parse\(/, 'leitura de texto de data pelo motor'],
  [/new Date\(\s*(['"`]|[A-Za-z_$][\w$]*\s*\+\s*['"`])/, 'Date construída de texto'],
]

/** Achados numa fonte: `linha motivo`. */
function achar(texto: string): string[] {
  const achados: string[] = []
  texto.split('\n').forEach((linha, i) => {
    for (const [padrao, motivo] of PROIBIDOS) if (padrao.test(linha)) achados.push(`${i + 1} ${motivo}`)
  })
  return achados
}

const pasta = import.meta.dirname
const fontes = readdirSync(pasta).filter((nome) => nome.endsWith('.ts') && !nome.endsWith('.test.ts'))

describe('sem data no fuso da máquina (E74; ADR 0006 · D2)', () => {
  it('lê as fontes da Agenda, sem os testes', () => {
    expect(fontes).toEqual(expect.arrayContaining(['dia.ts', 'horarios.ts', 'bloqueio.ts', 'grade.ts', 'acesso.ts', 'tipos.ts']))
    expect(fontes.some((nome) => nome.endsWith('.test.ts'))).toBe(false)
  })

  it.each(fontes)('%s não tem padrão proibido', (nome) => {
    expect(achar(readFileSync(join(pasta, nome), 'utf8')).map((a) => `${nome}:${a}`)).toEqual([])
  })

  it.each([
    'd.getHours()',
    'd.getDate()',
    'd.getMonth()',
    'd.getFullYear()',
    'd.getDay()',
    'd.getMinutes()',
    'd.setHours(1)',
    'd.setDate(1)',
    'd.setMonth(1)',
    'd.setFullYear(1)',
    'd.setMinutes(1)',
    'd.getSeconds()',
    'd.getMilliseconds()',
    'd.getTimezoneOffset()',
    'd.getYear()',
    'd.setSeconds(1)',
    'd.setMilliseconds(1)',
    'd.setYear(1)',
    'd.toLocaleString()',
    'd.toLocaleDateString()',
    'd.toLocaleTimeString()',
    'Date.parse(texto)',
    "new Date('2026-10-25T01:00')",
    'new Date("2026-10-25")',
    'new Date(`${data}T00:00`)',
    "new Date(data + 'T00:00')",
  ])('pega %s', (linha) => {
    expect(achar(linha)).not.toEqual([])
  })

  it.each(['new Date(momento)', 'new Date(Date.UTC(2026, 9, 25))', 'd.getUTCHours()', 'd.getUTCDate()', 'd.getUTCSeconds()', 'd.getUTCMilliseconds()', 'd.getUTCFullYear()', 'Date.UTC(2026, 0, 1)'])(
    'deixa %s',
    (linha) => {
      expect(achar(linha)).toEqual([])
    },
  )
})
