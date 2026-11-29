// Tela Agenda por renderToString (plan.md §5.6 "agenda.test.tsx"; ambiente node, sem jsdom): uma só peça preta, nenhum
// "Novo" sozinho nem "Agendar", Equipe só com mais de uma coluna (E70·4·A), nenhum campo de digitar hora (CA-15), nome
// de exibição e "Sem nome" (RF-21, E71·3·A), nunca o e-mail, celular sem "+ Adicionar" no topo (RF-25), sem
// profissional com os controles esmaecidos (RF-24) e nenhum texto fixo fora do arquivo de idioma.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderToString } from 'react-dom/server'
import { textosDe } from '@/app/i18n/textos'
import { itensDaBarra, itensDoMenu } from '@/app/navegacao'
import type { ColunaDoDia, DiaDaAgenda } from '@/server/agenda/ler-dia'
import { Agenda, podeBloquearEmAlguma, situacaoDaLeitura, type AgendaProps, type DadosDaAgenda, type Desenho } from './agenda'
import { BloqueioPainel, dadosDaAbertura } from './bloqueio-painel'
import { guardarEscondidas, lerEscondidas } from './equipe-guardada'
import { iniciaisDe } from './grade'

const ORG = '00000000-0000-4000-8000-000000000001'
const ANA = '00000000-0000-4000-8000-0000000000a1'
const BIA = '00000000-0000-4000-8000-0000000000b2'
const SEM = '00000000-0000-4000-8000-0000000000c3'
const tudo = { criar: true, editar: true, remover: true }

const coluna = (id: string, nome: string | null, pode = tudo): ColunaDoDia => ({ id, nome, pode })

function dados(colunas: ColunaDoDia[], extra: Partial<DiaDaAgenda> = {}): DadosDaAgenda {
  return {
    orgId: ORG,
    lido: { dia: '2030-01-07', fuso: 'Europe/Madrid', criarSoNaPropria: false, colunas, escondidas: [], itens: [], passouDoTeto: false, passouDoTetoColunas: false, ...extra },
  }
}

const nada = () => undefined
const resposta = async () => ({ ok: true as const, valor: { id: ANA } })

function desenhar(d: DadosDaAgenda, desenho: Desenho, idioma: 'pt' | 'es' | 'en' = 'pt'): string {
  const props: AgendaProps = {
    textos: textosDe(idioma),
    idioma,
    dados: d,
    fuso: d.lido.fuso,
    chamadas: { criar: resposta, alterar: resposta, excluir: async () => ({ ok: true as const, valor: null }) },
    irParaDia: nada,
    mudarEscondidas: nada,
    recarregar: nada,
    suaConta: <button type="button">Sua conta</button>,
    pedidoBloqueio: false,
    limparPedidoBloqueio: nada,
    desenho,
  }
  return renderToString(<Agenda {...props} />)
}

/** A tela sem as camadas fechadas (o preto de confirmar de uma camada só conta com ela aberta, DESIGN.md §8b). */
const semCamadas = (html: string) => html.replace(/<dialog[\s\S]*?<\/dialog>/g, '')

function desenharSem(desenho: Desenho, situacao: 'carregando' | 'erro', dia: string): string {
  return renderToString(
    <Agenda
      textos={textosDe('pt')}
      idioma="pt"
      dados={null}
      situacao={situacao}
      diaPedido={dia}
      fuso={null}
      chamadas={{ criar: resposta, alterar: resposta, excluir: async () => ({ ok: true as const, valor: null }) }}
      irParaDia={nada}
      mudarEscondidas={nada}
      recarregar={nada}
      suaConta={null}
      pedidoBloqueio={false}
      limparPedidoBloqueio={nada}
      desenho={desenho}
    />,
  )
}

const nomesDosBotoes = (html: string) => [...html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '').trim())

const bloqueio = {
  tipo: 'bloqueio' as const,
  id: '00000000-0000-4000-8000-0000000000f1',
  profissionalId: ANA,
  inicio: '2030-01-07T10:00',
  fim: '2030-01-07T11:00',
  motivo: 'Almoço',
}

