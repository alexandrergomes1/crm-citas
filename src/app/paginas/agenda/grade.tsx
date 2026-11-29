// Grade do dia na tela (spec RF-04, RF-05, RF-11, RF-13, RF-14, RF-21, RN-05, RN-11; DESIGN.md §7b·1 a ·5, ·12, ·13;
// E54·1, E59·A, E60·3·A, E71·1·B, E71·3·A, E72·1·A, E74; plan.md §3.2 e §5.6; ADR 0006 · D17).
// Só compõe: a faixa (08:00–20:00 que se alarga), a rolagem inicial, o lado a lado e a linha do agora vêm do domínio
// (grade.ts, dia.ts); a peça é a grade-agenda do design system.
// Horário vazio (RF-13): cada coluna em que a pessoa grava (pode.criar) tem um ponto de Tab; ↑ e ↓ andam de 15 em 15
// min pelos horários livres da coluna, dentro da faixa; Enter (ou o toque no quarto de hora) abre o menu (computador) ou
// a folha (celular) com "HH:MM · nome" no topo e Novo agendamento · Bloquear horário; Esc fecha e devolve o foco.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Textos } from '@/app/i18n/textos'
import { preencher } from '@/app/i18n/formatar'
import { OPCOES_ADICIONAR, opcoesVisiveis, type OpcaoAdicionar } from '@/app/paginas/adicionar'
import { dataPorExtenso } from '@/app/ui/campos'
import { Folha } from '@/app/ui/camadas'
import { GradeAgenda, tamanhoDoCartao, type CartaoAgenda, type ColunaAgenda } from '@/app/ui/grade-agenda'
import { posicaoDoAgora, rotuloNoDia } from '@/domain/agenda/dia'
import { arrumarLadoALado, faixaVisivel, horasDaFaixa, minutosNaFaixa, rolagemInicial, type FaixaDaGrade } from '@/domain/agenda/grade'
import type { BloqueioDaGrade, DiaDoEstudio, Intervalo, ItemDaGrade, MomentoLocal } from '@/domain/agenda/tipos'
import type { Idioma } from '@/domain/idioma'
import type { ColunaDoDia } from '@/server/agenda/ler-dia'

const MINUTO = 60_000
const PASSO = 15 * MINUTO

/** Iniciais do nome de exibição, calculadas na tela (nunca guardadas; plan.md §4.1). Sem nome → '' (ícone `user`). */
export function iniciaisDe(nome: string | null): string {
  if (!nome) return ''
  const palavras = nome.trim().split(/\s+/).filter(Boolean)
  const primeira = (p: string | undefined) => (p ? (Array.from(p)[0] ?? '') : '')
  const letras = palavras.length > 1 ? primeira(palavras[0]) + primeira(palavras.at(-1)) : primeira(palavras[0])
  return letras.toLocaleUpperCase()
}

/** Nome da coluna: o de exibição ou "Sem nome", igual para todas (RF-21; E71·3·A). Nunca o e-mail. */
export const nomeDaColuna = (textos: Textos, nome: string | null): string => nome ?? textos.agenda.semNome

const cruza = (a: Intervalo, b: Intervalo) => a.inicio < b.fim && b.inicio < a.fim

/** O quarto de hora [m, m + 15) está livre na coluna (nenhum item, mesmo escondido pelo filtro, o ocupa). */
export function quartoLivre(itens: readonly Intervalo[], momento: MomentoLocal): boolean {
  return !itens.some((i) => cruza(i, { inicio: momento, fim: momento + PASSO }))
}

/** Próximo quarto livre da coluna, andando `passo` (±1) a partir de `de`, dentro da faixa; nenhum → null. */
export function proximoLivre(faixa: Intervalo, itens: readonly Intervalo[], de: MomentoLocal, passo: 1 | -1): MomentoLocal | null {
  for (let m = de + passo * PASSO; m >= faixa.inicio && m + PASSO <= faixa.fim; m += passo * PASSO) {
    if (quartoLivre(itens, m)) return m
  }
  return null
}

