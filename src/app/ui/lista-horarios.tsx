// Lista de horários do bloqueio (Início e Fim; DESIGN.md §7b·14; spec RF-15, RN-09; ADR 0006 · D12). Peça nova: o
// CampoSelecao é um <select> do navegador e não desenha itens de 44 com ícone. Sem digitar: só se escolhe da lista.
// Padrão "Listbox" do WAI-ARIA APG, com foco itinerante: ↑ e ↓ andam, Home e End vão às pontas, Enter e Espaço
// escolhem. As opções chegam prontas de quem usa (horariosDoDia do domínio); aqui não há regra de hora.
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Icone } from './icone'

export interface OpcaoHorario {
  /** o valor que volta ao escolher (ex.: o instante ou "HH:MM") */
  valor: string
  /** "HH:MM" */
  rotulo: string
}

export interface ListaHorariosProps {
  /** nome da lista no leitor: "Início", "Fim" */
  nome: string
  opcoes: readonly OpcaoHorario[]
  /** o horário atual (fundo --btn, forte e check) */
  valor?: string
  onEscolher: (valor: string) => void
}

export function ListaHorarios({ nome, opcoes, valor, onEscolher }: Readonly<ListaHorariosProps>) {
  const lista = useRef<HTMLUListElement>(null)
  const refs = useRef<Array<HTMLLIElement | null>>([])
  const indiceAtual = opcoes.findIndex((o) => o.valor === valor)
  // sem horário atual na lista, o primeiro recebe o Tab
  const indiceComTab = indiceAtual >= 0 ? indiceAtual : 0

  // O atual fica à vista ao abrir, no meio da lista, sem rolar a página
  useEffect(() => {
    const el = refs.current[indiceComTab]
    const caixa = lista.current
    if (!el || !caixa) return
    caixa.scrollTop = el.offsetTop - (caixa.clientHeight - el.offsetHeight) / 2
  }, [indiceComTab])

  function teclado(evento: KeyboardEvent<HTMLUListElement>) {
    const atual = refs.current.findIndex((el) => el === document.activeElement)
    if (atual < 0) return
    const ultimo = opcoes.length - 1
    const destino: Record<string, number> = {
      ArrowDown: Math.min(atual + 1, ultimo),
      ArrowUp: Math.max(atual - 1, 0),
      Home: 0,
      End: ultimo,
    }
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault()
      const opcao = opcoes[atual]
      if (opcao) onEscolher(opcao.valor)
      return
    }
    const alvo = destino[evento.key]
    if (alvo === undefined) return
    evento.preventDefault()
    refs.current[alvo]?.focus()
  }

  return (
    <ul ref={lista} role="listbox" aria-label={nome} className="ds-horarios" onKeyDown={teclado}>
      {opcoes.map((opcao, indice) => {
        const escolhido = indice === indiceAtual
        return (
          <li
            key={opcao.valor}
            ref={(el) => {
              refs.current[indice] = el
            }}
            role="option"
            aria-selected={escolhido}
            tabIndex={indice === indiceComTab ? 0 : -1}
            className={escolhido ? 'ds-horarios__item ds-horarios__item--atual' : 'ds-horarios__item'}
            onClick={() => onEscolher(opcao.valor)}
          >
            <span className="ds-horarios__rotulo">{opcao.rotulo}</span>
            {escolhido ? <Icone nome="check" tamanho="18" /> : null}
          </li>
        )
      })}
    </ul>
  )
}
