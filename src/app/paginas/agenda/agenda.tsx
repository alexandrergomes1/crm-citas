// Tela Agenda (spec §4, RF-01 a RF-15, RF-21 a RF-25, RN-06, RN-08; DESIGN.md §5 a §8b; plan.md §5.6; ADR 0006 · D3,
// D5, D11, D17, D18). Só compõe: as regras vêm do domínio e as ações do servidor; nenhum texto fixo (arquivo de idioma).
// Computador: barra do topo com Opções e "+ Adicionar ▾" (a única peça preta), bloco com a barra da grade e a grade.
// Celular: cabeçalho, faixa e grade; quem cria é o botão do meio da barra de baixo, sem "+ Adicionar" no topo (RF-25).
// Estados (DESIGN.md §8): vazio com o nome do item do menu, "Bloquear horário" (E70·1·A); sem resultado; sem
// profissional (RF-24); avisos do teto (RN-08); sucesso no aviso, com "Desfazer" no excluir (ADR 0006 · D4).
// O carregando e o erro da leitura do dia são desta mesma árvore (useLeituraDoDia): a moldura, com Sua conta, não é
// montada de novo quando a leitura chega (R8 da revisão de código).
import { useEffect, useState, type ReactNode } from 'react'
import type { Textos } from '@/app/i18n/textos'
import { textosAdicionarDe, type OpcaoAdicionar } from '@/app/paginas/adicionar'
import { Botao, BotaoIcone } from '@/app/ui/botao'
import { Aviso, MenuAcoes } from '@/app/ui/camadas'
import { dataLonga } from '@/app/ui/campos'
import { Carregando, Erro } from '@/app/ui/estados'
import { BarraTopo } from '@/app/ui/estrutura'
import { AvisoTeto } from '@/app/ui/grade-agenda'
import { Icone } from '@/app/ui/icone'
import { agoraNoFuso, diaAnterior, diaDoEstudio, diaSeguinte, ehFuso } from '@/domain/agenda/dia'
import { FILTROS_PADRAO, aplicarFiltros, contarFiltrosLigados, type FiltrosDaGrade } from '@/domain/agenda/grade'
import { fimSugerido, inicioPadrao } from '@/domain/agenda/horarios'
import type { BloqueioDaGrade, DiaDoEstudio, MomentoLocal } from '@/domain/agenda/tipos'
import type { Idioma } from '@/domain/idioma'
import type { DiaDaAgenda } from '@/server/agenda/ler-dia'
import type { Resultado } from '@/server/portas/erros'
import { AdicionarDaAgenda } from './adicionar'
import { BarraDaGrade, CabecalhoDaAgenda, FaixaDaGrade, opcoesDaTela, type ControlesDoDia } from './barra'
import { BloqueioPainel, fraseDoErro, momentoDaHora, type AberturaDoPainel, type DadosDoBloqueio } from './bloqueio-painel'
import { Equipe, ICONE_EQUIPE } from './equipe'
import { Filtros } from './filtros'
import { GradeDaAgenda, nomeDaColuna } from './grade'

/** O que o loader da rota /agenda entrega (e o layout lê para a folha "Adicionar"; ADR 0006 · D18). */
export type DadosDaAgenda = { readonly lido: DiaDaAgenda; readonly orgId: string }

/**
 * O que o loader da rota /agenda entrega: o dia pedido (null = hoje) e a leitura em andamento. O loader não espera a
 * leitura: a tela fica montada e mostra o carregando dentro dela, sem trocar de árvore quando os dados chegam.
 */
export type LeituraDaAgenda = { readonly dia: string | null; readonly dados: Promise<DadosDaAgenda> }

export type SituacaoDaLeitura =
  | { readonly situacao: 'carregando'; readonly dados: null }
  | { readonly situacao: 'erro'; readonly dados: null }
  | { readonly situacao: 'pronta'; readonly dados: DadosDaAgenda }

/** A última leitura que chegou: de qual promessa, de qual dia e os dados (null = deu erro). */
export type LeituraChegada = { fonte: Promise<DadosDaAgenda>; dia: string | null; dados: DadosDaAgenda | null }

