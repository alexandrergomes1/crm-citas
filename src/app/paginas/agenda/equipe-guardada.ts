// Escolha do "Equipe N de M" guardada no aparelho (spec Assumption 2; ADR 0006 · D3, D5): só os identificadores das
// colunas escondidas, por estúdio, no armazenamento local do navegador. Nunca nome nem outro dado pessoal; nunca na
// URL. Vai ao servidor no corpo de `agenda.dia.ler` (`escondidas`), que ignora o que não for coluna visível (e a lista
// inteira com M ≤ 1, R6). Leitura que falha ou que não tem a forma certa vira lista vazia (nada escondido).

/** Mesmo teto do servidor (no máximo 200, sem repetir; esquemas.ts). */
const TETO = 200
const FORMA_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const chaveDe = (orgId: string) => `agenda.equipe.escondidas.${orgId}`

function armazenamento(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

/** Só uuid, sem repetir, até 200. */
function limpar(lista: unknown): string[] {
  if (!Array.isArray(lista)) return []
  const ids = lista.filter((id): id is string => typeof id === 'string' && FORMA_UUID.test(id))
  return [...new Set(ids)].slice(0, TETO)
}

/** As colunas escondidas guardadas para o estúdio (vazia sem nada guardado ou com valor estranho). */
export function lerEscondidas(orgId: string): string[] {
  const texto = armazenamento()?.getItem(chaveDe(orgId))
  if (!texto) return []
  try {
    return limpar(JSON.parse(texto))
  } catch {
    return []
  }
}

/** Guarda a escolha (lista vazia apaga a chave). Falha do navegador (cota, modo privado): segue sem guardar. */
export function guardarEscondidas(orgId: string, escondidas: readonly string[]): void {
  const lugar = armazenamento()
  if (!lugar) return
  const ids = limpar(escondidas)
  try {
    if (ids.length === 0) lugar.removeItem(chaveDe(orgId))
    else lugar.setItem(chaveDe(orgId), JSON.stringify(ids))
  } catch {
    // sem guardar: a escolha vale só até recarregar
  }
}
