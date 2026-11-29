// Barras da Agenda (spec §4, RF-02, RF-03, RF-06, RF-24, CA-16; DESIGN.md §5, §6, §7, §7b·6, ·7, ·11, ·16; E55·3·A,
// E57·B, E70·4·A, E72·1·A). Computador: barra da grade com Hoje · ‹ › · data em pílula · Dia ▾ · Equipe N de M ·
// Filtros ▾ · Lista de espera. Celular: cabeçalho com ☰ (Modo de ver e Lista de espera), título, data ▾, lupa
// esmaecida, funil, sininho e Sua conta; faixa colada com ‹ Hoje › · Equipe N de M · ⋮ (Opções).
// Sem profissional (RF-24): Hoje, Dia ▾, Filtros e o funil esmaecidos e sem efeito.
import { useState, type ReactNode } from 'react'
import type { Textos } from '@/app/i18n/textos'
import { Botao, BotaoIcone } from '@/app/ui/botao'
import { Folha } from '@/app/ui/camadas'
import { SeletorData } from '@/app/ui/seletor-data'
import { Icone } from '@/app/ui/icone'
import type { Idioma } from '@/domain/idioma'
import { MenuComNota, type ItemDoMenu } from './adicionar'

/** Formatos do "Dia ▾": só Dia nesta versão; os outros "em desenvolvimento" (E57·B, CA-16). */
function formatos(textos: Textos): ItemDoMenu[] {
  const t = textos.agenda
  return [
    { id: 'dia', rotulo: t.dia, atual: true },
    { id: 'tresDias', rotulo: t.tresDias, emDesenvolvimento: true },
    { id: 'semana', rotulo: t.semana, emDesenvolvimento: true },
    { id: 'mes', rotulo: t.mes, emDesenvolvimento: true },
  ]
}

/** Opções da tela: Exportar e Imprimir, os dois "em desenvolvimento" (DESIGN.md §7b; spec §4). */
export function opcoesDaTela(textos: Textos): ItemDoMenu[] {
  return [
    { id: 'exportar', rotulo: textos.agenda.exportar, emDesenvolvimento: true },
    { id: 'imprimir', rotulo: textos.agenda.imprimir, emDesenvolvimento: true },
  ]
}

export interface ControlesDoDia {
  textos: Textos
  idioma: Idioma
  /** dia à vista, AAAA-MM-DD */
  dia: string
  /** estado "sem profissional": controles da RF-24 esmaecidos */
  semProfissional: boolean
  onHoje: () => void
  onAnterior: () => void
  onSeguinte: () => void
  onData: (dia: string) => void
  /** o botão "Equipe N de M" (ou nada, para quem vê uma coluna só) */
  equipe: ReactNode
  /** quantos grupos de filtro estão fora do padrão (a pílula; 0 não aparece) */
  filtrosLigados: number
  onFiltros: () => void
}

/** Barra da grade do computador, dentro do bloco branco (DESIGN.md §2: controle nunca direto sobre o fundo). */
export function BarraDaGrade(p: Readonly<ControlesDoDia>) {
  const t = p.textos.agenda
  return (
    <div className="agenda-barra">
      <Botao variante="claro" disabled={p.semProfissional} onClick={p.onHoje}>
        {t.hoje}
      </Botao>
      <BotaoIcone nome={t.diaAnterior} icone="chevron-left" onClick={p.onAnterior} />
      <BotaoIcone nome={t.diaSeguinte} icone="chevron-right" onClick={p.onSeguinte} />
      <SeletorData valor={p.dia} idioma={p.idioma} rotuloEscolher={t.escolherData} desenho="pilula" onMudar={p.onData} />
      <MenuComNota
        nome={t.dia}
        gatilho="claro"
        icone="calendar-range"
        itens={formatos(p.textos)}
        notaEmDesenvolvimento={p.textos.comum.emDesenvolvimento}
        disabled={p.semProfissional}
      />
      {p.equipe}
      <Botao
        variante="claro"
        icone="funnel"
        seta
        disabled={p.semProfissional}
        contador={p.filtrosLigados > 0 ? { total: p.filtrosLigados } : undefined}
        aria-haspopup="dialog"
        onClick={p.onFiltros}
      >
        {t.filtros}
      </Botao>
      <Botao variante="claro" icone="list-ordered" aria-disabled nota={p.textos.comum.emDesenvolvimento}>
        {t.listaDeEspera}
      </Botao>
    </div>
  )
}

