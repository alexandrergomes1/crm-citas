// `agenda.dia.ler`: colunas e bloqueios de um dia (RF-01 a RF-04, RF-10, RF-11, RN-07, RN-08; plan.md §2.4, §2.6 e
// §5.3; ADR 0006 · D3, D7, D8, D9, D11; ADR 0021). POST sem gravar (o molde recusa GET no modo estudio, D9).
// No máximo 2 idas ao banco: (1) as colunas que a pessoa pode ver, as M, com teto de 200; (2) os bloqueios só da lista
// permitida (M menos as escondidas), montada aqui, com `in.(...)`, nunca `not.in` com a lista do navegador.
// Autoriza só `ctx.alcance` (agenda.ver); `ctx.alcances` só vira os booleanos `pode` de cada coluna, para a tela.
// O papel das colegas e `criado_por` nunca saem; com "próprios", nada de outra coluna sai (CA-13).
import type { z } from 'zod'
import { lerBloqueiosDoDia, type HoraLocal } from '@/data/agenda/bloqueios'
import { lerMembrosDeColuna } from '@/data/agenda/colunas'
import { PAPEIS } from '@/domain/acesso/matriz'
import { colunasVisiveis, ehColuna, podeGravarNa } from '@/domain/agenda/acesso'
import { diaDoEstudio, ehFuso, hojeNoFuso } from '@/domain/agenda/dia'
import { TETO_COLUNAS, TETO_ITENS, aplicarTeto } from '@/domain/agenda/grade'
import type { Coluna } from '@/domain/agenda/tipos'
import { acao, acaoPost } from '../portas/acao'
import { Recusa } from '../portas/erros'
import type { ContextoEstudio } from '../portas/tipos'
import { entradaDeLerDia, horaDoMomento } from './esquemas'

/** O que a tela pode fazer em cada coluna (RF-11, RF-13): só para esconder; quem decide é a porta 3 e o banco. */
export type PodeNaColuna = { readonly criar: boolean; readonly editar: boolean; readonly remover: boolean }

/** Coluna como sai do servidor: só `id`, nome de exibição (ou null = "Sem nome", RF-21) e `pode` (ADR 0006 · D8). */
export type ColunaDoDia = { readonly id: string; readonly nome: string | null; readonly pode: PodeNaColuna }

/** Bloqueio como sai do servidor: hora de parede `AAAA-MM-DDTHH:MM`, sem fuso (E74); nunca `criado_por`. */
export type BloqueioDoDia = {
  readonly tipo: 'bloqueio'
  readonly id: string
  readonly profissionalId: string
  readonly inicio: HoraLocal
  readonly fim: HoraLocal
  readonly motivo: string | null
}

export type DiaDaAgenda = {
  /** `AAAA-MM-DD` lido (o pedido, ou hoje no fuso do estúdio). */
  readonly dia: string
  /** As M colunas que a pessoa pode ver, até 200, em ordem de nome (sem nome por último) e `id`. */
  readonly colunas: readonly ColunaDoDia[]
  /** As escondidas que valeram (só colunas visíveis; vazia com M ≤ 1). */
  readonly escondidas: readonly string[]
  /** Bloqueios das colunas à vista, até 500, em ordem de início e `id`. */
  readonly itens: readonly BloqueioDoDia[]
  /** Passou de 500 itens (RN-08). */
  readonly passouDoTeto: boolean
  /** Passou de 200 colunas (RN-08). */
  readonly passouDoTetoColunas: boolean
  /**
   * Fuso do estúdio (`ctx.fuso`, já lido pela porta no contexto da sessão; sem ida nova ao banco). A tela o usa só para
   * "hoje" e "agora" (RF-14, RF-23, RN-11), nunca o fuso do navegador (ADR 0006 · D2; E74).
   */
  readonly fuso: string
  /**
   * `agenda.criar` é "próprios" (ADR 0006 · D11): só para a tela pôr a própria pessoa no campo Profissional (RF-23).
   * Chave ausente = false. Não autoriza nada: quem decide é a porta 3 de `agenda.bloqueio.criar` e o banco.
   */
  readonly criarSoNaPropria: boolean
}

