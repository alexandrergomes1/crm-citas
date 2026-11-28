// Componentes base por renderToString (plan.md §7; ambiente node, sem jsdom).
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { Contador } from './contador'
import { Botao, BotaoIcone } from './botao'
import { MenuAcoesLinha } from './camadas'
import { StatusIcone, Status, status } from './etiqueta-status'
import { Seletor } from './seletor'
import { EstadoVazio } from './estados'
import { categoriaDaOrdem } from './bloco-lista'
import { nomesIcones } from './icone'
import { dataPorExtenso } from './campos'
import { BarraBaixo, BotaoAdicionar } from './estrutura'
import { FolhaAdicionar, OPCOES_ADICIONAR, opcoesVisiveis } from '@/app/paginas/adicionar'

describe('Contador (RC-4)', () => {
  it('zero não desenha nada', () => {
    expect(renderToString(<Contador total={0} />)).toBe('')
  })

  it('total sem pendência é a pílula cinza', () => {
    const html = renderToString(<Contador total={11} />)
    expect(html).toContain('class="ds-contador"')
    expect(html).toContain('11')
  })

  it('pendência usa a classe âmbar e o nome acessível recebido', () => {
    const html = renderToString(<Contador total={21} pendente={4} rotulo="21, 4 pendentes" />)
    expect(html).toContain('ds-contador--pendente')
    expect(html).toContain('ds-so-leitor">21, 4 pendentes<')
  })
})

describe('Menu da linha (RC-13)', () => {
  it('fica na ordem Editar · Duplicar · Arquivar · Excluir, com Excluir em vermelho', () => {
    // a ordem vem do componente, não de quem chama: os rótulos chegam fora de ordem
    const html = renderToString(
      <MenuAcoesLinha nome="Opções" rotulos={{ excluir: 'E4', arquivar: 'E3', duplicar: 'E2', editar: 'E1' }} />,
    )
    const ordem = [...html.matchAll(/role="menuitem"[^>]*>(E\d)</g)].map((m) => m[1])
    expect(ordem).toEqual(['E1', 'E2', 'E3', 'E4'])
    expect(html).toMatch(/ds-menu__item--perigo"[^>]*>E4</)
  })

  it('o botão ⋮ segue o padrão Menu Button', () => {
    const html = renderToString(<MenuAcoesLinha nome="Opções" rotulos={{ editar: 'a', duplicar: 'b', arquivar: 'c', excluir: 'd' }} />)
    expect(html).toContain('aria-haspopup="menu"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('aria-label="Opções"')
  })
})

describe('Status (RC-10)', () => {
  it('só ícone tem nome para o leitor', () => {
    const html = renderToString(<StatusIcone tipo="reservado" rotulo="Reservado" />)
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Reservado"')
  })

  it('nas listas é ícone + palavra', () => {
    expect(renderToString(<Status tipo="concluido" rotulo="Concluído" />)).toContain('Concluído')
  })

  it('cada status usa um ícone que existe no icone.tsx', () => {
    for (const s of Object.values(status)) expect(nomesIcones).toContain(s.icone)
  })
})

describe('Seletor (RC-6)', () => {
  it('tem tablist, tab e aria-selected; a aba vazia fica no lugar', () => {
    const html = renderToString(
      <Seletor
        nome="Abas"
        abas={[
          { id: 'a', rotulo: 'Resumo', conteudo: 'x' },
          { id: 'b', rotulo: 'Notas', total: 0, conteudo: 'y' },
        ]}
      />,
    )
    expect(html).toContain('role="tablist"')
    expect(html.match(/role="tab"/g)).toHaveLength(2)
    expect(html).toContain('aria-selected="true"')
    expect(html).toContain('aria-selected="false"')
    expect(html).toContain('Notas')
  })
})

describe('Botões (RC-1, RC-2)', () => {
  it('botão de ícone sem nome não compila (nome obrigatório)', () => {
    // @ts-expect-error: falta "nome" (nome acessível obrigatório, RA-5)
    const html = renderToString(<BotaoIcone icone="x" />)
    expect(html).toContain('<button')
  })

  it('botão de ícone leva o nome em aria-label e o ícone fica escondido do leitor', () => {
    const html = renderToString(<BotaoIcone nome="Fechar" icone="x" />)
    expect(html).toContain('aria-label="Fechar"')
    expect(html).toContain('aria-hidden="true"')
  })

  it('desativado com nota liga a nota ao botão', () => {
    const html = renderToString(
      <Botao disabled nota="em desenvolvimento">
        Exportar
      </Botao>,
    )
    const id = /aria-describedby="([^"]+)"/.exec(html)?.[1]
    expect(id).toBeTruthy()
    expect(html).toContain(`id="${id}"`)
    expect(html).toContain('disabled')
  })
})

