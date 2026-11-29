// Página inicial. Desde o Entrar (specs/20261128-030000-entrar-servico), "/" é área com sessão: sem sessão vai a
// Entrar. Desde a Agenda (specs/20261128-020000-agenda, RF-12, E55·2·A; ADR 0006 · D16), "/" abre a Agenda.
import { expect, test } from '@playwright/test'
import { entrarNaAgenda } from './preparo-global'

test('sem sessão, a página inicial leva a Entrar', async ({ page }) => {
  await page.goto('/')
  await page.waitForURL('**/entrar')
  await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible()
})

test('com sessão, a página inicial abre a Agenda, sem rolagem lateral (RF-12)', async ({ page }, info) => {
  await entrarNaAgenda(page, info, 'um')
  await page.goto('/')
  await page.waitForURL((url) => url.pathname === '/agenda')
  await expect(page.getByRole('heading', { name: 'Agenda', exact: true })).toBeVisible()
  // A URL só leva a data, se vier (RNF-04)
  expect(new URL(page.url()).search).toBe('')
  const semRolagemLateral = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  )
  expect(semRolagemLateral).toBe(true)
})
