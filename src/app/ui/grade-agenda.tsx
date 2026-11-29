// Grade do dia da Agenda (DESIGN.md §7b·1 a ·5, ·8, ·12, ·13; ADR 0006 · D12). Só desenha: a faixa de horas, a
// posição de cada cartão (minuto, lado a lado, "+N") e o "agora" chegam prontos de quem usa (domínio grade.ts e
// dia.ts). Texto recebido pronto (RC-23). Todo dia tem 24 h na hora de parede do estúdio (E74): a coluna das horas
// mostra cada hora uma vez, como vier.
// Posição: minutos e lados vão para variáveis CSS pela referência do elemento (como o --desloca-menu de
// camadas.tsx); a medida em si fica no tokens.css (--h-hora, RT-9).
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react'
import { Icone } from './icone'
import { Status, StatusIcone, type TipoStatus } from './etiqueta-status'

/** Grava números em variáveis CSS do elemento (sem medida: a medida é do tokens.css). */
function variaveis(valores: Readonly<Record<string, number>>) {
  return (el: HTMLElement | null) => {
    if (!el) return
    for (const [nome, valor] of Object.entries(valores)) el.style.setProperty(nome, String(valor))
  }
}

/** Liga a referência interna e a de quem usa (função ou objeto). */
function juntarRefs<T>(interna: { current: T | null }, externa?: Ref<T>) {
  return (el: T | null) => {
    interna.current = el
    if (typeof externa === 'function') externa(el)
    else if (externa) externa.current = el
  }
}

export interface HoraDaGrade {
  id: string
  /** "08:00" */
  rotulo: string
}

export interface CartaoAgenda {
  id: string
  /** mais = o cartão "+N" no 3º lugar, quando há 4 ou mais lado a lado (DESIGN.md §7b·5) */
  tipo: 'agendamento' | 'bloqueio' | 'mais'
  /** minutos desde o começo da faixa */
  inicioMin: number
  duracaoMin: number
  /** lugar lado a lado: 0, 1 ou 2 de `lados` (no máximo 3) */
  lado?: number
  lados?: number
  /** nome da cliente · "Bloqueio · Almoço" · "Bloqueio" · "+2" */
  titulo: string
  /** "10:00" */
  hora: string
  /** "10:00–11:00" */
  intervalo: string
  servico?: string
  status?: { tipo: TipoStatus; rotulo: string }
  /** nome completo no leitor; começa pelo texto à vista, `textoDoCartao` (WCAG 2.5.3) */
  nome: string
}

export interface HorarioVazioDaColuna {
  /** minutos desde o começo da faixa (no quarto de hora) */
  inicioMin: number
  /** nome no leitor: "10:00 · Lia Moura" */
  rotulo: string
  /** escolhido (1 h em --btn com o anel do escolhido e canto 10; E71·1·B); sem isso, só o ponto de Tab */
  escolhido: boolean
  /** o menu do horário está aberto */
  aberto: boolean
  onAbrir?: () => void
  onTecla?: (evento: KeyboardEvent<HTMLButtonElement>) => void
  ref?: Ref<HTMLButtonElement>
}

export interface ColunaAgenda {
  id: string
  /** nome de exibição; sem ele, "Sem nome" (E71·3·A) */
  nome: string
  /** iniciais já prontas; vazio → o ícone `user` na bolinha (E71·3·A) */
  iniciais: string
  cartoes: readonly CartaoAgenda[]
  /** ponto de Tab "horário vazio" e o horário escolhido (spec RF-13); ausente onde a pessoa não grava (RF-11) */
  vazio?: HorarioVazioDaColuna
}

export interface AgoraDaGrade {
  /** minutos desde o começo da faixa */
  minuto: number
  /** "10:42" */
  rotulo: string
  /** "Agora, 10:42" */
  nomeLeitor: string
}

