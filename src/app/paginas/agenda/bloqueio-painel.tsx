// Bloqueio de horário: criar e alterar (spec RF-07, RF-15, RF-21, RF-22, RF-23, RN-03, RN-09, RN-10; DESIGN.md §7b·9,
// ·14, ·15, ·17, nomes; E54·3, E54·4, E54·5 trocada, E71·2·A, E71·3·A, E72·1·A, E74; plan.md §5.6).
// Painel 480 (computador) e folha (celular), título "Bloqueio de horário". Início e Fim só pela lista de horários de
// 15 em 15 min, nunca digitados; o Fim só depois do Início e acompanha o Início (fimSugerido). Hora de parede do estúdio,
// todo dia com 96 horários (E74). Ao editar, ⋮ com Excluir, com a janelinha só com o título (E71·2·A).
// As regras são do domínio (horarios.ts); quem decide de fato é o servidor (CA-15) e o banco.
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import type { Textos } from '@/app/i18n/textos'
import { preencher } from '@/app/i18n/formatar'
import type { Idioma } from '@/domain/idioma'
import { diaDoEstudio, lerMomento, rotuloNoDia } from '@/domain/agenda/dia'
import { fimSugerido, opcoesDeFim, opcoesDeInicio } from '@/domain/agenda/horarios'
import type { DataLocal, DiaDoEstudio, MomentoLocal } from '@/domain/agenda/tipos'
import { horaDoMomento } from '@/server/agenda/esquemas'
import type { CodigoDeErro, Resultado } from '@/server/portas/erros'
import { Botao, BotaoAtalho } from '@/app/ui/botao'
import { Folha, Janelinha, MenuAcoes, Painel } from '@/app/ui/camadas'
import { CampoData, CampoMultilinha, CampoSelecao, CampoSoLeitura, ErroFormulario } from '@/app/ui/campos'
import { Icone } from '@/app/ui/icone'
import { ListaHorarios, type OpcaoHorario } from '@/app/ui/lista-horarios'

const MINUTO = 60_000
/** Motivo até 200 caracteres (RN-03; o servidor e o banco conferem de novo). */
const MOTIVO_MAXIMO = 200
/** Atalhos de motivo, nesta ordem (RF-22; E54·3): só preenchem o campo, que continua editável. Nenhum de saúde. */
const ATALHOS = ['almoco', 'folga', 'reuniao', 'curso', 'pessoal'] as const

/** O que o painel grava: hora de parede `AAAA-MM-DDTHH:MM`, sem fuso (E74). */
export interface DadosDoBloqueio {
  profissionalId: string
  inicio: string
  fim: string
  motivo: string | null
}

/** Como o painel abre: criar (com Início e Fim já sugeridos) ou alterar um bloqueio do dia. */
export type AberturaDoPainel =
  | { tipo: 'criar'; data: DataLocal; inicio: MomentoLocal; fim: MomentoLocal; profissionalId: string | null }
  | { tipo: 'alterar'; id: string; data: DataLocal; inicio: MomentoLocal; fim: MomentoLocal; profissionalId: string; motivo: string | null }

export interface PessoaDoPainel {
  id: string
  /** nome de exibição ou "Sem nome" (E71·3·A) */
  nome: string
}

export interface BloqueioPainelProps {
  textos: Textos
  idioma: Idioma
  desenho: 'computador' | 'celular'
  aberto: boolean
  abertura: AberturaDoPainel
  /** colunas em que a pessoa grava nesta abertura (pode.criar ao criar; pode.editar ao alterar) */
  pessoas: readonly PessoaDoPainel[]
  /**
   * `criarSoNaPropria` da leitura do dia: o Profissional fica preso à própria coluna (só leitura); senão, a escolha,
   * vazia e obrigatória ao criar (RF-23; B1). Não se decide pela quantidade de colunas.
   */
  soNaPropria: boolean
  /** o ⋮ com Excluir só onde a coluna tem pode.remover (RF-11) */
  podeExcluir: boolean
  criar: (dados: DadosDoBloqueio) => Promise<Resultado<{ id: string }>>
  alterar: (dados: DadosDoBloqueio & { id: string }) => Promise<Resultado<{ id: string }>>
  excluir: (id: string) => Promise<Resultado<null>>
  /** salvo: a tela avisa e relê o dia (data do bloqueio salvo) */
  onSalvo: (data: DataLocal) => void
  /** excluído: a tela avisa, com "Desfazer" pelos mesmos dados (ADR 0006 · D4) */
  onExcluido: (dados: DadosDoBloqueio) => void
  onFechar: () => void
}

const minutosDoDia = (dia: DiaDoEstudio, momento: MomentoLocal) => (momento - dia.inicio) / MINUTO

/** Frase do código de erro: o conflito tem a frase da Agenda (DESIGN.md §7b, nomes); o resto, a de cada código. */
export function fraseDoErro(textos: Textos, codigo: CodigoDeErro): string {
  return codigo === 'conflito' ? textos.agenda.conflito : textos.erros[codigo]
}

