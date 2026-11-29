// Componentes base por renderToString (plan.md §7; ambiente node, sem jsdom).
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { Contador } from './contador'
import { Botao, BotaoIcone } from './botao'
import { Folha, MenuAcoes, MenuAcoesLinha, Painel, fecharAbertoDeFora, teclaDoMenu } from './camadas'
import { StatusIcone, Status, status } from './etiqueta-status'
import { Seletor } from './seletor'
import { Erro, EstadoVazio } from './estados'
import { categoriaDaOrdem } from './bloco-lista'
import { nomesIcones } from './icone'
import { CampoSoLeitura, dataLonga, dataPorExtenso } from './campos'
import { BotaoAtalho } from './botao'
import { AvisoTeto, GradeAgenda, ajusteSemSalto, estiloDaPilulaDoAgora, rolagemAoAbrir, tamanhoDoCartao, textoDoCartao, type CartaoAgenda } from './grade-agenda'
import { SeletorData } from './seletor-data'
import { CampoHorario, ListaHorarios } from './lista-horarios'
import { BarraBaixo, BotaoAdicionar } from './estrutura'
import { FolhaAdicionar, OPCOES_ADICIONAR, opcoesVisiveis, textosAdicionarDe } from '@/app/paginas/adicionar'
import { textosDe } from '@/app/i18n/textos'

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

describe('Campo de data (RC-7) e datas por extenso (ADR 0006 · D12)', () => {
  it('mostra a data por extenso no idioma do estúdio, como na imagem 06, começando com maiúscula', () => {
    expect(dataPorExtenso('2026-12-04', 'pt')).toBe('Sex, 4 dez 2026')
    expect(dataPorExtenso('2026-12-04', 'es-ES')).toBe('Vie, 4 dic 2026')
    expect(dataPorExtenso('2026-12-04', 'en')).toBe('Fri, 4 Dec 2026')
  })

  it('sem o ano, pela opção (sem cortar o texto)', () => {
    expect(dataPorExtenso('2026-12-04', 'pt', { semAno: true })).toBe('Sex, 4 dez')
    expect(dataPorExtenso('2031-01-21', 'es-ES', { semAno: true })).toBe('Mar, 21 ene')
    expect(dataPorExtenso('2026-12-04', 'en', { semAno: true })).toBe('Fri, 4 Dec')
  })

  it('a data longa, com e sem o ano, começando com maiúscula', () => {
    expect(dataLonga('2026-11-28', 'pt')).toBe('Sábado, 28 de novembro de 2026')
    expect(dataLonga('2026-11-28', 'pt', { semAno: true })).toBe('Sábado, 28 de novembro')
    expect(dataLonga('2026-11-28', 'es-ES', { semAno: true })).toBe('Sábado, 28 de noviembre')
    expect(dataLonga('2026-11-28', 'en', { semAno: true })).toBe('Saturday, November 28')
  })

  it('data inválida ou vazia não mostra nada', () => {
    expect(dataPorExtenso('', 'pt-PT')).toBe('')
    expect(dataPorExtenso('04/12/2026', 'pt-PT')).toBe('')
    expect(dataPorExtenso('04/12/2026', 'pt', { semAno: true })).toBe('')
    expect(dataLonga('', 'pt')).toBe('')
    expect(dataLonga('2026-1-28', 'pt', { semAno: true })).toBe('')
  })
})

describe('Erro (RC-17) com a frase opcional (ADR 0006 · D12)', () => {
  it('com frase, o parágrafo da frase', () => {
    const html = renderToString(<Erro titulo="Não foi possível carregar" frase="Verifique a conexão." rotuloTentar="Tentar de novo" />)
    expect(html).toContain('class="ds-estado__frase">Verifique a conexão.<')
  })

  it('sem frase, só o título e "Tentar de novo", sem parágrafo vazio', () => {
    const html = renderToString(<Erro titulo="Não foi possível carregar a agenda" rotuloTentar="Tentar de novo" />)
    expect(html).not.toContain('ds-estado__frase')
    expect(html).toContain('class="ds-estado__titulo">Não foi possível carregar a agenda<')
    expect(html).toContain('Tentar de novo')
  })
})