/** Vazio ou sem resultado dentro da grade, sobre as linhas, num trecho da faixa (ficha v4; DESIGN.md §8). */
export interface EstadoDaGrade {
  /** o estado já pronto (EstadoVazio, SemResultado ou o da tela) */
  conteudo: ReactNode
  /** minutos desde o começo da faixa (na Agenda, 09:00) */
  inicioMin: number
  /** na Agenda, das 09:00 às 13:00: 240 */
  duracaoMin: number
}

/** Rolagem da grade ao abrir um dia (DESIGN.md §7b·2; ADR 0006 · D17). A peça mede a altura à vista e rola sozinha. */
export interface RolagemDaGrade {
  /** muda quando a grade abre outro dia: rola de novo */
  chave: string
  /** o minuto da faixa que fica no alto, dado quantos minutos cabem à vista (rolagemInicial do domínio) */
  minutoInicial: (minutosVisiveis: number) => number
  /**
   * o começo da faixa, em minutos de um ponto fixo do dia (ex.: desde 00:00): se muda sem mudar a `chave` (a faixa
   * alargou pelo "agora"), a mesma hora fica no alto, sem salto
   */
  inicioDaFaixa: number
}

export interface GradeAgendaProps {
  /** nome da região: "Agenda de sex, 4 dez 2026" */
  nome: string
  horas: readonly HoraDaGrade[]
  colunas: readonly ColunaAgenda[]
  /** só no dia de hoje (DESIGN.md §7b·12) */
  agora?: AgoraDaGrade
  /** toque num lugar vazio da coluna: o minuto do quarto de hora tocado, desde o começo da faixa (§7b·13) */
  onTocarVazio?: (colunaId: string, minuto: number) => void
  onAbrirCartao?: (colunaId: string, cartaoId: string) => void
  /** a rolagem ao abrir o dia; sem ela, a grade abre no alto */
  rolagem?: RolagemDaGrade
  /** vazio ou sem resultado, desenhado pela peça na área das colunas, no meio da parte à vista */
  estado?: EstadoDaGrade
  /** a caixa que rola */
  refRolagem?: Ref<HTMLDivElement>
}

const MINUTOS_POR_HORA = 60
const PASSO = 15

/**
 * A hora cheia do agora (0 = a primeira da faixa) e os minutos dentro dela, para a pílula da hora (grade-agenda.css):
 * o agora no fim exato da faixa fica na última hora, com 60 minutos.
 */
export function estiloDaPilulaDoAgora(minuto: number, horas: number): { '--hora-cheia': number; '--min-na-hora': number } {
  const hora = Math.max(0, Math.min(Math.floor(minuto / MINUTOS_POR_HORA), horas - 1))
  return { '--hora-cheia': hora, '--min-na-hora': minuto - hora * MINUTOS_POR_HORA }
}

/** Os três conteúdos do cartão pela duração (DESIGN.md §7b·4): 1 h ou mais, 45 min, menos */
export function tamanhoDoCartao(duracaoMin: number): 'grande' | 'medio' | 'curto' {
  if (duracaoMin >= 60) return 'grande'
  if (duracaoMin >= 45) return 'medio'
  return 'curto'
}

function Marca({ cartao, so }: Readonly<{ cartao: CartaoAgenda; so: 'icone' | 'palavra' }>) {
  if (cartao.tipo === 'bloqueio') return <Icone nome="lock" tamanho="14" className="ds-grade__cadeado" />
  if (!cartao.status) return null
  return so === 'icone' ? <StatusIcone {...cartao.status} /> : <Status {...cartao.status} />
}

/**
 * O texto à vista do cartão, na ordem em que aparece, com um espaço entre as partes. O nome no leitor (`nome`) tem de
 * começar por ele (WCAG 2.5.3): o leitor e o comando de voz acham o cartão pelo que se lê.
 */
