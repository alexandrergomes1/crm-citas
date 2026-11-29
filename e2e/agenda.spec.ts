// Agenda no navegador (specs/20261128-020000-agenda, plan.md §7; tarefa T22): CA-05, CA-09, CA-13, CA-15 e CA-16, em
// 390 e 1440. Contas fictícias do preparo global (estúdio Alfa: Ana Prado (dona), recepção, Bia Costa, Caio Dias e uma
// profissional sem nome). Cada teste usa o próprio dia, para os bloqueios de um não caírem no outro.
// A hora atual vem do relógio do navegador (page.clock.setFixedTime) levado ao fuso da empresa (Europe/Madrid).
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test'
import { capturar, conta, ehCelular, entrar, entrarNaAgenda, esperarPagina, type Conta } from './preparo-global'

type Tipo = Parameters<typeof conta>[1]

async function abrir(page: Page, info: TestInfo, tipo: Tipo, dia?: string): Promise<Conta> {
  const c = await entrarNaAgenda(page, info, tipo)
  if (dia) await page.goto(`/agenda?dia=${dia}`)
  // a tela pronta (sem coluna à vista não há grade)
  await expect(page.locator('.agenda__conteudo')).toBeVisible()
  await expect(page.locator('.ds-carregando')).toHaveCount(0)
  await esperarPagina(page)
  return c
}

const nomesDasColunas = (page: Page) => page.locator('.ds-grade__nome')
const horasDaGrade = (page: Page) => page.locator('.ds-grade__hora')
const painel = (page: Page) => page.getByRole('dialog', { name: 'Bloqueio de horário' })

/** "+ Adicionar ▾" (computador) ou o botão do meio e a folha "Adicionar" (celular) → "Bloquear horário". */
async function bloquearSemHora(page: Page, info: TestInfo): Promise<Locator> {
  if (ehCelular(info)) {
    await page.getByRole('navigation').getByRole('button', { name: 'Adicionar' }).click()
    await page.getByRole('dialog', { name: 'Adicionar' }).getByRole('button', { name: 'Bloquear horário' }).click()
  } else {
    await page.getByRole('button', { name: 'Adicionar', exact: true }).click()
    await page.getByRole('menu', { name: 'Adicionar' }).getByRole('menuitem', { name: 'Bloquear horário' }).click()
  }
  await expect(painel(page)).toBeVisible()
  return painel(page)
}

/** Toque no fundo da coluna no quarto de hora de `hora` (faixa começando em `inicioDaFaixa`). */
async function tocarNaColuna(page: Page, indice: number, hora: string, inicioDaFaixa = '08:00') {
  const minutos = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3))
  const y = ((minutos(hora) - minutos(inicioDaFaixa)) * 64) / 60 + 4
  await page.locator('.ds-grade__coluna').nth(indice).click({ position: { x: 100, y } })
}

/** Abre o menu (computador) ou a folha (celular) do horário vazio e escolhe "Bloquear horário". */
async function bloquearNoVazio(page: Page, info: TestInfo, titulo: string) {
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: titulo }) : page.getByRole('menu', { name: titulo })
  await expect(caixa).toBeVisible()
  await caixa.getByRole(ehCelular(info) ? 'button' : 'menuitem', { name: 'Bloquear horário' }).click()
  await expect(painel(page)).toBeVisible()
}

// Início e Fim: botão de seleção ("Início 10:00") que abre a lista de horários (DESIGN.md §7b·14)
const campoHora = (p: Locator, lista: 'Início' | 'Fim') => p.getByRole('button', { name: new RegExp(`^${lista} `) })
const opcao = (p: Locator, lista: 'Início' | 'Fim', hora: string) =>
  p.getByRole('listbox', { name: lista }).getByRole('option', { name: hora, exact: true })
async function escolherHora(p: Locator, lista: 'Início' | 'Fim', hora: string) {
  await campoHora(p, lista).click()
  await opcao(p, lista, hora).click()
  await expect(p.getByRole('listbox')).toHaveCount(0)
}

async function salvar(page: Page) {
  await painel(page).getByRole('button', { name: 'Salvar' }).click()
}

const aviso = (page: Page) => page.locator('.agenda__aviso [role="status"]')

