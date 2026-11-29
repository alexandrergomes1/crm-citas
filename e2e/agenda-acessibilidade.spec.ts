// Acessibilidade da Agenda (specs/20261128-020000-agenda, CA-08; plan.md §7; tarefa T22), em 390 e 1440: checagem
// automática (AxeBuilder, WCAG 2.0/2.1/2.2 A e AA) com a tela fechada e com painel, folha, menus e janelinha abertos;
// a grade e o menu do horário vazio por teclado.
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { ehCelular, entrarNaAgenda, esperarPagina } from './preparo-global'

const ETIQUETAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function violacoes(page: Page): Promise<string[]> {
  const r = await new AxeBuilder({ page }).withTags(ETIQUETAS).analyze()
  return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)
}

async function abrir(page: Page, info: TestInfo, dia: string) {
  await entrarNaAgenda(page, info, 'agDona')
  await page.goto(`/agenda?dia=${dia}`)
  // a tela pronta (sem coluna à vista não há grade)
  await expect(page.locator('.agenda__conteudo')).toBeVisible()
  await expect(page.locator('.ds-carregando')).toHaveCount(0)
  await esperarPagina(page)
}

const painel = (page: Page) => page.getByRole('dialog', { name: 'Bloqueio de horário' })

test('tela fechada e cada camada aberta, sem violação (CA-08)', async ({ page }, info) => {
  await abrir(page, info, '2031-04-07')
  expect(await violacoes(page)).toEqual([])

  // Painel (computador) ou folha (celular) do bloqueio, e a janelinha de excluir
  // pelo "+ Adicionar ▾" (computador) ou pelo botão do meio e a folha "Adicionar" (celular), RF-08; o dia vazio não tem botão
  if (ehCelular(info)) {
    await page.getByRole('navigation').getByRole('button', { name: 'Adicionar' }).click()
    await page.getByRole('dialog', { name: 'Adicionar' }).getByRole('button', { name: 'Bloquear horário' }).click()
  } else {
    await page.getByRole('button', { name: 'Adicionar', exact: true }).click()
    await page.getByRole('menu', { name: 'Adicionar' }).getByRole('menuitem', { name: 'Bloquear horário' }).click()
  }
  await painel(page).getByLabel('Profissional').selectOption({ label: 'Ana Prado' })
  expect(await violacoes(page)).toEqual([])
  await painel(page).getByRole('button', { name: 'Salvar' }).click()
  await expect(painel(page)).toBeHidden()
  await page.getByRole('button', { name: 'Bloqueio 08:00–09:00' }).click()
  await painel(page).getByRole('button', { name: 'Opções' }).click()
  await expect(painel(page).getByRole('menu', { name: 'Opções' })).toBeVisible()
  expect(await violacoes(page)).toEqual([])
  await painel(page).getByRole('menuitem', { name: 'Excluir' }).click()
  await expect(page.getByRole('dialog', { name: 'Excluir este bloqueio?' })).toBeVisible()
  expect(await violacoes(page)).toEqual([])
  await page.getByRole('dialog', { name: 'Excluir este bloqueio?' }).getByRole('button', { name: 'Cancelar' }).click()
  await painel(page).getByRole('button', { name: 'Cancelar' }).click()
  await expect(painel(page)).toBeHidden()

  // Filtros
  await (ehCelular(info) ? page.getByRole('banner').getByRole('button', { name: 'Filtros' }) : page.getByRole('button', { name: /^Filtros/ })).click()
  await expect(page.getByRole('dialog', { name: 'Filtros' })).toBeVisible()
  expect(await violacoes(page)).toEqual([])
  await page.getByRole('dialog', { name: 'Filtros' }).getByRole('button', { name: 'Fechar' }).click()

  if (ehCelular(info)) {
    // Folha "Adicionar" do botão do meio, ☰ Modo de ver e a folha do Equipe
    await page.getByRole('navigation').getByRole('button', { name: 'Adicionar' }).click()
    await expect(page.getByRole('dialog', { name: 'Adicionar' })).toBeVisible()
    expect(await violacoes(page)).toEqual([])
    await page.getByRole('dialog', { name: 'Adicionar' }).getByRole('button', { name: 'Fechar' }).click()
    await page.getByRole('button', { name: 'Modo de ver' }).click()
    expect(await violacoes(page)).toEqual([])
    await page.getByRole('dialog', { name: 'Modo de ver' }).getByRole('button', { name: 'Fechar' }).click()
    await page.getByRole('button', { name: 'Equipe 4 de 4' }).click()
    expect(await violacoes(page)).toEqual([])
    await page.getByRole('dialog', { name: 'Equipe' }).getByRole('button', { name: 'Fechar' }).click()
  } else {
    // "+ Adicionar ▾", Opções, Dia ▾ e o menu do Equipe
    for (const nome of ['Adicionar', 'Opções', 'Dia']) {
      await page.getByRole('button', { name: nome, exact: true }).click()
      await expect(page.getByRole('menu', { name: nome })).toBeVisible()
      expect(await violacoes(page)).toEqual([])
      await page.keyboard.press('Escape')
    }
    await page.getByRole('button', { name: 'Equipe 4 de 4' }).click()
    await expect(page.getByRole('list', { name: 'Equipe' })).toBeVisible()
    expect(await violacoes(page)).toEqual([])
    await page.keyboard.press('Escape')
  }
})

test('grade e menu do horário vazio por teclado, sem violação com o menu aberto (CA-08, RF-13)', async ({ page }, info) => {
  await abrir(page, info, '2031-04-08')
  const vazio = page.getByRole('button', { name: '08:00 · Ana Prado' })
  await vazio.focus()
  await expect(vazio).toBeFocused()
  await page.keyboard.press('ArrowDown')
  const depois = page.getByRole('button', { name: '08:15 · Ana Prado' })
  await expect(depois).toBeFocused()
  await page.keyboard.press('Enter')
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: '08:15 · Ana Prado' }) : page.getByRole('menu', { name: '08:15 · Ana Prado' })
  await expect(caixa).toBeVisible()
  expect(await violacoes(page)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(caixa).toBeHidden()
  await expect(depois).toBeFocused()
})
