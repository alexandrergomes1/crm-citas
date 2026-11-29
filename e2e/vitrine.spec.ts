// Vitrine em 390 (celular) e 1440 (computador): CA-3, CA-4, CA-6, CA-7, RA-2, RA-6 (spec §8; plan.md §8).
import { expect, test, type Locator, type Page } from '@playwright/test'

const quadros = [
  'Tokens',
  'RC-1 · Botão',
  'RC-2 · Botão de ícone',
  'RC-3 · Botão com ícone e nome',
  'RC-4 · Contador',
  'RC-5 · Adicionar',
  'RC-6 · Seletor',
  'RC-7 · Campos',
  'RC-8 · Busca',
  'RC-9 · Caixinha e interruptor',
  'RC-10 · Etiqueta e status',
  'RC-11 · Bloco',
  'RC-12 · Lista e tabela',
  'RC-13 · Menu aberto',
  'RC-14 · Janelinha de confirmação',
  'RC-15 · Aviso',
  'RC-16 · Folha e painel',
  'RC-17 · Estados de tela',
  'RC-18 · Estrutura do computador',
  'RC-19 · Estrutura do celular',
  'RC-20 · Bolinha e Sua conta',
  'RC-21 · Linha do tempo',
  'RC-22 · Resumo de valores',
  'Agenda · + Adicionar ▾',
  'Agenda · Menu aberto de fora',
  'Agenda · Grade do dia',
  'Agenda · Data',
  'Agenda · Lista de horários',
  'Agenda · Campo de horário',
  'Agenda · Bloqueio',
] as const

const quadro = (page: Page, nome: (typeof quadros)[number]) => page.getByRole('region', { name: nome, exact: true })

async function caixa(alvo: Locator) {
  const c = await alvo.boundingBox()
  if (!c) throw new Error('sem caixa: elemento invisível')
  return c
}

async function abrirVitrine(page: Page) {
  await page.goto('/vitrine')
  // a vitrine lê os valores do tokens.css no navegador: quando aparecem, a página já está ativa (hidratada)
  await expect(page.locator('.vt-valor').first()).not.toBeEmpty()
}

const ehCelular = () => test.info().project.name === 'celular'

test.beforeEach(async ({ page }) => {
  await abrirVitrine(page)
})

