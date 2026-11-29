// CA-17 da Agenda (specs/20261128-020000-agenda; plan.md §7; tarefa T22b), em 390 e 1440: E72·1·A (RF-13 teclado,
// RF-15, RF-23, RF-24), E72·2·A (RF-25), E71·3·A (RF-21 "Sem nome"), E71·4·B e E74 (96 horários, cada hora uma vez,
// o bloqueio das 01:00 continua às 01:00 num dia de troca de horário: 25/10/2026 também é de troca em Europe/Madrid,
// o fuso da empresa fictícia).
import { expect, test, type Locator, type Page, type TestInfo } from '@playwright/test'
import { capturar, conta, ehCelular, entrarNaAgenda, esperarPagina } from './preparo-global'

async function abrir(page: Page, info: TestInfo, tipo: Parameters<typeof conta>[1], dia: string) {
  await entrarNaAgenda(page, info, tipo)
  await page.goto(`/agenda?dia=${dia}`)
  // a tela pronta (sem coluna à vista não há grade)
  await expect(page.locator('.agenda__conteudo')).toBeVisible()
  await expect(page.locator('.ds-carregando')).toHaveCount(0)
  await esperarPagina(page)
}

const painel = (page: Page) => page.getByRole('dialog', { name: 'Bloqueio de horário' })
// Início e Fim: botão de seleção ("Início 10:00") que abre a lista de horários (DESIGN.md §7b·14)
const campoHora = (p: Locator, lista: 'Início' | 'Fim') => p.getByRole('button', { name: new RegExp(`^${lista} `) })
const opcoes = (p: Locator, lista: 'Início' | 'Fim') => p.getByRole('listbox', { name: lista }).getByRole('option')
const opcao = (p: Locator, lista: 'Início' | 'Fim', hora: string) =>
  p.getByRole('listbox', { name: lista }).getByRole('option', { name: hora, exact: true })
async function escolherHora(p: Locator, lista: 'Início' | 'Fim', hora: string) {
  await campoHora(p, lista).click()
  await opcao(p, lista, hora).click()
  await expect(p.getByRole('listbox')).toHaveCount(0)
}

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

