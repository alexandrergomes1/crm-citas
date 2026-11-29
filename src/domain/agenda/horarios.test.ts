// Horários do seletor na hora de parede (RN-09, RN-10, RF-15, RF-23; E74; ADR 0006 · D15, D20; CA-01, CA-15, CA-17).
import { describe, expect, it } from 'vitest'
import { diaDoEstudio, lerMomento } from './dia'
import { PASSO_MINUTOS, estaNoPasso, fimSugerido, horariosDoDia, inicioPadrao, opcoesDeFim, opcoesDeInicio } from './horarios'
import type { DiaDoEstudio } from './tipos'

const m = (texto: string) => lerMomento(texto)!
const MINUTO = 60_000

function dia(data: string): DiaDoEstudio {
  const d = diaDoEstudio(data)
  if (!d) throw new Error(`dia ${data} não existe`)
  return d
}
const comum = dia('2026-06-01')
const hora = (rotulo: string) => m(`2026-06-01T${rotulo}:00`)

describe('lista de horários do dia (RN-09; E74)', () => {
  it('passo de 15 min', () => {
    expect(PASSO_MINUTOS).toBe(15)
  })

  it('96 opções de 00:00 a 23:45, mais a borda 24:00', () => {
    const h = horariosDoDia(comum)
    expect(h).toHaveLength(97)
    expect(h[0]).toEqual({ momento: comum.inicio, rotulo: '00:00', texto: '2026-06-01T00:00:00', borda: false })
    expect(h[1]?.rotulo).toBe('00:15')
    expect(h.at(-2)?.rotulo).toBe('23:45')
    expect(h.at(-1)).toEqual({ momento: comum.fim, rotulo: '24:00', texto: '2026-06-02T00:00:00', borda: true })
    expect(h.filter((e) => e.borda)).toHaveLength(1)
  })

  it.each(['2026-03-29', '2026-10-25', '2026-03-08', '2026-11-01', '2026-04-04', '2026-09-06'])(
    'dia de troca de horário (%s): as mesmas 96 opções, cada hora uma vez só, nenhuma faltando (E74)',
    (data) => {
      const r = horariosDoDia(dia(data)).map((h) => h.rotulo)
      expect(r).toEqual(horariosDoDia(comum).map((h) => h.rotulo))
      expect(new Set(r).size).toBe(97)
      for (const h of ['00:00', '01:00', '01:15', '01:45', '02:00', '23:00', '23:45']) expect(r).toContain(h)
    },
  )

  it('rótulos em ordem e todos no passo', () => {
    const h = horariosDoDia(comum)
    expect(h.map((e) => e.rotulo)).toEqual([...h.map((e) => e.rotulo)].sort())
    for (const e of h) {
      expect(estaNoPasso(e.momento, comum)).toBe(true)
      expect(lerMomento(e.texto)).toBe(e.momento)
    }
  })
})

describe('Início e Fim (RF-15)', () => {
  it('Início não oferece a borda 24:00', () => {
    const r = opcoesDeInicio(comum).map((h) => h.rotulo)
    expect(r).toHaveLength(96)
    expect(r.at(-1)).toBe('23:45')
  })

  it('Fim só depois do Início, até 24:00 (E72·1·A)', () => {
    const r = opcoesDeFim(comum, hora('10:00')).map((h) => h.rotulo)
    expect(r[0]).toBe('10:15')
    expect(r.at(-1)).toBe('24:00')
    expect(r).not.toContain('10:00')
  })
})