test('"/" abre a Agenda em hoje; troca de dia e Hoje; a URL só leva a data (CA-05, CA-09)', async ({ page }, info) => {
  await abrir(page, info, 'agDona')
  expect(new URL(page.url()).pathname).toBe('/agenda')
  expect(new URL(page.url()).search).toBe('')
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const diaDoMes = String(Number(hoje.slice(8)))
  await expect(page.getByRole('button', { name: /escolher data$/ })).toHaveAccessibleName(new RegExp(`, ${diaDoMes} `))

  await page.getByRole('button', { name: 'Dia seguinte' }).click()
  await page.waitForURL((url) => url.searchParams.has('dia'))
  const amanha = new URL(page.url()).searchParams.get('dia')!
  expect(amanha > hoje).toBe(true)
  expect([...new URL(page.url()).searchParams.keys()]).toEqual(['dia'])
  await page.getByRole('button', { name: 'Dia anterior' }).click()
  await page.waitForURL((url) => url.searchParams.get('dia') === hoje)
  await page.getByRole('button', { name: 'Dia seguinte' }).click()
  await page.waitForURL((url) => url.searchParams.get('dia') === amanha)
  await page.getByRole('button', { name: 'Hoje', exact: true }).click()
  await page.waitForURL((url) => url.search === '')
  await expect(page.locator('.ds-grade')).toBeVisible()
})

test('nome de exibição nas colunas, "Sem nome" sem e-mail; Equipe N de M e a escolha guardada (CA-05, RF-21, D5)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-06')
  await expect(nomesDasColunas(page)).toHaveText(['Ana Prado', 'Bia Costa', 'Caio Dias', 'Sem nome'])
  expect(await page.locator('body').innerText()).not.toContain('@')
  const equipe = page.getByRole('button', { name: 'Equipe 4 de 4' })
  await expect(equipe).toBeVisible()
  await expect(equipe.locator('.lucide-users')).toHaveCount(1)
  await capturar(page, info, 'agenda-dona')

  await equipe.click()
  const lista = ehCelular(info) ? page.getByRole('dialog', { name: 'Equipe' }) : page.getByRole('list', { name: 'Equipe' })
  await lista.getByLabel('Caio Dias').uncheck()
  await expect(nomesDasColunas(page)).toHaveText(['Ana Prado', 'Bia Costa', 'Sem nome'])
  await expect(page.getByRole('button', { name: 'Equipe 3 de 4' })).toBeVisible()
  if (ehCelular(info)) await page.getByRole('dialog', { name: 'Equipe' }).getByRole('button', { name: 'Fechar' }).click()

  // A escolha volta igual depois de recarregar (no aparelho, só identificadores; nunca na URL)
  await page.reload()
  await expect(nomesDasColunas(page)).toHaveText(['Ana Prado', 'Bia Costa', 'Sem nome'])
  expect(new URL(page.url()).search).toBe('?dia=2031-01-06')
  const guardado = await page.evaluate(() => Object.entries(localStorage).map(([k, v]) => `${k}=${v}`).join('\n'))
  expect(guardado).not.toMatch(/Caio|Dias|@/)
})

test('recepção vê M = todas as colunas; a profissional e a dona que é a única coluna não veem o Equipe (CA-05, CA-13, R5, R6, L2)', async ({ page }, info) => {
  // Recepção: M = as 4 colunas (ela não é coluna)
  await abrir(page, info, 'agRecepcao', '2031-01-07')
  await expect(page.getByRole('button', { name: 'Equipe 4 de 4' })).toBeVisible()
  // Esconde Bia neste aparelho
  await page.getByRole('button', { name: 'Equipe 4 de 4' }).click()
  const lista = ehCelular(info) ? page.getByRole('dialog', { name: 'Equipe' }) : page.getByRole('list', { name: 'Equipe' })
  await lista.getByLabel('Bia Costa').uncheck()
  await expect(nomesDasColunas(page)).toHaveText(['Ana Prado', 'Caio Dias', 'Sem nome'])

  // Bia no mesmo aparelho: só a própria coluna, sem o botão Equipe, mesmo com a escolha antiga guardada (R6)
  let respostaDoDia = ''
  page.on('response', async (r) => {
    if (r.request().method() === 'POST' && r.url().includes('/_serverFn/') && (r.request().postData() ?? '').includes('escondidas')) {
      respostaDoDia += await r.text()
    }
  })
  await abrir(page, info, 'agBia', '2031-01-07')
  await expect(nomesDasColunas(page)).toHaveText(['Bia Costa'])
  await expect(page.getByRole('button', { name: /^Equipe \d+ de \d+$/ })).toHaveCount(0)
  // CA-13: nada das outras colunas sai do servidor
  expect(respostaDoDia).toContain('Bia Costa')
  for (const outra of ['Ana Prado', 'Caio Dias']) expect(respostaDoDia).not.toContain(outra)
  if (ehCelular(info)) await capturar(page, info, 'agenda-profissional')

  // Dona que é a única coluna da empresa (conta "um"): sem o botão Equipe
  await abrir(page, info, 'um', '2031-01-07')
  await expect(nomesDasColunas(page)).toHaveText(['Sem nome'])
  await expect(page.getByRole('button', { name: /^Equipe \d+ de \d+$/ })).toHaveCount(0)
})

