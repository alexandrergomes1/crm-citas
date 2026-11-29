// Esquemas da porta 4 das ações da Agenda e a leitura da hora de parede (plan.md §5.3; ADR 0006 · D3, D15; E74).
// Todos `z.strictObject`, sem campo de estúdio: campo a mais → entrada_invalida (CA-04). O estúdio vem da sessão.
// Hora: `AAAA-MM-DDTHH:MM`, hora de parede do estúdio, SEM deslocamento nem `Z` (com fuso → entrada_invalida; o
// Postgres ignoraria calado o deslocamento, ADR 0007 · D10). 24:00 vai como 00:00 do dia seguinte. O passo, a janela e
// o mesmo dia são conferidos no trabalho, antes do banco (bloqueios.ts), pelas regras do domínio.
import { z } from 'zod'
import { MOTIVO_MAXIMO } from '@/domain/agenda/bloqueio'
import { diaDoMomento, ehDataLocal, lerMomento, textoDoMomento } from '@/domain/agenda/dia'
import { TETO_COLUNAS } from '@/domain/agenda/grade'
import type { DiaDoEstudio, MomentoLocal } from '@/domain/agenda/tipos'

/** Forma exata da hora que vem da tela: sem segundos, sem `Z`, sem deslocamento. */
export const FORMA_DA_HORA = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

const horaDeParede = z.string().regex(FORMA_DA_HORA)

/** `AAAA-MM-DD` que existe, de 2000-01-01 a 2099-12-31 (ADR 0006 · D15). */
const dataDoDia = z.string().refine((texto) => ehDataLocal(texto))

/** Motivo: até 200 caracteres por ponto de código, como o `char_length` do banco (RN-03). */
const motivo = z
  .string()
  .max(MOTIVO_MAXIMO * 2)
  .refine((texto) => [...texto].length <= MOTIVO_MAXIMO)
  .nullable()
  .optional()

const semRepetir = (lista: readonly string[]) => new Set(lista).size === lista.length

/** `agenda.dia.ler`: `dia` (sem ele, hoje no fuso do estúdio) e as colunas escondidas no Equipe (ADR 0006 · D3, D5). */
export const entradaDeLerDia = z.strictObject({
  dia: dataDoDia.optional(),
  escondidas: z.array(z.uuid()).max(TETO_COLUNAS).refine(semRepetir),
})

/** `agenda.bloqueio.criar` (também o "Desfazer" do excluir; ADR 0006 · D4). */
export const entradaDeCriarBloqueio = z.strictObject({
  profissionalId: z.uuid(),
  inicio: horaDeParede,
  fim: horaDeParede,
  motivo,
})

/** `agenda.bloqueio.alterar`: o mesmo, mais o `id`. */
export const entradaDeAlterarBloqueio = z.strictObject({
  id: z.uuid(),
  profissionalId: z.uuid(),
  inicio: horaDeParede,
  fim: horaDeParede,
  motivo,
})

/** `agenda.bloqueio.excluir`. */
export const entradaDeExcluirBloqueio = z.strictObject({ id: z.uuid() })

// ---------------------------------------------------------------------------------------------------------------
// Hora de parede ↔ momento do domínio (só texto e inteiros; nada de Date local, ADR 0006 · D2).

/** `AAAA-MM-DDTHH:MM` do momento (24:00 sai como 00:00 do dia seguinte). */
export const horaDoMomento = (momento: MomentoLocal): string => textoDoMomento(momento).slice(0, 16)

/** Início: `AAAA-MM-DDTHH:MM` de um dia da janela, hora de 00 a 23. Outra coisa → null. */
export function momentoDoInicio(hora: string): MomentoLocal | null {
  return FORMA_DA_HORA.test(hora) ? lerMomento(`${hora}:00`) : null
}

/**
 * Fim, no dia do Início: uma hora do mesmo dia, ou 00:00 do dia seguinte (= 24:00, até 2100-01-01T00:00; ADR 0006 ·
 * D15). Outro dia → null.
 */
export function momentoDoFim(hora: string, dia: DiaDoEstudio): MomentoLocal | null {
  if (!FORMA_DA_HORA.test(hora)) return null
  if (hora === horaDoMomento(dia.fim)) return dia.fim
  const momento = lerMomento(`${hora}:00`)
  return momento !== null && diaDoMomento(momento)?.data === dia.data ? momento : null
}