/** Primeiro quarto livre a partir da abertura (08:00) e, sem nenhum, do começo da faixa. */
function primeiroLivre(faixa: FaixaDaGrade, itens: readonly Intervalo[]): MomentoLocal | null {
  const inicio = Math.max(faixa.inicio, faixa.abertura)
  if (inicio + PASSO <= faixa.fim && quartoLivre(itens, inicio)) return inicio
  return proximoLivre(faixa, itens, inicio, 1) ?? proximoLivre(faixa, itens, inicio, -1)
}

export interface GradeDaAgendaProps {
  textos: Textos
  idioma: Idioma
  desenho: 'computador' | 'celular'
  dia: DiaDoEstudio
  /** as colunas à vista (M menos as escondidas) */
  colunas: readonly ColunaDoDia[]
  /** todos os itens do dia das colunas à vista (a faixa e o "livre" contam todos) */
  todos: readonly ItemDaGrade[]
  /** os itens que os filtros deixam à vista */
  itens: readonly ItemDaGrade[]
  /** hora de parede de agora no fuso do estúdio; null sem o fuso */
  agora: MomentoLocal | null
  onAbrirBloqueio: (bloqueio: BloqueioDaGrade) => void
  onBloquearEm: (colunaId: string, inicio: MomentoLocal) => void
  /** vazio ou sem resultado: desenhado dentro da grade, nas faixas de 09:00 a 13:00 (ficha v4; DESIGN.md §8) */
  estado?: ReactNode
}

/** Faixas de hora inteiras em que o estado da grade fica (09:00 a 13:00). */
const ESTADO_DE = 9 * 60
const ESTADO_ATE = 13 * 60

type Escolha = { colunaId: string; momento: MomentoLocal; menu: boolean }