test('"+ Adicionar ▾" e a folha "Adicionar" com as duas opções; nenhum "Novo" nem "Agendar" (CA-05, RF-08, RF-25)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-08')
  await expect(page.getByRole('button', { name: /^(Novo|Agendar)$/ })).toHaveCount(0)
  await expect(page.getByText('Agendar', { exact: true })).toHaveCount(0)
  if (ehCelular(info)) {
    // Botão do meio: sem texto à vista, nome "Adicionar" no leitor; nenhum "+ Adicionar" no topo
    const meio = page.getByRole('navigation').getByRole('button', { name: 'Adicionar' })
    await expect(meio).toHaveText('')
    await expect(page.getByRole('banner').getByRole('button', { name: /Adicionar/ })).toHaveCount(0)
    await meio.click()
    const folha = page.getByRole('dialog', { name: 'Adicionar' })
    await expect(folha.getByRole('list').getByRole('button')).toHaveText(['Novo agendamentoem desenvolvimento', 'Bloquear horário'])
    await folha.getByRole('button', { name: 'Fechar' }).click()
  } else {
    const adicionar = page.getByRole('button', { name: 'Adicionar', exact: true })
    await expect(adicionar).toHaveClass(/ds-botao--principal/)
    await expect(page.locator('.ds-botao--principal:visible')).toHaveCount(1)
    await adicionar.click()
    await expect(page.getByRole('menu', { name: 'Adicionar' }).getByRole('menuitem')).toHaveText(['Novo agendamento em desenvolvimento', 'Bloquear horário'])
    await page.keyboard.press('Escape')
  }
})

test('grade de 08:00 a 20:00, alargada por item antes e depois (CA-05, RN-11)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-09')
  await expect(horasDaGrade(page).first()).toHaveText('08:00')
  await expect(horasDaGrade(page).last()).toHaveText('19:00')
  await expect(horasDaGrade(page)).toHaveCount(12)

  // Bloqueio às 06:30 abre a faixa às 06:00; até 21:15 fecha às 22:00
  for (const [inicio, fim] of [
    ['06:30', '07:00'],
    ['21:00', '21:15'],
  ] as const) {
    const p = await bloquearSemHora(page, info)
    await p.getByLabel('Profissional').selectOption({ label: 'Bia Costa' })
    await escolherHora(p, 'Início', inicio)
    await escolherHora(p, 'Fim', fim)
    await salvar(page)
    await expect(p).toBeHidden()
  }
  await expect(horasDaGrade(page).first()).toHaveText('06:00')
  await expect(horasDaGrade(page).last()).toHaveText('21:00')
  await expect(page.getByRole('button', { name: '06:30 Bloqueio, 06:30–07:00' })).toBeVisible()
})

