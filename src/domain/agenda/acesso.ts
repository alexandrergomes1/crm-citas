// Acesso da Agenda: quem é coluna, que colunas a pessoa vê e onde grava (RN-07, RF-10; plan.md §2.3 a §2.5;
// ADR 0006 · D6, D8; ADR 0021). Recebe só o alcance e o `usuarioId`, nunca o papel da pessoa da sessão (ADR 0020 · D5).
// Quem decide de fato é a porta 3 e o banco; isto é a regra que o servidor aplica. TypeScript puro (ARCHITECTURE.md §3).
import { ALCANCES, type Alcance } from '../acesso/chaves'
import type { Coluna, MembroDaEquipe } from './tipos'

const ehAlcance = (valor: unknown): valor is Alcance => (ALCANCES as readonly unknown[]).includes(valor)

/**
 * "É coluna" (E26·3·A): membro ativo com papel `dona` ou `profissional`. O papel aqui é o da colega, dado do estúdio
 * (ADR 0006 · D8); o banco tem a mesma condição no `with check` de `bloqueios` (D19·3), e um teste compara as duas.
 */
export function ehColuna(membro: MembroDaEquipe): boolean {
  return membro.ativo === true && (membro.papel === 'dona' || membro.papel === 'profissional')
}

/**
 * Colunas que a pessoa pode ver (RF-10): `todos` → todas; `proprios` → só a dela (nenhuma, se ela não é coluna).
 * Sem alcance ou alcance desconhecido → nenhuma (falha fechada, ASVS V4.1.5).
 */
export function colunasVisiveis<C extends Coluna>(
  alcanceVer: Alcance | null | undefined,
  usuarioId: string,
  colunas: readonly C[],
): C[] {
  if (alcanceVer === 'todos') return [...colunas]
  if (alcanceVer === 'proprios') return colunas.filter((c) => c.id === usuarioId)
  return []
}

/**
 * Pode gravar bloqueio na coluna `profissionalId` (E26·2·A): `todos` → qualquer uma; `proprios` → só a própria.
 * Falhou: o servidor recusa com `sem_permissao`, nunca troca a pessoa calado (ADR 0006 · D6).
 */
export function podeGravarNa(alcance: Alcance | null | undefined, usuarioId: string, profissionalId: string): boolean {
  if (!ehAlcance(alcance)) return false
  if (alcance === 'todos') return true
  return usuarioId !== '' && profissionalId === usuarioId
}

/** Alterar: vale para a linha antiga e para a nova (mover de coluna inclusive; plan.md §2.3). */
export function podeAlterar(
  alcance: Alcance | null | undefined,
  usuarioId: string,
  profissionalAntigo: string,
  profissionalNovo: string,
): boolean {
  return podeGravarNa(alcance, usuarioId, profissionalAntigo) && podeGravarNa(alcance, usuarioId, profissionalNovo)
}
