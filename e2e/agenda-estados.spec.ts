// Estados da Agenda (specs/20261128-020000-agenda, CA-06; plan.md §7 e §13; tarefas T22 e T37), em 390 e 1440:
// carregando, vazio só com a grade (E83·C), sem resultado, sem profissional e erro.
import { expect, test, type Page, type Route, type TestInfo } from '@playwright/test'
import { capturar, conta, ehCelular, entrarNaAgenda, esperarPagina } from './preparo-global'

const SERVIDOR = '**/_serverFn/**'

/** Só a leitura do dia (o corpo leva `escondidas`); as outras ações seguem. */
async function naLeitura(page: Page, fazer: (rota: Route) => Promise<void>) {
  await page.route(SERVIDOR, async (rota) => {
    const corpo = rota.request().postData() ?? ''
    if (rota.request().method() === 'POST' && corpo.includes('escondidas')) return fazer(rota)
    return rota.fallback()
  })
}

/** A moldura da Agenda à vista: título e barra da grade (computador) ou cabeçalho com ☰ e faixa (celular). */
async function moldura(page: Page, info: TestInfo) {
  await expect(page.getByRole('heading', { name: 'Agenda', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Dia seguinte' })).toBeVisible()
  if (ehCelular(info)) await expect(page.getByRole('button', { name: 'Modo de ver' })).toBeVisible()
  else await expect(page.getByRole('button', { name: 'Adicionar', exact: true })).toBeVisible()
}

/** "+ Adicionar ▾" (computador) ou o botão do meio e a folha "Adicionar" (celular) → "Bloquear horário" (RF-08). */
async function bloquearSemHora(page: Page, info: TestInfo) {
  if (ehCelular(info)) {
    await page.getByRole('navigation').getByRole('button', { name: 'Adicionar' }).click()
    await page.getByRole('dialog', { name: 'Adicionar' }).getByRole('button', { name: 'Bloquear horário' }).click()
  } else {
    await page.getByRole('button', { name: 'Adicionar', exact: true }).click()
    await page.getByRole('menu', { name: 'Adicionar' }).getByRole('menuitem', { name: 'Bloquear horário' }).click()
  }
  await expect(page.getByRole('dialog', { name: 'Bloqueio de horário' })).toBeVisible()
}

async function abrir(page: Page, info: TestInfo, tipo: Parameters<typeof conta>[1], dia: string) {
  await entrarNaAgenda(page, info, tipo)
  await page.goto(`/agenda?dia=${dia}`)
  // a tela pronta (sem coluna à vista não há grade)
  await expect(page.locator('.agenda__conteudo')).toBeVisible()
  await expect(page.locator('.ds-carregando')).toHaveCount(0)
  await esperarPagina(page)
}

test('carregando: linhas cinza depois de 0,3 s, anunciado ao leitor (CA-06)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-03-03')
  let liberar: () => void = () => undefined
  const segurado = new Promise<void>((pronto) => (liberar = pronto))
  await naLeitura(page, async (rota) => {
    await segurado
    await rota.fallback()
  })
  await page.reload()
  const carregando = page.locator('.ds-carregando[data-visivel="sim"]')
  await expect(carregando).toBeVisible()
  await expect(carregando).toHaveAttribute('role', 'status')
  await expect(carregando).toContainText('Carregando a agenda')
  // as linhas cinza à vista, na largura do bloco (depois dos 0,3 s; ficha agenda-carregando)
  const linhas = carregando.locator('.ds-carregando__linha')
  await expect(linhas).toHaveCount(6)
  const primeira = await linhas.first().boundingBox()
  const bloco = await carregando.boundingBox()
  expect(primeira && bloco ? primeira.width / bloco.width : 0).toBeGreaterThan(0.9)
  // Dentro da tela: o título e a barra (computador) ou o cabeçalho e a faixa (celular) seguem à vista (DESIGN.md §8)
  await moldura(page, info)
  await capturar(page, info, 'agenda-carregando')
  liberar()
  await expect(page.locator('.ds-grade')).toBeVisible()
})

test('carregando: a tela é uma árvore só; Sua conta aberta no carregando continua aberta quando a leitura chega (R8)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-03-03')
  await expect(page.locator('.ds-grade')).toBeVisible()
  let liberar: () => void = () => undefined
  const segurado = new Promise<void>((pronto) => (liberar = pronto))
  await naLeitura(page, async (rota) => {
    await segurado
    await rota.fallback()
  })
  await page.getByRole('button', { name: 'Dia seguinte' }).click()
  await expect(page.locator('.ds-carregando')).toBeAttached()
  await page.getByRole('button', { name: 'Sua conta' }).click()
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: 'Sua conta' }) : page.getByRole('menu', { name: 'Sua conta' })
  await expect(caixa).toBeVisible()
  liberar()
  await expect(page.locator('.ds-grade')).toBeVisible()
  await expect(page.locator('.ds-carregando')).toHaveCount(0)
  await expect(caixa).toBeVisible()
})

