import { useState } from 'react'
import { Outlet, createFileRoute, redirect, useMatch, useNavigate } from '@tanstack/react-router'
import { textosDe } from '@/app/i18n/textos'
import { itensDaBarra, itensDoMenu } from '@/app/navegacao'
import { ContextoDaArea, FolhaAdicionar, textosAdicionarDe, type AreaDoApp, type OpcaoAdicionar } from '@/app/paginas/adicionar'
import { podeBloquearEmAlguma, useLeituraDoDia } from '@/app/paginas/agenda/agenda'
import { MenuSuaConta } from '@/app/paginas/sua-conta'
import { BarraBaixo, MenuPrincipal } from '@/app/ui/estrutura'
import { listarEstudios, sair } from '@/server/sessao/acoes'
import suaContaCss from '@/app/paginas/sua-conta.css?url'
import agendaCss from '@/app/paginas/agenda/agenda.css?url'

// Área com sessão (plan.md §7 do Entrar; plan.md §5.6 da Agenda): sem sessão → Entrar; sem estúdio → Escolher empresa.
// Isto só desenha: a trava real é a porta 1 em cada ação (guia SSR do Supabase). A trava fica AQUI, nunca no
// beforeLoad de /agenda, que com `ssr: false` não roda no servidor (ADR 0006 · D5).
// O layout desenha o menu principal (computador), a barra de baixo com o botão do meio (celular) e a folha "Adicionar"
// de opções fixas, e guarda o pedido "abrir bloqueio" na memória (ADR 0006 · D18; RNF-04). A folha agenda.css mora
// aqui porque a moldura da área (menu e barra) é dela e, na v1, só a Agenda vive dentro do _app.
export const Route = createFileRoute('/_app')({
  beforeLoad: ({ context }) => {
    if (!context.sessao.comSessao) throw redirect({ to: '/entrar' })
    if (!context.sessao.comEstudio) throw redirect({ to: '/escolher-estudio' })
  },
  // Quantos estúdios ativos: "Trocar de estúdio" só com mais de um (RF-14). Só na carga pedida pela pessoa (D5).
  loader: async (): Promise<{ quantosEstudios: number }> => {
    try {
      const lista = await listarEstudios()
      return { quantosEstudios: lista.ok ? lista.valor.length : 0 }
    } catch {
      return { quantosEstudios: 0 }
    }
  },
  head: () => ({
    links: [
      { rel: 'stylesheet', href: suaContaCss },
      { rel: 'stylesheet', href: agendaCss },
    ],
  }),
  component: AreaComSessao,
})

/** Sair: encerra no servidor e volta a Entrar com a página recarregada (nada fica na memória; CA-13). */
async function sairEVoltar(): Promise<void> {
  try {
    await sair()
  } finally {
    window.location.replace('/entrar')
  }
}

function AreaComSessao() {
  const { sessao } = Route.useRouteContext()
  const { quantosEstudios } = Route.useLoaderData()
  const navegar = useNavigate()
  const textos = textosDe(sessao.idioma)
  const [folhaAberta, setFolhaAberta] = useState(false)
  const [pedidoBloqueio, setPedidoBloqueio] = useState(false)
  // "Bloquear horário" só para quem pode criar bloqueio em alguma coluna da última leitura do dia (RF-11; D11, D18)
  const agenda = useMatch({ from: '/_app/agenda', shouldThrow: false })
  const leitura = useLeituraDoDia(agenda?.loaderData)
  const podeBloquear = podeBloquearEmAlguma(leitura.dados ?? undefined)

  const suaConta = (
    <MenuSuaConta
      textos={textos}
      // Inicial = primeira letra do e-mail (DESIGN.md §8b), vinda de sessao.ler. Sem ela, a bolinha mostra o
      // ícone `user` (E47·2·A).
      inicial={sessao.inicial ?? ''}
      quantosEstudios={quantosEstudios}
      onTrocar={() => void navegar({ to: '/escolher-estudio' })}
      onSair={() => void sairEVoltar()}
    />
  )

  const area: AreaDoApp = { suaConta, pedidoBloqueio, limparPedidoBloqueio: () => setPedidoBloqueio(false) }

  function escolher(opcao: OpcaoAdicionar) {
    if (opcao !== 'bloquearHorario') return
    // O botão do meio cria na agenda em qualquer tela (E70·2·A): fora da Agenda, leva até ela e o painel abre lá
    setPedidoBloqueio(true)
    if (!agenda) void navegar({ to: '/agenda' })
  }

  return (
    <ContextoDaArea.Provider value={area}>
      <div className="area">
        <div className="ds-so-computador area__menu">
          <MenuPrincipal
            nome={textos.navegacao.menuPrincipal}
            itens={itensDoMenu(textos)}
            atual="agenda"
            rotuloAbrir={textos.navegacao.abrirMenu}
            rotuloRecolher={textos.navegacao.recolherMenu}
          />
        </div>
        <div className="area__tela">
          <Outlet />
        </div>
        <div className="ds-so-celular area__barra">
          <BarraBaixo
            nome={textos.navegacao.menuPrincipal}
            itens={itensDaBarra(textos)}
            atual="agenda"
            adicionar={{ rotulo: textos.navegacao.adicionar, aberto: folhaAberta, onClick: () => setFolhaAberta(true) }}
          />
        </div>
      </div>
      <FolhaAdicionar
        aberta={folhaAberta}
        onFechar={() => setFolhaAberta(false)}
        textos={textosAdicionarDe(textos)}
        podeBloquear={podeBloquear}
        onEscolher={escolher}
      />
    </ContextoDaArea.Provider>
  )
}