test('hora atual: linha do agora em --id, faixa alargada pelo "agora" e rolagem sem salto (CA-05, RF-14, RN-11, D17)', async ({ page }, info) => {
  await entrarNaAgenda(page, info, 'agDona')
  // 19:59:58 em Madrid (UTC+1 em janeiro) no dia à vista: a faixa vai até 20:00
  await page.clock.setFixedTime(new Date('2031-01-16T18:59:58Z'))
  await page.goto('/agenda?dia=2031-01-16')
  await expect(page.locator('.ds-grade')).toBeVisible()
  await expect(horasDaGrade(page)).toHaveCount(12)
  const linha = page.locator('.ds-grade__agora')
  await expect(linha).toBeAttached()
  await expect(page.locator('.ds-grade__agora-hora')).toHaveText('19:59')
  await expect(page.getByText('Agora, 19:59')).toBeAttached()
  const cor = await page.evaluate(() => {
    const el = document.createElement('span')
    el.style.color = getComputedStyle(document.documentElement).getPropertyValue('--id').trim()
    document.body.append(el)
    const valor = getComputedStyle(el).color
    el.remove()
    return valor
  })
  expect(await linha.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(cor)
  const rolagem = page.locator('.ds-grade__rolagem')
  // A hora atual não cabe na primeira tela: a grade abre rolada
  const antes = await rolagem.evaluate((el) => el.scrollTop)
  expect(antes).toBeGreaterThan(0)

  // Passa das 20:00: a faixa se alarga até 21:00 e a rolagem fica onde estava (sem salto)
  await page.clock.setFixedTime(new Date('2031-01-16T19:00:30Z'))
  await expect(horasDaGrade(page)).toHaveCount(13)
  await expect(horasDaGrade(page).last()).toHaveText('20:00')
  await expect(page.locator('.ds-grade__agora-hora')).toHaveText('20:00')
  expect(await rolagem.evaluate((el) => el.scrollTop)).toBe(antes)

  // Em outro dia, a hora atual não conta
  await page.goto('/agenda?dia=2031-01-17')
  await expect(page.locator('.ds-grade')).toBeVisible()
  await expect(horasDaGrade(page)).toHaveCount(12)
  await expect(page.locator('.ds-grade__agora')).toHaveCount(0)
})

test('criar pelo horário vazio (seletor, 1 h, atalho), alterar, conflito recusado e excluir com "Desfazer" (CA-05, CA-09, CA-15)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-10')
  // Toque no horário vazio da coluna da Ana às 15:00 (fora das 09:00–13:00 do estado vazio): menu com "15:00 · Ana Prado"
  await tocarNaColuna(page, 0, '15:00')
  await bloquearNoVazio(page, info, '15:00 · Ana Prado')
  const p = painel(page)
  // Só seletor de horários, sem campo de digitar hora (CA-15)
  await expect(p.locator('input[type="time"]')).toHaveCount(0)
  await expect(p.getByRole('listbox')).toHaveCount(0)
  await expect(p.getByRole('button', { name: /^(Início|Fim) / })).toHaveCount(2)
  await expect(p.getByLabel('Profissional')).toHaveValue(/.+/)
  await expect(p.getByLabel('Profissional').locator('option:checked')).toHaveText('Ana Prado')
  // Nasce com 1 h (RN-10)
  await expect(campoHora(p, 'Início')).toHaveAccessibleName('Início 15:00')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 16:00')
  // Atalho de motivo (RF-22)
  await p.getByRole('group', { name: 'Preencher o motivo' }).getByRole('button', { name: 'Almoço' }).click()
  await expect(p.getByLabel('Motivo', { exact: true })).toHaveValue('Almoço')
  await salvar(page)
  await expect(p).toBeHidden()
  await expect(aviso(page)).toContainText('Bloqueio salvo')
  const cartao = page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:00' })
  await expect(cartao).toBeVisible()
  expect(page.url()).not.toContain('Almo')

  // Alterar: Fim 16:30
  await cartao.click()
  await expect(p).toBeVisible()
  await escolherHora(p, 'Fim', '16:30')
  await salvar(page)
  await expect(p).toBeHidden()
  await expect(page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:30' })).toBeVisible()

  // Conflito: outro bloqueio da Ana às 16:00 é recusado, e a tela diz por quê
  const novo = await bloquearSemHora(page, info)
  await novo.getByLabel('Profissional').selectOption({ label: 'Ana Prado' })
  await escolherHora(novo, 'Início', '16:00')
  await salvar(page)
  await expect(novo.getByRole('alert')).toHaveText('Já há um bloqueio ou agendamento neste horário. Escolha outro horário.')
  await novo.getByRole('button', { name: 'Cancelar' }).click()
  await expect(novo).toBeHidden()

  // Excluir pelo ⋮, janelinha só com o título (E71·2·A), aviso com "Desfazer"
  await page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:30' }).click()
  await p.getByRole('button', { name: 'Opções' }).click()
  await p.getByRole('menuitem', { name: 'Excluir' }).click()
  const janelinha = page.getByRole('dialog', { name: 'Excluir este bloqueio?' })
  await expect(janelinha).toBeVisible()
  await expect(janelinha.locator('.ds-camada__texto')).toHaveText('')
  await janelinha.getByRole('button', { name: 'Excluir' }).click()
  await expect(aviso(page)).toContainText('Bloqueio excluído')
  await expect(page.getByRole('button', { name: /^Bloqueio · Almoço/ })).toHaveCount(0)
  await aviso(page).getByRole('button', { name: 'Desfazer' }).click()
  await expect(aviso(page)).toContainText('Bloqueio salvo')
  await expect(page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:30' })).toBeVisible()
  if (!ehCelular(info)) {
    await page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:30' }).click()
    await expect(p).toBeVisible()
    await capturar(page, info, 'agenda-bloqueio-aberto')
    await p.getByRole('button', { name: 'Cancelar' }).click()
  }
  expect(page.url()).not.toContain('Almo')
})

test('filtros e "Limpar filtros" (CA-05, RF-06)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-13')
  await tocarNaColuna(page, 1, '09:00')
  await bloquearNoVazio(page, info, '09:00 · Bia Costa')
  await salvar(page)
  await expect(page.getByRole('button', { name: 'Bloqueio 09:00–10:00' })).toBeVisible()

  const abrirFiltros = () =>
    (ehCelular(info) ? page.getByRole('banner').getByRole('button', { name: 'Filtros' }) : page.getByRole('button', { name: /^Filtros/ })).click()
  await abrirFiltros()
  const filtros = page.getByRole('dialog', { name: 'Filtros' })
  await expect(filtros.getByRole('button', { name: /Status/ })).toContainText('6 de 7')
  await filtros.getByRole('switch', { name: 'Mostrar bloqueios' }).uncheck()
  await filtros.getByRole('button', { name: 'Mostrar 0 item' }).click()
  await expect(filtros).toBeHidden()
  await expect(page.getByText('Nenhum item com os filtros ligados')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Bloqueio 09:00–10:00' })).toHaveCount(0)
  // A pílula do contador no botão (DESIGN.md §5)
  await expect(page.locator('.ds-contador:visible')).toHaveText('1')
  await page.getByRole('button', { name: 'Limpar filtros' }).click()
  await expect(page.getByRole('button', { name: 'Bloqueio 09:00–10:00' })).toBeVisible()
  await expect(page.locator('.ds-contador:visible')).toHaveCount(0)
})