test('vazio: só a grade com as linhas, sem bloco de estado, texto ou botão; o horário abre o menu (CA-05, CA-06, E83·C)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-03-04')
  const grade = page.locator('.ds-grade')
  await expect(grade).toBeVisible()
  // a grade e as linhas de hora à vista (08:00 a 20:00, RN-11)
  await expect(grade.locator('.ds-grade__hora').filter({ hasText: '08:00' })).toBeVisible()
  await expect(grade.locator('.ds-grade__hora').filter({ hasText: '13:00' })).toBeVisible()
  // nenhum bloco de estado, nenhum texto de estado e nenhum botão dentro da grade
  await expect(page.locator('.ds-grade__estado')).toHaveCount(0)
  await expect(page.locator('.ds-estado')).toHaveCount(0)
  for (const texto of ['Ainda não há', 'Bloqueie um horário', 'Marque um agendamento', 'Nenhum item com os filtros ligados']) {
    await expect(page.getByText(texto)).toHaveCount(0)
  }
  await expect(grade.locator('.ds-botao')).toHaveCount(0)
  await expect(grade.locator('button').filter({ hasText: /\S/ })).toHaveCount(0)
  await capturar(page, info, 'agenda-vazio')

  // O toque num horário vazio das 09:00–13:00 (antes coberto pelo estado) abre o menu do horário vazio (RF-13)
  const coluna = page.locator('.ds-grade__coluna').first()
  await coluna.click({ position: { x: 100, y: ((10 - 8) * 60 * 64) / 60 + 4 } })
  const titulo = '10:00 · Ana Prado'
  const caixa = ehCelular(info) ? page.getByRole('dialog', { name: titulo }) : page.getByRole('menu', { name: titulo })
  await expect(caixa).toBeVisible()
  const papel = ehCelular(info) ? 'button' : 'menuitem'
  await expect(caixa.getByRole(papel, { name: /Novo agendamento/ })).toBeVisible()
  await caixa.getByRole(papel, { name: 'Bloquear horário' }).click()
  await expect(page.getByRole('dialog', { name: 'Bloqueio de horário' })).toBeVisible()
})

test('sem resultado: o que foi filtrado e "Limpar filtros" em botão claro (CA-06)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-03-05')
  // um bloqueio pelo "+ Adicionar ▾" (computador) ou pelo botão do meio e a folha "Adicionar" (celular), RF-08
  await bloquearSemHora(page, info)
  const painel = page.getByRole('dialog', { name: 'Bloqueio de horário' })
  await painel.getByLabel('Profissional').selectOption({ label: 'Caio Dias' })
  await painel.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('button', { name: 'Bloqueio 08:00–09:00' })).toBeVisible()

  await (ehCelular(info) ? page.getByRole('banner').getByRole('button', { name: 'Filtros' }) : page.getByRole('button', { name: /^Filtros/ })).click()
  const filtros = page.getByRole('dialog', { name: 'Filtros' })
  await filtros.getByRole('switch', { name: 'Mostrar bloqueios' }).uncheck()
  await filtros.getByRole('button', { name: /^Mostrar/ }).click()
  await expect(page.getByText('Nenhum item com os filtros ligados')).toBeVisible()
  await expect(page.getByText('Os filtros escondem todos os itens deste dia.')).toBeVisible()
  // O funil, nunca a lupa; dentro da grade
  await expect(page.locator('.ds-grade__estado .lucide-funnel')).toHaveCount(1)
  await expect(page.locator('.ds-grade__estado .lucide-search')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Limpar filtros' })).toHaveClass(/ds-botao--claro/)
  await capturar(page, info, 'agenda-sem-resultado')
})

test('sem profissional: frase, "Ver equipe" claro e controles esmaecidos (CA-06, RF-24)', async ({ page }, info) => {
  await abrir(page, info, 'agSemProfissional', '2031-03-06')
  await expect(page.getByText('Ainda não há ninguém na agenda')).toBeVisible()
  await expect(page.getByText('Cada pessoa da equipe que atende aparece aqui como uma coluna.')).toBeVisible()
  const ver = page.getByRole('button', { name: 'Ver equipe' })
  await expect(ver).toHaveClass(/ds-botao--claro/)
  await expect(ver).toHaveAttribute('aria-disabled', 'true')
  await capturar(page, info, 'agenda-sem-profissional')
})

test('erro: o que houve e "Tentar de novo", que lê de novo (CA-06)', async ({ page }, info) => {
  await abrir(page, info, 'agDona', '2031-03-07')
  await naLeitura(page, (rota) => rota.abort())
  await page.reload()
  await expect(page.getByText('Não foi possível carregar a agenda')).toBeVisible()
  // Só o título e "Tentar de novo", dentro da moldura (ficha v4)
  await expect(page.locator('.agenda__erro .ds-estado__frase')).toHaveCount(0)
  await moldura(page, info)
  const tentar = page.getByRole('button', { name: 'Tentar de novo' })
  await expect(tentar).toHaveClass(/ds-botao--claro/)
  await capturar(page, info, 'agenda-erro')
  await page.unroute(SERVIDOR)
  await tentar.click()
  await expect(page.locator('.ds-grade')).toBeVisible()
})