/**
 * Situação da tela pela última leitura que chegou e pela pedida agora (`fonte`, `dia`): a pedida chegou → pronta ou
 * erro; ainda não chegou, no mesmo dia e com dados anteriores → os anteriores (relida depois de gravar, do Equipe ou
 * do "Tentar de novo" com dados à vista); senão (outro dia, nada ainda, ou erro antes) → carregando.
 */
export function situacaoDaLeitura(
  lida: LeituraChegada | null,
  fonte: Promise<DadosDaAgenda> | undefined,
  dia: string | null,
): SituacaoDaLeitura {
  if (!fonte || !lida) return { situacao: 'carregando', dados: null }
  if (lida.fonte === fonte) return lida.dados ? { situacao: 'pronta', dados: lida.dados } : { situacao: 'erro', dados: null }
  if (lida.dia === dia && lida.dados) return { situacao: 'pronta', dados: lida.dados }
  return { situacao: 'carregando', dados: null }
}

/**
 * Situação da leitura do dia: carregando até a leitura chegar, pronta com os dados ou erro. Relida no mesmo dia (depois
 * de gravar, do Equipe ou do "Tentar de novo" com dados à vista), fica a anterior até a nova chegar; em outro dia,
 * carregando.
 */
export function useLeituraDoDia(leitura: LeituraDaAgenda | undefined): SituacaoDaLeitura {
  const [lida, setLida] = useState<LeituraChegada | null>(null)
  const fonte = leitura?.dados
  const dia = leitura?.dia ?? null
  useEffect(() => {
    if (!fonte) return
    let viva = true
    fonte.then(
      (dados) => {
        if (viva) setLida({ fonte, dia, dados })
      },
      () => {
        if (viva) setLida({ fonte, dia, dados: null })
      },
    )
    return () => {
      viva = false
    }
  }, [fonte, dia])
  return situacaoDaLeitura(lida, fonte, dia)
}

/** "Bloquear horário" à vista: alguma coluna com pode.criar na última leitura do dia (RF-11; D11). */
export function podeBloquearEmAlguma(dados: DadosDaAgenda | undefined): boolean {
  return dados?.lido.colunas.some((c) => c.pode.criar) ?? false
}

export type Desenho = 'computador' | 'celular'

/** O desenho escolhido pelo tokens.css (ponto único de troca; E25·3), como em sua-conta.tsx. */
function desenhoAtual(): Desenho {
  return getComputedStyle(document.documentElement).getPropertyValue('--mostra-computador').trim() !== 'none' ? 'computador' : 'celular'
}

function useDesenho(forcado?: Desenho): Desenho {
  const [desenho, setDesenho] = useState<Desenho>(() => forcado ?? (typeof window === 'undefined' ? 'computador' : desenhoAtual()))
  useEffect(() => {
    if (forcado) return
    const conferir = () => setDesenho(desenhoAtual())
    conferir()
    window.addEventListener('resize', conferir)
    return () => window.removeEventListener('resize', conferir)
  }, [forcado])
  return desenho
}

/** "Agora" na hora de parede do estúdio, relido a cada minuto (ADR 0006 · D17); sem fuso conhecido, nenhum. */
function useAgora(fuso: string | null): MomentoLocal | null {
  const valido = fuso !== null && ehFuso(fuso) ? fuso : null
  const [lido, setLido] = useState<{ fuso: string | null; agora: MomentoLocal | null }>(() => ({
    fuso: valido,
    agora: valido ? agoraNoFuso(Date.now(), valido) : null,
  }))
  useEffect(() => {
    if (!valido) {
      setLido({ fuso: null, agora: null })
      return
    }
    // Só o relógio da tela, na virada de cada minuto: nenhum pedido ao servidor (ADR 0018 · D5 segue valendo)
    let espera = 0
    const ler = () => {
      const agoraReal = Date.now()
      setLido({ fuso: valido, agora: agoraNoFuso(agoraReal, valido) })
      espera = window.setTimeout(ler, 60_000 - (agoraReal % 60_000))
    }
    ler()
    return () => window.clearTimeout(espera)
  }, [valido])
  // O fuso chegou agora (a leitura do dia chegou com a tela já montada): o "agora" já vale neste desenho, para a grade
  // abrir rolada até ele (DESIGN.md §7b·2), sem esperar o efeito
  if (lido.fuso !== valido) return valido ? agoraNoFuso(Date.now(), valido) : null
  return lido.agora
}