test('CA-3 · os 22 componentes e os tokens aparecem, cada um no seu quadro', async ({ page }) => {
  for (const nome of quadros) await expect(quadro(page, nome)).toBeVisible()

  const botoes = quadro(page, 'RC-1 · Botão')
  for (const nome of ['Adicionar', 'Cancelar', 'Excluir', 'Exportar']) {
    await expect(botoes.getByRole('button', { name: nome }).first()).toBeVisible()
  }
  await expect(botoes.getByRole('button', { name: 'Exportar' })).toBeDisabled()
  await expect(botoes.getByText('em desenvolvimento')).toBeVisible()

  for (const nome of ['Fechar', 'Voltar', 'Opções', 'Ajuda', 'Notificações', 'Filtros', 'Recolher menu']) {
    await expect(quadro(page, 'RC-2 · Botão de ícone').getByRole('button', { name: nome, exact: true })).toBeVisible()
  }

  await expect(quadro(page, 'RC-4 · Contador').getByText('21, 4 pendentes')).toBeAttached()
  await expect(quadro(page, 'RC-6 · Seletor').getByRole('tablist', { name: 'Abas do agendamento' })).toBeVisible()

  const campos = quadro(page, 'RC-7 · Campos')
  await expect(campos.getByRole('textbox', { name: 'Telefone' })).toHaveAttribute('aria-invalid', 'true')
  await expect(campos.getByText('Informe o telefone para enviar lembretes.')).toBeVisible()
  await expect(campos.getByRole('combobox', { name: 'Categoria' })).toBeVisible()
  await expect(campos.getByRole('textbox', { name: 'Código' })).toBeDisabled()
  await expect(campos.getByRole('textbox', { name: 'Data' })).toHaveValue('Sex, 4 dez 2026')

  await expect(quadro(page, 'RC-8 · Busca').getByRole('searchbox', { name: 'Buscar serviço' })).toBeVisible()
  await expect(quadro(page, 'RC-9 · Caixinha e interruptor').getByRole('checkbox', { name: 'Marcado', exact: true })).toBeChecked()
  await expect(quadro(page, 'RC-9 · Caixinha e interruptor').getByRole('switch', { name: 'Ligado', exact: true })).toBeChecked()
  await expect(quadro(page, 'RC-10 · Etiqueta e status').getByRole('img', { name: 'Reservado' })).toBeVisible()
  await expect(quadro(page, 'RC-10 · Etiqueta e status').getByRole('button', { name: 'Confirmado. Trocar status' })).toBeVisible()

  const estados = quadro(page, 'RC-17 · Estados de tela')
  await expect(estados.getByText('Ainda não há serviços')).toBeVisible()
  await expect(estados.getByRole('button', { name: 'Limpar filtros' })).toBeVisible()
  await expect(estados.getByRole('button', { name: 'Tentar de novo' })).toBeVisible()
  // carregando: linhas só depois de 0,3 s, anunciadas ao leitor
  await expect(estados.getByRole('status').filter({ hasText: 'Carregando serviços' })).toBeAttached()

  if (ehCelular()) {
    await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Seções de Formulários' })).toBeVisible()
  } else {
    await expect(page.getByRole('navigation', { name: 'Menu principal aberto' })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Menu principal recolhido' })).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Seções do Catálogo' })).toBeVisible()
    await expect(page.getByRole('searchbox', { name: 'Buscar no sistema' }).first()).toBeVisible()
    await expect(page.getByRole('table', { name: 'Clientes' })).toBeVisible()
  }
})