test('RF-13 · horário vazio por teclado: ↑ e ↓ de 15 em 15 min pelos livres, Enter abre, Esc devolve o foco', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-02-03')
  // Um bloqueio da Ana de 08:30 a 09:00, para o ↓ pular o ocupado
  const p = await bloquearSemHora(page, info)
  await p.getByLabel('Profissional').selectOption({ label: 'Ana Prado' })
  await escolherHora(p, 'Início', '08:30')
  await escolherHora(p, 'Fim', '09:00')
  await p.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('button', { name: '08:30 Bloqueio, 08:30–09:00' })).toBeVisible()

  // Um ponto de Tab por coluna (sem tabindex negativo)
  const vazio = page.getByRole('button', { name: '08:00 · Ana Prado' })
  await expect(vazio).not.toHaveAttribute('tabindex', '-1')
  await vazio.focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('button', { name: '08:15 · Ana Prado' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('button', { name: '09:00 · Ana Prado' })).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(page.getByRole('button', { name: '08:15 · Ana Prado' })).toBeFocused()
  // Cada coluna tem o seu ponto "horário vazio"
  await expect(page.locator('.ds-grade__vazio')).toHaveCount(4)
  const atual = page.getByRole('button', { name: '08:15 · Ana Prado' })
  await page.keyboard.press('Enter')
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: '08:15 · Ana Prado' }) : page.getByRole('menu', { name: '08:15 · Ana Prado' })
  await expect(caixa).toBeVisible()
  await expect(caixa.getByRole(ehCelular(info) ? 'button' : 'menuitem', { name: 'Bloquear horário' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(caixa).toBeHidden()
  await expect(atual).toBeFocused()
})

test('RF-23 · "Bloquear horário" sem hora tocada em outro dia: Data à vista, 08:00–09:00, Profissional vazio e obrigatório', async ({ page }, info) => {
  await abrir(page, info, 'agRecepcao', '2031-02-04')
  const p = await bloquearSemHora(page, info)
  await expect(p.getByLabel('Data')).toHaveValue('Ter, 4 fev 2031')
  await expect(campoHora(p, 'Início')).toHaveAccessibleName('Início 08:00')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 09:00')
  const profissional = p.getByLabel('Profissional')
  await expect(profissional).toHaveValue('')
  await expect(profissional).toHaveAttribute('required', '')

  // Salvar com Profissional vazio é recusado na tela: nada vai ao servidor
  let gravacoes = 0
  page.on('request', (r) => {
    if (r.method() === 'POST' && r.url().includes('/_serverFn/') && (r.postData() ?? '').includes('profissionalId')) gravacoes += 1
  })
  await p.getByRole('button', { name: 'Salvar' }).click()
  await expect(p).toBeVisible()
  expect(await profissional.evaluate((el: HTMLSelectElement) => el.validity.valueMissing)).toBe(true)
  expect(gravacoes).toBe(0)
})

test('RF-23 · no dia de hoje, o Início é o próximo quarto de hora depois de agora; depois das 23:45, 23:45–24:00 (D20)', async ({ page }, info) => {
  await entrarNaAgenda(page, info, 'agRecepcao')
  // 10:07 em Madrid (UTC+1 em fevereiro)
  await page.clock.setFixedTime(new Date('2031-02-11T09:07:00Z'))
  await page.goto('/agenda?dia=2031-02-11')
  await expect(page.locator('.ds-grade')).toBeVisible()
  let p = await bloquearSemHora(page, info)
  await expect(campoHora(p, 'Início')).toHaveAccessibleName('Início 10:15')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 11:15')
  await p.getByRole('button', { name: 'Cancelar' }).click()
  await expect(p).toBeHidden()

  // 23:50: Início 23:45 e Fim 24:00, na mesma Data
  await page.clock.setFixedTime(new Date('2031-02-11T22:50:00Z'))
  await page.reload()
  await expect(page.locator('.ds-grade')).toBeVisible()
  p = await bloquearSemHora(page, info)
  await expect(campoHora(p, 'Início')).toHaveAccessibleName('Início 23:45')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 24:00')
  await expect(p.getByLabel('Data')).toHaveValue('Ter, 11 fev 2031')
})

test('RF-15 · a lista do Fim só tem horários depois do Início, e o Fim acompanha o Início', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-02-05')
  const p = await bloquearSemHora(page, info)
  await escolherHora(p, 'Início', '10:00')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 11:00')
  await expect(p.locator('[aria-live="polite"]')).toHaveText('Fim mudou para 11:00')
  // A lista não fica aberta; abre no botão, com o atual marcado, e Esc fecha devolvendo o foco
  await expect(p.getByRole('listbox')).toHaveCount(0)
  await campoHora(p, 'Fim').click()
  await expect(opcao(p, 'Fim', '11:00')).toHaveAttribute('aria-selected', 'true')
  await expect(opcao(p, 'Fim', '11:00')).toBeFocused()
  await expect(opcoes(p, 'Fim').first()).toHaveText('10:15')
  await expect(opcoes(p, 'Fim').last()).toHaveText('24:00')
  await expect(opcao(p, 'Fim', '10:00')).toHaveCount(0)
  await expect(opcao(p, 'Fim', '09:45')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(p.getByRole('listbox')).toHaveCount(0)
  await expect(p).toBeVisible()
  await expect(campoHora(p, 'Fim')).toBeFocused()
  // Depois das 23:45: 23:45–24:00
  await escolherHora(p, 'Início', '23:45')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 24:00')
  await campoHora(p, 'Fim').click()
  await expect(opcoes(p, 'Fim')).toHaveCount(1)
  await page.keyboard.press('Escape')
})

test('RF-24 · sem profissional: Hoje, Dia ▾ e Filtros (ou o funil) esmaecidos, sem o botão Equipe', async ({ page }, info) => {
  await abrir(page, info, 'agSemProfissional', '2031-02-06')
  await expect(page.getByRole('button', { name: 'Hoje', exact: true })).toBeDisabled()
  if (ehCelular(info)) {
    await expect(page.getByRole('banner').getByRole('button', { name: 'Filtros' })).toBeDisabled()
  } else {
    await expect(page.getByRole('button', { name: 'Dia', exact: true })).toBeDisabled()
    await expect(page.getByRole('button', { name: /^Filtros/ })).toBeDisabled()
  }
  await expect(page.getByRole('button', { name: /^Equipe \d+ de \d+$/ })).toHaveCount(0)
  // esmaecido 60 % (DESIGN.md §8)
  expect(await page.getByRole('button', { name: 'Hoje', exact: true }).evaluate((el) => getComputedStyle(el).opacity)).toBe('0.6')
})

test('RF-25 · a Agenda do celular não tem "+ Adicionar" no topo; quem cria é o botão do meio', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-02-07')
  if (ehCelular(info)) {
    await expect(page.getByRole('banner').getByRole('button', { name: /Adicionar/ })).toHaveCount(0)
    await expect(page.locator('.agenda-faixa').getByRole('button', { name: /Adicionar/ })).toHaveCount(0)
    await expect(page.getByRole('navigation').getByRole('button', { name: 'Adicionar' })).toBeVisible()
  } else {
    await expect(page.getByRole('button', { name: 'Adicionar', exact: true })).toBeVisible()
    await expect(page.getByRole('navigation').getByRole('button', { name: 'Adicionar' })).toHaveCount(0)
  }
})