export interface ChamadasDaAgenda {
  criar: (dados: DadosDoBloqueio) => Promise<Resultado<{ id: string }>>
  alterar: (dados: DadosDoBloqueio & { id: string }) => Promise<Resultado<{ id: string }>>
  excluir: (id: string) => Promise<Resultado<null>>
}

export interface AgendaProps {
  textos: Textos
  idioma: Idioma
  /** a leitura do dia; null enquanto carrega ou depois de um erro (a moldura da tela fica à vista, DESIGN.md §8) */
  dados: DadosDaAgenda | null
  /** sem `dados`: carregando ou erro */
  situacao?: 'carregando' | 'erro'
  /** o dia da URL, para a moldura enquanto não há leitura (sem ele, a data fica em branco até a leitura) */
  diaPedido?: string
  /** "Tentar de novo" do erro */
  onTentar?: () => void
  /**
   * Fuso do estúdio (`agenda.dia.ler` · `fuso`), só para "hoje" e "agora" (RN-01; E74; plan.md §5.3): linha do agora,
   * faixa até a hora atual e Início padrão de hoje. Fuso que o Intl não conhece → como outro dia (falha fechada).
   */
  fuso: string | null
  chamadas: ChamadasDaAgenda
  /** troca o dia da URL; null = Hoje (sem `dia`, o servidor usa hoje no fuso do estúdio) */
  irParaDia: (dia: string | null) => void
  /** guarda a escolha do Equipe e relê o dia */
  mudarEscondidas: (escondidas: string[]) => void
  /** relê o dia (depois de salvar ou excluir) */
  recarregar: () => void
  suaConta: ReactNode
  pedidoBloqueio: boolean
  limparPedidoBloqueio: () => void
  /** só para o teste por renderToString */
  desenho?: Desenho
}

type Aberto = { chave: number; aberto: boolean; abertura: AberturaDoPainel }
type MensagemDoAviso = { mensagem: string; desfazer?: DadosDoBloqueio }

/** Bloqueios da leitura como itens do domínio (hora de parede, E74); linha fora da forma não entra. */
function itensDoDia(lido: DiaDaAgenda): BloqueioDaGrade[] {
  const itens: BloqueioDaGrade[] = []
  for (const b of lido.itens) {
    const inicio = momentoDaHora(b.inicio)
    const fim = momentoDaHora(b.fim)
    if (inicio === null || fim === null) continue
    itens.push({ tipo: 'bloqueio', id: b.id, profissionalId: b.profissionalId, inicio, fim, motivo: b.motivo })
  }
  return itens
}