test('CA-4 · medidas do DESIGN.md §4 e §8b', async ({ page }) => {
  const controle = ehCelular() ? 44 : 40

  expect((await caixa(quadro(page, 'RC-1 · Botão').getByRole('button', { name: 'Cancelar' }))).height).toBe(controle)
  const fechar = await caixa(quadro(page, 'RC-2 · Botão de ícone').getByRole('button', { name: 'Fechar' }))
  expect([fechar.width, fechar.height]).toEqual([controle, controle])
  expect((await caixa(quadro(page, 'RC-7 · Campos').getByRole('textbox', { name: 'Nome' }))).height).toBe(44)

  const seletor = quadro(page, 'RC-6 · Seletor')
  expect((await caixa(seletor.getByRole('tablist', { name: 'Abas do agendamento' }))).height).toBe(44)
  expect((await caixa(seletor.getByRole('tab', { name: 'Resumo' }))).height).toBe(44)
  expect((await caixa(seletor.locator('.ds-seletor__desenho').first())).height).toBe(36)

  const meio = await caixa(quadro(page, 'RC-5 · Adicionar').getByRole('button', { name: 'Adicionar', exact: true }))
  expect([meio.width, meio.height]).toEqual([52, 52])
  const pilula = await caixa(quadro(page, 'RC-4 · Contador').locator('.ds-contador').first())
  expect(pilula.height).toBe(20)
  expect(pilula.width).toBeGreaterThanOrEqual(20)

  const marcaveis = quadro(page, 'RC-9 · Caixinha e interruptor')
  const caixinha = await caixa(marcaveis.getByRole('checkbox', { name: 'Marcado', exact: true }))
  expect([caixinha.width, caixinha.height]).toEqual([22, 22])
  const interruptor = await caixa(marcaveis.getByRole('switch', { name: 'Ligado', exact: true }))
  expect([interruptor.width, interruptor.height]).toEqual([44, 26])
  expect((await caixa(marcaveis.locator('.ds-marcavel').first())).height).toBeGreaterThanOrEqual(controle)

  const status = await caixa(quadro(page, 'RC-10 · Etiqueta e status').locator('.ds-botao-status__desenho'))
  expect(status.height).toBe(36)
  expect((await caixa(quadro(page, 'RC-10 · Etiqueta e status').locator('.ds-botao-status'))).height).toBe(44)
  expect((await caixa(quadro(page, 'RC-12 · Lista e tabela').locator('.ds-linha').first())).height).toBeGreaterThanOrEqual(64)

  if (ehCelular()) {
    expect((await caixa(page.getByRole('navigation', { name: 'Navegação principal' }))).height).toBe(72)
    expect((await caixa(quadro(page, 'RC-19 · Estrutura do celular').locator('.ds-cabecalho').first())).height).toBe(64)
  } else {
    expect((await caixa(page.getByRole('navigation', { name: 'Menu principal aberto' }))).width).toBe(232)
    expect((await caixa(page.getByRole('navigation', { name: 'Menu principal recolhido' }))).width).toBe(84)
    expect((await caixa(page.getByRole('navigation', { name: 'Seções do Catálogo' }))).width).toBe(216)
    expect((await caixa(quadro(page, 'RC-18 · Estrutura do computador').locator('.ds-barra-topo'))).height).toBe(64)
    expect((await caixa(quadro(page, 'RC-18 · Estrutura do computador').locator('.ds-barra-topo__titulo'))).width).toBe(280)
    expect((await caixa(quadro(page, 'RC-18 · Estrutura do computador').getByRole('searchbox', { name: 'Buscar no sistema' }))).width).toBe(320)
    expect((await caixa(quadro(page, 'RC-8 · Busca').getByRole('searchbox', { name: 'Buscar serviço' }))).width).toBe(280)
    const tabela = page.getByRole('table', { name: 'Clientes' })
    expect((await caixa(tabela.locator('th').first())).height).toBe(36)
    expect((await caixa(tabela.locator('td').first())).height).toBe(40)

    await quadro(page, 'RC-14 · Janelinha de confirmação').getByRole('button', { name: 'Abrir janelinha' }).click()
    expect((await caixa(page.getByRole('dialog'))).width).toBe(340)
    await page.keyboard.press('Escape')
    await quadro(page, 'RC-16 · Folha e painel').getByRole('button', { name: 'Abrir painel' }).click()
    expect((await caixa(page.getByRole('dialog', { name: 'Filtros' }))).width).toBe(480)
    await page.keyboard.press('Escape')
    await quadro(page, 'RC-13 · Menu aberto').getByRole('button', { name: 'Opções', exact: true }).click()
    expect((await caixa(page.getByRole('menu', { name: 'Opções' }))).width).toBe(240)
  }
})

