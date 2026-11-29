// Data da Agenda (DESIGN.md §7b·6; E55·3·A): no celular, botão ▾ abaixo do título; no computador, pílula com o
// calendário. O calendário do navegador abre ao tocar ou com Enter e Espaço (mesmo caminho do CampoData). Texto
// recebido pronto (RC-23); a data aparece por extenso no idioma do estúdio. Com `semAno`, o texto à vista sai sem o
// ano ("sex, 4 dez"); o nome no leitor mantém a data completa e começa pelo texto à vista (WCAG 2.5.3).
import { useRef } from 'react'
import { dataPorExtenso } from './campos'
import { Icone } from './icone'

export interface SeletorDataProps {
  /** dia à vista, em ISO (AAAA-MM-DD) */
  valor: string
  /** idioma do estúdio, ex.: "pt", "es-ES" */
  idioma: string
  /** fim do nome no leitor: "escolher data" (o nome começa pela data à vista, WCAG 2.5.3) */
  rotuloEscolher: string
  /** botao = celular (▾ abaixo do título); pilula = computador (com o calendário) */
  desenho: 'botao' | 'pilula'
  /** texto à vista sem o ano (cabeçalho e barra da Agenda); o nome no leitor fica com o ano */
  semAno?: boolean
  disabled?: boolean
  onMudar?: (iso: string) => void
}

/** Tira o ano do fim: `dataPorExtenso` sempre o põe por último, depois de um espaço. */
function semOAno(completa: string): string {
  const fim = completa.lastIndexOf(' ')
  return fim > 0 ? completa.slice(0, fim) : completa
}

export function SeletorData({ valor, idioma, rotuloEscolher, desenho, semAno, disabled, onMudar }: Readonly<SeletorDataProps>) {
  const nativo = useRef<HTMLInputElement>(null)
  const completa = dataPorExtenso(valor, idioma)
  const texto = semAno ? semOAno(completa) : completa

  function abrirCalendario() {
    if (disabled) return
    try {
      nativo.current?.showPicker()
    } catch {
      nativo.current?.focus()
    }
  }

  return (
    <span className="ds-seletor-data">
      <button
        type="button"
        className={`ds-seletor-data__botao ds-seletor-data__botao--${desenho}`}
        aria-label={`${completa}, ${rotuloEscolher}`}
        disabled={disabled}
        onClick={abrirCalendario}
      >
        {desenho === 'pilula' ? <Icone nome="calendar-days" tamanho="18" /> : null}
        <span className="ds-seletor-data__texto">{texto}</span>
        {desenho === 'botao' ? <Icone nome="chevron-down" tamanho="16" /> : null}
      </button>
      {/* calendário do navegador: só abre o seletor; fica fora da ordem de foco e do leitor */}
      <input
        ref={nativo}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={valor}
        disabled={disabled}
        className="ds-seletor-data__nativo"
        onChange={(e) => {
          if (e.target.value) onMudar?.(e.target.value)
        }}
      />
    </span>
  )
}