describe('Agenda · peças e nomes (DESIGN.md §1, §5, §6; spec RF-08, RF-25)', () => {
  it('computador: uma só peça preta, o "+ Adicionar ▾"; nenhum "Novo" sozinho nem "Agendar"', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado'), coluna(BIA, 'Bia Costa')]), 'computador')
    expect(semCamadas(html).match(/ds-botao--principal/g)).toHaveLength(1)
    expect(html).toMatch(/aria-haspopup="menu"[^>]*class="ds-botao ds-botao--principal"/)
    const nomes = nomesDosBotoes(html)
    expect(nomes).not.toContain('Novo')
    expect(html).not.toContain('Agendar')
    expect(nomes).toContain('Novo agendamento em desenvolvimento')
    expect(nomes).toContain('Bloquear horário')
  })

  it('celular: nenhuma peça preta nem "+ Adicionar" no topo (quem cria é o botão do meio, RF-25)', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado'), coluna(BIA, 'Bia Costa')]), 'celular')
    expect(semCamadas(html)).not.toContain('ds-botao--principal')
    // o único contorno é o "Bloquear horário" do vazio, dentro da grade (o estado da peça GradeAgenda)
    expect(semCamadas(html).match(/ds-botao--contorno/g)).toHaveLength(1)
    expect(html).toMatch(/class="ds-grade__estado"[\s\S]*ds-botao--contorno"><span class="ds-botao__texto">Bloquear horário</)
    const cabecalho = /<header[\s\S]*?<\/header>/.exec(html)![0]
    expect(cabecalho).not.toContain('Adicionar')
    // Lupa esmaecida e tocável "em desenvolvimento" (§7b·16, CA-16)
    expect(cabecalho).toContain('aria-label="Buscar na agenda, em desenvolvimento"')
    expect(cabecalho).toMatch(/aria-label="Buscar na agenda, em desenvolvimento"[^>]*aria-disabled="true"|aria-disabled="true"[^>]*aria-label="Buscar na agenda, em desenvolvimento"/)
  })

  it('"Dia ▾": só Dia; 3 dias, Semana e Mês "em desenvolvimento" (CA-16)', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado')]), 'computador')
    const nomes = nomesDosBotoes(html)
    for (const formato of ['3 dias', 'Semana', 'Mês']) expect(nomes).toContain(`${formato} em desenvolvimento`)
  })
})

describe('Agenda · Equipe N de M (RF-03; E70·4·A; R5)', () => {
  it('com mais de uma coluna: "Equipe N de M" com M = colunas que a pessoa pode ver', () => {
    const d = dados([coluna(ANA, 'Ana Prado'), coluna(BIA, 'Bia Costa'), coluna(SEM, null)], { escondidas: [BIA] })
    for (const desenho of ['computador', 'celular'] as const) expect(desenhar(d, desenho)).toContain('Equipe 2 de 3')
  })

  it('com uma coluna só (a profissional, ou a dona que é a única coluna): sem o botão', () => {
    for (const desenho of ['computador', 'celular'] as const) {
      expect(desenhar(dados([coluna(ANA, 'Ana Prado')]), desenho)).not.toContain('Equipe ')
    }
  })
})

describe('Agenda · colunas e nomes (RF-21; E71·3·A)', () => {
  it('nome de exibição e iniciais no topo; sem nome, "Sem nome" com o ícone user; nunca o e-mail', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado'), coluna(SEM, null)]), 'computador')
    expect(html).toContain('<span class="ds-grade__nome">Ana Prado</span>')
    expect(html).toContain('>AP</span>')
    expect(html).toContain('<span class="ds-grade__nome">Sem nome</span>')
    expect(html).toContain('lucide-user')
    expect(html).not.toContain('@')
    expect(iniciaisDe('Ana')).toBe('A')
    expect(iniciaisDe('ana maria prado')).toBe('AP')
    expect(iniciaisDe(null)).toBe('')
  })

  it('o horário vazio leva "HH:MM · nome" e só existe onde a pessoa grava (RF-11, RF-13)', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado'), coluna(BIA, 'Bia Costa', { criar: false, editar: false, remover: false })]), 'computador')
    expect(html).toContain('aria-label="08:00 · Ana Prado"')
    expect(html).not.toContain('· Bia Costa"')
  })

  it('bloqueio na grade com o cadeado e "Bloqueio · <motivo>", e o nome no leitor', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado')], { itens: [bloqueio] }), 'computador')
    expect(html).toContain('aria-label="Bloqueio · Almoço 10:00–11:00"')
    expect(html).toContain('lucide-lock')
  })
})

