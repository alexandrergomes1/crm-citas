// "Equipe N de M" (spec RF-03; DESIGN.md §6, §7b·7; E60·4, E70·3·A, E70·4·A; plan.md §2.6, R5 e R6): escolhe quais
// colunas aparecem. M = colunas que a pessoa pode ver (as que o servidor mandou); N = as que estão à vista. Só aparece
// para quem vê mais de uma coluna. Menu com caixinhas no computador e folha no celular. Cada mudança é guardada no
// aparelho (equipe-guardada.ts) e a leitura do dia é refeita (router.invalidate, feito por quem usa).
import { useEffect, useId, useRef, useState } from 'react'
import type { Textos } from '@/app/i18n/textos'
import { preencher } from '@/app/i18n/formatar'
import { Botao } from '@/app/ui/botao'
import { Folha } from '@/app/ui/camadas'
import { Caixinha } from '@/app/ui/campos'

/** Ícone do botão Equipe: o de pessoas, o mesmo de Clientes (E60·4, E70·3·A; exceção do dono ao "um ícone por coisa"). */
export const ICONE_EQUIPE = 'users' as const

export interface PessoaDaEquipe {
  id: string
  /** nome de exibição ou "Sem nome" (E71·3·A) */
  nome: string
}

export interface EquipeProps {
  textos: Textos
  /** as M colunas que a pessoa pode ver, na ordem do servidor */
  pessoas: readonly PessoaDaEquipe[]
  /** identificadores escondidos (os que valeram no servidor) */
  escondidas: readonly string[]
  desenho: 'computador' | 'celular'
  onMudar: (escondidas: string[]) => void
}

/** O botão some para quem vê uma coluna só (E70·4·A; DESIGN.md §6). */
export const mostraEquipe = (quantas: number): boolean => quantas > 1

export function Equipe({ textos, pessoas, escondidas, desenho, onMudar }: Readonly<EquipeProps>) {
  const [aberta, setAberta] = useState(false)
  const idPainel = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  // A caixinha muda na hora; a leitura do dia vem depois e confirma (as que valeram no servidor)
  const [marcadas, setMarcadas] = useState<readonly string[]>(escondidas)
  const [vindas, setVindas] = useState(escondidas)
  if (vindas !== escondidas) {
    setVindas(escondidas)
    setMarcadas(escondidas)
  }
  const fora = new Set(marcadas)
  const m = pessoas.length
  const n = pessoas.filter((p) => !fora.has(p.id)).length
  const t = textos.agenda
  const rotulo = preencher(t.equipeNdeM, { n, m })

  useEffect(() => {
    if (!aberta || desenho !== 'computador') return
    function clique(evento: MouseEvent) {
      if (raiz.current && !raiz.current.contains(evento.target as Node)) setAberta(false)
    }
    document.addEventListener('mousedown', clique)
    return () => document.removeEventListener('mousedown', clique)
  }, [aberta, desenho])

  if (!mostraEquipe(m)) return null

  function trocar(id: string, mostrar: boolean) {
    const novo = new Set(fora)
    if (mostrar) novo.delete(id)
    else novo.add(id)
    const lista = pessoas.map((p) => p.id).filter((x) => novo.has(x))
    setMarcadas(lista)
    onMudar(lista)
  }

  const caixinhas = (
    <ul className="ds-lista agenda-equipe__lista" aria-label={t.equipe}>
      {pessoas.map((p) => (
        <li key={p.id} className="agenda-equipe__linha">
          <Caixinha rotulo={p.nome} checked={!fora.has(p.id)} onChange={(e) => trocar(p.id, e.target.checked)} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="ds-menu" ref={raiz}>
      <Botao
        ref={botao}
        variante="claro"
        icone={ICONE_EQUIPE}
        aria-haspopup={desenho === 'celular' ? 'dialog' : undefined}
        aria-expanded={aberta}
        aria-controls={desenho === 'computador' ? idPainel : undefined}
        onClick={() => setAberta((a) => !a)}
      >
        {rotulo}
      </Botao>
      {desenho === 'computador' ? (
        <div
          id={idPainel}
          className="ds-menu__lista ds-menu__lista--inicio agenda-equipe__painel"
          hidden={!aberta}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              setAberta(false)
              botao.current?.focus()
            }
          }}
        >
          {caixinhas}
        </div>
      ) : (
        <Folha aberta={aberta} onFechar={() => setAberta(false)} titulo={t.equipe} nomeFechar={textos.comum.fechar}>
          {caixinhas}
        </Folha>
      )}
    </div>
  )
}