export interface CabecalhoDaAgendaProps extends ControlesDoDia {
  suaConta: ReactNode
  /** a lupa esmaecida foi tocada: a tela avisa "em desenvolvimento" (§7b·16) */
  onLupa: () => void
}

/** Cabeçalho do celular (nível 1 do módulo): sem "+ Adicionar" no topo (RF-25, E72·2·A). */
export function CabecalhoDaAgenda(p: Readonly<CabecalhoDaAgendaProps>) {
  const t = p.textos.agenda
  const [modoAberto, setModoAberto] = useState(false)
  const nota = p.textos.comum.emDesenvolvimento
  return (
    <header className="ds-cabecalho agenda-cabecalho">
      <BotaoIcone nome={t.modoDeVer} icone="menu" aria-haspopup="dialog" aria-expanded={modoAberto} onClick={() => setModoAberto(true)} />
      <div className="ds-cabecalho__titulo">
        <h2 className="ds-cabecalho__nome">{t.titulo}</h2>
        <SeletorData valor={p.dia} idioma={p.idioma} rotuloEscolher={t.escolherData} desenho="botao" onMudar={p.onData} />
      </div>
      <div className="ds-cabecalho__fim">
        <BotaoIcone nome={t.buscarEmDesenvolvimento} icone="search" esmaecido onClick={p.onLupa} />
        <BotaoIcone
          nome={t.filtros}
          icone="funnel"
          aria-haspopup="dialog"
          claro={p.filtrosLigados > 0}
          contador={p.filtrosLigados > 0 ? { total: p.filtrosLigados } : undefined}
          disabled={p.semProfissional}
          onClick={p.onFiltros}
        />
        <BotaoIcone nome={p.textos.navegacao.notificacoes} icone="bell" />
        {p.suaConta}
      </div>
      <Folha aberta={modoAberto} onFechar={() => setModoAberto(false)} titulo={t.modoDeVer} nomeFechar={p.textos.comum.fechar}>
        <ul className="ds-lista">
          {formatos(p.textos).map((f) => (
            <li key={f.id} className="ds-folha-opcoes__linha">
              <button
                type="button"
                aria-disabled={f.emDesenvolvimento || p.semProfissional ? true : undefined}
                aria-current={f.atual ? 'true' : undefined}
                className={f.emDesenvolvimento ? 'ds-folha-opcoes__botao ds-folha-opcoes__botao--em-desenvolvimento' : 'ds-folha-opcoes__botao'}
                onClick={() => {
                  if (!f.emDesenvolvimento) setModoAberto(false)
                }}
              >
                <span className="ds-folha-opcoes__nome">{f.rotulo}</span>
                {f.emDesenvolvimento ? <span className="ds-folha-opcoes__nota">{nota}</span> : null}
                {f.atual ? <Icone nome="check" tamanho="18" /> : null}
              </button>
            </li>
          ))}
          <li className="ds-folha-opcoes__linha">
            <button type="button" aria-disabled className="ds-folha-opcoes__botao ds-folha-opcoes__botao--em-desenvolvimento">
              <span className="agenda-folha__com-icone">
                <Icone nome="list-ordered" tamanho="18" />
                <span className="ds-folha-opcoes__nome">{t.listaDeEspera}</span>
              </span>
              <span className="ds-folha-opcoes__nota">{nota}</span>
            </button>
          </li>
        </ul>
      </Folha>
    </header>
  )
}

/** Faixa da grade do celular, colada ao cabeçalho: ‹ Hoje › · Equipe N de M · ⋮ (Opções) (E55·3·A). */
export function FaixaDaGrade(p: Readonly<ControlesDoDia>) {
  const t = p.textos.agenda
  return (
    <div className="agenda-faixa">
      <div className="agenda-faixa__dia">
        <BotaoIcone nome={t.diaAnterior} icone="chevron-left" onClick={p.onAnterior} />
        <Botao variante="claro" disabled={p.semProfissional} onClick={p.onHoje}>
          {t.hoje}
        </Botao>
        <BotaoIcone nome={t.diaSeguinte} icone="chevron-right" onClick={p.onSeguinte} />
      </div>
      {p.equipe}
      <span className="agenda-faixa__fim">
        <MenuComNota
          nome={t.opcoes}
          gatilho="icone"
          alinhar="fim"
          itens={opcoesDaTela(p.textos)}
          notaEmDesenvolvimento={p.textos.comum.emDesenvolvimento}
        />
      </span>
    </div>
  )
}
