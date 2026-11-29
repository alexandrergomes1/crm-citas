// Criar, alterar e excluir bloqueio (RF-07, RF-09, RF-10, RN-03, RN-04, RN-07, RN-09; CA-09, CA-15; plan.md §5.3;
// ADR 0006 · D4, D6, D11, D15; ADR 0007 · D10; E74).
// Ordem, ao criar e ao alterar (D15):
//   1. `podeGravarNa` só pelo `ctx.alcance` (nunca `ctx.alcances`): outra coluna com "próprios" → sem_permissao, sem
//      ir ao banco; nunca troca a pessoa calado (D6);
//   2. antes do banco: hora de parede sem fuso (a forma já foi conferida na porta 4), janela, mesmo dia, passo de 15 min,
//      duração e motivo (domínio) → entrada_invalida;
//   3. 1 leitura (a linha antiga, ao alterar e excluir, e os bloqueios da coluna no dia, num pedido só);
//   4. linha antiga de outra pessoa ou que a trava não entrega → sem_permissao; conflito (RN-04) → conflito;
//   5. 1 gravação (o banco confere tudo de novo; `23P01` → conflito; `42501`, a pessoa deixou de ser coluna →
//      sem_permissao; `23503`, o vínculo sumiu → conflito; src/data/agenda/bloqueios.ts).
// O motivo nunca vai a erro nem a registro (CA-09, RF-09): só códigos saem daqui.
import {
  alterarBloqueio,
  apagarBloqueio,
  criarBloqueio,
  lerBloqueio,
  lerBloqueiosDoDia,
  lerParaAlterar,
  type BloqueioLido,
} from '@/data/agenda/bloqueios'
import type { z } from 'zod'
import { podeGravarNa } from '@/domain/agenda/acesso'
import { conflitos, normalizarMotivo, validarBloqueio } from '@/domain/agenda/bloqueio'
import { diaDoMomento } from '@/domain/agenda/dia'
import type { BloqueioDaGrade, DiaDoEstudio, MomentoLocal } from '@/domain/agenda/tipos'
import { acao, acaoPost } from '../portas/acao'
import { Recusa } from '../portas/erros'
import type { ContextoEstudio } from '../portas/tipos'
import {
  entradaDeAlterarBloqueio,
  entradaDeCriarBloqueio,
  entradaDeExcluirBloqueio,
  horaDoMomento,
  momentoDoFim,
  momentoDoInicio,
} from './esquemas'

/** Um bloqueio da coluna tem no máximo 96 por dia (passo de 15 min, sem sobrepor); a leitura usa o teto do dia. */
const LIMITE_DA_COLUNA = 501

type Conferido = {
  readonly dia: DiaDoEstudio
  readonly inicio: MomentoLocal
  readonly fim: MomentoLocal
  readonly motivo: string | null
}

/** Passo 2: hora de parede, janela, mesmo dia, passo, duração e motivo, sem ir ao banco (CA-15; D15). */
function conferirHoras(dados: { inicio: string; fim: string; motivo?: string | null | undefined }): Conferido {
  const inicio = momentoDoInicio(dados.inicio)
  const dia = inicio === null ? null : diaDoMomento(inicio)
  const fim = dia === null ? null : momentoDoFim(dados.fim, dia)
  if (inicio === null || dia === null || fim === null) throw new Recusa('entrada_invalida')
  const motivo = normalizarMotivo(dados.motivo)
  if (validarBloqueio({ inicio, fim, motivo }, dia).length > 0) throw new Recusa('entrada_invalida')
  return { dia, inicio, fim, motivo }
}

/** Linha lida → item do domínio, para o conflito. Hora fora da forma → erro_interno (o banco não devolve isso). */
function paraODominio(b: BloqueioLido): BloqueioDaGrade {
  const inicio = momentoDoInicio(b.inicio)
  const dia = inicio === null ? null : diaDoMomento(inicio)
  const fim = dia === null ? null : momentoDoFim(b.fim, dia)
  if (inicio === null || fim === null) throw new Recusa('erro_interno')
  return { tipo: 'bloqueio', id: b.id, profissionalId: b.profissionalId, inicio, fim, motivo: b.motivo }
}

function semConflito(
  novo: { readonly profissionalId: string; readonly id?: string },
  conferido: Conferido,
  itens: readonly BloqueioLido[],
): void {
  const achados = conflitos(
    { inicio: conferido.inicio, fim: conferido.fim, profissionalId: novo.profissionalId, id: novo.id ?? null },
    itens.map(paraODominio),
  )
  if (achados.length > 0) throw new Recusa('conflito')
}