test('RF-21 · "Sem nome" com o ícone user nos 5 lugares, nenhum e-mail na tela nem no leitor (E71·3·A)', async ({ page }, info) => {
  // A dona sem nome que é a única coluna (conta "um"): topo da coluna, topo do menu do horário vazio, campo
  // Profissional e o leitor
  const c = conta(info, 'um')
  await abrir(page, info, 'um', '2031-02-10')
  await expect(page.locator('.ds-grade__nome')).toHaveText(['Sem nome'])
  await expect(page.locator('.ds-grade__cabecalho .ds-grade__bolinha .lucide-user')).toHaveCount(1)
  const vazio = page.getByRole('button', { name: '08:00 · Sem nome' })
  await vazio.focus()
  await page.keyboard.press('Enter')
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: '08:00 · Sem nome' }) : page.getByRole('menu', { name: '08:00 · Sem nome' })
  await expect(caixa).toBeVisible()
  if (!ehCelular(info)) await expect(page.locator('.ds-menu__topo:visible')).toHaveText('08:00 · Sem nome')
  await caixa.getByRole(ehCelular(info) ? 'button' : 'menuitem', { name: 'Bloquear horário' }).click()
  const p = painel(page)
  // Dona ("todos") que é a única coluna: do horário vazio, o Profissional vem com a coluna tocada, e a escolha mostra
  // "Sem nome" (B1: não se decide pela quantidade de colunas)
  await expect(p.getByLabel('Profissional').locator('option:checked')).toHaveText('Sem nome')
  const parteDoEmail = c.email.split('@')[0]!
  const textos = await page.evaluate(() =>
    [document.body.innerText, ...[...document.querySelectorAll('[aria-label]')].map((el) => el.getAttribute('aria-label') ?? '')].join('\n'),
  )
  expect(textos).not.toContain('@')
  expect(textos).not.toContain(parteDoEmail)
  await p.getByRole('button', { name: 'Cancelar' }).click()

  // A lista do Equipe e o campo Profissional de quem vê todas as colunas
  await abrir(page, info, 'agRecepcao', '2031-02-10')
  await page.getByRole('button', { name: /^Equipe \d+ de \d+$/ }).click()
  const lista = ehCelular(info) ? page.getByRole('dialog', { name: 'Equipe' }) : page.getByRole('list', { name: 'Equipe' })
  await expect(lista.getByLabel('Sem nome')).toBeChecked()
  if (ehCelular(info)) await lista.getByRole('button', { name: 'Fechar' }).click()
  else await page.keyboard.press('Escape')
  const q = await bloquearSemHora(page, info)
  await expect(q.getByLabel('Profissional').locator('option')).toHaveText(['', 'Ana Prado', 'Bia Costa', 'Caio Dias', 'Sem nome'])
})

test('E74 · dia de troca de horário (25/10/2026, Europe/Madrid): 96 horários, cada hora uma vez, e 01:00 continua 01:00', async ({ page }, info) => {
  await page.clock.setFixedTime(new Date('2026-10-25T10:00:00Z'))
  await abrir(page, info, 'agDona', '2026-10-25')
  const p = await bloquearSemHora(page, info)
  await p.getByLabel('Profissional').selectOption({ label: 'Ana Prado' })
  await campoHora(p, 'Início').click()
  await expect(opcoes(p, 'Início')).toHaveCount(96)
  const inicios = await opcoes(p, 'Início').allTextContents()
  expect(new Set(inicios).size).toBe(96)
  expect(inicios.filter((h) => h === '01:00')).toHaveLength(1)
  await opcao(p, 'Início', '01:00').click()
  // O Início voltou para antes do Fim (09:00): o Fim fica (RN-10); escolhe-se 02:00
  await escolherHora(p, 'Fim', '02:00')
  await expect(campoHora(p, 'Fim')).toHaveAccessibleName('Fim 02:00')
  await p.getByRole('button', { name: 'Salvar' }).click()
  await expect(p).toBeHidden()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Bloqueio 01:00–02:00' })).toBeVisible()
  const horas = await page.locator('.ds-grade__hora').allTextContents()
  expect(horas[0]).toBe('01:00')
  expect(new Set(horas).size).toBe(horas.length)
})

test('B1 · Profissional: com "todos" vazio e obrigatório mesmo com uma coluna só; com "próprios" preso à própria coluna', async ({ page }, info) => {
  // Dona que é a única coluna ("todos"): vazio e obrigatório
  await abrir(page, info, 'um', '2031-02-12')
  let p = await bloquearSemHora(page, info)
  await expect(p.getByLabel('Profissional')).toHaveValue('')
  await expect(p.getByLabel('Profissional').locator('option')).toHaveText(['', 'Sem nome'])
  await expect(p.getByText('Você bloqueia só a sua agenda.')).toHaveCount(0)
  await p.getByRole('button', { name: 'Cancelar' }).click()

  // Profissional ("próprios"): só leitura com o próprio nome e a frase do motivo
  await abrir(page, info, 'agBia', '2031-02-12')
  p = await bloquearSemHora(page, info)
  await expect(p.getByLabel('Profissional')).toHaveValue('Bia Costa')
  await expect(p.getByLabel('Profissional')).toHaveAttribute('readonly', '')
  await expect(p.getByText('Você bloqueia só a sua agenda.')).toBeVisible()
  await capturar(page, info, 'agenda-profissional-so-leitura')
})
