// Dia do estúdio (RN-01, RN-02, RF-01, RF-02, RF-14; ADR 0006 · D2, D15; plan.md §5.2; CA-01).
import { describe, expect, it } from 'vitest'
import {
  JANELA_PRIMEIRO_DIA,
  JANELA_ULTIMO_DIA,
  cortarNoDia,
  dataNoFuso,
  diaAnterior,
  diaDoEstudio,
  diaDoInstante,
  diaSeguinte,
  ehDataLocal,
  ehFuso,
  hojeNoFuso,
  isoComDeslocamento,
  posicaoDoAgora,
} from './dia'
import type { DiaDoEstudio } from './tipos'

const z = (iso: string) => Date.parse(iso)
const HORA = 3_600_000
const horas = (dia: DiaDoEstudio) => (dia.fim - dia.inicio) / HORA

function dia(data: string, fuso: string): DiaDoEstudio {
  const d = diaDoEstudio(data, fuso)
  if (!d) throw new Error(`dia ${data} ${fuso} não existe`)
  return d
}

describe('data local e janela (ADR 0006 · D15)', () => {
  it('janela de 2000-01-01 a 2099-12-31', () => {
    expect([JANELA_PRIMEIRO_DIA, JANELA_ULTIMO_DIA]).toEqual(['2000-01-01', '2099-12-31'])
  })

  it.each(['2000-01-01', '2026-10-25', '2028-02-29', '2099-12-31'])('%s é data da janela', (data) => {
    expect(ehDataLocal(data)).toBe(true)
  })

  it.each([
    '1999-12-31',
    '2100-01-01',
    '2026-02-29',
    '2026-13-01',
    '2026-00-10',
    '2026-04-31',
    '2026-1-5',
    '2026-01-05T00:00',
    ' 2026-01-05',
    '',
    null,
    20260105,
  ])('%s não é data da janela', (data) => {
    expect(ehDataLocal(data)).toBe(false)
  })

  it('fuso: nome que o Intl conhece', () => {
    expect(ehFuso('Europe/Lisbon')).toBe(true)
    expect(ehFuso('America/Sao_Paulo')).toBe(true)
    for (const fora of ['Marte/Base', '', null, 42]) expect(ehFuso(fora)).toBe(false)
  })

  it('fora da janela, data inválida ou fuso inválido: sem dia', () => {
    expect(diaDoEstudio('1999-12-31', 'Europe/Lisbon')).toBeNull()
    expect(diaDoEstudio('2100-01-01', 'Europe/Lisbon')).toBeNull()
    expect(diaDoEstudio('2026-02-30', 'Europe/Lisbon')).toBeNull()
    expect(diaDoEstudio('2026-10-25', 'Marte/Base')).toBeNull()
  })
})

