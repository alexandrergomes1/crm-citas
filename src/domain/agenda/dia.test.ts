// Dia do estúdio na hora de parede (RN-01, RN-02, RF-01, RF-02, RF-14; E74; ADR 0006 · D2, D15; CA-01).
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  JANELA_PRIMEIRO_DIA,
  JANELA_ULTIMO_DIA,
  agoraNoFuso,
  cortarNoDia,
  dataDoMomento,
  diaAnterior,
  diaDoEstudio,
  diaDoMomento,
  diaSeguinte,
  ehDataLocal,
  ehFuso,
  hojeNoFuso,
  lerMomento,
  posicaoDoAgora,
  rotuloNoDia,
  textoDoMomento,
} from './dia'
import type { DiaDoEstudio } from './tipos'

/** Momento local a partir do texto sem fuso. */
const m = (texto: string) => lerMomento(texto)!
/** Instante UTC real (ms) de `AAAA-MM-DDTHH:MM:SS[.mmm]Z`, só com Date.UTC (sem ler texto de data pelo motor). */
function z(iso: string): number {
  const p = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{3}))?Z$/.exec(iso)
  if (!p) throw new Error(`instante fora da forma: ${iso}`)
  const n = p.slice(1).map((v) => Number(v ?? 0))
  return Date.UTC(n[0]!, n[1]! - 1, n[2]!, n[3]!, n[4]!, n[5]!, n[6]!)
}
const HORA = 3_600_000

function dia(data: string): DiaDoEstudio {
  const d = diaDoEstudio(data)
  if (!d) throw new Error(`dia ${data} não existe`)
  return d
}

describe('data local e janela (ADR 0006 · D15)', () => {
  it('janela de 2000-01-01 a 2099-12-31', () => {
    expect([JANELA_PRIMEIRO_DIA, JANELA_ULTIMO_DIA]).toEqual(['2000-01-01', '2099-12-31'])
  })

  it.each(['2000-01-01', '2026-10-25', '2028-02-29', '2099-12-31'])('%s é data da janela', (data) => {
    expect(ehDataLocal(data)).toBe(true)
  })

  it.each(['1999-12-31', '2100-01-01', '2026-02-29', '2026-13-01', '2026-00-10', '2026-04-31', '2026-1-5', '2026-01-05T00:00', ' 2026-01-05', '', null, 20260105])(
    '%s não é data da janela',
    (data) => {
      expect(ehDataLocal(data)).toBe(false)
      expect(diaDoEstudio(data)).toBeNull()
    },
  )

  it('fuso: nome que o Intl conhece', () => {
    expect(ehFuso('Europe/Lisbon')).toBe(true)
    for (const fora of ['Marte/Base', '', null, 42]) expect(ehFuso(fora)).toBe(false)
  })
})

describe('todo dia tem 24 h, de 00:00 a 24:00 (RN-01; E74)', () => {
  it('dia comum', () => {
    const d = dia('2026-06-01')
    expect(d).toEqual({ data: '2026-06-01', inicio: m('2026-06-01T00:00:00'), fim: m('2026-06-02T00:00:00') })
  })

  it.each(['2026-03-29', '2026-10-25', '2026-03-08', '2026-11-01', '2026-04-04', '2026-09-06', '2018-11-04'])(
    'dia de troca de horário em algum fuso (%s): também 24 h, começando às 00:00',
    (data) => {
      const d = dia(data)
      expect(d.fim - d.inicio).toBe(24 * HORA)
      expect(textoDoMomento(d.inicio)).toBe(`${data}T00:00:00`)
    },
  )

  it('um dia emenda no outro, o ano inteiro', () => {
    let data = '2026-01-01'
    let anterior: DiaDoEstudio | null = null
    let dias = 0
    while (data.startsWith('2026')) {
      const d = dia(data)
      if (anterior) expect(anterior.fim).toBe(d.inicio)
      anterior = d
      dias++
      data = diaSeguinte(data)!
    }
    expect(dias).toBe(365)
  })

  it('dia do momento: 24:00 já é do dia seguinte', () => {
    expect(diaDoMomento(m('2026-10-25T23:59:59'))?.data).toBe('2026-10-25')
    expect(diaDoMomento(dia('2026-10-25').fim)?.data).toBe('2026-10-26')
    expect(diaDoMomento(m('2099-12-31T23:45:00'))?.data).toBe('2099-12-31')
    expect(diaDoMomento(dia('2099-12-31').fim)).toBeNull()
    expect(diaDoMomento(Number.NaN)).toBeNull()
  })
})

describe('hoje e agora no fuso do estúdio (RF-01, RF-14; E74: o fuso só serve para isto)', () => {
  it('hoje no fuso do estúdio, não no do aparelho', () => {
    const agora = z('2026-10-25T23:30:00Z')
    expect(hojeNoFuso(agora, 'Europe/Lisbon')).toBe('2026-10-25')
    expect(hojeNoFuso(agora, 'Asia/Tokyo')).toBe('2026-10-26')
    expect(hojeNoFuso(agora, 'America/Sao_Paulo')).toBe('2026-10-25')
  })

  it('agora = a hora de parede que o relógio do fuso mostra, até o segundo', () => {
    expect(agoraNoFuso(z('2026-06-01T09:07:30.900Z'), 'Europe/Lisbon')).toBe(m('2026-06-01T10:07:30'))
    expect(agoraNoFuso(z('2026-06-01T12:00:00Z'), 'Asia/Kathmandu')).toBe(m('2026-06-01T17:45:00'))
  })

  it('na troca de horário, o agora segue o relógio de parede (antes e depois da troca)', () => {
    expect(agoraNoFuso(z('2026-03-29T00:59:00Z'), 'Europe/Lisbon')).toBe(m('2026-03-29T00:59:00'))
    expect(agoraNoFuso(z('2026-03-29T01:00:00Z'), 'Europe/Lisbon')).toBe(m('2026-03-29T02:00:00'))
    expect(agoraNoFuso(z('2026-10-25T01:30:00Z'), 'Europe/Lisbon')).toBe(m('2026-10-25T01:30:00'))
  })
})

