// "+ Adicionar ▾" da Agenda no computador (spec RF-08, RF-11; DESIGN.md §5 e §6; E60·1·A, E60·5; ADR 0006 · D18) e o
// menu das ações da tela (Opções, Dia ▾), com a opção que ainda não existe esmaecida e "em desenvolvimento" ao lado
// (DESIGN.md §8). Padrão "Menu Button" do WAI-ARIA APG, o mesmo do MenuAcoes de src/app/ui/camadas.tsx: o MenuAcoes só
// desenha o gatilho claro e não marca item "em desenvolvimento", e o "+ Adicionar ▾" é a peça preta da tela (§1).
// As opções do "+ Adicionar ▾" são a constante única da folha "Adicionar" (src/app/paginas/adicionar.tsx).
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { opcoesVisiveis, type OpcaoAdicionar, type TextosAdicionar } from '@/app/paginas/adicionar'
import { Botao, BotaoIcone } from '@/app/ui/botao'
import { Icone, type NomeIcone } from '@/app/ui/icone'

export interface ItemDoMenu {
  id: string
  rotulo: string
  /** a função ainda não existe: esmaecida, com "em desenvolvimento", sem efeito (DESIGN.md §8) */
  emDesenvolvimento?: boolean
  /** a escolha atual (ex.: "Dia" no Dia ▾): o `check` ao lado (DESIGN.md §5) */
  atual?: boolean
  /** Excluir: texto vermelho */
  perigo?: boolean
  onSelecionar?: () => void
}

export interface MenuComNotaProps {
  nome: string
  /** principal = "+ Adicionar ▾" (preto, uma por tela); claro = "Opções ▾", "Dia ▾"; icone = ⋮ */
  gatilho: 'principal' | 'claro' | 'icone'
  /** ícone do gatilho com nome (Dia ▾: calendar-range; + Adicionar ▾: plus) */
  icone?: NomeIcone
  itens: readonly ItemDoMenu[]
  notaEmDesenvolvimento: string
  alinhar?: 'inicio' | 'fim'
  disabled?: boolean
}

export function MenuComNota({ nome, gatilho, icone, itens, notaEmDesenvolvimento, alinhar = 'inicio', disabled }: Readonly<MenuComNotaProps>) {
  const [aberto, setAberto] = useState(false)
  const idMenu = useId()
  const botao = useRef<HTMLButtonElement>(null)
  const raiz = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLDivElement>(null)
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  // Dentro da tela, a --margem de cada borda (DESIGN.md §4), como o MenuAcoes
  useLayoutEffect(() => {
    const el = lista.current
    if (!aberto || !el) return
    el.style.setProperty('--desloca-menu', '0')
    const margem = Number.parseFloat(getComputedStyle(el).getPropertyValue('--margem')) || 0
    const r = el.getBoundingClientRect()
    const largura = document.documentElement.clientWidth
    let desloca = 0
    if (r.right > largura - margem) desloca = largura - margem - r.right
    if (r.left + desloca < margem) desloca = margem - r.left
    el.style.setProperty('--desloca-menu', `${desloca}px`)
  }, [aberto])

  useEffect(() => {
    if (!aberto) return
    refs.current[0]?.focus()
    function fora(evento: MouseEvent) {
      if (raiz.current && !raiz.current.contains(evento.target as Node)) setAberto(false)
    }
    document.addEventListener('mousedown', fora)
    return () => document.removeEventListener('mousedown', fora)
  }, [aberto])

  function fechar(devolverFoco: boolean) {
    setAberto(false)
    if (devolverFoco) botao.current?.focus()
  }

  function tecladoMenu(evento: KeyboardEvent<HTMLDivElement>) {
    const atual = refs.current.findIndex((el) => el === document.activeElement)
    const ultimo = itens.length - 1
    const destino: Record<string, number> = {
      ArrowDown: atual >= ultimo ? 0 : atual + 1,
      ArrowUp: atual <= 0 ? ultimo : atual - 1,
      Home: 0,
      End: ultimo,
    }
    if (evento.key === 'Escape') {
      evento.preventDefault()
      fechar(true)
      return
    }
    if (evento.key === 'Tab') {
      fechar(false)
      return
    }
    const alvo = destino[evento.key]
    if (alvo === undefined) return
    evento.preventDefault()
    refs.current[alvo]?.focus()
  }

  function tecladoBotao(evento: KeyboardEvent<HTMLButtonElement>) {
    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault()
      setAberto(true)
    }
  }

  const comum = {
    ref: botao,
    disabled,
    'aria-haspopup': 'menu' as const,
    'aria-expanded': aberto,
    'aria-controls': idMenu,
    onClick: () => setAberto((a) => !a),
    onKeyDown: tecladoBotao,
  }

  return (
    <div className="ds-menu" ref={raiz}>
      {gatilho === 'icone' ? (
        <BotaoIcone {...comum} nome={nome} icone="ellipsis-vertical" />
      ) : (
        <Botao {...comum} variante={gatilho} icone={icone} seta>
          {nome}
        </Botao>
      )}
      <div
        ref={lista}
        id={idMenu}
        role="menu"
        aria-label={nome}
        className={`ds-menu__lista ds-menu__lista--${alinhar}`}
        hidden={!aberto}
        onKeyDown={tecladoMenu}
      >
        {itens.map((item, indice) => (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[indice] = el
            }}
            type="button"
            role="menuitem"
            tabIndex={-1}
            aria-disabled={item.emDesenvolvimento ? true : undefined}
            className={[
              'ds-menu__item',
              'agenda-menu__item',
              item.perigo ? 'ds-menu__item--perigo' : '',
              item.emDesenvolvimento ? 'agenda-menu__item--em-desenvolvimento' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => {
              if (item.emDesenvolvimento) return
              item.onSelecionar?.()
              fechar(true)
            }}
          >
            <span className="agenda-menu__rotulo">{item.rotulo}</span>
            {item.emDesenvolvimento ? <span className="agenda-menu__nota">{notaEmDesenvolvimento}</span> : null}
            {item.atual ? <Icone nome="check" tamanho="18" /> : null}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Itens do "+ Adicionar ▾" e do menu do horário vazio: a constante única, com "Bloquear horário" só onde pode (RF-11). */
export function itensDeAdicionar(
  textos: TextosAdicionar,
  podeBloquear: boolean,
  onEscolher: (opcao: OpcaoAdicionar) => void,
): ItemDoMenu[] {
  return opcoesVisiveis(podeBloquear).map((opcao) => ({
    id: opcao.id,
    rotulo: textos[opcao.id],
    emDesenvolvimento: opcao.emDesenvolvimento,
    onSelecionar: () => onEscolher(opcao.id),
  }))
}

export interface AdicionarDaAgendaProps {
  textos: TextosAdicionar
  podeBloquear: boolean
  onEscolher: (opcao: OpcaoAdicionar) => void
}

/** "+ Adicionar ▾" (computador): a única peça preta da tela; nenhum botão "Novo" (E60·5). */
export function AdicionarDaAgenda({ textos, podeBloquear, onEscolher }: Readonly<AdicionarDaAgendaProps>) {
  return (
    <MenuComNota
      nome={textos.adicionar}
      gatilho="principal"
      icone="plus"
      alinhar="fim"
      notaEmDesenvolvimento={textos.emDesenvolvimento}
      itens={itensDeAdicionar(textos, podeBloquear, onEscolher)}
    />
  )
}