test('RC-5 · botão do meio: só o ícone, nome "Adicionar" no leitor, abre a folha Adicionar (E60·2, E70·2·A)', async ({ page }) => {
  const quadroMeio = quadro(page, 'RC-5 · Adicionar')
  const meio = quadroMeio.getByRole('button', { name: 'Adicionar', exact: true })
  await expect(meio).toHaveAttribute('aria-haspopup', 'dialog')
  await expect(meio).toHaveAttribute('aria-expanded', 'false')
  // nenhum texto à vista: o nome está só no aria-label
  expect((await meio.innerText()).trim()).toBe('')
  expect(await meio.evaluate((b) => getComputedStyle(b).borderRadius)).not.toBe('0px')
  await meio.click()
  const folha = page.getByRole('dialog', { name: 'Adicionar' })
  await expect(folha).toBeVisible()
  await expect(meio).toHaveAttribute('aria-expanded', 'true')
  const opcoes = folha.locator('.ds-folha-opcoes__botao')
  await expect(opcoes).toHaveCount(2)
  await expect(opcoes.nth(0)).toContainText('Novo agendamento')
  await expect(opcoes.nth(0)).toContainText('em desenvolvimento')
  await expect(opcoes.nth(1)).toHaveText('Bloquear horário')
  await expect(folha.getByRole('button', { name: /Novo agendamento/ })).toHaveAttribute('aria-disabled', 'true')
  await expect(folha.getByRole('button', { name: /^(Novo|Agendar)$/ })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(folha).toBeHidden()
  await expect(meio).toBeFocused()
  await expect(meio).toHaveAttribute('aria-expanded', 'false')

  if (ehCelular()) {
    const barra = page.getByRole('navigation', { name: 'Navegação principal' })
    const daBarra = barra.getByRole('button', { name: 'Adicionar', exact: true })
    const c = await caixa(daBarra)
    expect([c.width, c.height]).toEqual([52, 52])
    expect((await daBarra.innerText()).trim()).toBe('')
    await expect(barra.getByText('Agendar')).toHaveCount(0)
  }
})

test('Agenda · + Adicionar ▾: gatilho preto e "Novo agendamento" em desenvolvimento', async ({ page }) => {
  const q = quadro(page, 'Agenda · + Adicionar ▾')
  const gatilho = q.getByRole('button', { name: 'Adicionar', exact: true })
  const ink = await page.evaluate(() => {
    const el = document.createElement('span')
    el.style.color = getComputedStyle(document.documentElement).getPropertyValue('--ink')
    document.body.append(el)
    const cor = getComputedStyle(el).color
    el.remove()
    return cor
  })
  expect(await gatilho.evaluate((b) => getComputedStyle(b).backgroundColor)).toBe(ink)
  await gatilho.click()
  const menu = page.getByRole('menu', { name: 'Adicionar' })
  await expect(menu.getByRole('menuitem')).toHaveText([/^Novo agendamento em desenvolvimento$/, 'Bloquear horário'])
  const novo = menu.getByRole('menuitem', { name: /Novo agendamento/ })
  await expect(novo).toHaveAttribute('aria-disabled', 'true')
  await novo.click({ force: true })
  await expect(menu).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(gatilho).toBeFocused()
})

test('Agenda · menu aberto de fora: perto da âncora, teclado e Esc devolvendo o foco (D12)', async ({ page }) => {
  const ancora = quadro(page, 'Agenda · Menu aberto de fora').getByRole('button', { name: 'Horário 10:00' })
  await ancora.click()
  const menu = page.getByRole('menu', { name: '10:00 · Lia Moura' })
  await expect(menu).toBeVisible()
  await expect(ancora).toHaveAttribute('aria-expanded', 'true')
  const a = await caixa(ancora)
  const m = await caixa(menu)
  expect(Math.abs(m.x - a.x)).toBeLessThanOrEqual(24)
  expect(m.y).toBeGreaterThanOrEqual(a.y + a.height)
  await expect(menu.getByRole('menuitem').first()).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(menu.getByRole('menuitem', { name: 'Bloquear horário' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(ancora).toBeFocused()
  await expect(ancora).toHaveAttribute('aria-expanded', 'false')
  // Enter no item fecha e devolve o foco; tocar fora fecha
  await ancora.press('Enter')
  await expect(menu).toBeVisible()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(menu).toBeHidden()
  await expect(ancora).toBeFocused()
  await ancora.click()
  await expect(menu).toBeVisible()
  await page.mouse.click(1, 1)
  await expect(menu).toBeHidden()
})

test('Agenda · peças do DESIGN.md §7b: medidas, teclado e nomes', async ({ page }) => {
  const grade = quadro(page, 'Agenda · Grade do dia')
  await expect(grade.getByRole('status').filter({ hasText: 'Há mais de 200 pessoas na agenda.' })).toBeVisible()
  const regiao = grade.getByRole('region', { name: 'Agenda de sex, 4 dez 2026' })
  await expect(regiao).toBeVisible()
  // cabeçalho 44 com bolinha 24; 64 por hora; coluna das horas 44/56
  expect((await caixa(regiao.locator('.ds-grade__cabecalho').first())).height).toBe(44)
  expect((await caixa(regiao.locator('.ds-grade__bolinha').first())).width).toBe(24)
  expect((await caixa(regiao.locator('.ds-grade__hora').first())).height).toBe(64)
  expect((await caixa(regiao.locator('.ds-grade__horas'))).width).toBe(ehCelular() ? 44 : 56)
  // cartão de 1 h = 64 de altura (menos a linha), canto 10; curto com a altura mínima 44/40
  const grande = regiao.getByRole('button', { name: /^Nina Seixas 09:00–10:00/ })
  expect(Math.round((await caixa(grande)).height)).toBe(63)
  expect(await grande.evaluate((b) => getComputedStyle(b).borderRadius)).toBe('10px')
  const curto = regiao.getByRole('button', { name: '14:00 Bloqueio, 14:00–14:30' })
  expect((await caixa(curto)).height).toBeGreaterThanOrEqual(ehCelular() ? 44 : 40)
  await expect(regiao.getByRole('button', { name: '+2, mais 2 itens às 10:00' })).toContainText('+2')
  // WCAG 2.5.3: o nome de cada cartão começa pelo texto à vista, com espaço entre as partes
  for (const cartao of await regiao.locator('.ds-grade__cartao').all()) {
    const visivel = (await cartao.evaluate((el) => el.textContent ?? '')).replace(/\s+/g, ' ').trim()
    const nome = (await cartao.getAttribute('aria-label')) ?? ''
    expect(nome.startsWith(visivel), `${nome} × ${visivel}`).toBe(true)
  }
  // linha do agora com a cor de --id; horário vazio escolhido com canto 10 (E71·1·B)
  const id = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--id').trim())
  const corAgora = await regiao.locator('.ds-grade__agora').evaluate((el) => getComputedStyle(el).backgroundColor)
  const corId = await page.evaluate((c) => {
    const el = document.createElement('span')
    el.style.color = c
    document.body.append(el)
    const cor = getComputedStyle(el).color
    el.remove()
    return cor
  }, id)
  expect(corAgora).toBe(corId)
  await expect(regiao.getByText('Agora, 10:42')).toBeAttached()
  // a pílula do agora nunca cobre o rótulo de uma hora cheia, em qualquer minuto da hora (ADR 0006 · D12; ficha
  // agenda-dia-dona): o rótulo da hora fica na linha dele e a pílula embaixo, sem tocar no rótulo seguinte
  const pilula = regiao.locator('.ds-grade__agora-hora')
  await expect(pilula).toHaveText('10:42')
  for (const minuto of [0, 1, 7, 20, 30, 42, 50, 59, 60]) {
    const medida = await pilula.evaluate((el, m) => {
      el.style.setProperty('--min-na-hora', String(m))
      const hora = Number(el.style.getPropertyValue('--hora-cheia'))
      const rotulos = [...el.parentElement!.querySelectorAll('.ds-grade__hora')].map((r) => {
        const faixa = document.createRange()
        faixa.selectNodeContents(r)
        const c = faixa.getBoundingClientRect()
        return { topo: c.top, base: c.bottom }
      })
      const p = el.getBoundingClientRect()
      return { pilula: { topo: p.top, base: p.bottom }, desta: rotulos[hora], seguinte: rotulos[hora + 1] }
    }, minuto)
    expect(medida.desta, `minuto ${minuto}`).toBeTruthy()
    expect(medida.pilula.topo, `minuto ${minuto}: abaixo do rótulo da hora`).toBeGreaterThan(medida.desta!.base)
    if (medida.seguinte) expect(medida.pilula.base, `minuto ${minuto}: acima do rótulo seguinte`).toBeLessThan(medida.seguinte.topo)
  }
  await pilula.evaluate((el) => el.style.setProperty('--min-na-hora', '42'))
  const vazio = regiao.getByRole('button', { name: '11:00 · Sem nome' })
  expect(await vazio.evaluate((b) => getComputedStyle(b).borderRadius)).toBe('10px')
  await expect(regiao.locator('.ds-grade__cabecalho').filter({ hasText: 'Sem nome' }).locator('svg')).toHaveCount(1)

  const lista = quadro(page, 'Agenda · Lista de horários').getByRole('listbox', { name: 'Início' })
  await expect(lista.getByRole('option')).toHaveCount(96)
  const atual = lista.getByRole('option', { name: '10:00' })
  await expect(atual).toHaveAttribute('aria-selected', 'true')
  expect((await caixa(atual)).height).toBe(44)
  await atual.focus()
  await page.keyboard.press('ArrowDown')
  await expect(lista.getByRole('option', { name: '10:15' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(lista.getByRole('option', { name: '10:15' })).toHaveAttribute('aria-selected', 'true')
  await expect(lista.locator('[aria-selected="true"]')).toHaveCount(1)

  const bloqueio = quadro(page, 'Agenda · Bloqueio')
  const profissional = bloqueio.getByRole('textbox', { name: 'Profissional' })
  await expect(profissional).toHaveAttribute('readonly', '')
  await expect(profissional).toHaveAccessibleDescription('Você bloqueia só a sua agenda.')
  const almoco = bloqueio.getByRole('button', { name: 'Almoço' })
  expect((await caixa(almoco)).height).toBe(44)
  expect((await caixa(almoco.locator('.ds-atalho__desenho'))).height).toBe(36)
  await almoco.click()
  await expect(bloqueio.getByRole('textbox', { name: 'Motivo' })).toHaveValue('Almoço')
  const lupa = bloqueio.getByRole('button', { name: 'Buscar na agenda, em desenvolvimento' })
  await expect(lupa).toHaveAttribute('aria-disabled', 'true')
  // aria-disabled: o Playwright não clica sozinho num controle "desativado"; aqui ele é tocável de propósito (§7b·16)
  await lupa.click({ force: true })
  await expect(bloqueio.getByRole('status').filter({ hasText: 'A busca na Agenda está em desenvolvimento.' })).toBeVisible()

  const datas = quadro(page, 'Agenda · Data').getByRole('button', { name: 'Sex, 4 dez 2026, escolher data' })
  await expect(datas).toHaveCount(4)
  // os dois últimos são os da Agenda: texto à vista sem o ano, nome no leitor completo
  await expect(datas.nth(2)).toHaveText('Sex, 4 dez')
  await expect(datas.nth(3)).toHaveText('Sex, 4 dez')
})

test('Agenda · Campo de horário: abre a lista, Esc fecha com o foco de volta, tocar fora fecha, escolher fecha (ADR 0006 · D12)', async ({ page }) => {
  const campo = quadro(page, 'Agenda · Campo de horário')
  const botao = campo.getByRole('button', { name: 'Início 10:00' })
  await expect(botao).toHaveAttribute('aria-haspopup', 'listbox')
  await expect(botao).toHaveAttribute('aria-expanded', 'false')
  const lista = campo.getByRole('listbox', { name: 'Início' })

  // abre com o foco no horário atual
  await botao.click()
  await expect(botao).toHaveAttribute('aria-expanded', 'true')
  await expect(lista).toBeVisible()
  await expect(lista.getByRole('option', { name: '10:00' })).toBeFocused()

  // Esc fecha e devolve o foco ao botão
  await page.keyboard.press('Escape')
  await expect(lista).toHaveCount(0)
  await expect(botao).toBeFocused()

  // tocar fora fecha
  await botao.click()
  await expect(lista).toBeVisible()
  await campo.getByRole('heading').click()
  await expect(lista).toHaveCount(0)

  // escolher fecha, mostra o horário escolhido e devolve o foco
  await botao.click()
  await lista.getByRole('option', { name: '10:15' }).click()
  await expect(lista).toHaveCount(0)
  const escolhido = campo.getByRole('button', { name: 'Início 10:15' })
  await expect(escolhido).toBeFocused()
})

test('RA-2 · todo botão visível tem área de toque de 44 (celular) ou 40 (computador)', async ({ page }) => {
  const toque = ehCelular() ? 44 : 40
  const pequenos = await page.locator('button:visible').evaluateAll(
    (botoes, minimo) =>
      botoes
        .map((b) => ({ nome: b.getAttribute('aria-label') ?? b.textContent ?? '', r: b.getBoundingClientRect() }))
        .filter(({ r }) => r.width < minimo || r.height < minimo)
        .map(({ nome, r }) => `${nome} ${r.width}x${r.height}`),
    toque,
  )
  expect(pequenos).toEqual([])
})

test('CA-6 · Tab percorre os controles com o anel de 2 px visível, sem tabindex positivo', async ({ page }) => {
  expect(await page.locator('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])').count()).toBe(0)
  const semAnel: string[] = []
  const vistos = new Set<string>()
  let anterior = ''
  for (let i = 0; i < 400; i++) {
    await page.keyboard.press('Tab')
    const foco = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null
      if (!el || el === document.body) return null
      const estilo = getComputedStyle(el)
      const r = el.getBoundingClientRect()
      return {
        chave: `${el.tagName}|${el.id}|${el.getAttribute('aria-label') ?? ''}|${el.textContent?.slice(0, 30) ?? ''}|${r.x}|${r.y + window.scrollY}`,
        anel: estilo.outlineStyle === 'solid' && estilo.outlineWidth === '2px',
      }
    })
    if (!foco) break
    // o campo de data tem dia, mês e ano: o Tab passa por eles sem trocar de elemento
    if (foco.chave === anterior) continue
    if (vistos.has(foco.chave)) break
    anterior = foco.chave
    vistos.add(foco.chave)
    if (!foco.anel) semAnel.push(foco.chave)
  }
  expect(vistos.size).toBeGreaterThan(40)
  expect(semAnel).toEqual([])
})

test('CA-6 · setas, Home e End trocam a aba do seletor', async ({ page }) => {
  const abas = quadro(page, 'RC-6 · Seletor').getByRole('tablist', { name: 'Abas do agendamento' })
  await abas.getByRole('tab', { name: 'Resumo' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(abas.getByRole('tab', { name: 'Notas' })).toBeFocused()
  await expect(abas.getByRole('tab', { name: 'Notas' })).toHaveAttribute('aria-selected', 'true')
  await expect(quadro(page, 'RC-6 · Seletor').getByText('Ainda não há notas')).toBeVisible()
  await page.keyboard.press('End')
  await expect(abas.getByRole('tab', { name: 'Atividade' })).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('Home')
  await expect(abas.getByRole('tab', { name: 'Resumo' })).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowLeft')
  await expect(abas.getByRole('tab', { name: 'Atividade' })).toBeFocused()
})

test('CA-6 · Esc fecha janelinha, folha ou painel e menu, e devolve o foco', async ({ page }) => {
  const abrirJanelinha = quadro(page, 'RC-14 · Janelinha de confirmação').getByRole('button', { name: 'Abrir janelinha' })
  await abrirJanelinha.click()
  const janelinha = page.getByRole('dialog', { name: 'Excluir "Limpeza simples"?' })
  await expect(janelinha).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(janelinha).toBeHidden()
  await expect(abrirJanelinha).toBeFocused()

  const abrirCamada = quadro(page, 'RC-16 · Folha e painel').getByRole('button', {
    name: ehCelular() ? 'Abrir folha' : 'Abrir painel',
  })
  await abrirCamada.click()
  const camada = page.getByRole('dialog', { name: 'Filtros' })
  await expect(camada).toBeVisible()
  await expect(camada.getByRole('button', { name: 'Mostrar 8 clientes' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(camada).toBeHidden()
  await expect(abrirCamada).toBeFocused()

  const opcoes = quadro(page, 'RC-13 · Menu aberto').getByRole('button', { name: 'Opções', exact: true })
  await opcoes.click()
  const menu = page.getByRole('menu', { name: 'Opções' })
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('menuitem', { name: 'Importar' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(menu.getByRole('menuitem', { name: 'Exportar' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(opcoes).toBeFocused()

  const linha = quadro(page, 'RC-13 · Menu aberto').getByRole('button', { name: 'Opções da linha' })
  await linha.click()
  await expect(page.getByRole('menu', { name: 'Opções da linha' }).getByRole('menuitem')).toHaveText([
    'Editar',
    'Duplicar',
    'Arquivar',
    'Excluir',
  ])
})

test('RA-6 · com movimento reduzido nenhuma transição tem duração', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const comDuracao = await page.evaluate(() => {
    const achados: string[] = []
    for (const el of document.querySelectorAll('*')) {
      for (const pseudo of [null, '::before', '::after']) {
        const e = getComputedStyle(el, pseudo)
        const duracoes = `${e.transitionDuration},${e.animationDuration}`.split(',').map((d) => Number.parseFloat(d))
        if (duracoes.some((d) => d > 0)) achados.push(`${el.className}${pseudo ?? ''}`)
      }
    }
    return achados
  })
  expect(comDuracao).toEqual([])
})

test('sem rolagem lateral e CA-7 · captura da vitrine inteira', async ({ page }, testInfo) => {
  const semRolagemLateral = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  )
  expect(semRolagemLateral).toBe(true)
  await expect(page.locator('.ds-carregando[data-visivel="sim"]')).toBeAttached()
  await page.screenshot({ fullPage: true, path: testInfo.outputPath(`vitrine-${testInfo.project.name}.png`) })
})

test('CA-7 · capturas com cada camada aberta (janelinha, folha ou painel, menu)', async ({ page }, testInfo) => {
  const projeto = testInfo.project.name
  const capturar = async (nome: string) =>
    page.screenshot({ path: testInfo.outputPath(`vitrine-${projeto}-${nome}.png`) })

  await quadro(page, 'RC-14 · Janelinha de confirmação').getByRole('button', { name: 'Abrir janelinha' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await capturar('janelinha')
  await page.keyboard.press('Escape')

  const camada = ehCelular() ? 'folha' : 'painel'
  await quadro(page, 'RC-16 · Folha e painel').getByRole('button', { name: ehCelular() ? 'Abrir folha' : 'Abrir painel' }).click()
  await expect(page.getByRole('dialog', { name: 'Filtros' })).toBeVisible()
  await capturar(camada)
  await page.keyboard.press('Escape')

  const menu = quadro(page, 'RC-13 · Menu aberto')
  await menu.scrollIntoViewIfNeeded()
  await menu.getByRole('button', { name: 'Opções da linha' }).click()
  const aberto = page.getByRole('menu', { name: 'Opções da linha' })
  await expect(aberto).toBeVisible()
  // o menu cabe inteiro na tela, com a margem da tela de cada lado (16 celular, 24 computador; DESIGN.md §4)
  const margem = ehCelular() ? 16 : 24
  const largura = page.viewportSize()?.width ?? 0
  for (const nome of ['Opções da linha', 'Opções']) {
    await page.keyboard.press('Escape')
    await menu.getByRole('button', { name: nome, exact: true }).click()
    const c = await caixa(page.getByRole('menu', { name: nome }))
    expect(c.x, nome).toBeGreaterThanOrEqual(margem)
    expect(c.x + c.width, nome).toBeLessThanOrEqual(largura - margem)
  }
  await page.keyboard.press('Escape')
  await menu.getByRole('button', { name: 'Opções da linha' }).click()
  await expect(aberto).toBeVisible()
  await capturar('menu')
})
