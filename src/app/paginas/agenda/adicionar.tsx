// "+ Adicionar ▾" da Agenda no computador (spec RF-08, RF-11; DESIGN.md §5 e §6; E60·1·A, E60·5; ADR 0006 · D18): o
// MenuAcoes do design system com o gatilho preto (a única peça preta da tela, §1) e "Novo agendamento" esmaecido com
// "em desenvolvimento" (§8). As opções são a constante única da folha "Adicionar" (src/app/paginas/adicionar.tsx).
import { opcoesVisiveis, type OpcaoAdicionar, type TextosAdicionar } from '@/app/paginas/adicionar'
import { MenuAcoes, type ItemMenu } from '@/app/ui/camadas'

/** Itens do "+ Adicionar ▾" e do menu do horário vazio: a constante única, com "Bloquear horário" só onde pode (RF-11). */
export function itensDeAdicionar(
  textos: TextosAdicionar,
  podeBloquear: boolean,
  onEscolher: (opcao: OpcaoAdicionar) => void,
): ItemMenu[] {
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
    <MenuAcoes
      nome={textos.adicionar}
      gatilho="principal"
      icone="plus"
      alinhar="fim"
      notaEmDesenvolvimento={textos.emDesenvolvimento}
      itens={itensDeAdicionar(textos, podeBloquear, onEscolher)}
    />
  )
}
