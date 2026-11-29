// Bloqueio de horário único: validação e conflito (RN-03, RN-04, RN-09; plan.md §5.2). TypeScript puro
// (ARCHITECTURE.md §3). Tempo na hora de parede do estúdio (E74). Quem decide quem pode gravar é acesso.ts.
import { estaNoPasso } from './horarios'
import type { DiaDoEstudio, Intervalo, ItemDaGrade, MomentoLocal } from './tipos'

/** Motivo opcional, até 200 caracteres (RN-03). */
export const MOTIVO_MAXIMO = 200
/** Duração mínima (RN-03). Com o passo de 15 min, só falha com momento fora do passo. */
export const DURACAO_MINIMA_MINUTOS = 5

export type ProblemaDoBloqueio = 'fim_antes_do_inicio' | 'curto_demais' | 'fora_do_dia' | 'fora_do_passo' | 'motivo_longo'

/** O que o bloqueio é, para validar. `dia` é o dia do Início (o servidor o acha por `diaDoMomento`). */
export type DadosDoBloqueio = {
  readonly inicio: MomentoLocal
  readonly fim: MomentoLocal
  readonly motivo: string | null
}

/** Motivo sem espaço nas pontas; vazio = sem motivo. */
export function normalizarMotivo(motivo: string | null | undefined): string | null {
  const limpo = (motivo ?? '').trim()
  return limpo === '' ? null : limpo
}

/** Tamanho em caracteres (pontos de código), como o `char_length` do Postgres. */
const caracteres = (texto: string) => [...texto].length

/**
 * Problemas do bloqueio, vazio = em ordem (RN-03, RN-09): fim depois do início; ao menos 5 min; início e fim no
 * mesmo dia (de 00:00 a 24:00 do `dia`); os dois no passo de 15 min; motivo até 200 caracteres. Nunca devolve o
 * texto do motivo (CA-09).
 */
export function validarBloqueio(dados: DadosDoBloqueio, dia: DiaDoEstudio): ProblemaDoBloqueio[] {
  const problemas: ProblemaDoBloqueio[] = []
  const { inicio, fim, motivo } = dados
  if (!(fim > inicio)) problemas.push('fim_antes_do_inicio')
  else if (fim - inicio < DURACAO_MINIMA_MINUTOS * 60_000) problemas.push('curto_demais')
  if (!(inicio >= dia.inicio && fim <= dia.fim)) problemas.push('fora_do_dia')
  if (!estaNoPasso(inicio, dia) || !estaNoPasso(fim, dia)) problemas.push('fora_do_passo')
  if (motivo !== null && caracteres(motivo) > MOTIVO_MAXIMO) problemas.push('motivo_longo')
  return problemas
}

/** Item que ocupa o horário: todo bloqueio e o agendamento que não é Cancelado nem Ausência (RN-04). */
export const ocupaOHorario = (item: ItemDaGrade): boolean =>
  item.tipo === 'bloqueio' || (item.status !== 'cancelado' && item.status !== 'ausencia')

const cruzam = (a: Intervalo, b: Intervalo) => a.inicio < b.fim && b.inicio < a.fim

/**
 * Itens com que o bloqueio entra em conflito (RN-04): mesma profissional, horários que se cruzam em `[início, fim)`
 * (encostar não conta), item que ocupa o horário. Ao alterar, `id` é o do próprio bloqueio, que não conta.
 */
export function conflitos(
  bloqueio: Intervalo & { readonly profissionalId: string; readonly id?: string | null },
  itens: readonly ItemDaGrade[],
): ItemDaGrade[] {
  return itens.filter(
    (item) =>
      item.profissionalId === bloqueio.profissionalId &&
      !(item.tipo === 'bloqueio' && bloqueio.id != null && item.id === bloqueio.id) &&
      ocupaOHorario(item) &&
      cruzam(item, bloqueio),
  )
}