describe('Agenda · estados (DESIGN.md §8; E70·1·A; RF-24; RN-08)', () => {
  it('carregando e erro dentro da moldura: barra do topo e barra da grade à vista; o erro só com o título (DESIGN.md §8)', () => {
    const base = dados([coluna(ANA, 'Ana Prado')])
    for (const desenho of ['computador', 'celular'] as const) {
      const props = { ...base, lido: { ...base.lido, dia: '2030-01-07' } }
      const carregando = desenharSem(desenho, 'carregando', props.lido.dia)
      expect(carregando).toContain('>Agenda</h2>')
      expect(carregando).toContain('ds-carregando')
      expect(carregando).toContain('aria-label="Dia seguinte"')
      expect(carregando).not.toContain('class="ds-grade"')
      const erro = desenharSem(desenho, 'erro', props.lido.dia)
      expect(erro).toContain('>Agenda</h2>')
      expect(erro).toContain('Não foi possível carregar a agenda')
      expect(erro).toContain('Tentar de novo')
      expect(erro).not.toContain('Não foi possível concluir')
    }
  })

  it('sem profissional: frase, "Ver equipe" claro e Hoje, Dia ▾ e Filtros esmaecidos; sem o botão Equipe', () => {
    for (const desenho of ['computador', 'celular'] as const) {
      const html = desenhar(dados([]), desenho)
      expect(html).toContain('Ainda não há ninguém na agenda')
      expect(html).toMatch(/<button aria-disabled="true"[^>]*class="ds-botao ds-botao--claro"[^>]*><span class="ds-botao__texto">Ver equipe/)
      expect(html).toMatch(/<button[^>]*disabled=""[^>]*>[\s\S]*?Hoje/)
      expect(html).not.toContain('Equipe ')
      expect(html).not.toContain('class="ds-grade"')
    }
    expect(desenhar(dados([]), 'computador')).toMatch(/<button[^>]*disabled=""[^>]*>(?:(?!<\/button>)[\s\S])*Filtros/)
  })

  it('avisos dos tetos acima da grade (RN-08)', () => {
    const html = desenhar(dados([coluna(ANA, 'Ana Prado')], { passouDoTeto: true, passouDoTetoColunas: true }), 'computador')
    expect(html).toContain('Há mais de 200 pessoas na agenda.')
    expect(html).toContain('Este dia tem mais de 500 itens')
  })
})

describe('Agenda · idioma (RNF-05)', () => {
  it('nenhum texto em português na tela em espanhol e em inglês', () => {
    const d = dados([coluna(ANA, 'Ana Prado'), coluna(SEM, null)])
    for (const idioma of ['es', 'en'] as const) {
      for (const desenho of ['computador', 'celular'] as const) {
        const html = desenhar(d, desenho, idioma)
        for (const palavra of ['Hoje', 'Sem nome', 'Bloquear horário', 'Opções', 'em desenvolvimento', 'Ainda não há']) {
          expect(html, `${idioma} ${desenho}: ${palavra}`).not.toContain(palavra)
        }
      }
    }
  })
})