export function GradeDaAgenda({
  textos,
  idioma,
  desenho,
  dia,
  colunas,
  todos,
  itens,
  agora,
  onAbrirBloqueio,
  onBloquearEm,
  estado,
}: Readonly<GradeDaAgendaProps>) {
  const t = textos.agenda
  const faixa = faixaVisivel(dia, todos, agora)
  const horas = horasDaFaixa(faixa, dia).slice(0, -1)
  const rolagem = useRef<HTMLDivElement | null>(null)
  const vazios = useRef<Record<string, HTMLButtonElement | null>>({})
  const menu = useRef<HTMLDivElement>(null)
  const itensMenu = useRef<Array<HTMLButtonElement | null>>([])
  const [posicoes, setPosicoes] = useState<Record<string, MomentoLocal>>({})
  const [escolha, setEscolha] = useState<Escolha | null>(null)
  // O estado vai para dentro da área das colunas da peça (que rola com a grade); a peça não recebe filhos
  const [areaDasColunas, setAreaDasColunas] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => {
    setAreaDasColunas(rolagem.current?.querySelector<HTMLElement>('.ds-grade__colunas') ?? null)
  }, [colunas.length])
  const posicaoDoEstado = (el: HTMLElement | null) => {
    if (!el) return
    el.style.setProperty('--ini', String(ESTADO_DE - (faixa.inicio - dia.inicio) / MINUTO))
    el.style.setProperty('--dur', String(ESTADO_ATE - ESTADO_DE))
  }

  const doColuna = (id: string) => todos.filter((i) => i.profissionalId === id)
  const posicaoDe = (id: string): MomentoLocal | null => {
    const guardada = posicoes[id]
    const lista = doColuna(id)
    if (guardada !== undefined && guardada >= faixa.inicio && guardada + PASSO <= faixa.fim && quartoLivre(lista, guardada)) return guardada
    return primeiroLivre(faixa, lista)
  }
  const nomeDe = (c: ColunaDoDia) => nomeDaColuna(textos, c.nome)
  const rotuloDoVazio = (c: ColunaDoDia, m: MomentoLocal) => preencher(t.horarioVazio, { hora: rotuloNoDia(m, dia), nome: nomeDe(c) })

  // Rolagem inicial (DESIGN.md §7b·2): 08:00, ou a hora atual a um terço do alto; ao mudar de dia, de novo
  const pxPorMinuto = () => {
    const el = rolagem.current
    const h = el ? Number.parseFloat(getComputedStyle(el).getPropertyValue('--h-hora')) : Number.NaN
    return Number.isFinite(h) && h > 0 ? h / 60 : 0
  }
  useLayoutEffect(() => {
    const el = rolagem.current
    const px = pxPorMinuto()
    if (!el || px === 0) return
    const topo = el.querySelector('.ds-grade__topo')?.getBoundingClientRect().height ?? 0
    const visivel = Math.max(0, (el.clientHeight - topo) / px)
    el.scrollTop = rolagemInicial(faixa, agora, visivel) * px
    // só ao abrir o dia: a mudança do "agora" é tratada abaixo, sem salto
  }, [dia.data])

  // A faixa alargada pelo "agora" depois de montar: a mesma hora fica no alto, sem salto (ADR 0006 · D17)
  const inicioAntes = useRef(faixa.inicio)
  const diaAntes = useRef(dia.data)
  useLayoutEffect(() => {
    const el = rolagem.current
    if (el && diaAntes.current === dia.data && faixa.inicio !== inicioAntes.current) {
      el.scrollTop += ((inicioAntes.current - faixa.inicio) / MINUTO) * pxPorMinuto()
    }
    inicioAntes.current = faixa.inicio
    diaAntes.current = dia.data
  }, [faixa.inicio, dia.data])

  // Menu do horário vazio (computador): perto do horário, primeiro item com o foco, fecha ao tocar fora
  useLayoutEffect(() => {
    if (!escolha?.menu || desenho !== 'computador') return
    const el = menu.current
    const alvo = vazios.current[escolha.colunaId]
    if (!el || !alvo) return
    const r = alvo.getBoundingClientRect()
    el.style.setProperty('--vazio-x', `${Math.round(r.left)}px`)
    el.style.setProperty('--vazio-y', `${Math.round(r.top)}px`)
    itensMenu.current[0]?.focus()
  }, [escolha, desenho])
  useEffect(() => {
    if (!escolha?.menu || desenho !== 'computador') return
    function fora(evento: MouseEvent) {
      if (menu.current && !menu.current.contains(evento.target as Node)) setEscolha(null)
    }
    document.addEventListener('mousedown', fora)
    return () => document.removeEventListener('mousedown', fora)
  }, [escolha, desenho])

  function abrir(colunaId: string, momento: MomentoLocal) {
    setPosicoes((p) => ({ ...p, [colunaId]: momento }))
    setEscolha({ colunaId, momento, menu: true })
  }

  function fecharMenu(devolverFoco: boolean) {
    const id = escolha?.colunaId
    setEscolha(null)
    if (devolverFoco && id) vazios.current[id]?.focus()
  }

  function escolher(opcao: OpcaoAdicionar) {
    if (!escolha || opcao !== 'bloquearHorario') return
    const { colunaId, momento } = escolha
    setEscolha(null)
    onBloquearEm(colunaId, momento)
  }

  function teclaNoVazio(coluna: ColunaDoDia, evento: KeyboardEvent<HTMLButtonElement>) {
    if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return
    evento.preventDefault()
    const atual = posicaoDe(coluna.id)
    if (atual === null) return
    const proximo = proximoLivre(faixa, doColuna(coluna.id), atual, evento.key === 'ArrowDown' ? 1 : -1)
    if (proximo === null) return
    setPosicoes((p) => ({ ...p, [coluna.id]: proximo }))
    requestAnimationFrame(() => vazios.current[coluna.id]?.scrollIntoView({ block: 'nearest' }))
  }

  const colunasDaPeca: ColunaAgenda[] = colunas.map((c) => {
    const { cartoes, mais } = arrumarLadoALado(itens.filter((i) => i.profissionalId === c.id))
    const desenhados: CartaoAgenda[] = cartoes.map(({ item, lugar, lugares }) => cartaoDe(textos, dia, faixa, item, lugar, lugares))
    for (const [i, m] of mais.entries()) {
      desenhados.push({
        id: `mais-${i}`,
        tipo: 'mais',
        inicioMin: minutosNaFaixa(faixa, m.inicio),
        duracaoMin: (m.fim - m.inicio) / MINUTO,
        lado: m.lugar,
        lados: m.lugares,
        titulo: `+${m.itens.length}`,
        hora: rotuloNoDia(m.inicio, dia),
        intervalo: `${rotuloNoDia(m.inicio, dia)}–${rotuloNoDia(m.fim, dia)}`,
        nome: `+${m.itens.length}`,
      })
    }
    const posicao = c.pode.criar ? posicaoDe(c.id) : null
    const escolhida = escolha?.colunaId === c.id ? escolha : null
    return {
      id: c.id,
      nome: nomeDe(c),
      iniciais: iniciaisDe(c.nome),
      cartoes: desenhados,
      ...(posicao === null
        ? {}
        : {
            vazio: {
              inicioMin: minutosNaFaixa(faixa, posicao),
              rotulo: rotuloDoVazio(c, posicao),
              escolhido: escolhida !== null,
              aberto: escolhida?.menu === true,
              onAbrir: () => abrir(c.id, posicao),
              onTecla: (e: KeyboardEvent<HTMLButtonElement>) => teclaNoVazio(c, e),
              ref: (el: HTMLButtonElement | null) => {
                vazios.current[c.id] = el
              },
            },
          }),
    }
  })

  const minutoDoAgora = agora === null ? null : posicaoDoAgora(dia, agora)
  const agoraNaGrade =
    agora === null || minutoDoAgora === null
      ? undefined
      : (() => {
          const hora = rotuloNoDia(dia.inicio + minutoDoAgora * MINUTO, dia)
          return { minuto: minutosNaFaixa(faixa, agora), rotulo: hora, nomeLeitor: preencher(t.agora, { hora }) }
        })()

  const colunaEscolhida = escolha ? colunas.find((c) => c.id === escolha.colunaId) : undefined
  const tituloDoMenu = escolha && colunaEscolhida ? rotuloDoVazio(colunaEscolhida, escolha.momento) : ''
  const opcoes = opcoesVisiveis(colunaEscolhida?.pode.criar === true)

  function tecladoMenu(evento: KeyboardEvent<HTMLDivElement>) {
    const atual = itensMenu.current.findIndex((el) => el === document.activeElement)
    const ultimo = opcoes.length - 1
    const destino: Record<string, number> = { ArrowDown: atual >= ultimo ? 0 : atual + 1, ArrowUp: atual <= 0 ? ultimo : atual - 1, Home: 0, End: ultimo }
    if (evento.key === 'Escape') {
      evento.preventDefault()
      fecharMenu(true)
      return
    }
    if (evento.key === 'Tab') {
      fecharMenu(false)
      return
    }
    const alvo = destino[evento.key]
    if (alvo === undefined) return
    evento.preventDefault()
    itensMenu.current[alvo]?.focus()
  }

  const botaoDaOpcao = (opcao: (typeof OPCOES_ADICIONAR)[number], indice: number, papel: 'menuitem' | undefined) => (
    <button
      key={opcao.id}
      ref={(el) => {
        itensMenu.current[indice] = el
      }}
      type="button"
      role={papel}
      tabIndex={papel ? -1 : undefined}
      aria-disabled={opcao.emDesenvolvimento ? true : undefined}
      className={
        papel
          ? `ds-menu__item${opcao.emDesenvolvimento ? ' ds-menu__item--em-desenvolvimento' : ''}`
          : `ds-folha-opcoes__botao${opcao.emDesenvolvimento ? ' ds-folha-opcoes__botao--em-desenvolvimento' : ''}`
      }
      onClick={() => {
        if (!opcao.emDesenvolvimento) escolher(opcao.id)
      }}
    >
      <span className={papel ? 'ds-menu__rotulo' : 'ds-folha-opcoes__nome'}>{textos.navegacao[opcao.id]}</span>
      {opcao.emDesenvolvimento ? (
        <>
          {' '}
          <span className={papel ? 'ds-menu__nota' : 'ds-folha-opcoes__nota'}>{textos.comum.emDesenvolvimento}</span>
        </>
      ) : null}
    </button>
  )

  return (
    <>
      <GradeAgenda
        nome={dataPorExtenso(dia.data, idioma)}
        horas={horas.map((h) => ({ id: h.rotulo, rotulo: h.rotulo }))}
        colunas={colunasDaPeca}
        agora={agoraNaGrade}
        refRolagem={rolagem}
        onTocarVazio={(colunaId, minuto) => {
          const coluna = colunas.find((c) => c.id === colunaId)
          const momento = faixa.inicio + minuto * MINUTO
          if (!coluna?.pode.criar || !quartoLivre(doColuna(colunaId), momento) || momento + PASSO > faixa.fim) return
          abrir(colunaId, momento)
        }}
        onAbrirCartao={(_colunaId, cartaoId) => {
          const item = itens.find((i) => i.id === cartaoId)
          if (item?.tipo === 'bloqueio') onAbrirBloqueio(item)
        }}
      />
      {estado && areaDasColunas
        ? createPortal(
            <div ref={posicaoDoEstado} className="agenda-grade-estado">
              {estado}
            </div>,
            areaDasColunas,
          )
        : null}
      {desenho === 'computador' && escolha?.menu ? (
        <div ref={menu} className="ds-menu__lista agenda-vazio" onKeyDown={tecladoMenu}>
          <p className="agenda-vazio__topo">{tituloDoMenu}</p>
          <div role="menu" aria-label={tituloDoMenu} className="agenda-vazio__itens">
            {opcoes.map((o, i) => botaoDaOpcao(o, i, 'menuitem'))}
          </div>
        </div>
      ) : null}
      {desenho === 'celular' ? (
        <Folha aberta={escolha?.menu === true} onFechar={() => setEscolha(null)} titulo={tituloDoMenu} nomeFechar={textos.comum.fechar}>
          <ul className="ds-lista">
            {opcoes.map((o, i) => (
              <li key={o.id} className="ds-folha-opcoes__linha">
                {botaoDaOpcao(o, i, undefined)}
              </li>
            ))}
          </ul>
        </Folha>
      ) : null}
    </>
  )
}