export function BloqueioPainel({
  textos,
  idioma,
  desenho,
  aberto,
  abertura,
  pessoas,
  soNaPropria,
  podeExcluir,
  criar,
  alterar,
  excluir,
  onSalvo,
  onExcluido,
  onFechar,
}: Readonly<BloqueioPainelProps>) {
  const t = textos.agenda
  const idFormulario = useId()
  const diaInicial = diaDoEstudio(abertura.data)!
  const [data, setData] = useState<DataLocal>(abertura.data)
  const [inicioMin, setInicioMin] = useState(minutosDoDia(diaInicial, abertura.inicio))
  const [fimMin, setFimMin] = useState(minutosDoDia(diaInicial, abertura.fim))
  const [profissionalId, setProfissionalId] = useState(abertura.profissionalId ?? '')
  const [motivo, setMotivo] = useState(abertura.tipo === 'alterar' ? (abertura.motivo ?? '') : '')
  const [erro, setErro] = useState<string | undefined>()
  const [anuncio, setAnuncio] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [confirmarExclusao, setConfirmarExclusao] = useState(false)
  // O ⋮ fica no topo do painel, ao lado do ✕ (DESIGN.md §7b·17): a peça Painel/Folha não recebe ações no cabeçalho,
  // então ele vai num lugar posto antes do ✕, no cabeçalho da camada
  const formulario = useRef<HTMLFormElement>(null)
  const [topo, setTopo] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => {
    const cabecalho = formulario.current?.closest('dialog')?.querySelector('.ds-camada__cabecalho')
    const fechar = cabecalho?.querySelector(':scope > .ds-botao-icone')
    if (!cabecalho || !fechar) return
    const lugar = document.createElement('span')
    lugar.className = 'agenda-bloqueio__opcoes'
    cabecalho.insertBefore(lugar, fechar)
    setTopo(lugar)
    return () => lugar.remove()
  }, [])

  const dia = diaDoEstudio(data) ?? diaInicial
  const inicio = dia.inicio + inicioMin * MINUTO
  const fim = dia.inicio + fimMin * MINUTO
  const opcaoDe = (momento: MomentoLocal) => ({ valor: String(minutosDoDia(dia, momento)), rotulo: rotuloNoDia(momento, dia) })
  const inicios = opcoesDeInicio(dia).map((h) => opcaoDe(h.momento))
  const fins = opcoesDeFim(dia, inicio).map((h) => opcaoDe(h.momento))
  // Com "próprios", o campo é só leitura com a própria pessoa (spec §4; RF-23)
  const unica = soNaPropria ? (pessoas.find((p) => p.id === abertura.profissionalId) ?? pessoas[0]) : undefined
  const profissional = unica ? unica.id : profissionalId

  function escolherInicio(valor: string) {
    const novoInicio = dia.inicio + Number(valor) * MINUTO
    const novoFim = fimSugerido(novoInicio, fim, dia)
    setInicioMin(Number(valor))
    if (novoFim !== fim) {
      setFimMin(minutosDoDia(dia, novoFim))
      setAnuncio(preencher(t.fimMudou, { hora: rotuloNoDia(novoFim, dia) }))
    }
  }

  function dados(): DadosDoBloqueio {
    const limpo = motivo.trim()
    return {
      profissionalId: profissional,
      inicio: horaDoMomento(inicio),
      fim: horaDoMomento(fim),
      motivo: limpo === '' ? null : limpo,
    }
  }

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (enviando || profissional === '') return
    setEnviando(true)
    setErro(undefined)
    try {
      const d = dados()
      const r = abertura.tipo === 'alterar' ? await alterar({ ...d, id: abertura.id }) : await criar(d)
      if (r.ok) {
        onFechar()
        onSalvo(data)
      } else {
        setErro(fraseDoErro(textos, r.codigo))
      }
    } catch {
      setErro(textos.erros.erro_interno)
    } finally {
      setEnviando(false)
    }
  }

  async function confirmarExcluir() {
    if (abertura.tipo !== 'alterar') return
    setErro(undefined)
    // "Desfazer" recria o bloqueio como foi lido, não o que está nos campos agora (ADR 0006 · D4)
    const guardados = dadosDaAbertura(abertura)!
    try {
      const r = await excluir(abertura.id)
      if (r.ok) {
        onFechar()
        onExcluido(guardados)
      } else {
        setErro(fraseDoErro(textos, r.codigo))
      }
    } catch {
      setErro(textos.erros.erro_interno)
    }
  }

  const Camada = desenho === 'computador' ? Painel : Folha
  const opcoesProfissional = [{ valor: '', rotulo: '' }, ...pessoas.map((p) => ({ valor: p.id, rotulo: p.nome }))]

  return (
    <>
      <Camada
        aberta={aberto}
        onFechar={onFechar}
        titulo={t.bloqueioDeHorario}
        nomeFechar={textos.comum.fechar}
        rodape={
          <>
            <Botao variante="claro" onClick={onFechar}>
              {t.cancelar}
            </Botao>
            <Botao variante="principal" type="submit" form={idFormulario} aria-disabled={enviando ? true : undefined}>
              {t.salvar}
            </Botao>
          </>
        }
      >
        <form ref={formulario} id={idFormulario} className="agenda-bloqueio" onSubmit={(e) => void salvar(e)}>
          {abertura.tipo === 'alterar' && podeExcluir && topo
            ? createPortal(
                <MenuAcoes
                  nome={t.opcoes}
                  gatilho="icone"
                  alinhar="fim"
                  itens={[{ id: 'excluir', rotulo: t.excluir, perigo: true, onSelecionar: () => setConfirmarExclusao(true) }]}
                />,
                topo,
              )
            : null}
          {unica ? (
            <CampoSoLeitura rotulo={t.profissional} obrigatorio valor={unica.nome} motivo={t.soASuaAgenda} />
          ) : (
            <CampoSelecao
              rotulo={t.profissional}
              obrigatorio
              opcoes={opcoesProfissional}
              value={profissionalId}
              onChange={(e) => setProfissionalId(e.target.value)}
            />
          )}
          <CampoData
            rotulo={t.data}
            obrigatorio
            idioma={idioma}
            valorInicial={data}
            onMudar={(iso) => {
              if (diaDoEstudio(iso)) setData(iso)
            }}
          />
          <div className="agenda-bloqueio__horas">
            <CampoHorario rotulo={t.inicio} opcoes={inicios} valor={String(inicioMin)} onEscolher={escolherInicio} />
            <CampoHorario rotulo={t.fim} opcoes={fins} valor={String(fimMin)} onEscolher={(v) => setFimMin(Number(v))} />
          </div>
          <p className="ds-so-leitor" aria-live="polite">
            {anuncio}
          </p>
          <div className="agenda-bloqueio__atalhos" role="group" aria-label={t.preencherMotivo}>
            {ATALHOS.map((a) => (
              <BotaoAtalho key={a} onClick={() => setMotivo(t.atalhos[a])}>
                {t.atalhos[a]}
              </BotaoAtalho>
            ))}
          </div>
          {/* Motivo: campo de várias linhas, canto 16 (DESIGN.md §8), até 200 caracteres (RN-03) */}
          <CampoMultilinha
            rotulo={t.motivo}
            placeholder={t.exemploMotivo}
            value={motivo}
            maxLength={MOTIVO_MAXIMO}
            rows={3}
            onChange={(e) => setMotivo(e.target.value)}
          />
          <ErroFormulario mensagem={erro} />
        </form>
      </Camada>
      {/* Fora do painel: o "close" de um <dialog> dentro do outro chegaria ao onClose do painel e o fecharia */}
      <Janelinha
        aberta={confirmarExclusao}
        onFechar={() => setConfirmarExclusao(false)}
        titulo={t.excluirBloqueio}
        texto=""
        rotuloCancelar={t.cancelar}
        rotuloConfirmar={t.excluir}
        onConfirmar={() => void confirmarExcluir()}
      />
    </>
  )
}