test('outros formatos do "Dia ▾" e a lupa "em desenvolvimento" (CA-16)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-01-14')
  if (ehCelular(info)) {
    await page.getByRole('button', { name: 'Modo de ver' }).click()
    const modo = page.getByRole('dialog', { name: 'Modo de ver' })
    for (const f of ['3 dias', 'Semana', 'Mês', 'Lista de espera']) await expect(modo.getByRole('button', { name: `${f} em desenvolvimento` })).toHaveAttribute('aria-disabled', 'true')
    await modo.getByRole('button', { name: 'Fechar' }).click()
    // Esmaecida e tocável (aria-disabled): o toque mostra o aviso (§7b·16)
    await page.getByRole('button', { name: 'Buscar na agenda, em desenvolvimento' }).click({ force: true })
    await expect(aviso(page)).toContainText('A busca na Agenda está em desenvolvimento.')
  } else {
    await page.getByRole('button', { name: 'Dia', exact: true }).click()
    const menu = page.getByRole('menu', { name: 'Dia' })
    for (const f of ['3 dias', 'Semana', 'Mês']) await expect(menu.getByRole('menuitem', { name: `${f} em desenvolvimento` })).toHaveAttribute('aria-disabled', 'true')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Lista de espera' })).toHaveAttribute('aria-disabled', 'true')
  }
})