describe('Sem texto fixo de módulo (RC-23)', () => {
  it('o estado vazio mostra só os textos recebidos', () => {
    const html = renderToString(<EstadoVazio icone="tag" titulo="T1" frase="F1" rotuloAdicionar="A1" />)
    const textos = [...html.matchAll(/>([^<>]+)</g)].map((m) => m[1]?.trim()).filter(Boolean)
    expect(textos).toEqual(['T1', 'F1', 'A1'])
  })

  it('a quinta categoria volta à primeira (DESIGN.md §3)', () => {
    expect([1, 2, 3, 4, 5, 6].map(categoriaDaOrdem)).toEqual([1, 2, 3, 4, 1, 2])
  })
})

describe('Ícones da Agenda (DESIGN.md §5)', () => {
  it('menu, list-ordered, calendar-range e check estão no mapa do icone.tsx', () => {
    for (const nome of ['menu', 'list-ordered', 'calendar-range', 'check', 'calendar-plus', 'users', 'user', 'lock']) {
      expect(nomesIcones).toContain(nome)
    }
  })
})

describe('Campo de data (RC-7)', () => {
  it('mostra a data por extenso no idioma do estúdio, como na imagem 06', () => {
    expect(dataPorExtenso('2026-12-04', 'pt')).toBe('sex, 4 dez 2026')
    expect(dataPorExtenso('2026-12-04', 'es-ES')).toBe('vie, 4 dic 2026')
  })

  it('data inválida ou vazia não mostra nada', () => {
    expect(dataPorExtenso('', 'pt-PT')).toBe('')
    expect(dataPorExtenso('04/12/2026', 'pt-PT')).toBe('')
  })
})

describe('Botão do meio (E60·2; ADR 0006 · D18)', () => {
  it('só o ícone, sem nome escrito, com o nome no leitor e o estado da folha', () => {
    const html = renderToString(<BotaoAdicionar rotulo="Adicionar" aberto={false} />)
    expect(html).toContain('aria-label="Adicionar"')
    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('class="ds-adicionar"')
    expect([...html.matchAll(/>([^<>]+)</g)].map((m) => m[1]?.trim()).filter(Boolean)).toEqual([])
    expect(renderToString(<BotaoAdicionar rotulo="Adicionar" aberto />)).toContain('aria-expanded="true"')
  })

  it('a barra de baixo põe o botão do meio entre Clientes e Catálogo; o Agendar saiu', () => {
    const html = renderToString(
      <BarraBaixo
        nome="Navegação principal"
        atual="agenda"
        itens={[
          { id: 'agenda', rotulo: 'Agenda' },
          { id: 'clientes', rotulo: 'Clientes' },
          { id: 'catalogo', rotulo: 'Catálogo' },
          { id: 'mais', rotulo: 'Mais' },
        ]}
        adicionar={{ rotulo: 'Adicionar', aberto: false }}
      />,
    )
    const ordem = [...html.matchAll(/<span>([^<]+)<\/span>|aria-label="(Adicionar)"/g)].map((m) => m[1] ?? m[2])
    expect(ordem).toEqual(['Agenda', 'Clientes', 'Adicionar', 'Catálogo', 'Mais'])
    expect(html).not.toContain('Agendar')
  })
})

describe('Folha "Adicionar" com opções fixas (E70·2·A; ADR 0006 · D18)', () => {
  const textos = {
    adicionar: 'Adicionar',
    novoAgendamento: 'Novo agendamento',
    bloquearHorario: 'Bloquear horário',
    emDesenvolvimento: 'em desenvolvimento',
    fechar: 'Fechar',
  }
  const folha = (podeBloquear: boolean) =>
    renderToString(<FolhaAdicionar aberta={false} onFechar={() => {}} textos={textos} podeBloquear={podeBloquear} onEscolher={() => {}} />)

  it('uma constante só: Novo agendamento · Bloquear horário, nesta ordem', () => {
    expect(OPCOES_ADICIONAR.map((o) => o.id)).toEqual(['novoAgendamento', 'bloquearHorario'])
  })

  it('título "Adicionar" e as duas opções; Novo agendamento em desenvolvimento', () => {
    const html = folha(true)
    expect(html).toContain('Adicionar')
    expect(html.indexOf('Novo agendamento')).toBeLessThan(html.indexOf('Bloquear horário'))
    expect(html).toMatch(/aria-disabled="true"[^>]*><span class="ds-folha-opcoes__nome">Novo agendamento<\/span><span class="ds-folha-opcoes__nota">em desenvolvimento</)
    expect(html).not.toContain('Agendar')
    expect(html).not.toMatch(/>Novo</)
  })

  it('sem coluna com pode.criar, "Bloquear horário" não aparece (RF-11)', () => {
    expect(folha(false)).not.toContain('Bloquear horário')
    expect(opcoesVisiveis(false).map((o) => o.id)).toEqual(['novoAgendamento'])
  })
})
