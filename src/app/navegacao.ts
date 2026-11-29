// Mapa único da navegação (DESIGN.md §7 "O lugar de cada módulo e seção vem de um mapa só" e §8b "Ordem do menu
// principal"; spec specs/20261128-020000-agenda §4; plan.md §5.6). Mudar um módulo de lugar é mudar só aqui.
// Na v1 só a Agenda existe (os outros módulos ficam "em desenvolvimento" até a spec de cada um).
import type { Textos } from '@/app/i18n/textos'
import type { ItemNavegacao } from '@/app/ui/estrutura'
import type { NomeIcone } from '@/app/ui/icone'

type ChaveDoModulo = keyof Pick<
  Textos['navegacao'],
  | 'agenda'
  | 'clientes'
  | 'catalogo'
  | 'estoque'
  | 'caixa'
  | 'financeiro'
  | 'formularios'
  | 'mensagens'
  | 'marketing'
  | 'fidelidade'
  | 'equipe'
  | 'ajustes'
>

/** Um módulo do menu: chave do nome no bloco navegacao, ícone do DESIGN.md §8b e se já existe. */
type Modulo = { readonly id: ChaveDoModulo; readonly icone: NomeIcone; readonly existe: boolean; readonly fixo?: boolean }

/** Ordem e ícones do DESIGN.md §8b; Ajustes fixo embaixo. */
export const MODULOS: readonly Modulo[] = [
  { id: 'agenda', icone: 'calendar', existe: true },
  { id: 'clientes', icone: 'users', existe: false },
  { id: 'catalogo', icone: 'tag', existe: false },
  { id: 'estoque', icone: 'warehouse', existe: false },
  { id: 'caixa', icone: 'banknote', existe: false },
  { id: 'financeiro', icone: 'chart-column', existe: false },
  { id: 'formularios', icone: 'clipboard-list', existe: false },
  { id: 'mensagens', icone: 'message-circle', existe: false },
  { id: 'marketing', icone: 'megaphone', existe: false },
  { id: 'fidelidade', icone: 'heart', existe: false },
  { id: 'equipe', icone: 'briefcase', existe: false },
  { id: 'ajustes', icone: 'settings', existe: false, fixo: true },
]

/** Barra de baixo do celular (DESIGN.md §5): Agenda, Clientes, [botão do meio], Catálogo, Mais. */
const BARRA_DE_BAIXO = ['agenda', 'clientes', 'catalogo'] as const

/** Itens do menu principal do computador, com os nomes do idioma. */
export function itensDoMenu(textos: Textos): ItemNavegacao[] {
  return MODULOS.map((m) => ({ id: m.id, rotulo: textos.navegacao[m.id], icone: m.icone, ...(m.fixo ? { fixo: true } : {}) }))
}

/**
 * Itens da barra de baixo, na ordem do DESIGN.md §5. "Mais" fica sem ícone (o DESIGN.md não o nomeia; PONTO A MUDAR
 * E25·2, como na vitrine).
 */
export function itensDaBarra(textos: Textos): [ItemNavegacao, ItemNavegacao, ItemNavegacao, ItemNavegacao] {
  const [a, b, c] = BARRA_DE_BAIXO.map((id) => {
    const m = MODULOS.find((x) => x.id === id)!
    return { id, rotulo: textos.navegacao[id], icone: m.icone }
  }) as [ItemNavegacao, ItemNavegacao, ItemNavegacao]
  return [a, b, c, { id: 'mais', rotulo: textos.navegacao.mais }]
}