export function Agenda({
  textos,
  idioma,
  dados,
  situacao = 'carregando',
  diaPedido,
  onTentar,
  fuso,
  chamadas,
  irParaDia,
  mudarEscondidas,
  recarregar,
  suaConta,
  pedidoBloqueio,
  limparPedidoBloqueio,
  desenho: forcado,
}: Readonly<AgendaProps>) {
  const t = textos.agenda
  const desenho = useDesenho(forcado)
  const agora = useAgora(fuso)
  const pronta = dados !== null
  const lido: DiaDaAgenda = dados?.lido ?? {
    dia: diaPedido ?? '',
    fuso: fuso ?? '',
    colunas: [],
    escondidas: [],
    itens: [],
    passouDoTeto: false,
    passouDoTetoColunas: false,
    criarSoNaPropria: false,
  }
  const diaLido = diaDoEstudio(lido.dia)
  // sem leitura e sem dia na URL, um dia qualquer só para as contas (nada dele aparece: a data fica em branco)
  const dia: DiaDoEstudio = diaLido ?? diaDoEstudio('2000-01-01')!
  const [filtros, setFiltros] = useState<FiltrosDaGrade>(FILTROS_PADRAO)
  const [filtrosAbertos, setFiltrosAbertos] = useState(false)
  const [painel, setPainel] = useState<Aberto | null>(null)
  const [aviso, setAviso] = useState<MensagemDoAviso | null>(null)

  const escondidas = new Set(lido.escondidas)
  const aVista = lido.colunas.filter((c) => !escondidas.has(c.id))
  const todos = itensDoDia(lido)
  const itens = aplicarFiltros(todos, filtros)
  const semProfissional = pronta && lido.colunas.length === 0
  const gravaveis = lido.colunas.filter((c) => c.pode.criar)
  const podeBloquear = gravaveis.length > 0
  const pessoa = (c: { id: string; nome: string | null }) => ({ id: c.id, nome: nomeDaColuna(textos, c.nome) })

  function abrirPainel(abertura: AberturaDoPainel) {
    setPainel((p) => ({ chave: (p?.chave ?? 0) + 1, aberto: true, abertura }))
  }

  /** "Bloquear horário" sem hora tocada (RF-23; ADR 0006 · D20): Data = o dia à vista; Profissional vazio com "todos". */
  function abrirNovo() {
    if (!podeBloquear) return
    const { inicio, fim } = inicioPadrao(dia, agora ?? Number.NaN)
    // Com "próprios" (criarSoNaPropria), a própria pessoa; com "todos", vazio e obrigatório, mesmo com uma coluna só (B1)
    abrirPainel({ tipo: 'criar', data: dia.data, inicio, fim, profissionalId: lido.criarSoNaPropria ? (gravaveis[0]?.id ?? null) : null })
  }

  /** Do horário vazio (RF-13): a hora e a pessoa da coluna, com 1 h (RN-10). */
  function abrirNoVazio(colunaId: string, inicio: MomentoLocal) {
    abrirPainel({ tipo: 'criar', data: dia.data, inicio, fim: fimSugerido(inicio, null, dia), profissionalId: colunaId })
  }

  function abrirBloqueio(b: BloqueioDaGrade) {
    const coluna = lido.colunas.find((c) => c.id === b.profissionalId)
    if (!coluna?.pode.editar && !coluna?.pode.remover) return
    abrirPainel({ tipo: 'alterar', id: b.id, data: dia.data, inicio: b.inicio, fim: b.fim, profissionalId: b.profissionalId, motivo: b.motivo })
  }

  // O botão do meio pediu "Bloquear horário" (ADR 0006 · D18): abre aqui e limpa o pedido
  useEffect(() => {
    if (!pedidoBloqueio || !pronta) return
    limparPedidoBloqueio()
    abrirNovo()
    // o pedido é lido uma vez, com a leitura do dia que estiver à vista (espera ela chegar)
  }, [pedidoBloqueio, pronta])

  function escolherAdicionar(opcao: OpcaoAdicionar) {
    if (opcao === 'bloquearHorario') abrirNovo()
  }

  async function desfazer(d: DadosDoBloqueio) {
    setAviso(null)
    try {
      const r = await chamadas.criar(d)
      if (r.ok) {
        setAviso({ mensagem: t.bloqueioSalvo })
        recarregar()
      } else {
        setAviso({ mensagem: r.codigo === 'conflito' ? t.naoDesfez : fraseDoErro(textos, r.codigo) })
      }
    } catch {
      setAviso({ mensagem: textos.erros.erro_interno })
    }
  }

  const controles: ControlesDoDia = {
    textos,
    idioma,
    dia: diaLido ? dia.data : '',
    semProfissional,
    onHoje: () => irParaDia(null),
    onAnterior: () => {
      const d = diaLido ? diaAnterior(dia.data) : null
      if (d) irParaDia(d)
    },
    onSeguinte: () => {
      const d = diaLido ? diaSeguinte(dia.data) : null
      if (d) irParaDia(d)
    },
    onData: (d) => {
      if (diaDoEstudio(d)) irParaDia(d)
    },
    equipe: (
      <Equipe
        textos={textos}
        pessoas={lido.colunas.map(pessoa)}
        escondidas={lido.escondidas}
        desenho={desenho}
        onMudar={mudarEscondidas}
      />
    ),
    filtrosLigados: contarFiltrosLigados(filtros),
    onFiltros: () => {
      if (pronta && !semProfissional) setFiltrosAbertos(true)
    },
  }

  // Estados (DESIGN.md §8): carregando e erro dentro da tela, com a moldura; sem profissional no lugar da grade; vazio
  // e sem resultado dentro da grade, nas faixas de 09:00 a 13:00 (grade.tsx)
  let estado: ReactNode = null
  let estadoNaGrade: ReactNode = null
  if (!pronta) {
    estado =
      situacao === 'erro' ? (
        <div className="agenda__erro">
          <Erro titulo={t.erroTitulo} rotuloTentar={textos.comum.tentarDeNovo} onTentar={onTentar} />
        </div>
      ) : (
        <Carregando rotulo={t.carregando} linhas={6} />
      )
  } else if (semProfissional) {
    estado = (
      <div className="ds-estado">
        <span className="ds-estado__icone">
          <Icone nome={ICONE_EQUIPE} />
        </span>
        <p className="ds-estado__titulo">{t.semProfissionalTitulo}</p>
        <p className="ds-estado__frase">{t.semProfissionalFrase}</p>
        {/* "Ver equipe" em botão claro (DESIGN.md §8); o módulo Equipe ainda não existe */}
        <Botao variante="claro" aria-disabled nota={textos.comum.emDesenvolvimento}>
          {t.verEquipe}
        </Botao>
      </div>
    )
  } else if (todos.length === 0) {
    // Vazio (E70·1·A): ícone calendar, frase e "Bloquear horário" com contorno, só o nome (o nome do item do menu)
    estadoNaGrade = (
      <div className="ds-estado">
        <span className="ds-estado__icone">
          <Icone nome="calendar" />
        </span>
        <p className="ds-estado__titulo">{t.vazioBloqueiosTitulo}</p>
        <p className="ds-estado__frase">{t.vazioBloqueiosFrase}</p>
        {podeBloquear ? (
          <Botao variante="contorno" onClick={abrirNovo}>
            {textos.navegacao.bloquearHorario}
          </Botao>
        ) : null}
      </div>
    )
  } else if (itens.length === 0) {
    // Sem resultado: o funil (o que esconde é o filtro) e "Limpar filtros" em botão claro
    estadoNaGrade = (
      <div className="ds-estado">
        <span className="ds-estado__icone">
          <Icone nome="funnel" />
        </span>
        <p className="ds-estado__titulo">{t.semResultadoTitulo}</p>
        <p className="ds-estado__frase">{t.semResultadoFrase}</p>
        <Botao variante="claro" onClick={() => setFiltros(FILTROS_PADRAO)}>
          {t.limparFiltros}
        </Botao>
      </div>
    )
  }

  // O carregando ocupa a largura do bloco, a partir do alto (as linhas cinza não têm largura própria; DESIGN.md §8)
  const classeDoEstado =
    !pronta && situacao !== 'erro' ? 'agenda__vazio-de-grade agenda__vazio-de-grade--carregando' : 'agenda__vazio-de-grade'

  const tetos = (
    <>
      {lido.passouDoTetoColunas ? <AvisoTeto mensagem={t.tetoColunas} /> : null}
      {lido.passouDoTeto ? <AvisoTeto mensagem={t.tetoItens} /> : null}
    </>
  )

  // Sem coluna à vista (sem profissional, ou todas escondidas no Equipe) não há grade: uma caixa que rola sem nada
  // focável não chega pelo teclado (WCAG 2.1.1; axe scrollable-region-focusable)
  const grade = !pronta || aVista.length === 0 ? null : (
    <div className="agenda__grade">
      <GradeDaAgenda
        textos={textos}
        idioma={idioma}
        desenho={desenho}
        dia={dia}
        colunas={aVista}
        todos={todos.filter((i) => aVista.some((c) => c.id === i.profissionalId))}
        itens={itens}
        agora={agora}
        onAbrirBloqueio={abrirBloqueio}
        onBloquearEm={abrirNoVazio}
        estado={estadoNaGrade}
      />
    </div>
  )

  const abertura = painel?.abertura
  const pessoasDoPainel = lido.colunas.filter((c) => (abertura?.tipo === 'alterar' ? c.pode.editar : c.pode.criar)).map(pessoa)
  const colunaDoPainel = abertura ? lido.colunas.find((c) => c.id === abertura.profissionalId) : undefined

  const camadas = (
    <>
      <Filtros
        textos={textos}
        idioma={idioma}
        aberto={filtrosAbertos}
        desenho={desenho}
        filtros={filtros}
        itens={todos}
        onAplicar={setFiltros}
        onFechar={() => setFiltrosAbertos(false)}
      />
      {painel ? (
        <BloqueioPainel
          key={painel.chave}
          textos={textos}
          idioma={idioma}
          desenho={desenho}
          aberto={painel.aberto}
          abertura={painel.abertura}
          pessoas={pessoasDoPainel}
          soNaPropria={lido.criarSoNaPropria}
          podeExcluir={colunaDoPainel?.pode.remover === true}
          criar={chamadas.criar}
          alterar={chamadas.alterar}
          excluir={chamadas.excluir}
          onSalvo={(data) => {
            setAviso({ mensagem: t.bloqueioSalvo })
            if (data === dia.data) recarregar()
            else irParaDia(data)
          }}
          onExcluido={(d) => {
            setAviso({ mensagem: t.bloqueioExcluido, desfazer: d })
            recarregar()
          }}
          onFechar={() => setPainel((p) => (p ? { ...p, aberto: false } : p))}
        />
      ) : null}
      <div className="agenda__aviso">
        <Aviso
          mensagem={aviso?.mensagem}
          rotuloDesfazer={aviso?.desfazer ? t.desfazer : undefined}
          onDesfazer={() => {
            if (aviso?.desfazer) void desfazer(aviso.desfazer)
          }}
        />
      </div>
    </>
  )

  if (desenho === 'celular') {
    return (
      <div className="agenda agenda--celular">
        <CabecalhoDaAgenda {...controles} suaConta={suaConta} onLupa={() => setAviso({ mensagem: t.buscaEmDesenvolvimento })} />
        <main className="agenda__conteudo">
          <FaixaDaGrade {...controles} />
          {tetos}
          {estado ? <div className={classeDoEstado}>{estado}</div> : null}
          {grade}
        </main>
        {camadas}
      </div>
    )
  }

  const nav = textos.navegacao
  return (
    <div className="agenda agenda--computador">
      <BarraTopo
        titulo={t.titulo}
        subtitulo={diaLido ? dataLonga(dia.data, idioma, { semAno: true }) : undefined}
        busca={{ rotulo: nav.buscarNoSistema, atalho: nav.atalhoBusca }}
        opcoes={
          <MenuAcoes nome={t.opcoes} gatilho="botao" alinhar="fim" itens={opcoesDaTela(textos)} notaEmDesenvolvimento={textos.comum.emDesenvolvimento} />
        }
        acao={<AdicionarDaAgenda textos={textosAdicionarDe(textos)} podeBloquear={podeBloquear} onEscolher={escolherAdicionar} />}
        topo={
          <>
            <BotaoIcone nome={nav.ajuda} icone="circle-question-mark" />
            <BotaoIcone nome={nav.notificacoes} icone="bell" />
            {suaConta}
          </>
        }
      />
      <main className="agenda__conteudo">
        <div className="ds-bloco agenda__bloco">
          <BarraDaGrade {...controles} />
          {tetos}
          {estado ? <div className={classeDoEstado}>{estado}</div> : null}
          {grade}
        </div>
      </main>
      {camadas}
    </div>
  )
}
