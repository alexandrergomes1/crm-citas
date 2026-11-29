// Bloqueio: validação e conflito (RN-03, RN-04, RN-09; plan.md §5.2; CA-01, CA-15).
import { describe, expect, it } from 'vitest'
import { MOTIVO_MAXIMO, conflitos, normalizarMotivo, validarBloqueio } from './bloqueio'
import { diaDoEstudio, lerMomento } from './dia'
import type { ItemDaGrade, StatusDoAgendamento } from './tipos'

const h = (hora: string) => lerMomento(`2026-06-01T${hora}:00`)!
const dia = diaDoEstudio('2026-06-01')!
const ANA = 'ana'
const BIA = 'bia'

const bloqueio = (id: string, inicio: string, fim: string, profissionalId = ANA): ItemDaGrade => ({
  tipo: 'bloqueio',
  id,
  profissionalId,
  inicio: h(inicio),
  fim: h(fim),
  motivo: null,
})
const agendamento = (id: string, inicio: string, fim: string, status: StatusDoAgendamento): ItemDaGrade => ({
  tipo: 'agendamento',
  id,
  profissionalId: ANA,
  inicio: h(inicio),
  fim: h(fim),
  status,
})

describe('validar (RN-03, RN-09)', () => {
  it('bloqueio certo: sem problema', () => {
    expect(validarBloqueio({ inicio: h('10:00'), fim: h('11:00'), motivo: 'Almoço' }, dia)).toEqual([])
    expect(validarBloqueio({ inicio: h('23:45'), fim: dia.fim, motivo: null }, dia)).toEqual([])
    expect(validarBloqueio({ inicio: dia.inicio, fim: dia.fim, motivo: null }, dia)).toEqual([])
  })

  it('fim antes do início, ou igual', () => {
    expect(validarBloqueio({ inicio: h('11:00'), fim: h('10:00'), motivo: null }, dia)).toContain('fim_antes_do_inicio')
    expect(validarBloqueio({ inicio: h('10:00'), fim: h('10:00'), motivo: null }, dia)).toContain('fim_antes_do_inicio')
  })

  it('menos de 5 min (só possível fora do passo)', () => {
    const problemas = validarBloqueio({ inicio: h('10:00'), fim: h('10:00') + 4 * 60_000, motivo: null }, dia)
    expect(problemas).toEqual(expect.arrayContaining(['curto_demais', 'fora_do_passo']))
  })

  it('fora do passo de 15 min: :07, segundos', () => {
    expect(validarBloqueio({ inicio: h('10:07'), fim: h('11:00'), motivo: null }, dia)).toEqual(['fora_do_passo'])
    expect(validarBloqueio({ inicio: h('10:00'), fim: h('11:00') + 1000, motivo: null }, dia)).toEqual(['fora_do_passo'])
  })

  it('fora do dia: começa antes de 00:00 ou termina depois de 24:00', () => {
    expect(validarBloqueio({ inicio: h('23:00'), fim: dia.fim + 15 * 60_000, motivo: null }, dia)).toContain('fora_do_dia')
    expect(validarBloqueio({ inicio: dia.inicio - 15 * 60_000, fim: h('01:00'), motivo: null }, dia)).toContain('fora_do_dia')
  })

  it('motivo até 200 caracteres (contados por caractere, não por unidade de UTF-16)', () => {
    expect(MOTIVO_MAXIMO).toBe(200)
    const ok = { inicio: h('10:00'), fim: h('11:00') }
    expect(validarBloqueio({ ...ok, motivo: 'a'.repeat(200) }, dia)).toEqual([])
    expect(validarBloqueio({ ...ok, motivo: '😀'.repeat(200) }, dia)).toEqual([])
    expect(validarBloqueio({ ...ok, motivo: 'a'.repeat(201) }, dia)).toEqual(['motivo_longo'])
  })

  it('momento que não é número inteiro: fora do passo', () => {
    expect(validarBloqueio({ inicio: Number.NaN, fim: h('11:00'), motivo: null }, dia)).toContain('fora_do_passo')
  })
})

describe('motivo opcional (RN-03)', () => {
  it('sem espaço nas pontas; vazio vira sem motivo', () => {
    expect(normalizarMotivo('  Almoço ')).toBe('Almoço')
    expect(normalizarMotivo('   ')).toBeNull()
    expect(normalizarMotivo('')).toBeNull()
    expect(normalizarMotivo(null)).toBeNull()
    expect(normalizarMotivo(undefined)).toBeNull()
  })
})

describe('conflito (RN-04)', () => {
  const novo = { profissionalId: ANA, inicio: h('10:00'), fim: h('11:00') }

  it('cruzar outro bloqueio da mesma profissional é conflito', () => {
    const outro = bloqueio('b1', '10:30', '11:30')
    expect(conflitos(novo, [outro])).toEqual([outro])
    const dentro = bloqueio('b2', '10:15', '10:45')
    expect(conflitos(novo, [dentro])).toEqual([dentro])
    const porFora = bloqueio('b3', '09:00', '12:00')
    expect(conflitos(novo, [porFora])).toEqual([porFora])
  })

  it('encostar não é conflito', () => {
    expect(conflitos(novo, [bloqueio('b1', '09:00', '10:00'), bloqueio('b2', '11:00', '12:00')])).toEqual([])
  })

  it('outra profissional não conta', () => {
    expect(conflitos(novo, [bloqueio('b1', '10:00', '11:00', BIA)])).toEqual([])
  })

  it('agendamento ativo é conflito; Cancelado e Ausência não', () => {
    const ativos = (['reservado', 'confirmado', 'chegou', 'iniciado', 'concluido'] as const).map((s, i) =>
      agendamento(`a${i}`, '10:30', '11:30', s),
    )
    expect(conflitos(novo, ativos)).toEqual(ativos)
    expect(conflitos(novo, [agendamento('c', '10:00', '11:00', 'cancelado'), agendamento('x', '10:00', '11:00', 'ausencia')])).toEqual([])
  })

  it('ao alterar, o próprio bloqueio não conta', () => {
    const proprio = bloqueio('b1', '10:00', '11:00')
    expect(conflitos({ ...novo, id: 'b1', fim: h('11:30') }, [proprio])).toEqual([])
    expect(conflitos({ ...novo, id: 'b9' }, [proprio])).toEqual([proprio])
  })

  it('um agendamento com o mesmo id de um bloqueio não é "o próprio"', () => {
    const ag = agendamento('b1', '10:00', '11:00', 'confirmado')
    expect(conflitos({ ...novo, id: 'b1' }, [ag])).toEqual([ag])
  })
})
