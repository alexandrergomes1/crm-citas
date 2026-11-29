// Folha "Adicionar" do botão do meio, em todo o app (spec RF-08, RF-11; DESIGN.md §5 e §6; E60·2, E70·2·A;
// ADR 0006 · D18). Opções FIXAS, as mesmas em toda tela: nenhuma tela entrega opções à folha. A mesma constante
// alimenta o "+ Adicionar ▾" da Agenda no computador. O layout guarda se a folha está aberta e o que fazer com a
// escolha; aqui só se desenha.
import type { Textos } from '@/app/i18n/textos'
import { Folha } from '@/app/ui/camadas'

/**
 * Opções do botão do meio e do "+ Adicionar ▾" da Agenda, nesta ordem (DESIGN.md §6; E60·1·A, E60·5). "Novo
 * agendamento" fica "em desenvolvimento" até o Agendamento existir (RF-08).
 */
export const OPCOES_ADICIONAR = [
  { id: 'novoAgendamento', emDesenvolvimento: true },
  { id: 'bloquearHorario', emDesenvolvimento: false },
] as const

export type OpcaoAdicionar = (typeof OPCOES_ADICIONAR)[number]['id']

/** Textos prontos (do arquivo de idioma; nenhum texto fixo aqui). */
export interface TextosAdicionar {
  /** título da folha: "Adicionar" */
  adicionar: string
  novoAgendamento: string
  bloquearHorario: string
  emDesenvolvimento: string
  fechar: string
}

/** Os textos da folha a partir do arquivo de idioma: bloco navegacao, mais "Fechar" e "em desenvolvimento" do comum. */
export function textosAdicionarDe(textos: Textos): TextosAdicionar {
  const { adicionar, novoAgendamento, bloquearHorario } = textos.navegacao
  return { adicionar, novoAgendamento, bloquearHorario, emDesenvolvimento: textos.comum.emDesenvolvimento, fechar: textos.comum.fechar }
}

/**
 * As opções à vista: "Bloquear horário" só para quem pode criar bloqueio em alguma coluna (RF-11; plan.md §2.6). Só
 * esconde: quem decide é a porta 3 e o banco.
 */
export function opcoesVisiveis(podeBloquear: boolean): ReadonlyArray<(typeof OPCOES_ADICIONAR)[number]> {
  return OPCOES_ADICIONAR.filter((o) => o.id !== 'bloquearHorario' || podeBloquear)
}

export interface FolhaAdicionarProps {
  aberta: boolean
  onFechar: () => void
  textos: TextosAdicionar
  /** alguma coluna com pode.criar na última leitura do dia (RF-11) */
  podeBloquear: boolean
  /** a pessoa escolheu uma opção que existe; a folha fecha depois */
  onEscolher: (opcao: OpcaoAdicionar) => void
}

export function FolhaAdicionar({ aberta, onFechar, textos, podeBloquear, onEscolher }: Readonly<FolhaAdicionarProps>) {
  return (
    <Folha aberta={aberta} onFechar={onFechar} titulo={textos.adicionar} nomeFechar={textos.fechar}>
      <ul className="ds-lista" aria-label={textos.adicionar}>
        {opcoesVisiveis(podeBloquear).map((opcao) => (
          <li key={opcao.id} className="ds-folha-opcoes__linha">
            <button
              type="button"
              aria-disabled={opcao.emDesenvolvimento ? true : undefined}
              className={opcao.emDesenvolvimento ? 'ds-folha-opcoes__botao ds-folha-opcoes__botao--em-desenvolvimento' : 'ds-folha-opcoes__botao'}
              onClick={() => {
                if (opcao.emDesenvolvimento) return
                onEscolher(opcao.id)
                onFechar()
              }}
            >
              <span className="ds-folha-opcoes__nome">{textos[opcao.id]}</span>
              {opcao.emDesenvolvimento ? <span className="ds-folha-opcoes__nota">{textos.emDesenvolvimento}</span> : null}
            </button>
          </li>
        ))}
      </ul>
    </Folha>
  )
}