export function textoDoCartao(cartao: CartaoAgenda): string {
  if (cartao.tipo === 'mais') return cartao.titulo
  const servico = cartao.servico ? ` · ${cartao.servico}` : ''
  const tamanho = tamanhoDoCartao(cartao.duracaoMin)
  // nos cartões menores o status é só o ícone (nome dele no leitor, fora do texto à vista)
  if (tamanho === 'curto') return `${cartao.hora} ${cartao.titulo}`
  if (tamanho === 'medio') return `${cartao.titulo} ${cartao.hora}${servico}`
  const status = cartao.tipo === 'agendamento' && cartao.status ? ` ${cartao.status.rotulo}` : ''
  return `${cartao.titulo} ${cartao.intervalo}${servico}${status}`
}

// Entre as partes vai um espaço de texto ({' '}): o flex não o desenha, mas o texto do cartão não cola as palavras.
function Conteudo({ cartao }: Readonly<{ cartao: CartaoAgenda }>) {
  if (cartao.tipo === 'mais') return <span className="ds-grade__mais">{cartao.titulo}</span>
  const tamanho = tamanhoDoCartao(cartao.duracaoMin)
  const servico = cartao.servico ? ` · ${cartao.servico}` : ''
  if (tamanho === 'curto') {
    return (
      <span className="ds-grade__linha">
        <span className="ds-grade__texto">
          <span className="ds-grade__hora-cartao">{cartao.hora}</span> {cartao.titulo}
        </span>{' '}
        <Marca cartao={cartao} so="icone" />
      </span>
    )
  }
  if (tamanho === 'medio') {
    return (
      <>
        <span className="ds-grade__linha">
          {cartao.tipo === 'bloqueio' ? <Marca cartao={cartao} so="icone" /> : null}
          <span className="ds-grade__titulo">{cartao.titulo}</span>{' '}
          {cartao.tipo === 'agendamento' ? <Marca cartao={cartao} so="icone" /> : null}
        </span>{' '}
        <span className="ds-grade__detalhe">
          {cartao.hora}
          {servico}
        </span>
      </>
    )
  }
  return (
    <>
      <span className="ds-grade__linha">
        {cartao.tipo === 'bloqueio' ? <Marca cartao={cartao} so="icone" /> : null}
        <span className="ds-grade__titulo">{cartao.titulo}</span>
      </span>{' '}
      <span className="ds-grade__detalhe">
        {cartao.intervalo}
        {servico}
      </span>
      {cartao.tipo === 'agendamento' && cartao.status ? (
        <>
          {' '}
          <Marca cartao={cartao} so="palavra" />
        </>
      ) : null}
    </>
  )
}

function Coluna({
  coluna,
  minutosDaFaixa,
  onTocarVazio,
  onAbrirCartao,
}: Readonly<{
  coluna: ColunaAgenda
  minutosDaFaixa: number
  onTocarVazio?: GradeAgendaProps['onTocarVazio']
  onAbrirCartao?: GradeAgendaProps['onAbrirCartao']
}>) {
  function tocar(evento: MouseEvent<HTMLDivElement>) {
    // só o toque no fundo da coluna: cartão e horário vazio têm o próprio botão
    if (evento.target !== evento.currentTarget || !onTocarVazio) return
    const r = evento.currentTarget.getBoundingClientRect()
    if (r.height <= 0) return
    const minuto = ((evento.clientY - r.top) / r.height) * minutosDaFaixa
    const quarto = Math.min(Math.max(Math.floor(minuto / PASSO) * PASSO, 0), minutosDaFaixa - PASSO)
    onTocarVazio(coluna.id, quarto)
  }
  const vazio = coluna.vazio
  return (
    <div className="ds-grade__coluna" onClick={tocar}>
      {vazio ? (
        <button
          ref={(el) => {
            variaveis({ '--ini': vazio.inicioMin, '--dur': MINUTOS_POR_HORA })(el)
            if (typeof vazio.ref === 'function') vazio.ref(el)
            else if (vazio.ref) vazio.ref.current = el
          }}
          type="button"
          className={vazio.escolhido ? 'ds-grade__vazio ds-grade__vazio--escolhido' : 'ds-grade__vazio'}
          aria-label={vazio.rotulo}
          aria-haspopup="menu"
          aria-expanded={vazio.aberto}
          onClick={vazio.onAbrir}
          onKeyDown={vazio.onTecla}
        />
      ) : null}
      {coluna.cartoes.map((cartao) => (
        <button
          key={cartao.id}
          ref={variaveis({
            '--ini': cartao.inicioMin,
            '--dur': cartao.duracaoMin,
            '--lado': cartao.lado ?? 0,
            '--lados': cartao.lados ?? 1,
          })}
          type="button"
          className={`ds-grade__cartao ds-grade__cartao--${cartao.tipo === 'mais' ? 'mais' : tamanhoDoCartao(cartao.duracaoMin)}`}
          aria-label={cartao.nome}
          onClick={() => onAbrirCartao?.(coluna.id, cartao.id)}
        >
          <Conteudo cartao={cartao} />
        </button>
      ))}
    </div>
  )
}

