import { createFileRoute, getRouteApi, useLocation, useNavigate, useRouter } from '@tanstack/react-router'
import { textosDe } from '@/app/i18n/textos'
import { useAreaDoApp } from '@/app/paginas/adicionar'
import { Agenda, useLeituraDoDia, type DadosDaAgenda, type LeituraDaAgenda } from '@/app/paginas/agenda/agenda'
import { guardarEscondidas, lerEscondidas } from '@/app/paginas/agenda/equipe-guardada'
import { ehDataLocal } from '@/domain/agenda/dia'
import {
  alterarBloqueioDaAgenda,
  criarBloqueioDaAgenda,
  excluirBloqueioDaAgenda,
} from '@/server/agenda/bloqueios'
import type { entradaDeAlterarBloqueio, entradaDeCriarBloqueio, entradaDeExcluirBloqueio, entradaDeLerDia } from '@/server/agenda/esquemas'
import { lerDia } from '@/server/agenda/ler-dia'
import type { ChamadaDaTela } from '@/server/portas/acao'
import type { CodigoDeErro, Resultado } from '@/server/portas/erros'

// Rota da Agenda (spec RF-01, RF-02, RNF-04; plan.md §5.6; ADR 0006 · D3, D5, D10). `ssr: false`: o beforeLoad e o
// loader rodam só no navegador, para a escolha do Equipe (armazenamento local) ir já na primeira leitura. A trava de
// sessão fica no beforeLoad do _app, nunca aqui. A URL leva só `dia` (RNF-04); sem `dia`, o servidor usa hoje no fuso.
// `estudio_trocado` (a empresa mudou em outra aba ou aparelho): a tela recarrega UMA vez; se voltar logo de novo, mostra
// o erro, sem laço (RF-15 do Entrar; plan.md §2.7). Na navegação entre dias o _app relê a sessão (root beforeLoad), e a
// leitura já vai com a empresa nova; quem recebe `estudio_trocado` é sobretudo a gravação de uma tela aberta antes.

const chamarLerDia: ChamadaDaTela<typeof lerDia, typeof entradaDeLerDia> = lerDia
const chamarCriar: ChamadaDaTela<typeof criarBloqueioDaAgenda, typeof entradaDeCriarBloqueio> = criarBloqueioDaAgenda
const chamarAlterar: ChamadaDaTela<typeof alterarBloqueioDaAgenda, typeof entradaDeAlterarBloqueio> = alterarBloqueioDaAgenda
const chamarExcluir: ChamadaDaTela<typeof excluirBloqueioDaAgenda, typeof entradaDeExcluirBloqueio> = excluirBloqueioDaAgenda

/** Marca da recarga por `estudio_trocado` nesta aba (só um carimbo de tempo; nada pessoal). */
const RECARREGOU = 'agenda.recarregou'

class ErroDaLeitura extends Error {
  constructor(readonly codigo: CodigoDeErro) {
    super(codigo)
  }
}

/** Para sempre pendente: a página vai recarregar ou trocar de endereço. */
const esperarSaida = () => new Promise<never>(() => undefined)

/**
 * `estudio_trocado` (a empresa mudou em outra aba ou aparelho): recarrega a página UMA vez e devolve true. Já
 * recarregou por isso e voltou a acontecer antes de uma leitura boa: não recarrega de novo (sem laço) e devolve false.
 */
function recarregarUmaVez(): boolean {
  if (sessionStorage.getItem(RECARREGOU) !== null) {
    sessionStorage.removeItem(RECARREGOU)
    return false
  }
  sessionStorage.setItem(RECARREGOU, String(Date.now()))
  window.location.reload()
  return true
}

/** Ação de gravar da tela: com `estudio_trocado`, a página recarrega uma vez (a frase fica até lá). */
async function comTroca<S>(pedido: Promise<Resultado<S>>): Promise<Resultado<S>> {
  const r = await pedido
  if (!r.ok && r.codigo === 'estudio_trocado') recarregarUmaVez()
  return r
}

async function carregarDia(orgId: string | null, dia: string | undefined): Promise<DadosDaAgenda> {
  if (!orgId) {
    window.location.replace('/escolher-estudio')
    return esperarSaida()
  }
  const escondidas = lerEscondidas(orgId)
  const r = await chamarLerDia({ data: { estudioDaTela: orgId, dados: dia ? { dia, escondidas } : { escondidas } } })
  if (r.ok) {
    sessionStorage.removeItem(RECARREGOU)
    return { lido: r.valor, orgId }
  }
  if (r.codigo === 'estudio_trocado' && recarregarUmaVez()) return esperarSaida()
  if (r.codigo === 'sem_login') {
    window.location.replace('/entrar')
    return esperarSaida()
  }
  if (r.codigo === 'sem_estudio') {
    window.location.replace('/escolher-estudio')
    return esperarSaida()
  }
  throw new ErroDaLeitura(r.codigo)
}