const paraGravar = (profissionalId: string, c: Conferido) => ({
  profissionalId,
  inicio: horaDoMomento(c.inicio),
  fim: horaDoMomento(c.fim),
  motivo: c.motivo,
})

/** Trabalho de `agenda.bloqueio.criar`, sem framework, para o teste. */
export async function trabalhoDeCriarBloqueio(
  ctx: ContextoEstudio,
  dados: z.output<typeof entradaDeCriarBloqueio>,
): Promise<{ id: string }> {
  if (!podeGravarNa(ctx.alcance, ctx.usuarioId, dados.profissionalId)) throw new Recusa('sem_permissao')
  const conferido = conferirHoras(dados)
  const itens = await lerBloqueiosDoDia(ctx.banco, {
    orgId: ctx.orgId,
    profissionais: [dados.profissionalId],
    inicioDoDia: horaDoMomento(conferido.dia.inicio),
    fimDoDia: horaDoMomento(conferido.dia.fim),
    limite: LIMITE_DA_COLUNA,
  })
  semConflito(dados, conferido, itens)
  return { id: await criarBloqueio(ctx.banco, paraGravar(dados.profissionalId, conferido)) }
}

/** Trabalho de `agenda.bloqueio.alterar`: vale para a linha antiga e para a nova (mover de coluna inclusive). */
export async function trabalhoDeAlterarBloqueio(
  ctx: ContextoEstudio,
  dados: z.output<typeof entradaDeAlterarBloqueio>,
): Promise<{ id: string }> {
  if (!podeGravarNa(ctx.alcance, ctx.usuarioId, dados.profissionalId)) throw new Recusa('sem_permissao')
  const conferido = conferirHoras(dados)
  const { antigo, itens } = await lerParaAlterar(ctx.banco, {
    orgId: ctx.orgId,
    id: dados.id,
    profissionalId: dados.profissionalId,
    inicioDoDia: horaDoMomento(conferido.dia.inicio),
    fimDoDia: horaDoMomento(conferido.dia.fim),
    limite: LIMITE_DA_COLUNA,
  })
  // Sem a linha antiga (de outra pessoa, que a trava esconde, ou inexistente) ou linha antiga de outra coluna com
  // "próprios" → sem_permissao; nada de dizer qual dos dois.
  if (!antigo || !podeGravarNa(ctx.alcance, ctx.usuarioId, antigo.profissionalId)) throw new Recusa('sem_permissao')
  semConflito(dados, conferido, itens)
  if (!(await alterarBloqueio(ctx.banco, dados.id, paraGravar(dados.profissionalId, conferido)))) {
    throw new Recusa('sem_permissao')
  }
  return { id: dados.id }
}

/** Trabalho de `agenda.bloqueio.excluir`. O "Desfazer" é um criar novo (ADR 0006 · D4). */
export async function trabalhoDeExcluirBloqueio(
  ctx: ContextoEstudio,
  { id }: z.output<typeof entradaDeExcluirBloqueio>,
): Promise<null> {
  const antigo = await lerBloqueio(ctx.banco, ctx.orgId, id)
  if (!antigo || !podeGravarNa(ctx.alcance, ctx.usuarioId, antigo.profissionalId)) throw new Recusa('sem_permissao')
  if (!(await apagarBloqueio(ctx.banco, id))) throw new Recusa('sem_permissao')
  return null
}

export const criarBloqueioDaAgenda = acaoPost.handler(
  acao({
    nome: 'agenda.bloqueio.criar',
    metodo: 'POST',
    sessao: 'estudio',
    permissao: 'agenda.criar',
    entrada: entradaDeCriarBloqueio,
    grava: true,
    trabalho: trabalhoDeCriarBloqueio,
  }),
)

export const alterarBloqueioDaAgenda = acaoPost.handler(
  acao({
    nome: 'agenda.bloqueio.alterar',
    metodo: 'POST',
    sessao: 'estudio',
    permissao: 'agenda.editar',
    entrada: entradaDeAlterarBloqueio,
    grava: true,
    trabalho: trabalhoDeAlterarBloqueio,
  }),
)

export const excluirBloqueioDaAgenda = acaoPost.handler(
  acao({
    nome: 'agenda.bloqueio.excluir',
    metodo: 'POST',
    sessao: 'estudio',
    permissao: 'agenda.remover',
    entrada: entradaDeExcluirBloqueio,
    grava: true,
    trabalho: trabalhoDeExcluirBloqueio,
  }),
)