/** Cartão do bloqueio (DESIGN.md §7b·4): `lock` e "Bloqueio · <motivo>" (sem motivo, só "Bloqueio"). */
function cartaoDe(textos: Textos, dia: DiaDoEstudio, faixa: FaixaDaGrade, item: ItemDaGrade, lugar: number, lugares: number): CartaoAgenda {
  const t = textos.agenda
  const inicio = rotuloNoDia(item.inicio, dia)
  const intervalo = `${inicio}–${rotuloNoDia(item.fim, dia)}`
  const titulo = item.tipo === 'bloqueio' && item.motivo ? preencher(t.bloqueioComMotivo, { motivo: item.motivo }) : t.bloqueio
  return {
    id: item.id,
    tipo: item.tipo,
    inicioMin: minutosNaFaixa(faixa, item.inicio),
    duracaoMin: (item.fim - item.inicio) / MINUTO,
    lado: lugar,
    lados: lugares,
    titulo,
    hora: inicio,
    intervalo,
    // O nome no leitor começa pelo texto à vista, na mesma ordem (WCAG 2.5.3): curto "hora título", os outros "título início"
    nome: tamanhoDoCartao((item.fim - item.inicio) / MINUTO) === 'curto' ? `${inicio} ${titulo}, ${intervalo}` : `${titulo} ${intervalo}`,
  }
}