/**
 * Onde a caixa rola ao abrir o dia, em px: os minutos à vista são a altura da caixa menos o cabeçalho das colunas;
 * `minutoInicial` diz o minuto do alto. Sem medida (px 0), fica em 0.
 */
export function rolagemAoAbrir(
  alturaDaCaixa: number,
  alturaDoTopo: number,
  pxPorMinuto: number,
  minutoInicial: (minutosVisiveis: number) => number,
): number {
  if (pxPorMinuto <= 0) return 0
  return minutoInicial(Math.max(0, (alturaDaCaixa - alturaDoTopo) / pxPorMinuto)) * pxPorMinuto
}

/** Quanto somar à rolagem quando a faixa começa mais cedo (ou mais tarde) no mesmo dia: a mesma hora fica no alto. */
export const ajusteSemSalto = (inicioAntes: number, inicioAgora: number, pxPorMinuto: number): number =>
  (inicioAntes - inicioAgora) * pxPorMinuto

/** px por minuto, do token --h-hora (fonte única: tokens.css); sem ele, 0. */
function pxPorMinuto(el: HTMLElement): number {
  const h = Number.parseFloat(getComputedStyle(el).getPropertyValue('--h-hora'))
  return Number.isFinite(h) && h > 0 ? h / MINUTOS_POR_HORA : 0
}