describe('dia anterior e seguinte (RF-02)', () => {
  it('pelo calendário, dentro da janela', () => {
    expect(diaAnterior('2026-03-01')).toBe('2026-02-28')
    expect(diaSeguinte('2028-02-28')).toBe('2028-02-29')
    expect(diaSeguinte('2026-12-31')).toBe('2027-01-01')
    expect(diaAnterior('2000-01-01')).toBeNull()
    expect(diaSeguinte('2099-12-31')).toBeNull()
    expect(diaSeguinte('2026-02-30')).toBeNull()
  })
})

describe('item que cruza a meia-noite (RN-02)', () => {
  const ontem = dia('2026-06-01')
  const hoje = dia('2026-06-02')
  const item = { inicio: m('2026-06-01T23:00:00'), fim: m('2026-06-02T01:30:00') }

  it('aparece nos dois dias, cortado na borda', () => {
    expect(cortarNoDia(item, ontem)).toEqual({ inicio: item.inicio, fim: ontem.fim })
    expect(cortarNoDia(item, hoje)).toEqual({ inicio: hoje.inicio, fim: item.fim })
  })

  it('dentro do dia não muda; fora, ou só encostando na borda, não aparece', () => {
    const dentro = { inicio: m('2026-06-02T09:00:00'), fim: m('2026-06-02T10:00:00') }
    expect(cortarNoDia(dentro, hoje)).toEqual(dentro)
    expect(cortarNoDia({ inicio: m('2026-06-01T22:00:00'), fim: hoje.inicio }, hoje)).toBeNull()
    expect(cortarNoDia({ inicio: hoje.fim, fim: hoje.fim + HORA }, hoje)).toBeNull()
  })
})

describe('posição do agora (RF-14)', () => {
  const d = dia('2026-10-25')

  it('minutos inteiros desde 00:00', () => {
    expect(posicaoDoAgora(d, d.inicio)).toBe(0)
    expect(posicaoDoAgora(d, m('2026-10-25T02:30:59'))).toBe(150)
    expect(posicaoDoAgora(d, d.fim - 1)).toBe(24 * 60 - 1)
  })

  it('fora do dia (outro dia): sem linha', () => {
    expect(posicaoDoAgora(d, d.inicio - 1)).toBeNull()
    expect(posicaoDoAgora(d, d.fim)).toBeNull()
  })
})

describe('texto do momento, sem fuso (E74)', () => {
  it('vai e volta igual', () => {
    for (const t of ['2026-10-25T01:00:00', '2000-01-01T00:00:00', '2099-12-31T23:45:00']) {
      expect(textoDoMomento(m(t))).toBe(t)
    }
    expect(dataDoMomento(m('2026-10-25T01:00:00'))).toBe('2026-10-25')
  })

  it.each([
    '2026-10-25T01:00:00Z',
    '2026-10-25T01:00:00+01:00',
    '2026-10-25T01:00',
    '2026-10-25T24:00:00',
    '2026-10-25T10:60:00',
    '2026-10-25 10:00:00',
    '2026-02-30T10:00:00',
    '2100-01-01T00:00:00',
    '',
    null,
  ])('%s → recusado', (texto) => {
    expect(lerMomento(texto)).toBeNull()
  })

  it('rótulo HH:MM no dia, com a borda 24:00', () => {
    const d = dia('2026-06-01')
    expect(rotuloNoDia(m('2026-06-01T09:45:00'), d)).toBe('09:45')
    expect(rotuloNoDia(d.fim, d)).toBe('24:00')
  })
})

describe('sem data lida pelo fuso da máquina (ressalva do Revisor de código, E74)', () => {
  // Proibido em src/domain/agenda: construir data a partir de texto, ler texto de data pelo motor e os métodos que usam
  // o fuso da máquina. Só inteiros, texto, Date.UTC e getUTC*.
  const PROIBIDOS: [RegExp, string][] = [
    [/new Date\(\s*['"`]/, 'Date construída de texto'],
    [/\bDate\.parse\(/, 'leitura de texto de data pelo motor'],
    [/\.(get|set)(FullYear|Month|Date|Day|Hours|Minutes|Seconds|Milliseconds|TimezoneOffset|Year)\(/, 'método no fuso da máquina'],
    [/\.toLocale(String|DateString|TimeString)\(/, 'texto no fuso da máquina'],
  ]
  const pasta = import.meta.dirname
  const arquivos = readdirSync(pasta).filter((nome) => nome.endsWith('.ts'))

  it('a pasta tem os arquivos da Agenda', () => {
    expect(arquivos).toEqual(expect.arrayContaining(['dia.ts', 'horarios.ts', 'bloqueio.ts', 'grade.ts', 'acesso.ts', 'tipos.ts']))
  })

  it.each(arquivos)('%s não usa data no fuso da máquina', (nome) => {
    const achados: string[] = []
    readFileSync(join(pasta, nome), 'utf8')
      .split('\n')
      .forEach((linha, i) => {
        for (const [padrao, motivo] of PROIBIDOS) if (padrao.test(linha)) achados.push(`${nome}:${i + 1} ${motivo}`)
      })
    expect(achados).toEqual([])
  })
})