describe('Painel e Folha com ações no cabeçalho (ADR 0006 · D12)', () => {
  it.each([
    ['painel', Painel],
    ['folha', Folha],
  ] as const)('%s: as ações saem depois do título e antes do ✕', (_, Camada) => {
    const html = renderToString(
      <Camada aberta={false} onFechar={() => {}} titulo="Bloqueio de horário" nomeFechar="Fechar" acoes={<button type="button">⋮</button>}>
        corpo
      </Camada>,
    )
    const cabecalho = /<div class="ds-camada__cabecalho">(.*?)<\/div><div class="ds-camada__corpo">/.exec(html)?.[1] ?? ''
    expect(cabecalho).toMatch(/^<h2[^>]*>Bloqueio de horário<\/h2><div class="ds-camada__acoes"><button type="button">⋮<\/button><\/div><button[^>]*aria-label="Fechar"/)
  })

  it('sem ações, o cabeçalho é só o título e o ✕', () => {
    const html = renderToString(
      <Painel aberta={false} onFechar={() => {}} titulo="Filtros" nomeFechar="Fechar">
        corpo
      </Painel>,
    )
    expect(html).not.toContain('ds-camada__acoes')
    expect(html).toMatch(/<div class="ds-camada__cabecalho"><h2[^>]*>Filtros<\/h2><button[^>]*aria-label="Fechar"/)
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

  it('os textos vêm do arquivo de idioma (bloco navegacao, T18), iguais aos nomes do DESIGN.md §6', () => {
    expect(textosAdicionarDe(textosDe('pt'))).toEqual(textos)
  })

  it('sem coluna com pode.criar, "Bloquear horário" não aparece (RF-11)', () => {
    expect(folha(false)).not.toContain('Bloquear horário')
    expect(opcoesVisiveis(false).map((o) => o.id)).toEqual(['novoAgendamento'])
  })
})

describe('Agenda · grade do dia (DESIGN.md §7b)', () => {
  const cartao = (c: Partial<CartaoAgenda>): CartaoAgenda => ({
    id: 'x', tipo: 'agendamento', inicioMin: 0, duracaoMin: 60, titulo: 'Nina Seixas', hora: '09:00',
    intervalo: '09:00–10:00', servico: 'Design', status: { tipo: 'confirmado', rotulo: 'Confirmado' }, nome: 'Nina Seixas, 09:00', ...c,
  })
  const grade = (cartoes: CartaoAgenda[], extra: Partial<Parameters<typeof GradeAgenda>[0]> = {}) =>
    renderToString(
      <GradeAgenda
        nome="Agenda de hoje"
        horas={[{ id: '08', rotulo: '08:00' }, { id: '09', rotulo: '09:00' }]}
        colunas={[{ id: 'p1', nome: 'Lia Moura', iniciais: 'LM', cartoes }]}
        {...extra}
      />,
    )

  it('três conteúdos pela duração: 1 h ou mais, 45 min, menos (§7b·4)', () => {
    expect([90, 60, 59, 45, 44, 15].map(tamanhoDoCartao)).toEqual(['grande', 'grande', 'medio', 'medio', 'curto', 'curto'])
  })

  it.each([
    ['grande', 60, 'Nina Seixas 09:00–10:00 · Design Confirmado'],
    ['medio', 45, 'Nina Seixas 09:00 · Design'],
    ['curto', 30, '09:00 Nina Seixas'],
  ] as const)('WCAG 2.5.3 · cartão %s: o texto à vista tem espaço entre as partes e é o textoDoCartao', (_t, duracaoMin, esperado) => {
    const c = cartao({ duracaoMin })
    const html = grade([c])
    const corpo = /<button[^>]*ds-grade__cartao[^>]*>(.*?)<\/button>/.exec(html)?.[1] ?? ''
    // texto à vista: só os nós de texto (o nome do ícone de status não se vê)
    const visivel = corpo
      .replace(/<svg.*?<\/svg>/g, '')
      .replace(/<!-- -->/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    expect(visivel).toBe(esperado)
    expect(textoDoCartao(c)).toBe(esperado)
  })

  it('1 h: nome, "início–fim · serviço" e o status com ícone e palavra', () => {
    const html = grade([cartao({})])
    expect(html).toContain('ds-grade__cartao--grande')
    expect(html).toContain('09:00–10:00<!-- --> · Design')
    expect(html).toMatch(/ds-marca[^"]*"><svg[^>]*>.*<\/svg>Confirmado</)
    expect(html).toContain('aria-label="Nina Seixas, 09:00"')
  })

  it('cartão curto: hora + nome e só o ícone do status, com o nome no leitor', () => {
    const html = grade([cartao({ duracaoMin: 30 })])
    expect(html).toContain('ds-grade__cartao--curto')
    expect(html).toContain('role="img" aria-label="Confirmado"')
  })

  it('bloqueio com o cadeado e "Bloqueio · motivo"; o "+N" no 3º lugar', () => {
    const html = grade([
      cartao({ id: 'b', tipo: 'bloqueio', titulo: 'Bloqueio · Almoço', status: undefined, servico: undefined }),
      cartao({ id: 'm', tipo: 'mais', titulo: '+2', lado: 2, lados: 3 }),
    ])
    expect(html).toContain('ds-grade__cadeado')
    expect(html).toContain('Bloqueio · Almoço')
    expect(html).toMatch(/ds-grade__cartao--mais[^>]*>.*\+2/)
  })

  it('cabeçalho com nome de exibição e iniciais; sem nome, "Sem nome" e o ícone user (E71·3·A)', () => {
    const html = renderToString(
      <GradeAgenda nome="g" horas={[{ id: '08', rotulo: '08:00' }]} colunas={[{ id: 'p', nome: 'Sem nome', iniciais: '', cartoes: [] }]} />,
    )
    expect(html).toMatch(/ds-grade__bolinha" aria-hidden="true"><svg[^>]*lucide-user/)
    expect(html).toContain('>Sem nome<')
    expect(html).not.toContain('@')
  })

  it('horário vazio escolhido: botão com o nome "HH:MM · nome", abre menu; linha do agora e o nome no leitor', () => {
    const html = renderToString(
      <GradeAgenda
        nome="g"
        horas={[{ id: '08', rotulo: '08:00' }]}
        agora={{ minuto: 30, rotulo: '08:30', nomeLeitor: 'Agora, 08:30' }}
        colunas={[{ id: 'p', nome: 'Lia', iniciais: 'L', cartoes: [], vazio: { inicioMin: 0, rotulo: '08:00 · Lia', escolhido: true, aberto: false } }]}
      />,
    )
    expect(html).toContain('ds-grade__vazio ds-grade__vazio--escolhido')
    expect(html).toMatch(/aria-label="08:00 · Lia" aria-haspopup="menu" aria-expanded="false"/)
    expect(html).toContain('class="ds-grade__agora"')
    expect(html).toContain('ds-so-leitor">Agora, 08:30<')
    expect(html).toContain('<section class="ds-grade" aria-label="g"')
  })

  it.each([
    [0, 12, 0, 0],
    [361, 12, 6, 1],
    [380, 12, 6, 20],
    [419, 12, 6, 59],
    [720, 12, 11, 60],
  ] as const)('pílula do agora: minuto %d em %d horas → hora cheia %d e %d minutos dentro dela', (minuto, horas, hora, dentro) => {
    expect(estiloDaPilulaDoAgora(minuto, horas)).toEqual({ '--hora-cheia': hora, '--min-na-hora': dentro })
  })

  it('estado da grade: desenhado pela peça dentro da área das colunas, antes das colunas, com o conteúdo à parte', () => {
    const html = renderToString(
      <GradeAgenda
        nome="g"
        horas={[{ id: '08', rotulo: '08:00' }]}
        colunas={[{ id: 'p', nome: 'Lia', iniciais: 'L', cartoes: [] }]}
        estado={{ conteudo: <p>Ainda não há bloqueios</p>, inicioMin: 60, duracaoMin: 240 }}
      />,
    )
    expect(html).toMatch(
      /<div class="ds-grade__colunas"><div class="ds-grade__estado"><div class="ds-grade__estado-conteudo"><p>Ainda não há bloqueios<\/p><\/div><\/div><div class="ds-grade__coluna"/,
    )
  })

  it('sem estado, nada a mais na área das colunas', () => {
    const html = renderToString(<GradeAgenda nome="g" horas={[{ id: '08', rotulo: '08:00' }]} colunas={[{ id: 'p', nome: 'Lia', iniciais: 'L', cartoes: [] }]} />)
    expect(html).not.toContain('ds-grade__estado')
  })

  it('rolagem ao abrir: minutos à vista = altura da caixa menos o cabeçalho, em px por minuto', () => {
    const pedidos: number[] = []
    const minuto = (visiveis: number) => {
      pedidos.push(visiveis)
      return 120
    }
    // 64 px por hora: caixa de 684 com cabeçalho de 44 → 600 minutos à vista; o alto no minuto 120 → 128 px
    expect(rolagemAoAbrir(684, 44, 64 / 60, minuto)).toBeCloseTo(128)
    expect(pedidos[0]).toBeCloseTo(600)
    expect(rolagemAoAbrir(684, 44, 0, minuto)).toBe(0)
    expect(rolagemAoAbrir(30, 44, 1, () => 0)).toBe(0)
  })

  it('faixa alargada no mesmo dia: soma a diferença do começo, sem salto', () => {
    // a faixa começava às 08:00 (480) e passou a começar às 07:00 (420): +60 min = +64 px
    expect(ajusteSemSalto(480, 420, 64 / 60)).toBeCloseTo(64)
    expect(ajusteSemSalto(480, 480, 64 / 60)).toBe(0)
  })

  it('aviso do teto com circle-alert, anunciado', () => {
    const html = renderToString(<AvisoTeto mensagem="Este dia tem mais de 500 itens e nem todos aparecem." />)
    expect(html).toContain('role="status"')
    expect(html).toContain('lucide-circle-alert')
  })
})

describe('Agenda · data, horários, campo só leitura, atalho e lupa (DESIGN.md §7b)', () => {
  it('a data por extenso, com o nome do leitor começando pela data', () => {
    const html = renderToString(<SeletorData valor="2026-12-04" idioma="pt" rotuloEscolher="escolher data" desenho="pilula" />)
    expect(html).toContain('aria-label="Sex, 4 dez 2026, escolher data"')
    expect(html).toContain('lucide-calendar-days')
    expect(renderToString(<SeletorData valor="2026-12-04" idioma="pt" rotuloEscolher="escolher data" desenho="botao" />)).toContain(
      'lucide-chevron-down',
    )
    expect(html).toContain('>Sex, 4 dez 2026</span>')
  })

  it('a data sem o ano: à vista sem o ano, o nome no leitor completo e começando pelo texto à vista', () => {
    for (const desenho of ['botao', 'pilula'] as const) {
      const html = renderToString(
        <SeletorData valor="2026-12-04" idioma="pt" rotuloEscolher="escolher data" desenho={desenho} semAno />,
      )
      expect(html).toContain('>Sex, 4 dez</span>')
      expect(html).not.toContain('>Sex, 4 dez 2026</span>')
      expect(html).toContain('aria-label="Sex, 4 dez 2026, escolher data"')
    }
    expect(
      renderToString(<SeletorData valor="2031-01-21" idioma="es-ES" rotuloEscolher="elegir fecha" desenho="pilula" semAno />),
    ).toContain('>Mar, 21 ene</span>')
    expect(renderToString(<SeletorData valor="" idioma="pt" rotuloEscolher="escolher data" desenho="botao" semAno />)).toContain(
      'class="ds-seletor-data__texto"></span>',
    )
  })

  it('lista de horários: listbox, só o atual escolhido, com check e o Tab', () => {
    const opcoes = ['09:45', '10:00', '10:15'].map((r) => ({ valor: r, rotulo: r }))
    const html = renderToString(<ListaHorarios nome="Início" opcoes={opcoes} valor="10:00" onEscolher={() => {}} />)
    expect(html).toContain('role="listbox" aria-label="Início"')
    expect(html.match(/role="option"/g)).toHaveLength(3)
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1)
    expect(html).toMatch(/aria-selected="true" tabindex="0" class="ds-horarios__item ds-horarios__item--atual"><span[^>]*>10:00<\/span><svg[^>]*lucide-check/)
    expect(html).not.toContain('<input')
  })

  it('campo de horário: botão em pílula com ▾ que abre a lista, nome = rótulo + valor, obrigatório e sem digitar', () => {
    const opcoes = ['09:45', '10:00'].map((r) => ({ valor: r, rotulo: r }))
    const html = renderToString(<CampoHorario rotulo="Início" obrigatorio opcoes={opcoes} valor="10:00" onEscolher={() => {}} />)
    const rotulo = /<span id="([^"]+)" class="ds-campo__rotulo">Início<span class="ds-campo__obrigatorio" aria-hidden="true"> \*<\/span><\/span>/.exec(html)?.[1]
    expect(rotulo).toBeTruthy()
    expect(html).toContain('class="ds-campo ds-campo-horario"')
    expect(html).toMatch(/<button type="button" id="([^"]+)" class="ds-campo__controle ds-campo__controle--com-icone ds-campo-horario__botao" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="[^"]+ [^"]+">10:00<\/button>/)
    const [, idValor] = /<button type="button" id="([^"]+)"/.exec(html) ?? []
    expect(html).toContain(`aria-labelledby="${rotulo} ${idValor}"`)
    expect(html).toContain('lucide-chevron-down')
    // fechado: a lista não está no HTML
    expect(html).not.toContain('role="listbox"')
    expect(html).not.toContain('<input')
  })

  it('campo de horário sem obrigatório: sem a marca *', () => {
    const html = renderToString(<CampoHorario rotulo="Fim" opcoes={[{ valor: 'a', rotulo: '11:00' }]} valor="a" onEscolher={() => {}} />)
    expect(html).not.toContain('ds-campo__obrigatorio')
    expect(html).toContain('>11:00</button>')
  })

  it('lista sem o atual: o primeiro recebe o Tab', () => {
    const html = renderToString(<ListaHorarios nome="Fim" opcoes={[{ valor: 'a', rotulo: '11:00' }]} onEscolher={() => {}} />)
    expect(html).toContain('aria-selected="false" tabindex="0"')
  })

  it('campo só leitura com a frase do motivo ligada', () => {
    const html = renderToString(<CampoSoLeitura rotulo="Profissional" valor="Lia Moura" motivo="Você bloqueia só a sua agenda." />)
    const id = /aria-describedby="([^"]+)"/.exec(html)?.[1]
    expect(html).toContain('readOnly=""')
    expect(html).toContain('ds-campo__controle--so-leitura')
    expect(html).toContain(`id="${id}" class="ds-campo__motivo">Você bloqueia só a sua agenda.<`)
  })

  it('atalho de motivo: botão com o desenho de 36 dentro', () => {
    expect(renderToString(<BotaoAtalho>Almoço</BotaoAtalho>)).toBe(
      '<button type="button" class="ds-atalho"><span class="ds-atalho__desenho">Almoço</span></button>',
    )
  })

  it('lupa esmaecida e tocável: aria-disabled, sem disabled', () => {
    const html = renderToString(<BotaoIcone nome="Buscar na agenda, em desenvolvimento" icone="search" esmaecido />)
    expect(html).toContain('ds-botao-icone--esmaecido')
    expect(html).toContain('aria-disabled="true"')
    expect(html).not.toMatch(/ disabled=""/)
  })
})

