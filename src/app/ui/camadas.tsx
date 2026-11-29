// Camadas por cima (spec RC-13 a RC-16, RA-5; DESIGN.md §5, §6, §8, §8b; ADR 0004 · D2).
// Menu: padrão "Menu Button" do WAI-ARIA APG. Janelinha, folha e painel: <dialog> nativo com showModal()
// (página de trás inerte, Esc fecha); o foco volta a quem abriu. Texto recebido pronto (RC-23).
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Botao, BotaoIcone } from './botao'
import { Icone, type NomeIcone } from './icone'

export interface ItemMenu {
  id: string
  rotulo: string
  /** Excluir: texto vermelho */
  perigo?: boolean
  /** a função ainda não existe: nome esmaecido, com a nota "em desenvolvimento", sem efeito (DESIGN.md §8) */
  emDesenvolvimento?: boolean
  /** a escolha atual (ex.: "Dia" no "Dia ▾"): o `check` ao lado (DESIGN.md §5) */
  atual?: boolean
  onSelecionar?: () => void
}

interface MenuAcoesBase {
  /** "Opções" (computador: botão claro "Opções ▾"; celular e linha: ⋮ com este nome) */
  nome: string
  itens: readonly ItemMenu[]
  /** lado do botão em que o menu se alinha: 'inicio' (botão à esquerda) ou 'fim' (⋮ no fim da linha, barra do topo) */
  alinhar?: 'inicio' | 'fim'
  /** nota embaixo do nome do item que ainda não existe: "em desenvolvimento" (recebido pronto, RC-23) */
  notaEmDesenvolvimento?: string
}

/** Com o próprio gatilho (o jeito de sempre). */
export interface MenuAcoesComGatilho extends MenuAcoesBase {
  /**
   * botao = claro ("Opções ▾", "Dia ▾"); principal = preto, a ação principal da tela ("+ Adicionar ▾", DESIGN.md §5;
   * uma por tela); icone = ⋮
   */
  gatilho: 'botao' | 'principal' | 'icone'
  /** ícone do gatilho com nome ("+ Adicionar ▾": plus; "Dia ▾": calendar-range) */
  icone?: NomeIcone
  disabled?: boolean
  aberto?: undefined
}

/**
 * Aberto por um gatilho de fora (ADR 0006 · D12; menu do horário vazio da grade no computador): quem usa diz se está
 * aberto e fecha em onFechar; a âncora é o elemento que abriu, que dá a posição do menu e recebe o foco de volta.
 */
export interface MenuAcoesAbertoDeFora extends MenuAcoesBase {
  gatilho?: undefined
  aberto: boolean
  onFechar: () => void
  ancora: HTMLElement | null
  /** topo do menu, à vista: "10:00 · Lia Moura" (DESIGN.md §7b·13); também o nome do menu no leitor */
  titulo?: string
}

export type MenuAcoesProps = MenuAcoesComGatilho | MenuAcoesAbertoDeFora

/** O que uma tecla faz no menu aberto (padrão Menu Button do APG): ir a um item, fechar com ou sem devolver o foco. */
export function teclaDoMenu(
  tecla: string,
  atual: number,
  ultimo: number,
): { foco: number } | { fechar: 'devolvendo' | 'sem-foco' } | null {
  if (tecla === 'Escape') return { fechar: 'devolvendo' }
  if (tecla === 'Tab') return { fechar: 'sem-foco' }
  const destino: Record<string, number> = {
    ArrowDown: atual >= ultimo ? 0 : atual + 1,
    ArrowUp: atual <= 0 ? ultimo : atual - 1,
    Home: 0,
    End: ultimo,
  }
  const alvo = destino[tecla]
  return alvo === undefined ? null : { foco: alvo }
}

/** Fecha o menu aberto de fora: avisa quem usa e, se pedido, devolve o foco à âncora. */
export function fecharAbertoDeFora(
  props: Readonly<{ onFechar: () => void; ancora: { focus: () => void } | null }>,
  devolverFoco: boolean,
) {
  props.onFechar()
  if (devolverFoco) props.ancora?.focus()
}

