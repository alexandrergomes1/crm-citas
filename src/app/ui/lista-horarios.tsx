// Lista de horários do bloqueio (Início e Fim; DESIGN.md §7b·14; spec RF-15, RN-09; ADR 0006 · D12). Peça nova: o
// CampoSelecao é um <select> do navegador e não desenha itens de 44 com ícone. Sem digitar: só se escolhe da lista.
// Padrão "Listbox" do WAI-ARIA APG, com foco itinerante: ↑ e ↓ andam, Home e End vão às pontas, Enter e Espaço
// escolhem. As opções chegam prontas de quem usa (horariosDoDia do domínio); aqui não há regra de hora.
// No mesmo arquivo, o CampoHorario (Início e Fim): o campo em pílula com ▾ que abre esta lista (ADR 0006 · D12; N1).
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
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

export interface CampoHorarioProps {
  /** "Início", "Fim" */
  rotulo: string
  /** a marca * cinza ao lado do rótulo (DESIGN.md §8) */
  obrigatorio?: boolean
  opcoes: readonly OpcaoHorario[]
  /** o horário escolhido, à vista no botão */
  valor: string
  onEscolher: (valor: string) => void
}

/**
 * Campo de horário (Início e Fim; DESIGN.md §7b·14, §8): botão em pílula com ▾, como os outros campos de seleção, que
 * abre a ListaHorarios flutuante. Abrir põe o foco no horário atual; Esc e escolher fecham e devolvem o foco ao botão;
 * tocar fora fecha; Tab fecha e segue a ordem. Nome no leitor: rótulo + valor (aria-labelledby). Sem digitar.
 */
export function CampoHorario({ rotulo, obrigatorio, opcoes, valor, onEscolher }: Readonly<CampoHorarioProps>) {
  const id = useId()
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  const atual = opcoes.find((o) => o.valor === valor)

  useEffect(() => {
    if (!aberto) return
    raiz.current?.querySelector<HTMLElement>('[role="option"][tabindex="0"]')?.focus()
    function fora(evento: MouseEvent) {
      if (raiz.current && !raiz.current.contains(evento.target as Node)) setAberto(false)
    }
    document.addEventListener('mousedown', fora)
    return () => document.removeEventListener('mousedown', fora)
  }, [aberto])

  function fechar() {
    setAberto(false)
    botao.current?.focus()
  }

  return (
    <div className="ds-campo ds-campo-horario" ref={raiz}>
      <span id={`${id}-rotulo`} className="ds-campo__rotulo">
        {rotulo}
        {obrigatorio ? (
          <span className="ds-campo__obrigatorio" aria-hidden="true">
            {' *'}
          </span>
        ) : null}
      </span>
      <span className="ds-campo__caixa">
        <button
          ref={botao}
          type="button"
          id={`${id}-valor`}
          className="ds-campo__controle ds-campo__controle--com-icone ds-campo-horario__botao"
          aria-haspopup="listbox"
          aria-expanded={aberto}
          aria-labelledby={`${id}-rotulo ${id}-valor`}
          onClick={() => setAberto((a) => !a)}
        >
          {atual?.rotulo ?? ''}
        </button>
        <Icone nome={aberto ? 'chevron-up' : 'chevron-down'} tamanho="18" className="ds-campo__icone-fim" />
      </span>
      {aberto ? (
        <div
          className="ds-menu__lista ds-campo-horario__lista"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault()
              e.stopPropagation()
              fechar()
            } else if (e.key === 'Tab') {
              setAberto(false)
            }
          }}
        >
          <ListaHorarios
            nome={rotulo}
            opcoes={opcoes}
            valor={valor}
            onEscolher={(v) => {
              onEscolher(v)
              fechar()
            }}
          />
        </div>
      ) : null}
    </div>
  )
}