export function GradeAgenda({
  nome,
  horas,
  colunas,
  agora,
  onTocarVazio,
  onAbrirCartao,
  rolagem: pedidoDeRolagem,
  estado,
  refRolagem,
}: Readonly<GradeAgendaProps>) {
  const rolagem = useRef<HTMLDivElement | null>(null)
  const topo = useRef<HTMLDivElement | null>(null)
  const [rolaParaOLado, setRolaParaOLado] = useState(false)
  const minutosDaFaixa = horas.length * MINUTOS_POR_HORA
  // o pedido mais novo, para os efeitos não dependerem de cada render (a função muda a cada render de quem usa)
  const pedidoAgora = useRef(pedidoDeRolagem)
  useLayoutEffect(() => {
    pedidoAgora.current = pedidoDeRolagem
  })

  // Rolagem inicial: ao abrir o dia (chave nova), o minuto pedido fica no alto, abaixo do cabeçalho das colunas
  const chave = pedidoDeRolagem?.chave
  useLayoutEffect(() => {
    const el = rolagem.current
    const pedido = pedidoAgora.current
    if (!el || !pedido) return
    const px = pxPorMinuto(el)
    if (px === 0) return
    el.scrollTop = rolagemAoAbrir(el.clientHeight, topo.current?.getBoundingClientRect().height ?? 0, px, pedido.minutoInicial)
  }, [chave])

  // A faixa alargada pelo "agora" depois de montar, no mesmo dia: a mesma hora fica no alto, sem salto (D17)
  const inicioDaFaixa = pedidoDeRolagem?.inicioDaFaixa
  const antes = useRef({ chave, inicioDaFaixa })
  useLayoutEffect(() => {
    const el = rolagem.current
    const anterior = antes.current
    if (el && inicioDaFaixa !== undefined && anterior.inicioDaFaixa !== undefined && anterior.chave === chave && inicioDaFaixa !== anterior.inicioDaFaixa) {
      el.scrollTop += ajusteSemSalto(anterior.inicioDaFaixa, inicioDaFaixa, pxPorMinuto(el))
    }
    antes.current = { chave, inicioDaFaixa }
  }, [chave, inicioDaFaixa])

  // Esmaecido na ponta só enquanto há colunas escondidas à direita (DESIGN.md §7b·6)
  useEffect(() => {
    const el = rolagem.current
    if (!el) return
    const conferir = () => setRolaParaOLado(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    conferir()
    el.addEventListener('scroll', conferir, { passive: true })
    const observador = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(conferir)
    observador?.observe(el)
    return () => {
      el.removeEventListener('scroll', conferir)
      observador?.disconnect()
    }
  }, [colunas.length])

  return (
    <section className="ds-grade" aria-label={nome}>
      <div
        ref={juntarRefs(rolagem, refRolagem)}
        className={rolaParaOLado ? 'ds-grade__rolagem ds-grade__rolagem--rola' : 'ds-grade__rolagem'}
      >
        <div className="ds-grade__tabela" ref={variaveis({ '--horas': horas.length })}>
          <div className="ds-grade__topo" ref={topo}>
            <div className="ds-grade__canto" />
            {colunas.map((c) => (
              <div key={c.id} className="ds-grade__cabecalho">
                <span className="ds-grade__bolinha" aria-hidden="true">
                  {c.iniciais === '' ? <Icone nome="user" tamanho="14" /> : c.iniciais}
                </span>
                <span className="ds-grade__nome">{c.nome}</span>
              </div>
            ))}
          </div>
          <div className="ds-grade__corpo">
            <div className="ds-grade__horas" aria-hidden="true">
              {horas.map((h) => (
                <span key={h.id} className="ds-grade__hora">
                  {h.rotulo}
                </span>
              ))}
              {agora ? (
                // a hora cheia e os minutos dentro dela: a pílula fica entre o rótulo desta hora e o da seguinte, sem
                // cobrir nenhum (ADR 0006 · D12; grade-agenda.css)
                <span
                  className="ds-grade__agora-hora"
                  ref={variaveis(estiloDaPilulaDoAgora(agora.minuto, horas.length))}
                >
                  {agora.rotulo}
                </span>
              ) : null}
            </div>
            <div className="ds-grade__colunas">
              {estado ? (
                // no trecho pedido, sobre as linhas; o conteúdo no meio da parte à vista (grade-agenda.css)
                <div className="ds-grade__estado" ref={variaveis({ '--ini': estado.inicioMin, '--dur': estado.duracaoMin })}>
                  <div className="ds-grade__estado-conteudo">{estado.conteudo}</div>
                </div>
              ) : null}
              {agora ? <span className="ds-grade__agora" ref={variaveis({ '--ini': agora.minuto })} aria-hidden="true" /> : null}
              {colunas.map((c) => (
                <Coluna key={c.id} coluna={c} minutosDaFaixa={minutosDaFaixa} onTocarVazio={onTocarVazio} onAbrirCartao={onAbrirCartao} />
              ))}
            </div>
          </div>
        </div>
      </div>
      {agora ? <span className="ds-so-leitor">{agora.nomeLeitor}</span> : null}
    </section>
  )
}

export interface AvisoTetoProps {
  /** "Há mais de 200 pessoas na agenda. ..." ou "Este dia tem mais de 500 itens ..." (DESIGN.md §7b, nomes) */
  mensagem: string
}

/** Linha de aviso do teto, acima da grade, com circle-alert (DESIGN.md §7b·8; spec RN-08) */
export function AvisoTeto({ mensagem }: Readonly<AvisoTetoProps>) {
  return (
    <p className="ds-grade-aviso" role="status">
      <Icone nome="circle-alert" tamanho="18" />
      <span>{mensagem}</span>
    </p>
  )
}
