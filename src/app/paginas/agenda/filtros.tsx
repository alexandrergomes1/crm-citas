// Filtros da Agenda (spec RF-06, RN-06; DESIGN.md §5 "Filtros", §7, §7b·10, §8): status e bloqueio. Painel à direita
// (computador) e folha de baixo (celular). A escolha só vale ao tocar "Mostrar N itens" (o botão preto da camada);
// "Limpar filtros" volta ao padrão (todo status menos Cancelado, bloqueios à vista). A regra mora em grade.ts.
import { useState } from 'react'
import type { Textos } from '@/app/i18n/textos'
import { contar, preencher } from '@/app/i18n/formatar'
import type { Idioma } from '@/domain/idioma'
import { FILTROS_PADRAO, aplicarFiltros, type FiltrosDaGrade } from '@/domain/agenda/grade'
import { STATUS_DO_AGENDAMENTO, type ItemDaGrade, type StatusDoAgendamento } from '@/domain/agenda/tipos'
import { Botao } from '@/app/ui/botao'
import { LinhaQueAbre, Folha, Painel } from '@/app/ui/camadas'
import { Caixinha, Interruptor } from '@/app/ui/campos'

export interface FiltrosProps {
  textos: Textos
  idioma: Idioma
  aberto: boolean
  desenho: 'computador' | 'celular'
  /** os filtros que valem agora (o rascunho nasce deles ao abrir) */
  filtros: FiltrosDaGrade
  /** todos os itens do dia, para o "Mostrar N itens" */
  itens: readonly ItemDaGrade[]
  onAplicar: (filtros: FiltrosDaGrade) => void
  onFechar: () => void
}

export function Filtros({ textos, idioma, aberto, desenho, filtros, itens, onAplicar, onFechar }: Readonly<FiltrosProps>) {
  const [rascunho, setRascunho] = useState<FiltrosDaGrade>(filtros)
  // O rascunho nasce de novo a cada abertura, dos filtros que valem
  const [abertoAntes, setAbertoAntes] = useState(aberto)
  if (aberto !== abertoAntes) {
    setAbertoAntes(aberto)
    if (aberto) setRascunho(filtros)
  }
  const t = textos.agenda
  const n = aplicarFiltros(itens, rascunho).length
  const Camada = desenho === 'computador' ? Painel : Folha

  function trocarStatus(status: StatusDoAgendamento, ligado: boolean) {
    const conjunto = new Set(rascunho.status)
    if (ligado) conjunto.add(status)
    else conjunto.delete(status)
    setRascunho({ ...rascunho, status: STATUS_DO_AGENDAMENTO.filter((s) => conjunto.has(s)) })
  }

  return (
    <Camada
      aberta={aberto}
      onFechar={onFechar}
      titulo={t.filtros}
      nomeFechar={textos.comum.fechar}
      rodape={
        <>
          <Botao variante="claro" onClick={() => setRascunho(FILTROS_PADRAO)}>
            {t.limparFiltros}
          </Botao>
          <Botao
            variante="principal"
            onClick={() => {
              onAplicar(rascunho)
              onFechar()
            }}
          >
            {contar(idioma, t.mostrarItens, n)}
          </Botao>
        </>
      }
    >
      <LinhaQueAbre
        rotulo={t.status}
        valor={preencher(t.nDeM, { n: rascunho.status.length, m: STATUS_DO_AGENDAMENTO.length })}
      >
        <ul className="ds-lista agenda-filtros__lista">
          {STATUS_DO_AGENDAMENTO.map((s) => (
            <li key={s} className="agenda-filtros__linha">
              <Caixinha rotulo={t.nomesStatus[s]} checked={rascunho.status.includes(s)} onChange={(e) => trocarStatus(s, e.target.checked)} />
            </li>
          ))}
        </ul>
      </LinhaQueAbre>
      <div className="agenda-filtros__bloqueios">
        <Interruptor
          rotulo={t.bloqueios}
          aria-label={t.mostrarBloqueios}
          checked={rascunho.bloqueios}
          onChange={(e) => setRascunho({ ...rascunho, bloqueios: e.target.checked })}
        />
      </div>
    </Camada>
  )
}