export const Route = createFileRoute('/_app/agenda')({
  ssr: false,
  validateSearch: (busca: Record<string, unknown>): { dia?: string } => (ehDataLocal(busca.dia) ? { dia: busca.dia } : {}),
  loaderDeps: ({ search }) => ({ dia: search.dia }),
  // O loader não espera a leitura (R8 da revisão de código): a tela é uma árvore só, que mostra o carregando e o erro
  // dentro dela (DESIGN.md §8). Sem pendingComponent: uma árvore de "carregando" à parte sairia quando a leitura
  // chegasse e montaria de novo a moldura, com Sua conta (a folha ou o menu aberto se perdia).
  loader: ({ context, deps }): LeituraDaAgenda => {
    const dados = carregarDia(context.sessao.orgId, deps.dia)
    // a tela trata a falha (useLeituraDoDia); aqui só para o navegador não a contar como não tratada
    dados.catch(() => undefined)
    return { dia: deps.dia ?? null, dados }
  },
  errorComponent: PaginaErro,
  component: PaginaAgenda,
})

const agenda = getRouteApi('/_app/agenda')

/** Erro fora da leitura (errorComponent): a moldura, o título e "Tentar de novo" (ficha v4); o código não aparece. */
function PaginaErro() {
  return <PaginaDaAgenda dados={null} situacao="erro" />
}

function PaginaAgenda() {
  const leitura = Route.useLoaderData()
  const { dados, situacao } = useLeituraDoDia(leitura)
  // O endereço já é o do dia novo antes de a rota terminar de carregar (state.location): enquanto o loader ainda é o do
  // dia anterior, a tela é a do dia pedido, carregando, e as setas andam a partir dele
  const diaDoEndereco = useLocation({ select: (l) => (l.search as { dia?: unknown }).dia })
  const pedido = ehDataLocal(diaDoEndereco) ? diaDoEndereco : null
  const doDiaPedido = leitura.dia === pedido
  // Um dia, uma tela: trocar de dia monta a tela de novo (filtros e painel começam do zero), na hora do toque; a
  // chegada da leitura não monta nada de novo
  return (
    <PaginaDaAgenda
      key={pedido ?? ''}
      dados={doDiaPedido ? dados : null}
      situacao={!doDiaPedido ? 'carregando' : situacao === 'pronta' ? undefined : situacao}
    />
  )
}

function PaginaDaAgenda({ dados, situacao }: Readonly<{ dados: DadosDaAgenda | null; situacao?: 'carregando' | 'erro' }>) {
  const { sessao } = agenda.useRouteContext()
  // O dia do endereço que está carregando: as setas andam a partir dele
  const diaPedido = useLocation({ select: (l) => (l.search as { dia?: unknown }).dia })
  const navegar = useNavigate({ from: '/agenda' })
  const router = useRouter()
  const { suaConta, pedidoBloqueio, limparPedidoBloqueio } = useAreaDoApp()
  const orgId = dados?.orgId ?? sessao.orgId ?? ''
  return (
    <Agenda
      textos={textosDe(sessao.idioma)}
      idioma={sessao.idioma}
      dados={dados}
      situacao={situacao}
      diaPedido={ehDataLocal(diaPedido) ? diaPedido : undefined}
      onTentar={() => void router.invalidate()}
      // Fuso do estúdio, só para "hoje" e "agora" (plan.md §3.2 e §5.3; nunca o do navegador, E74)
      fuso={dados?.lido.fuso ?? null}
      chamadas={{
        criar: (d) => comTroca(chamarCriar({ data: { estudioDaTela: orgId, dados: d } })),
        alterar: (d) => comTroca(chamarAlterar({ data: { estudioDaTela: orgId, dados: d } })),
        excluir: (id) => comTroca(chamarExcluir({ data: { estudioDaTela: orgId, dados: { id } } })),
      }}
      irParaDia={(dia) => void navegar({ search: dia ? { dia } : {} })}
      mudarEscondidas={(escondidas) => {
        guardarEscondidas(orgId, escondidas)
        void router.invalidate()
      }}
      recarregar={() => void router.invalidate()}
      suaConta={suaConta}
      pedidoBloqueio={pedidoBloqueio}
      limparPedidoBloqueio={limparPedidoBloqueio}
    />
  )
}