/** Momento de `AAAA-MM-DDTHH:MM` que veio do servidor (24:00 chega como 00:00 do dia seguinte). */
export const momentoDaHora = (hora: string): MomentoLocal | null => lerMomento(`${hora}:00`)

/** Os dados do bloqueio como foi lido, para o "Desfazer" do excluir (ADR 0006 · D4). Só ao alterar; criar → null. */
export function dadosDaAbertura(abertura: AberturaDoPainel): DadosDoBloqueio | null {
  if (abertura.tipo !== 'alterar') return null
  return {
    profissionalId: abertura.profissionalId,
    inicio: horaDoMomento(abertura.inicio),
    fim: horaDoMomento(abertura.fim),
    motivo: abertura.motivo,
  }
}

/**
 * Início e Fim: um botão de seleção, como os outros campos em pílula com ▾ (DESIGN.md §8), que abre a lista de
 * horários do §7b·14 (a peça lista-horarios). Esc ou tocar fora fecha e devolve o foco; escolher fecha.
 * PONTO A MUDAR: é composição desta tela; o lugar certo é uma peça "campo de horário" em src/app/ui/.
 */
function CampoHorario({
  rotulo,
  opcoes,
  valor,
  onEscolher,
}: Readonly<{ rotulo: string; opcoes: readonly OpcaoHorario[]; valor: string; onEscolher: (valor: string) => void }>) {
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
    <div className="ds-campo agenda-horario" ref={raiz}>
      <span id={`${id}-rotulo`} className="ds-campo__rotulo">
        {rotulo}
        <span className="ds-campo__obrigatorio" aria-hidden="true">
          {' *'}
        </span>
      </span>
      <span className="ds-campo__caixa">
        <button
          ref={botao}
          type="button"
          id={`${id}-valor`}
          className="ds-campo__controle ds-campo__controle--com-icone agenda-horario__botao"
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
          className="ds-menu__lista agenda-horario__lista"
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