test('estudio_trocado: a tela recarrega uma vez, sem laço (plan.md §2.7)', async ({ page }, info) => {
  test.setTimeout(60_000)
  const c = conta(info, 'agTroca')
  const [um, dois] = c.estudios.map((e) => e.nome) as [string, string]
  await entrar(page, c, '/escolher-estudio')
  await page.getByRole('button', { name: um }).click()
  await page.waitForURL((url) => url.pathname === '/agenda')
  // Um dia que não é hoje: a faixa fica em 08:00–20:00, sem a hora atual
  await page.goto('/agenda?dia=2031-01-20')
  await expect(page.locator('.ds-grade')).toBeVisible()
  await esperarPagina(page)

  // Painel aberto antes da troca (às 15:00: das 09:00 às 13:00 fica o estado vazio)
  await tocarNaColuna(page, 0, '15:00')
  await bloquearNoVazio(page, info, '15:00 · Teo Lima')

  // Em outra aba do mesmo navegador (a mesma sessão), a pessoa troca de empresa
  const segunda = await page.context().newPage()
  await segunda.goto('/escolher-estudio')
  await esperarPagina(segunda)
  await segunda.getByRole('button', { name: dois }).click()
  await segunda.waitForURL((url) => url.pathname === '/agenda')
  await segunda.close()

  // A gravação da tela antiga recebe estudio_trocado: a página recarrega uma vez, na empresa nova
  let cargas = 0
  page.on('load', () => (cargas += 1))
  await salvar(page)
  await expect.poll(() => cargas, { timeout: 15_000 }).toBe(1)
  await expect(page.locator('.ds-grade')).toBeVisible()
  await esperarPagina(page)
  await page.waitForTimeout(1000)
  expect(cargas).toBe(1)
  await expect(page.getByText('Não foi possível carregar a agenda')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Bloqueio/ })).toHaveCount(0)
})