describe('Bloqueio · painel (RF-15, RF-22, RF-23; CA-15)', () => {
  const t = textosDe('pt')
  const base = {
    textos: t,
    idioma: 'pt' as const,
    desenho: 'computador' as const,
    aberto: true,
    podeExcluir: true,
    soNaPropria: false,
    criar: resposta,
    alterar: resposta,
    excluir: async () => ({ ok: true as const, valor: null }),
    onSalvo: nada,
    onExcluido: nada,
    onFechar: nada,
  }
  const h = (hora: string) => Date.UTC(2030, 0, 7, Number(hora.slice(0, 2)), Number(hora.slice(3)))

  it('nenhum campo de digitar hora: Início e Fim são botões de seleção que abrem a lista; Motivo em várias linhas', () => {
    const html = renderToString(
      <BloqueioPainel
        {...base}
        abertura={{ tipo: 'criar', data: '2030-01-07', inicio: h('08:00'), fim: h('09:00'), profissionalId: null }}
        pessoas={[
          { id: ANA, nome: 'Ana Prado' },
          { id: BIA, nome: 'Bia Costa' },
        ]}
      />,
    )
    expect(html).not.toMatch(/type="time"/)
    // A lista não fica aberta: dois botões de seleção com o horário escolhido
    expect(html).not.toContain('role="listbox"')
    const botoes = [...html.matchAll(/<button[^>]*aria-haspopup="listbox"[^>]*>([^<]*)<\/button>/g)].map((m) => m[1])
    expect(botoes).toEqual(['08:00', '09:00'])
    // Motivo: campo de várias linhas, até 200 caracteres (DESIGN.md §8; RN-03)
    expect(html).toMatch(/<textarea[^>]*maxLength="200"/)
    // Profissional vazio e obrigatório para quem grava em mais de uma coluna (RF-23)
    expect(html).toMatch(/<select[^>]*required=""/)
    expect(html).toContain('<option value="" selected="">')
    // Atalhos de motivo (RF-22), sem "Médico"
    for (const a of ['Almoço', 'Folga', 'Reunião', 'Curso', 'Pessoal']) expect(html).toContain(`>${a}</span>`)
    expect(html).not.toContain('Médico')
  })

  it('com uma coluna só, mas "todos": Profissional vazio e obrigatório (B1)', () => {
    const html = renderToString(
      <BloqueioPainel
        {...base}
        abertura={{ tipo: 'criar', data: '2030-01-07', inicio: h('08:00'), fim: h('09:00'), profissionalId: null }}
        pessoas={[{ id: ANA, nome: 'Ana Prado' }]}
      />,
    )
    expect(html).toMatch(/<select[^>]*required=""/)
    expect(html).not.toContain('Você bloqueia só a sua agenda.')
  })

  it('com "próprios" (criarSoNaPropria): Profissional só leitura com "Você bloqueia só a sua agenda."', () => {
    const html = renderToString(
      <BloqueioPainel
        {...base}
        soNaPropria
        abertura={{ tipo: 'criar', data: '2030-01-07', inicio: h('08:00'), fim: h('09:00'), profissionalId: SEM }}
        pessoas={[{ id: SEM, nome: 'Sem nome' }]}
      />,
    )
    expect(html).toContain('readOnly=""')
    expect(html).toContain('value="Sem nome"')
    expect(html).toContain('Você bloqueia só a sua agenda.')
  })
})

describe('Layout · mapa da navegação e "Bloquear horário" (DESIGN.md §8b; RF-11)', () => {
  it('menu na ordem do DESIGN.md §8b, Ajustes fixo; barra com Agenda, Clientes, Catálogo e Mais', () => {
    const t = textosDe('pt')
    expect(itensDoMenu(t).map((i) => i.rotulo)).toEqual([
      'Agenda', 'Clientes', 'Catálogo', 'Estoque', 'Caixa', 'Financeiro', 'Formulários', 'Mensagens', 'Marketing', 'Fidelidade', 'Equipe', 'Ajustes',
    ])
    expect(itensDoMenu(t).at(-1)?.fixo).toBe(true)
    expect(itensDaBarra(t).map((i) => i.rotulo)).toEqual(['Agenda', 'Clientes', 'Catálogo', 'Mais'])
  })

  it('"Bloquear horário" só com alguma coluna em que a pessoa cria', () => {
    expect(podeBloquearEmAlguma(undefined)).toBe(false)
    expect(podeBloquearEmAlguma(dados([coluna(ANA, null, { criar: false, editar: false, remover: false })]))).toBe(false)
    expect(podeBloquearEmAlguma(dados([coluna(ANA, null)]))).toBe(true)
  })
})