describe('limites do dia no fuso (RN-01)', () => {
  it('dia de 24 h', () => {
    const d = dia('2026-06-01', 'Europe/Lisbon')
    expect(d).toEqual({ data: '2026-06-01', fuso: 'Europe/Lisbon', inicio: z('2026-05-31T23:00:00Z'), fim: z('2026-06-01T23:00:00Z') })
    expect(horas(d)).toBe(24)
  })

  it('Lisboa, 29/03/2026: dia de 23 h', () => {
    const d = dia('2026-03-29', 'Europe/Lisbon')
    expect([d.inicio, d.fim]).toEqual([z('2026-03-29T00:00:00Z'), z('2026-03-29T23:00:00Z')])
    expect(horas(d)).toBe(23)
  })

  it('Lisboa, 25/10/2026: dia de 25 h', () => {
    const d = dia('2026-10-25', 'Europe/Lisbon')
    expect([d.inicio, d.fim]).toEqual([z('2026-10-24T23:00:00Z'), z('2026-10-26T00:00:00Z')])
    expect(horas(d)).toBe(25)
  })

  it('Nova Iorque: 08/03/2026 com 23 h e 01/11/2026 com 25 h', () => {
    const curto = dia('2026-03-08', 'America/New_York')
    expect([curto.inicio, curto.fim]).toEqual([z('2026-03-08T05:00:00Z'), z('2026-03-09T04:00:00Z')])
    const longo = dia('2026-11-01', 'America/New_York')
    expect([longo.inicio, longo.fim]).toEqual([z('2026-11-01T04:00:00Z'), z('2026-11-02T05:00:00Z')])
    expect([horas(curto), horas(longo)]).toEqual([23, 25])
  })

  it('meia-noite que não existe (Santiago, 06/09/2026): o dia começa às 01:00, o primeiro instante da data', () => {
    const d = dia('2026-09-06', 'America/Santiago')
    expect(d.inicio).toBe(z('2026-09-06T04:00:00Z'))
    expect(isoComDeslocamento(d.inicio, 'America/Santiago')).toBe('2026-09-06T01:00:00-03:00')
    expect(d.fim).toBe(z('2026-09-07T03:00:00Z'))
    expect(horas(d)).toBe(23)
    expect(dataNoFuso(d.inicio - 1, 'America/Santiago')).toBe('2026-09-05')
  })

  it('meia-noite que não existe (São Paulo, 04/11/2018)', () => {
    const d = dia('2018-11-04', 'America/Sao_Paulo')
    expect([d.inicio, d.fim]).toEqual([z('2018-11-04T03:00:00Z'), z('2018-11-05T02:00:00Z')])
    expect(horas(d)).toBe(23)
  })

  it('Santiago, 04/04/2026: dia de 25 h que repete as 23 h no fim', () => {
    const d = dia('2026-04-04', 'America/Santiago')
    expect([d.inicio, d.fim]).toEqual([z('2026-04-04T03:00:00Z'), z('2026-04-05T04:00:00Z')])
    expect(horas(d)).toBe(25)
  })

  it.each([
    ['Europe/Lisbon', 2026],
    ['America/New_York', 2026],
    ['America/Santiago', 2026],
    ['America/Sao_Paulo', 2018],
    ['Asia/Kathmandu', 2026],
    ['Australia/Lord_Howe', 2026],
  ])('%s, todos os dias de %i: um dia emenda no outro, entre 23 e 25 h', (fuso, ano) => {
    let data = `${ano}-01-01`
    let anterior: DiaDoEstudio | null = null
    while (data.startsWith(String(ano))) {
      const d = dia(data, fuso)
      expect(horas(d)).toBeGreaterThanOrEqual(23)
      expect(horas(d)).toBeLessThanOrEqual(25)
      expect(dataNoFuso(d.inicio, fuso)).toBe(data)
      expect(dataNoFuso(d.fim - 1, fuso)).toBe(data)
      expect(dataNoFuso(d.inicio - 1, fuso)).not.toBe(data)
      if (anterior) expect(anterior.fim).toBe(d.inicio)
      anterior = d
      data = diaSeguinte(data)!
    }
  })

  it('o último dia da janela termina no primeiro instante de 2100-01-01', () => {
    expect(dia('2099-12-31', 'UTC').fim).toBe(z('2100-01-01T00:00:00Z'))
  })
})

describe('hoje, dia anterior e seguinte (RF-01, RF-02)', () => {
  it('hoje no fuso do estúdio, não no do aparelho', () => {
    const agora = z('2026-10-25T23:30:00Z')
    expect(hojeNoFuso(agora, 'Europe/Lisbon')).toBe('2026-10-25')
    expect(hojeNoFuso(agora, 'Asia/Tokyo')).toBe('2026-10-26')
    expect(hojeNoFuso(agora, 'America/Sao_Paulo')).toBe('2026-10-25')
  })

  it('dia do instante', () => {
    expect(diaDoInstante(z('2026-10-25T00:30:00Z'), 'Europe/Lisbon')?.data).toBe('2026-10-25')
    expect(diaDoInstante(z('2026-10-24T22:59:59Z'), 'Europe/Lisbon')?.data).toBe('2026-10-24')
    expect(diaDoInstante(z('2100-01-01T00:00:00Z'), 'UTC')).toBeNull()
    expect(diaDoInstante(Number.NaN, 'UTC')).toBeNull()
  })

  it('anterior e seguinte pelo calendário, dentro da janela', () => {
    expect(diaAnterior('2026-03-01')).toBe('2026-02-28')
    expect(diaSeguinte('2028-02-28')).toBe('2028-02-29')
    expect(diaSeguinte('2026-12-31')).toBe('2027-01-01')
    expect(diaAnterior('2000-01-01')).toBeNull()
    expect(diaSeguinte('2099-12-31')).toBeNull()
    expect(diaSeguinte('2026-02-30')).toBeNull()
  })
})