describe('MenuAcoes estendido (plan.md §5.6, D12): gatilho preto e item "em desenvolvimento"', () => {
  const itens = [
    { id: 'novoAgendamento', rotulo: 'Novo agendamento', emDesenvolvimento: true },
    { id: 'bloquearHorario', rotulo: 'Bloquear horário' },
  ]
  const html = renderToString(
    <MenuAcoes nome="Adicionar" gatilho="principal" icone="plus" itens={itens} notaEmDesenvolvimento="em desenvolvimento" />,
  )

  it('o gatilho do "+ Adicionar ▾" é o botão preto, com o + e o ▾, no padrão Menu Button', () => {
    expect(html).toMatch(/<button[^>]*class="ds-botao ds-botao--principal"[^>]*aria-haspopup="menu"|aria-haspopup="menu"[^>]*class="ds-botao ds-botao--principal"/)
    expect(html).toContain('lucide-plus')
    expect(html).toContain('lucide-chevron-down')
  })

  it('o item que ainda não existe: aria-disabled, nome esmaecido e a nota embaixo do nome, com espaço no texto', () => {
    expect(html).toMatch(
      /role="menuitem" tabindex="-1" aria-disabled="true" class="ds-menu__item ds-menu__item--em-desenvolvimento"><span class="ds-menu__textos"><span class="ds-menu__rotulo">Novo agendamento<\/span> <span class="ds-menu__nota">em desenvolvimento<\/span><\/span>/,
    )
    expect(html).toMatch(/role="menuitem" tabindex="-1" class="ds-menu__item">Bloquear horário</)
  })

  it('o claro continua igual; o item atual leva o check', () => {
    const claro = renderToString(
      <MenuAcoes nome="Dia" gatilho="botao" icone="calendar-range" itens={[{ id: 'dia', rotulo: 'Dia', atual: true }]} />,
    )
    expect(claro).toContain('ds-botao ds-botao--claro')
    expect(claro).toMatch(/ds-menu__rotulo">Dia<\/span><svg[^>]*lucide-check/)
  })
})

describe('MenuAcoes aberto de fora (ADR 0006 · D12): menu do horário vazio no computador', () => {
  const itens = [
    { id: 'novoAgendamento', rotulo: 'Novo agendamento', emDesenvolvimento: true },
    { id: 'bloquearHorario', rotulo: 'Bloquear horário' },
  ]
  const desenhar = (aberto: boolean) =>
    renderToString(
      <MenuAcoes nome="Adicionar" aberto={aberto} onFechar={() => {}} ancora={null} titulo="10:00 · Lia Moura" itens={itens} notaEmDesenvolvimento="em desenvolvimento" />,
    )

  it('sem gatilho próprio: o topo "HH:MM · nome" e o menu com esse nome', () => {
    const html = desenhar(true)
    expect(html).not.toContain('aria-haspopup')
    expect(html).toContain('ds-menu__lista ds-menu__lista--ancorado')
    expect(html).toContain('class="ds-menu__topo" aria-hidden="true">10:00 · Lia Moura<')
    expect(html).toMatch(/role="menu" aria-label="10:00 · Lia Moura"/)
    expect(html.match(/role="menuitem"/g)).toHaveLength(2)
  })

  it('fechado, fica escondido', () => {
    expect(desenhar(false)).toMatch(/ds-menu__lista--ancorado" hidden=""/)
  })

  it.each([
    ['ArrowDown', 0, { foco: 1 }],
    ['ArrowDown', 1, { foco: 0 }],
    ['ArrowUp', 0, { foco: 1 }],
    ['Home', 1, { foco: 0 }],
    ['End', 0, { foco: 1 }],
    ['Escape', 0, { fechar: 'devolvendo' }],
    ['Tab', 1, { fechar: 'sem-foco' }],
    ['a', 0, null],
  ] as const)('teclado: %s no item %d → %o', (tecla, atual, esperado) => {
    expect(teclaDoMenu(tecla, atual, 1)).toEqual(esperado)
  })

  it('Esc devolve o foco à âncora; Tab fecha sem mexer no foco', () => {
    const chamadas: string[] = []
    const ancora = { focus: () => chamadas.push('foco na âncora') }
    const onFechar = () => chamadas.push('fechou')
    const esc = teclaDoMenu('Escape', 0, 1)
    fecharAbertoDeFora({ onFechar, ancora }, esc !== null && 'fechar' in esc && esc.fechar === 'devolvendo')
    expect(chamadas).toEqual(['fechou', 'foco na âncora'])
    chamadas.length = 0
    fecharAbertoDeFora({ onFechar, ancora }, false)
    expect(chamadas).toEqual(['fechou'])
  })
})
