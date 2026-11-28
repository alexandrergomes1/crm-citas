// Tipos da Agenda (specs/20261128-020000-agenda, plan.md §5.2). TypeScript puro (ARCHITECTURE.md §3).
// Tempo na hora de parede do estúdio, fixa, sem fuso (E74 do dono, 28/11/2026): todo dia tem 24 h, de 00:00 a 24:00;
// o fuso só serve para saber "hoje" e "agora" (dia.ts).

/**
 * Data e hora de parede do estúdio (a que se lê no relógio), sem fuso: milissegundos contados como se a hora de
 * parede fosse UTC (`Date.UTC(ano, mes - 1, dia, hora, minuto)`). Não é instante UTC; só serve para comparar e somar
 * na hora local, sem horário de verão (E74).
 */
export type MomentoLocal = number

/** Intervalo meio aberto `[inicio, fim)`: encostar (fim de um = início do outro) não é cruzar (RN-04). */
export type Intervalo = {
  readonly inicio: MomentoLocal
  readonly fim: MomentoLocal
}

/** Data do calendário do estúdio, `AAAA-MM-DD`. */
export type DataLocal = string

/** Um dia do estúdio (RN-01; E74): de 00:00 a 24:00 da hora de parede, sempre 24 h. */
export type DiaDoEstudio = Intervalo & {
  readonly data: DataLocal
}

/** Status do agendamento, na ordem do `DESIGN.md` §5. A Agenda só os lê (spec do Agendamento). */
export const STATUS_DO_AGENDAMENTO = [
  'reservado',
  'confirmado',
  'chegou',
  'iniciado',
  'concluido',
  'ausencia',
  'cancelado',
] as const
export type StatusDoAgendamento = (typeof STATUS_DO_AGENDAMENTO)[number]

/** Bloqueio de horário único (RF-07). Nunca leva `criado_por` (ADR 0006 · D8). */
export type BloqueioDaGrade = Intervalo & {
  readonly tipo: 'bloqueio'
  readonly id: string
  readonly profissionalId: string
  readonly motivo: string | null
}

/** Agendamento como a grade o vê (só o que a Agenda usa; o resto é da spec do Agendamento). */
export type AgendamentoDaGrade = Intervalo & {
  readonly tipo: 'agendamento'
  readonly id: string
  readonly profissionalId: string
  readonly status: StatusDoAgendamento
}

export type ItemDaGrade = BloqueioDaGrade | AgendamentoDaGrade

/** Coluna da grade: uma pessoa que é coluna (E26·3·A). `nome` = nome de exibição, ou null (RF-21). */
export type Coluna = {
  readonly id: string
  readonly nome: string | null
}

/**
 * Membro do estúdio, só com o que decide se ele é coluna (ADR 0006 · D8). O papel é o da colega, nunca o da pessoa
 * da sessão (ADR 0020 · D5); ele não sai do servidor.
 */
export type MembroDaEquipe = {
  readonly usuarioId: string
  readonly papel: string
  readonly ativo: boolean
  readonly nome: string | null
}