export function MenuAcoes(props: Readonly<MenuAcoesProps>) {
  const { nome, itens, alinhar = 'inicio', notaEmDesenvolvimento } = props
  const deFora = props.aberto !== undefined
  const [abertoProprio, setAbertoProprio] = useState(false)
  const aberto = props.aberto ?? abertoProprio
  const idMenu = useId()
  const botao = useRef<HTMLButtonElement>(null)
  const raiz = useRef<HTMLDivElement>(null)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const lista = useRef<HTMLDivElement>(null)
  // a âncora e o onFechar mais novos, para os efeitos não dependerem de cada render; useLayoutEffect, para já valer
  // no cálculo da posição logo abaixo (os efeitos de layout rodam na ordem em que aparecem)
  const deForaAgora = useRef(props)
  useLayoutEffect(() => {
    deForaAgora.current = props
  })

  // O menu aberto fica dentro da tela, a --margem de cada borda (DESIGN.md §4): desloca só o que sobrar.
  // Aberto de fora: fica logo abaixo da âncora; se não cabe embaixo, logo acima.
  useLayoutEffect(() => {
    const el = lista.current
    if (!aberto || !el) return
    const estilo = getComputedStyle(el)
    const margem = Number.parseFloat(estilo.getPropertyValue('--margem')) || 0
    const largura = document.documentElement.clientWidth
    if (deFora) {
      const atual = deForaAgora.current
      const ancora = atual.aberto !== undefined ? atual.ancora : null
      if (!ancora) return
      const folga = Number.parseFloat(estilo.getPropertyValue('--sp-4')) || 0
      const a = ancora.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      const altura = document.documentElement.clientHeight
      const x = Math.min(Math.max(a.left, margem), largura - margem - r.width)
      const embaixo = a.bottom + folga
      const y = embaixo + r.height <= altura - margem ? embaixo : Math.max(margem, a.top - folga - r.height)
      el.style.setProperty('--ancora-x', `${Math.round(x)}px`)
      el.style.setProperty('--ancora-y', `${Math.round(y)}px`)
      return
    }
    el.style.setProperty('--desloca-menu', '0')
    const r = el.getBoundingClientRect()
    let desloca = 0
    if (r.right > largura - margem) desloca = largura - margem - r.right
    if (r.left + desloca < margem) desloca = margem - r.left
    el.style.setProperty('--desloca-menu', `${desloca}px`)
  }, [aberto, deFora])

  useEffect(() => {
    if (!aberto) return
    refs.current[0]?.focus()
    function fora(evento: MouseEvent) {
      const alvo = evento.target as Node
      if (deFora) {
        const atual = deForaAgora.current
        if (atual.aberto === undefined) return
        if (lista.current?.contains(alvo) || atual.ancora?.contains(alvo)) return
        atual.onFechar()
        return
      }
      if (raiz.current && !raiz.current.contains(alvo)) setAbertoProprio(false)
    }
    document.addEventListener('mousedown', fora)
    return () => document.removeEventListener('mousedown', fora)
  }, [aberto, deFora])

  function fechar(devolverFoco: boolean) {
    const atual = deForaAgora.current
    if (atual.aberto !== undefined) {
      fecharAbertoDeFora(atual, devolverFoco)
      return
    }
    setAbertoProprio(false)
    if (devolverFoco) botao.current?.focus()
  }

  function tecladoMenu(evento: KeyboardEvent<HTMLDivElement>) {
    const atual = refs.current.findIndex((el) => el === document.activeElement)
    const acao = teclaDoMenu(evento.key, atual, itens.length - 1)
    if (!acao) return
    if ('fechar' in acao) {
      if (acao.fechar === 'devolvendo') evento.preventDefault()
      fechar(acao.fechar === 'devolvendo')
      return
    }
    evento.preventDefault()
    refs.current[acao.foco]?.focus()
  }

  function tecladoBotao(evento: KeyboardEvent<HTMLButtonElement>) {
    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault()
      setAbertoProprio(true)
    }
  }

  const botoesDosItens = itens.map((item, indice) => (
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
        item.perigo ? 'ds-menu__item--perigo' : '',
        item.emDesenvolvimento ? 'ds-menu__item--em-desenvolvimento' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => {
        if (item.emDesenvolvimento) return
        item.onSelecionar?.()
        fechar(true)
      }}
    >
      {item.emDesenvolvimento || item.atual ? (
        <>
          {item.emDesenvolvimento && notaEmDesenvolvimento ? (
            // a nota na linha de baixo, alinhada ao nome (ADR 0006 · D12): ao lado, o menu estreito quebra em duas colunas
            <span className="ds-menu__textos">
              <span className="ds-menu__rotulo">{item.rotulo}</span>{' '}
              <span className="ds-menu__nota">{notaEmDesenvolvimento}</span>
            </span>
          ) : (
            <span className="ds-menu__rotulo">{item.rotulo}</span>
          )}
          {item.atual ? <Icone nome="check" tamanho="18" /> : null}
        </>
      ) : (
        item.rotulo
      )}
    </button>
  ))

  if (props.aberto !== undefined) {
    const titulo = props.titulo
    return (
      <div ref={lista} className="ds-menu__lista ds-menu__lista--ancorado" hidden={!aberto} onKeyDown={tecladoMenu}>
        {titulo ? (
          <p className="ds-menu__topo" aria-hidden="true">
            {titulo}
          </p>
        ) : null}
        <div id={idMenu} role="menu" aria-label={titulo ?? nome} className="ds-menu__itens">
          {botoesDosItens}
        </div>
      </div>
    )
  }

  const { gatilho, icone, disabled } = props
  const comum = {
    ref: botao,
    disabled,
    'aria-haspopup': 'menu' as const,
    'aria-expanded': aberto,
    'aria-controls': idMenu,
    onClick: () => setAbertoProprio((a) => !a),
    onKeyDown: tecladoBotao,
  }

  return (
    <div className="ds-menu" ref={raiz}>
      {gatilho === 'icone' ? (
        <BotaoIcone {...comum} nome={nome} icone="ellipsis-vertical" />
      ) : (
        <Botao {...comum} variante={gatilho === 'principal' ? 'principal' : 'claro'} icone={icone} seta>
          {nome}
        </Botao>
      )}
      <div ref={lista} id={idMenu} role="menu" aria-label={nome} className={`ds-menu__lista ds-menu__lista--${alinhar}`} hidden={!aberto} onKeyDown={tecladoMenu}>
        {botoesDosItens}
      </div>
    </div>
  )
}