test('capturas para o revisor de design (T27): hoje com a linha do agora, camadas abertas, conflito, excluir e teto', async ({ page }, info) => {
  test.setTimeout(90_000)
  const celular = ehCelular(info)
  await entrarNaAgenda(page, info, 'agDona')
  // Hoje às 14:20 em Madrid (UTC+1 em janeiro): a linha do agora (DESIGN.md §7b·12)
  await page.clock.setFixedTime(new Date('2031-01-21T13:20:00Z'))
  await page.goto('/agenda?dia=2031-01-21')
  await expect(page.locator('.ds-grade__agora-hora')).toHaveText('14:20')
  await esperarPagina(page)
  await capturar(page, info, 'agenda-hoje-agora')

  // Horário vazio escolhido, com o menu (computador) ou a folha (celular); fora das 09:00–13:00 do estado vazio
  await page.locator('.ds-grade__rolagem').evaluate((el) => (el.scrollTop = 0))
  await tocarNaColuna(page, 0, '15:00')
  const titulo = '15:00 · Ana Prado'
  await expect(celular ? page.getByRole('dialog', { name: titulo }) : page.getByRole('menu', { name: titulo })).toBeVisible()
  await capturar(page, info, 'agenda-horario-vazio')
  await bloquearNoVazio(page, info, titulo)
  const p = painel(page)
  await capturar(page, info, 'agenda-painel')
  // A lista de horários aberta (Início), para o revisor (DESIGN.md §7b·14)
  await campoHora(p, 'Início').click()
  await expect(p.getByRole('listbox', { name: 'Início' })).toBeVisible()
  await capturar(page, info, 'agenda-lista-horarios')
  await page.keyboard.press('Escape')
  await expect(p.getByRole('listbox')).toHaveCount(0)
  await expect(p).toBeVisible()
  await p.getByRole('group', { name: 'Preencher o motivo' }).getByRole('button', { name: 'Almoço' }).click()
  await salvar(page)
  await expect(p).toBeHidden()
  await expect(aviso(page)).toContainText('Bloqueio salvo')

  // Conflito
  const novo = await bloquearSemHora(page, info)
  await novo.getByLabel('Profissional').selectOption({ label: 'Ana Prado' })
  await escolherHora(novo, 'Início', '15:30')
  await salvar(page)
  await expect(novo.getByRole('alert')).toBeVisible()
  await capturar(page, info, 'agenda-conflito')
  await novo.getByRole('button', { name: 'Cancelar' }).click()

  // Janelinha de excluir e aviso com "Desfazer"
  await page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:00' }).click()
  await p.getByRole('button', { name: 'Opções' }).click()
  await p.getByRole('menuitem', { name: 'Excluir' }).click()
  const janelinha = page.getByRole('dialog', { name: 'Excluir este bloqueio?' })
  await expect(janelinha).toBeVisible()
  await capturar(page, info, 'agenda-excluir')
  await janelinha.getByRole('button', { name: 'Excluir' }).click()
  await expect(aviso(page).getByRole('button', { name: 'Desfazer' })).toBeVisible()
  await capturar(page, info, 'agenda-desfazer')
  await aviso(page).getByRole('button', { name: 'Desfazer' }).click()
  await expect(page.getByRole('button', { name: 'Bloqueio · Almoço 15:00–16:00' })).toBeVisible()

  // "Adicionar": folha do botão do meio (celular) ou menu "+ Adicionar ▾" (computador)
  if (celular) {
    await page.getByRole('navigation').getByRole('button', { name: 'Adicionar' }).click()
    await expect(page.getByRole('dialog', { name: 'Adicionar' })).toBeVisible()
    await capturar(page, info, 'agenda-adicionar')
    await page.getByRole('dialog', { name: 'Adicionar' }).getByRole('button', { name: 'Fechar' }).click()
  } else {
    await page.getByRole('button', { name: 'Adicionar', exact: true }).click()
    await expect(page.getByRole('menu', { name: 'Adicionar' })).toBeVisible()
    await capturar(page, info, 'agenda-adicionar')
    await page.keyboard.press('Escape')
  }

  // Filtros
  await (celular ? page.getByRole('banner').getByRole('button', { name: 'Filtros' }) : page.getByRole('button', { name: /^Filtros/ })).click()
  await expect(page.getByRole('dialog', { name: 'Filtros' })).toBeVisible()
  await capturar(page, info, 'agenda-filtros')
  await page.getByRole('dialog', { name: 'Filtros' }).getByRole('button', { name: 'Fechar' }).click()

  // Equipe
  await page.getByRole('button', { name: 'Equipe 4 de 4' }).click()
  await expect(celular ? page.getByRole('dialog', { name: 'Equipe' }) : page.getByRole('list', { name: 'Equipe' })).toBeVisible()
  await capturar(page, info, 'agenda-equipe')
  if (celular) await page.getByRole('dialog', { name: 'Equipe' }).getByRole('button', { name: 'Fechar' }).click()
  else await page.getByRole('button', { name: 'Equipe 4 de 4' }).click()

  // Opções
  await page.getByRole('button', { name: 'Opções', exact: true }).click()
  await expect(page.getByRole('menu', { name: 'Opções' })).toBeVisible()
  await capturar(page, info, 'agenda-opcoes')
  await page.keyboard.press('Escape')

  // Modo de ver: o ☰ (celular) ou o "Dia ▾" (computador)
  if (celular) {
    await page.getByRole('button', { name: 'Modo de ver' }).click()
    await expect(page.getByRole('dialog', { name: 'Modo de ver' })).toBeVisible()
    await capturar(page, info, 'agenda-modo-de-ver')
    await page.getByRole('dialog', { name: 'Modo de ver' }).getByRole('button', { name: 'Fechar' }).click()
    // Lupa "em desenvolvimento"
    await page.getByRole('button', { name: 'Buscar na agenda, em desenvolvimento' }).click({ force: true })
    await expect(aviso(page)).toContainText('A busca na Agenda está em desenvolvimento.')
    await capturar(page, info, 'agenda-lupa')
  } else {
    await page.getByRole('button', { name: 'Dia', exact: true }).click()
    await expect(page.getByRole('menu', { name: 'Dia' })).toBeVisible()
    await capturar(page, info, 'agenda-modo-de-ver')
    await page.keyboard.press('Escape')
  }

  // Teto (RN-08): a resposta da leitura com os dois tetos passados (só nesta captura)
  await page.route('**/_serverFn/**', async (rota) => {
    if (!(rota.request().postData() ?? '').includes('escondidas')) return rota.fallback()
    const resposta = await rota.fetch()
    // a resposta da ação vem no JSON do seroval (toCrossJSON): objeto = { p: { k: [chaves], v: [nós] } }, verdadeiro = { t: 2, s: 2 }
    const ligar = (no: unknown): void => {
      if (!no || typeof no !== 'object') return
      const p = (no as { p?: { k?: unknown; v?: unknown[] } }).p
      if (p && Array.isArray(p.k) && Array.isArray(p.v)) {
        p.k.forEach((k, i) => {
          if (k === 'passouDoTeto' || k === 'passouDoTetoColunas') p.v![i] = { t: 2, s: 2 }
        })
      }
      for (const filho of Object.values(no)) ligar(filho)
    }
    const corpo = (await resposta.text())
      .split('\n')
      .map((linha) => {
        try {
          const json: unknown = JSON.parse(linha)
          ligar(json)
          return JSON.stringify(json)
        } catch {
          return linha
        }
      })
      .join('\n')
    await rota.fulfill({ response: resposta, body: corpo })
  })
  await page.reload()
  await expect(page.getByText('Há mais de 200 pessoas na agenda.')).toBeVisible()
  await capturar(page, info, 'agenda-teto')
})