/** Papéis que são coluna, tirados de `ehColuna` (a regra mora num lugar só; ADR 0006 · D8). */
const PAPEIS_DE_COLUNA: readonly string[] = PAPEIS.filter((papel) =>
  ehColuna({ usuarioId: '', papel, ativo: true, nome: null }),
)

/** Trabalho de `agenda.dia.ler`, sem framework, para o teste. `agora` = instante real (ms UTC), só para "hoje". */
export async function trabalhoDeLerDia(
  ctx: ContextoEstudio,
  { dia: pedido, escondidas }: z.output<typeof entradaDeLerDia>,
  agora: number = Date.now(),
): Promise<DiaDaAgenda> {
  // Dia: o pedido, ou hoje no fuso do estúdio (o fuso só serve para "hoje"; E74).
  if (pedido === undefined && !ehFuso(ctx.fuso)) throw new Recusa('erro_interno')
  const dia = diaDoEstudio(pedido ?? hojeNoFuso(agora, ctx.fuso))
  if (!dia) throw new Recusa(pedido === undefined ? 'erro_interno' : 'entrada_invalida')

  // Ida 1: as M colunas que a pessoa pode ver (com "próprios", só a dela), até 200 (limit 201).
  const membros = await lerMembrosDeColuna(ctx.banco, {
    orgId: ctx.orgId,
    papeis: PAPEIS_DE_COLUNA,
    ...(ctx.alcance === 'proprios' ? { soDe: ctx.usuarioId } : {}),
    limite: TETO_COLUNAS + 1,
  })
  const colunas: Coluna[] = membros.filter(ehColuna).map(({ usuarioId, nome }) => ({ id: usuarioId, nome }))
  const teto = aplicarTeto(colunasVisiveis(ctx.alcance, ctx.usuarioId, colunas), TETO_COLUNAS)
  const visiveis = teto.itens

  // Lista permitida = M menos as escondidas; uuid que não é coluna visível é ignorado; com M ≤ 1, `escondidas` é
  // ignorada inteira (R6: quem não vê o Equipe não fica sem a própria coluna).
  const idsVisiveis = new Set(visiveis.map((c) => c.id))
  const valeram = visiveis.length <= 1 ? [] : escondidas.filter((id) => idsVisiveis.has(id))
  const fora = new Set(valeram)
  const permitidas = visiveis.filter((c) => !fora.has(c.id)).map((c) => c.id)

  // Ida 2: bloqueios só da lista permitida, no dia (hora de parede), até 500 (limit 501).
  const lidos = await lerBloqueiosDoDia(ctx.banco, {
    orgId: ctx.orgId,
    profissionais: permitidas,
    inicioDoDia: horaDoMomento(dia.inicio),
    fimDoDia: horaDoMomento(dia.fim),
    limite: TETO_ITENS + 1,
  })
  // Defesa: nada fora da lista permitida sai, mesmo se o banco devolvesse (CA-13).
  const permitida = new Set(permitidas)
  const itens = aplicarTeto(
    lidos.filter((b) => permitida.has(b.profissionalId)),
    TETO_ITENS,
  )

  const pode = (id: string): PodeNaColuna => ({
    criar: podeGravarNa(ctx.alcances['agenda.criar'], ctx.usuarioId, id),
    editar: podeGravarNa(ctx.alcances['agenda.editar'], ctx.usuarioId, id),
    remover: podeGravarNa(ctx.alcances['agenda.remover'], ctx.usuarioId, id),
  })

  return {
    dia: dia.data,
    colunas: visiveis.map(({ id, nome }) => ({ id, nome, pode: pode(id) })),
    escondidas: valeram,
    itens: itens.itens.map(({ id, profissionalId, inicio, fim, motivo }) => ({
      tipo: 'bloqueio',
      id,
      profissionalId,
      inicio,
      fim,
      motivo,
    })),
    passouDoTeto: itens.passou,
    passouDoTetoColunas: teto.passou,
    fuso: ctx.fuso,
    criarSoNaPropria: ctx.alcances['agenda.criar'] === 'proprios',
  }
}

export const lerDia = acaoPost.handler(
  acao({
    nome: 'agenda.dia.ler',
    metodo: 'POST',
    sessao: 'estudio',
    permissao: 'agenda.ver',
    entrada: entradaDeLerDia,
    grava: false,
    trabalho: (ctx, dados) => trabalhoDeLerDia(ctx, dados),
  }),
)