export interface RotulosAcoesLinha {
  editar: string
  duplicar: string
  arquivar: string
  excluir: string
}

export interface MenuAcoesLinhaProps {
  /** "Opções de <item>" */
  nome: string
  rotulos: RotulosAcoesLinha
  onSelecionar?: (acao: keyof RotulosAcoesLinha) => void
  /** no fim da linha (padrão) o menu se alinha ao fim */
  alinhar?: 'inicio' | 'fim'
}

/** ⋮ da linha: Editar · Duplicar · Arquivar · Excluir, nesta ordem; Excluir em vermelho (DESIGN.md §6) */
export function MenuAcoesLinha({ nome, rotulos, onSelecionar, alinhar = 'fim' }: Readonly<MenuAcoesLinhaProps>) {
  const ordem = ['editar', 'duplicar', 'arquivar', 'excluir'] as const
  const itens = ordem.map((acao) => ({
    id: acao,
    rotulo: rotulos[acao],
    perigo: acao === 'excluir',
    onSelecionar: () => onSelecionar?.(acao),
  }))
  return <MenuAcoes nome={nome} gatilho="icone" itens={itens} alinhar={alinhar} />
}

type TipoCamada = 'janelinha' | 'folha' | 'painel'

interface CamadaProps {
  tipo: TipoCamada
  aberta: boolean
  onFechar: () => void
  titulo: string
  /** nome do ✕ ("Fechar"); a janelinha não tem ✕ */
  nomeFechar?: string
  children: ReactNode
  rodape?: ReactNode
  /** ações no cabeçalho, antes do ✕ (o ⋮ do bloqueio, DESIGN.md §7b·17); só folha e painel */
  acoes?: ReactNode
}

function Camada({ tipo, aberta, onFechar, titulo, nomeFechar, children, rodape, acoes }: Readonly<CamadaProps>) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const anterior = useRef<HTMLElement | null>(null)
  const idTitulo = useId()
  // quem chama já fechou (Cancelar, Confirmar)? então o evento "close" não chama onFechar de novo
  const abertaAgora = useRef(aberta)
  useEffect(() => {
    abertaAgora.current = aberta
  }, [aberta])

  useEffect(() => {
    const el = dialogo.current
    if (!el) return
    if (aberta && !el.open) {
      anterior.current = document.activeElement as HTMLElement | null
      el.showModal()
    } else if (!aberta && el.open) {
      el.close()
    }
  }, [aberta])

  function aoFechar() {
    // Esc ou ✕: o navegador fechou e a prop ainda diz aberta
    if (abertaAgora.current) onFechar()
    anterior.current?.focus()
  }

  return (
    <dialog ref={dialogo} className={`ds-camada ds-camada--${tipo}`} aria-labelledby={idTitulo} onClose={aoFechar}>
      {tipo === 'folha' ? <span className="ds-camada__pegador" aria-hidden="true" /> : null}
      <div className="ds-camada__cabecalho">
        <h2 id={idTitulo} className="ds-camada__titulo">
          {titulo}
        </h2>
        {acoes ? <div className="ds-camada__acoes">{acoes}</div> : null}
        {nomeFechar ? <BotaoIcone nome={nomeFechar} icone="x" onClick={() => dialogo.current?.close()} /> : null}
      </div>
      <div className="ds-camada__corpo">{children}</div>
      {rodape ? <div className="ds-camada__rodape">{rodape}</div> : null}
    </dialog>
  )
}

