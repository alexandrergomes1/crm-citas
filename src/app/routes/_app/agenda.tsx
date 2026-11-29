import { createFileRoute, getRouteApi, useRouter } from '@tanstack/react-router'
import { textosDe } from '@/app/i18n/textos'
import { useAreaDoApp } from '@/app/paginas/adicionar'
import { Agenda, AgendaCarregando, AgendaErro, type DadosDaAgenda } from '@/app/paginas/agenda/agenda'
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
  loader: ({ context, deps }) => carregarDia(context.sessao.orgId, deps.dia),
  pendingComponent: PaginaCarregando,
  pendingMs: 0,
  errorComponent: PaginaErro,
  component: PaginaAgenda,
})

const area = getRouteApi('/_app')

function PaginaCarregando() {
  const { sessao } = area.useRouteContext()
  return <AgendaCarregando textos={textosDe(sessao.idioma)} />
}

function PaginaErro({ error }: Readonly<{ error: unknown }>) {
  const { sessao } = area.useRouteContext()
  const router = useRouter()
  const textos = textosDe(sessao.idioma)
  const codigo: CodigoDeErro = error instanceof ErroDaLeitura ? error.codigo : 'erro_interno'
  return <AgendaErro textos={textos} frase={textos.erros[codigo]} onTentar={() => void router.invalidate()} />
}

function PaginaAgenda() {
  const { sessao } = Route.useRouteContext()
  const dados = Route.useLoaderData()
  const navegar = Route.useNavigate()
  const router = useRouter()
  const { suaConta, pedidoBloqueio, limparPedidoBloqueio } = useAreaDoApp()
  return (
    <Agenda
      textos={textosDe(sessao.idioma)}
      idioma={sessao.idioma}
      dados={dados}
      // PENDENTE (plan.md §3.2): nem `agenda.dia.ler` nem `sessao.ler` trazem o fuso do estúdio; o do navegador não
      // serve (E74). Sem ele, a tela não sabe a hora de agora na empresa.
      fuso={null}
      chamadas={{
        criar: (d) => comTroca(chamarCriar({ data: { estudioDaTela: dados.orgId, dados: d } })),
        alterar: (d) => comTroca(chamarAlterar({ data: { estudioDaTela: dados.orgId, dados: d } })),
        excluir: (id) => comTroca(chamarExcluir({ data: { estudioDaTela: dados.orgId, dados: { id } } })),
      }}
      irParaDia={(dia) => void navegar({ search: dia ? { dia } : {} })}
      mudarEscondidas={(escondidas) => {
        guardarEscondidas(dados.orgId, escondidas)
        void router.invalidate()
      }}
      recarregar={() => void router.invalidate()}
      suaConta={suaConta}
      pedidoBloqueio={pedidoBloqueio}
      limparPedidoBloqueio={limparPedidoBloqueio}
    />
  )
}