describe('item que cruza a meia-noite (RN-02)', () => {
  const ontem = dia('2026-06-01', 'Europe/Lisbon')
  const hoje = dia('2026-06-02', 'Europe/Lisbon')
  const item = { inicio: z('2026-06-01T22:00:00Z'), fim: z('2026-06-02T00:30:00Z') } // 23:00 a 01:30

  it('aparece nos dois dias, cortado na borda', () => {
    expect(cortarNoDia(item, ontem)).toEqual({ inicio: item.inicio, fim: ontem.fim })
    expect(cortarNoDia(item, hoje)).toEqual({ inicio: hoje.inicio, fim: item.fim })
  })

  it('dentro do dia não muda; fora, ou só encostando na borda, não aparece', () => {
    const dentro = { inicio: z('2026-06-02T09:00:00Z'), fim: z('2026-06-02T10:00:00Z') }
    expect(cortarNoDia(dentro, hoje)).toEqual(dentro)
    expect(cortarNoDia({ inicio: z('2026-06-01T21:00:00Z'), fim: hoje.inicio }, hoje)).toBeNull()
    expect(cortarNoDia({ inicio: hoje.fim, fim: hoje.fim + HORA }, hoje)).toBeNull()
  })
})

describe('posição do agora (RF-14)', () => {
  const lisboa25 = dia('2026-10-25', 'Europe/Lisbon')

  it('minutos desde o início do dia, inteiros, contando a hora a mais do dia de 25 h', () => {
    expect(posicaoDoAgora(lisboa25, lisboa25.inicio)).toBe(0)
    expect(posicaoDoAgora(lisboa25, z('2026-10-25T01:30:59Z'))).toBe(150)
    expect(posicaoDoAgora(lisboa25, lisboa25.fim - 1)).toBe(25 * 60 - 1)
  })

  it('fora do dia (outro dia): sem linha', () => {
    expect(posicaoDoAgora(lisboa25, lisboa25.inicio - 1)).toBeNull()
    expect(posicaoDoAgora(lisboa25, lisboa25.fim)).toBeNull()
  })
})

describe('instante ISO com o deslocamento (ADR 0006 · D15)', () => {
  it('cada passagem do dia de 25 h tem o seu deslocamento', () => {
    expect(isoComDeslocamento(z('2026-10-25T00:00:00Z'), 'Europe/Lisbon')).toBe('2026-10-25T01:00:00+01:00')
    expect(isoComDeslocamento(z('2026-10-25T01:00:00Z'), 'Europe/Lisbon')).toBe('2026-10-25T01:00:00+00:00')
    expect(isoComDeslocamento(z('2026-11-01T05:00:00Z'), 'America/New_York')).toBe('2026-11-01T01:00:00-04:00')
    expect(isoComDeslocamento(z('2026-06-01T12:00:00Z'), 'Asia/Kathmandu')).toBe('2026-06-01T17:45:00+05:45')
  })

  it('o ISO volta ao mesmo instante', () => {
    for (const iso of ['2026-10-25T00:00:00Z', '2026-10-25T01:00:00Z', '2026-04-05T03:00:00Z']) {
      for (const fuso of ['Europe/Lisbon', 'America/Santiago', 'Asia/Kathmandu']) {
        expect(Date.parse(isoComDeslocamento(z(iso), fuso))).toBe(z(iso))
      }
    }
  })
})