export interface JanelinhaProps {
  aberta: boolean
  onFechar: () => void
  /** 'Excluir "Corte feminino"?' */
  titulo: string
  texto: string
  rotuloCancelar: string
  /** "Excluir": texto vermelho, sem fundo (DESIGN.md §8; não a imagem 06) */
  rotuloConfirmar: string
  onConfirmar: () => void
}

/** Janelinha de confirmação para o que não se desfaz (340) */
export function Janelinha({ aberta, onFechar, titulo, texto, rotuloCancelar, rotuloConfirmar, onConfirmar }: Readonly<JanelinhaProps>) {
  return (
    <Camada
      tipo="janelinha"
      aberta={aberta}
      onFechar={onFechar}
      titulo={titulo}
      rodape={
        <>
          <Botao variante="claro" onClick={onFechar}>
            {rotuloCancelar}
          </Botao>
          <Botao
            variante="excluir"
            onClick={() => {
              onConfirmar()
              onFechar()
            }}
          >
            {rotuloConfirmar}
          </Botao>
        </>
      }
    >
      <p className="ds-camada__texto">{texto}</p>
    </Camada>
  )
}

export interface FolhaPainelProps {
  aberta: boolean
  onFechar: () => void
  titulo: string
  nomeFechar: string
  children: ReactNode
  /** botões do rodapé; o de confirmar é o preto da camada */
  rodape?: ReactNode
  /** ações no cabeçalho, depois do título e antes do ✕ (ordem do DESIGN.md §7b·17: ⋮ e depois ✕) */
  acoes?: ReactNode
}

/** Folha de baixo (celular): canto 28 no topo */
export function Folha(props: Readonly<FolhaPainelProps>) {
  return <Camada tipo="folha" {...props} />
}

/** Painel à direita (computador): 480 */
export function Painel(props: Readonly<FolhaPainelProps>) {
  return <Camada tipo="painel" {...props} />
}

export interface LinhaQueAbreProps {
  rotulo: string
  /** valor à direita: "Última visita" */
  valor?: ReactNode
  children: ReactNode
  inicialAberta?: boolean
}

/** Linha da folha ou do painel que abre com ▾/▴ */
export function LinhaQueAbre({ rotulo, valor, children, inicialAberta = false }: Readonly<LinhaQueAbreProps>) {
  const [aberta, setAberta] = useState(inicialAberta)
  const id = useId()
  return (
    <div className="ds-abre">
      <button type="button" className="ds-abre__cabecalho" aria-expanded={aberta} aria-controls={id} onClick={() => setAberta((a) => !a)}>
        <span className="ds-abre__rotulo">{rotulo}</span>
        {valor ? <span className="ds-abre__valor">{valor}</span> : null}
        <Icone nome={aberta ? 'chevron-up' : 'chevron-down'} tamanho="16" />
      </button>
      <div id={id} className="ds-abre__corpo" hidden={!aberta}>
        {children}
      </div>
    </div>
  )
}

export interface AvisoProps {
  /** "Serviço salvo"; sem mensagem, a região fica vazia (pronta para anunciar) */
  mensagem?: string
  /** "Desfazer", quando der */
  rotuloDesfazer?: string
  onDesfazer?: () => void
}

/** Aviso embaixo depois de uma ação (role=status, anunciado ao leitor) */
export function Aviso({ mensagem, rotuloDesfazer, onDesfazer }: Readonly<AvisoProps>) {
  return (
    <div role="status" className="ds-aviso-regiao">
      {mensagem ? (
        <div className="ds-aviso">
          <Icone nome="circle-check" tamanho="18" className="ds-aviso__icone" />
          <span>{mensagem}</span>
          {rotuloDesfazer ? (
            <button type="button" className="ds-aviso__desfazer" onClick={onDesfazer}>
              {rotuloDesfazer}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