describe('Equipe guardada no aparelho (Assumption 2; ADR 0006 · D5)', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('guarda só identificadores, por estúdio; valor estranho vira lista vazia', () => {
    const lugar = new Map<string, string>()
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => lugar.get(k) ?? null,
        setItem: (k: string, v: string) => void lugar.set(k, v),
        removeItem: (k: string) => void lugar.delete(k),
      },
    })
    guardarEscondidas(ORG, [ANA, ANA, 'não é uuid', BIA])
    expect(lerEscondidas(ORG)).toEqual([ANA, BIA])
    expect([...lugar.values()].join()).not.toMatch(/Ana|Bia/)
    expect(lerEscondidas('00000000-0000-4000-8000-000000000002')).toEqual([])
    lugar.set(`agenda.equipe.escondidas.${ORG}`, '{quebrado')
    expect(lerEscondidas(ORG)).toEqual([])
    guardarEscondidas(ORG, [])
    expect(lugar.size).toBe(0)
  })
})

describe('Desfazer do excluir (ADR 0006 · D4; revisão de código B2)', () => {
  it('recria o bloqueio como foi lido, não o que está nos campos', () => {
    const h = (hora: string) => Date.UTC(2030, 0, 7, Number(hora.slice(0, 2)), Number(hora.slice(3)))
    expect(
      dadosDaAbertura({ tipo: 'alterar', id: ANA, data: '2030-01-07', inicio: h('10:00'), fim: h('11:30'), profissionalId: BIA, motivo: 'Almoço' }),
    ).toEqual({ profissionalId: BIA, inicio: '2030-01-07T10:00', fim: '2030-01-07T11:30', motivo: 'Almoço' })
    expect(dadosDaAbertura({ tipo: 'criar', data: '2030-01-07', inicio: h('10:00'), fim: h('11:00'), profissionalId: null })).toBeNull()
  })
})

describe('situacaoDaLeitura: a tela fica montada e decide pela leitura que chegou (R8, R9)', () => {
  const d1 = dados([coluna(ANA, 'Ana Prado')])
  const d2 = dados([coluna(BIA, 'Bia Costa')])
  const p1 = Promise.resolve(d1)
  const p2 = Promise.resolve(d2)

  it('nada chegou ainda, ou sem leitura: carregando', () => {
    expect(situacaoDaLeitura(null, p1, '2031-03-03')).toEqual({ situacao: 'carregando', dados: null })
    expect(situacaoDaLeitura({ fonte: p1, dia: null, dados: d1 }, undefined, null)).toEqual({ situacao: 'carregando', dados: null })
  })

  it('a leitura pedida chegou: pronta com os dados dela', () => {
    expect(situacaoDaLeitura({ fonte: p1, dia: '2031-03-03', dados: d1 }, p1, '2031-03-03')).toEqual({ situacao: 'pronta', dados: d1 })
  })

  it('promessa nova no mesmo dia, com dado anterior: fica o anterior até a nova chegar', () => {
    expect(situacaoDaLeitura({ fonte: p1, dia: '2031-03-03', dados: d1 }, p2, '2031-03-03')).toEqual({ situacao: 'pronta', dados: d1 })
    expect(situacaoDaLeitura({ fonte: p1, dia: null, dados: d1 }, p2, null)).toEqual({ situacao: 'pronta', dados: d1 })
  })

  it('promessa nova de outro dia: carregando, nunca os dados do dia anterior', () => {
    expect(situacaoDaLeitura({ fonte: p1, dia: '2031-03-03', dados: d1 }, p2, '2031-03-04')).toEqual({ situacao: 'carregando', dados: null })
    expect(situacaoDaLeitura({ fonte: p1, dia: null, dados: d1 }, p2, '2031-03-04')).toEqual({ situacao: 'carregando', dados: null })
  })

  it('erro: a pedida falhou → erro; relida depois do erro ("Tentar de novo") → carregando', () => {
    expect(situacaoDaLeitura({ fonte: p1, dia: '2031-03-03', dados: null }, p1, '2031-03-03')).toEqual({ situacao: 'erro', dados: null })
    expect(situacaoDaLeitura({ fonte: p1, dia: '2031-03-03', dados: null }, p2, '2031-03-03')).toEqual({ situacao: 'carregando', dados: null })
  })
})
