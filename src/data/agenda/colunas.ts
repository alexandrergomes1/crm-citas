// Colunas da Agenda: membros do estúdio da sessão que podem ser coluna (RF-03, RF-21, RN-07, RN-08; plan.md §5.4;
// ADR 0006 · D3, D8, D14). Lê com o token da pessoa (`ctx.banco`), então a trava `membros_ler` vale.
// `membros_ler` entrega também os vínculos da própria pessoa em OUTROS estúdios (`user_id = auth.uid()`): por isso o
// filtro por `org_id` é sempre o estúdio da sessão (porta 2, `ctx.orgId`), nunca um valor do pedido.
// O papel das colegas só serve para `ehColuna` no servidor e não sai dele; o e-mail nunca é lido (RF-21).
import { z } from 'zod'
import type { MembroDaEquipe } from '@/domain/agenda/tipos'
import { clienteDoBanco, type Banco } from '@/data/cliente'
import { ErroDoBanco, codigoDoPostgrest } from '@/data/erros'

export type PedidoDeColunas = {
  /** Estúdio da sessão (porta 2). */
  readonly orgId: string
  /** Papéis que são coluna, tirados de `ehColuna` pelo servidor (um lugar só para a regra; ADR 0006 · D8). */
  readonly papeis: readonly string[]
  /** Com `agenda.ver` "próprios": só a própria pessoa (RF-10). */
  readonly soDe?: string
  /** Teto + 1 (ADR 0006 · D3: 201), para saber se passou. */
  readonly limite: number
}

const linhaDoMembro = z.object({
  user_id: z.uuid(),
  papel: z.string().max(32),
  ativo: z.boolean(),
  nome_exibicao: z.string().max(60).nullable(),
})

/**
 * Membros ativos do estúdio da sessão com papel de coluna, em ordem de nome de exibição (sem nome por último) e `id`,
 * até `limite` (1 ida ao banco). Resposta fora da forma → erro_interno (falha fechada).
 */
export async function lerMembrosDeColuna(banco: Banco, pedido: PedidoDeColunas): Promise<MembroDaEquipe[]> {
  if (pedido.papeis.length === 0 || pedido.limite < 1) return []
  let consulta = clienteDoBanco(banco)
    .from('membros')
    .select('user_id, papel, ativo, nome_exibicao')
    .eq('org_id', pedido.orgId)
    .eq('ativo', true)
    .in('papel', [...pedido.papeis])
  if (pedido.soDe !== undefined) consulta = consulta.eq('user_id', pedido.soDe)
  const { data, error } = await consulta
    .order('nome_exibicao', { ascending: true, nullsFirst: false })
    .order('user_id', { ascending: true })
    .limit(pedido.limite)
  if (error) throw new ErroDoBanco(codigoDoPostgrest(error))
  const lido = z.array(linhaDoMembro).max(pedido.limite).safeParse(data)
  if (!lido.success) throw new ErroDoBanco('erro_interno')
  return lido.data.map(({ user_id, papel, ativo, nome_exibicao }) => ({
    usuarioId: user_id,
    papel,
    ativo,
    nome: nome_exibicao,
  }))
}