describe('no passo (RN-09; CA-15)', () => {
  it('aceita o quarto de hora dentro do dia, bordas inclusive', () => {
    expect(estaNoPasso(hora('10:00'), comum)).toBe(true)
    expect(estaNoPasso(comum.inicio, comum)).toBe(true)
    expect(estaNoPasso(comum.fim, comum)).toBe(true)
  })

  it('recusa :07, segundos, milissegundos e fora do dia', () => {
    expect(estaNoPasso(hora('10:07'), comum)).toBe(false)
    expect(estaNoPasso(hora('10:00') + 30_000, comum)).toBe(false)
    expect(estaNoPasso(hora('10:00') + 1, comum)).toBe(false)
    expect(estaNoPasso(comum.inicio - 15 * MINUTO, comum)).toBe(false)
    expect(estaNoPasso(comum.fim + 15 * MINUTO, comum)).toBe(false)
    expect(estaNoPasso(Number.NaN, comum)).toBe(false)
  })

  it('01:00 a 01:45 de um dia de troca de horário estão no passo como qualquer outra hora (E74)', () => {
    const troca = dia('2026-10-25')
    for (const h of ['01:00', '01:15', '01:30', '01:45']) expect(estaNoPasso(m(`2026-10-25T${h}:00`), troca)).toBe(true)
  })
})

describe('Fim sugerido (RN-10; E74: Início + 1 h na hora de parede, sem exceção)', () => {
  it('novo bloqueio: Início + 1 h', () => {
    expect(fimSugerido(hora('10:00'), null, comum)).toBe(hora('11:00'))
  })

  it('no dia de troca de horário também: 01:15 → 02:15', () => {
    expect(fimSugerido(m('2026-10-25T01:15:00'), null, dia('2026-10-25'))).toBe(m('2026-10-25T02:15:00'))
    expect(fimSugerido(m('2026-03-29T00:30:00'), null, dia('2026-03-29'))).toBe(m('2026-03-29T01:30:00'))
  })

  it('Fim que ainda está depois do Início fica; Início que passa do Fim leva o Fim junto', () => {
    expect(fimSugerido(hora('10:00'), hora('12:00'), comum)).toBe(hora('12:00'))
    expect(fimSugerido(hora('12:00'), hora('12:00'), comum)).toBe(hora('13:00'))
    expect(fimSugerido(hora('12:30'), hora('12:00'), comum)).toBe(hora('13:30'))
  })

  it('para no fim do dia, 24:00', () => {
    expect(fimSugerido(hora('23:15'), null, comum)).toBe(comum.fim)
    expect(fimSugerido(hora('23:45'), null, comum)).toBe(comum.fim)
  })

  it('sempre um horário da lista, depois do Início', () => {
    for (const h of opcoesDeInicio(comum)) {
      const fim = fimSugerido(h.momento, null, comum)
      expect(horariosDoDia(comum).some((e) => e.momento === fim)).toBe(true)
      expect(fim).toBeGreaterThan(h.momento)
    }
  })
})

describe('Início padrão sem hora tocada (RF-23; ADR 0006 · D20)', () => {
  it('hoje: o próximo quarto de hora depois de agora, estrito', () => {
    expect(inicioPadrao(comum, hora('10:07'))).toEqual({ inicio: hora('10:15'), fim: hora('11:15') })
    expect(inicioPadrao(comum, hora('10:00')).inicio).toBe(hora('10:15'))
    expect(inicioPadrao(comum, hora('10:00') + 30_000).inicio).toBe(hora('10:15'))
  })

  it('hoje depois das 23:45: Início 23:45 e Fim 24:00, na mesma Data', () => {
    expect(inicioPadrao(comum, hora('23:50'))).toEqual({ inicio: hora('23:45'), fim: comum.fim })
    expect(inicioPadrao(comum, hora('23:45'))).toEqual({ inicio: hora('23:45'), fim: comum.fim })
  })

  it('outro dia: 08:00, com Fim 09:00', () => {
    expect(inicioPadrao(comum, m('2026-05-31T10:07:00'))).toEqual({ inicio: hora('08:00'), fim: hora('09:00') })
    expect(inicioPadrao(comum, m('2026-06-02T10:07:00')).inicio).toBe(hora('08:00'))
  })

  it('nunca fora da lista, nunca no dia seguinte', () => {
    for (let agora = comum.inicio - 60 * MINUTO; agora <= comum.fim + 60 * MINUTO; agora += 7 * MINUTO) {
      const { inicio, fim } = inicioPadrao(comum, agora)
      expect(opcoesDeInicio(comum).some((h) => h.momento === inicio)).toBe(true)
      expect(fim).toBeGreaterThan(inicio)
      expect(fim).toBeLessThanOrEqual(comum.fim)
    }
  })
})
