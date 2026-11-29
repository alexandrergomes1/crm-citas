# Revisão de código · agenda

> Relatório literal do Revisor de código, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## ADR 0006 e ADR 0021 · 1ª rodada · 28/11/2026

Papel: Revisor de código · Norma: guia de revisão de código do Google

**Revisão dos ADRs 0006 e 0021, portão 7b da Agenda, passo (c), E16·1**

Li `AGENTS.md`, `ARCHITECTURE.md`, `docs/guias/processo-sdd.md`, a spec, o `plan.md`, os ADRs 0020, 0006 e 0021, o código citado em `src/server/portas/`, `src/domain/acesso/`, `src/server/sessao/acoes.ts`, `src/app/routes/`, `src/app/ui/` e `src/app/i18n/`, e `node_modules`. Nada foi editado.

**Resumo:** 3 Bloqueia (D3 com D5, D12, D18), 8 Libera com ressalvas, 7 Libera. O ADR 0021 sai com ressalvas. Os três bloqueios e todas as ressalvas voltam ao Arquiteto de software.

### ADR 0006 (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md`)

**D1 (L34) · Libera com ressalvas**
- Conferido: `pt.ts` define o tipo `Textos`, e `es.ts:4` e `en.ts` são tipados por ele, então falta de chave quebra a checagem de tipos. `formatar.ts:24` usa `Intl.PluralRules`.
- Ressalva: a D1 diz que a Agenda "só acrescenta o bloco `agenda`". O `plan.md:350-353` acrescenta também o bloco `navegacao`. É preciso alinhar o texto da D1 com o plano.

**D2 (L35) · Libera**
- É regra pura e testável.
- `Intl.DateTimeFormat` com `timeZone` já é usado em `src/app/ui/campos.tsx:213-214`.
- Os casos de teste do `plan.md:270-275` são válidos: na América/Sao_Paulo, a meia-noite de 04/11/2018 não existe. Não usar `Temporal` é a escolha mais segura.

**D3 (L36), junto com D5 (L38) · Bloqueia**
- A spec pede que a consulta traga só as colunas à vista:
  - RN-08 (`spec.md:170`): "traz só o dia e as colunas à vista";
  - RF-03 e RF-04 (`spec.md:143-144`): "à vista" é o N do "Equipe N de M";
  - `DESIGN.md:187` avisa: "Escolha menos pessoas em Equipe", ou seja, escolher menos pessoas tem de diminuir a leitura.
- O plano não deixa isso acontecer:
  - a entrada da ação é só `{ dia }` (`plan.md:281-282`);
  - a D5 guarda a escolha só no navegador, "sem ida ao banco";
  - o primeiro carregamento da página roda no servidor, que não lê o armazenamento local do navegador.
- Resultado: o servidor lê todas as colunas que a pessoa pode ver, e o teto de 500 não muda com a escolha. O código sairia diferente da spec e do `DESIGN.md`.
- Correção: decidir como as colunas escondidas chegam ao servidor (por exemplo, uma lista de uuid no corpo, com limite) e como fica o primeiro carregamento. Outra saída é o Analista ajustar a RN-08.
- O resto da D3 confere: 2 idas, 1 leitura mais 1 gravação, `limit 501`, e `max_rows` 1000 em `supabase/config.jsonc:20`.
- Ressalva: o cliente conta só gravações (`src/data/cliente.ts`, `fetchContado`). A prova de "no máximo 2 leituras" precisa de um contador no teste (cliente com `fetch` falso, `OpcoesDoCliente.fetch`), e isso não está escrito.

**D4 (L37) · Libera**
- É simples. O custo (outro `id`, possível conflito) está declarado.

**D6 (L39) · Libera**
- 4 chaves × 2 papéis dão as 8 linhas.
- `MODULOS` (`chaves.ts:22`) e `MATRIZ_PADRAO` (`matriz.ts:21`) estão vazios e prontos para receber as linhas.
- `alcanceNaMatriz` já falha fechada.

**D7 (L40) · Libera**
- As duas camadas estão bem definidas, e a prova (CA-13) está nos testes `ler-dia.test.ts` e pgTAP 140.

**D8 (L41) · Libera com ressalvas**
- É compatível com a D5 do ADR 0020: o teste `executar.test.ts:247-260` olha o contexto do trabalho, e `ehColuna` lê o papel das colegas vindo do dado, não do contexto.
- Ressalva 1: "é coluna" fica escrito duas vezes, `ehColuna` no código e uma condição no banco, sem teste que compare as duas. Pedir um caso no pgTAP 130 ou na integração com o mesmo conjunto de entradas.
- Ressalva 2: falta no `plan.md:284` um teste dizendo que cada coluna da resposta traz só `{ id, nome }`, ou seja, que o papel das colegas não sai do servidor.

**D9 (L42) · Libera**
- Conferido em `catalogo.ts:38-42`: GET é recusado no modo `estudio`, e POST com `grava: false` é aceito.

**D10 (L43) · Libera com ressalvas**
- É pequeno e o `orgId` é só identificador.
- `__root.tsx` relê a sessão a cada navegação, então o valor não fica velho.
- Ressalva 1: `comEstudio` (`acoes.ts:142`) passa a ser só `orgId !== null`. Derivar um do outro no trabalho e testar, para os dois campos não divergirem.
- Ressalva 2: `acoes.test.ts:350` confere a lista exata de chaves da resposta. Já está na lista de arquivos do plano; só registro para quem constrói.

**D11 (L44) · Libera com ressalvas**
- Dá para fazer em `executar.ts:173-200`: chamar `alcanceDaSessao` para cada chave do módulo.
- Ressalva 1: o ADR não diz o formato. Sugestão: `Readonly<Partial<Record<Chave, Alcance>>>`, só com as chaves do módulo.
- Ressalva 2: falta um teste dizendo que, se a fonte falhar numa chave que não é a da ação, só essa chave fica sem alcance; a ação não é recusada inteira.
- Ressalva 3: com `alcances`, a tela teria de deduzir sozinha qual é a coluna da pessoa (ela não recebe o `usuarioId`). Isso é regra de negócio dentro de `src/app` (`ARCHITECTURE.md` §3). Recomendo que `agenda.dia.ler` devolva por coluna um `podeGravar` calculado por `podeGravarNa` no servidor. Na v1 funciona sem isso, porque a profissional só vê a própria coluna; no item 6a, não.

**D12 (L45) · Bloqueia**
- Conferido que existem `MenuAcoes` (`camadas.tsx:25`), `Folha` (`camadas.tsx:271`) e `CampoSelecao` (`campos.tsx:179`).
- O bloqueio: `DESIGN.md:95` manda usar na Agenda os ícones `menu`, `list-ordered`, `calendar-range` e `check`. Nenhum deles está no mapa de `src/app/ui/icone.tsx`. Já o `plan.md:431` só deixa mexer em `icone.tsx` para trocar um comentário.
- Correção: abrir no §10 do plano a entrada desses 4 ícones.
- Ressalva: `CampoSelecao` é um `<select>` do navegador e não aceita opção de 44 px com `check` (§7b). Na prática vai ser peça nova; melhor dizer isso já, em vez de "salvo pedido da ficha".

**D13 (L46) · Libera**
- `e2e/preparo-global.ts:51-58` já cria estúdios e membros; é só acrescentar as contas e os nomes.

**D14 (L47) · Libera**
- No que cabe ao código: é coerente e não dá privilégio a mais.
- A forma final da coluna é do Engenheiro de dados.

**D15 (L48) · Libera com ressalvas**
- `app.conferir_fuso` (`20261128002040_estudios.sql:20-34`) aceita qualquer nome de `pg_timezone_names`. Em datas antigas os fusos tinham deslocamentos que não são múltiplos de 15 min (a hora local de antes da padronização).
- Pedir duas coisas:
  - limite de ano no esquema de `dia`;
  - um teste que percorra `Intl.supportedValuesOf('timeZone')` nesse período, em vez de só os fusos usados.
- Isso fecha o item "não verificado" da L83.

**D16 (L49) · Libera**
- `redirect` existe em `@tanstack/react-router` 1.170.46 (`dist/esm/index.d.ts:22`) e já é usado em `beforeLoad` no próprio projeto (`src/app/routes/_app.tsx:10-11`).
- O item "não verificado" da L86 pode sair.

**D17 (L58) · Libera com ressalvas**
- É regra pura e testável.
- `page.clock.setFixedTime` existe no Playwright 1.65.1 (`playwright-core/types/types.d.ts`).
- Ressalva: o salto de rolagem quando a tela alarga a faixa depois de montar continua sem prova. Pedir um caso no e2e.

**D18 (L64 e Consequências L76) · Bloqueia**
- A D18 diz que "a tela aberta entrega as opções por um contexto", e a L76 diz que "toda tela nova [...] entrega as próprias opções à folha 'Adicionar'".
- Isso contradiz a E70·2·A: o botão do meio cria na agenda em qualquer tela, e o "+ Adicionar" do topo é que cria o item da tela (`spec.md:108-109`, `DESIGN.md:68`).
- A forma mais simples e fiel: a folha tem opções fixas, que moram no layout, e a Agenda só recebe o pedido "abrir bloqueio". Sem contexto por tela.
- O resto confere: `Agendar` e `BarraBaixo` (`estrutura.tsx:16`, `:167`), `calendar-plus` (`icone.tsx:81`), `--d-agendar` (`tokens.css:106`) e `--id` (`tokens.css:17`).
- Também: o cabeçalho do ADR (L7-9) não cita a E70, e a spec e o plano já estão "Em dia com: E70".

### ADR 0021 (`docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`), parte da matriz · Libera com ressalvas

- Confere:
  - a linha em L26 bate com `spec.md:80` e `plan.md:70`;
  - a linha substituída é mesmo `0020…md:45`;
  - as outras chaves `agenda.*` não mudam.
- Ressalva: L48-49 e L54 dizem que não foi perguntado ao dono se a regra vale para `agendamento.ver`. Ele já respondeu na E64·A (`spec.md:71-72`, `:249-250`, `:299`). Resposta registrada não volta como pergunta (`AGENTS.md` §5). Citar a E64·A e deixar a linha `agendamento.*` para a spec do Agendamento.
- Recomendação: o teste `matriz.test.ts` traz um caso explícito `profissional × agenda.ver → proprios`, citando a resposta do dono.

### Revisão de novo
Depois de o Arquiteto corrigir D3/D5, D12 e D18, eu confiro esses pontos outra vez (`processo-sdd.md` §2).

Não verificado:
- Não rodei nenhum teste, typecheck nem lint, porque não há código novo; só li.
- O `max_rows` do banco remoto: só li o local.
- O comportamento do `Intl` do Node e do Chromium na meia-noite que não existe e no dia de 25 h.
- O `Temporal` no Cloudflare Workers.
- O gatilho de registro recusar gravação sem `x-acao`: li só o comentário em `20261128013147_registro_funcoes.sql:19-24`.
- O desempenho de `app.pode(...)` nas políticas.
- A forma final do banco (ADR 0007, do Engenheiro de dados).
- Que nenhum fuso moderno tenha deslocamento fora do múltiplo de 15 min.
- O ponto de segurança da D10/D11 fica com o Engenheiro de segurança e o Auditor de risco.

## ADR 0006 e ADR 0021 · 2ª rodada · 28/11/2026

Papel: Revisor de código · Norma: guia de revisão de código do Google

**Revisão dos ADRs 0006 e 0021, portão 7b da Agenda, passo (c), 2ª rodada, E16·1**

Li os ADRs 0006 e 0021 e o `plan.md` no commit `484a2e2` (juntado em `02c9f05`). Conferi as APIs citadas no código e em `node_modules`. Nada foi editado.

**Resumo:** os 3 Bloqueia da 1ª rodada (D3 com D5, D12, D18) estão resolvidos. Todas as decisões, D1 a D19, saem Libera; não sobra Bloqueia nem ressalva. Ficam só duas notas para quem constrói (D11 e D15).

## ADR 0006 (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md`)

**D1 (L48) · Libera**
- A ressalva foi atendida: o ADR agora cita os dois blocos, `agenda` e `navegacao`, como o `plan.md` §5.6.

**D2 (L49) · Libera**
- Sem mudança.

**D3 (L50) · Libera (era Bloqueia)**
- A entrada agora é `{ dia?, escondidas }`, com no máximo 200 uuid, sem repetir (`plan.md:338`). Só os bloqueios das colunas à vista são lidos (`plan.md:339`). Isso cumpre a RN-08, a RF-03 e a RF-04, e o aviso "Escolha menos pessoas em Equipe" do `DESIGN.md` §7b passa a funcionar.
- `order by inicio, id` deixa o corte do teto sempre igual.
- A busca por sobreposição tem um piso de 25 h, que o `check` de duração da D19·5 garante.
- A contagem de idas tem caminho real: `criarCliente({ ..., fetch })` aceita a opção `fetch` "só para teste" (`src/data/cliente.ts`, `OpcoesDoCliente`), com um contador nos pedidos a `/rest/v1/` (`plan.md:341`).
- Há caso de teste para 201 itens e para uuid inválido.

**D5 (L52) · Libera (era Bloqueia)**
- Tudo o que a D5 usa existe na versão instalada:
  - `ssr` (`boolean | 'data-only'`), `loaderDeps`, `pendingComponent` e `pendingMs` em `router-core` 1.171.39 (`route.d.ts:252`, `:254`, `:313`, `:328`; `router.d.ts:42`);
  - `router.invalidate` (`router.d.ts:766`);
  - o exemplo `05-ssr-false-browser-loader.tsx` em `@tanstack/react-start` 1.169.7, que lê `localStorage` num `loader` com `ssr: false`;
  - a seção "Selective SSR" do `start-core/deployment/SKILL.md`: com `ssr: false`, `beforeLoad` e `loader` não rodam no servidor.
- `Carregando` existe (`estados.tsx:97`).
- `loaderDeps` só com `dia`, mais `invalidate()` ao mudar a escolha, é coerente: o `loader` lê de novo o que está guardado.

**D4, D6, D7, D9, D13, D14, D16, D17 · Libera**
- As ressalvas foram atendidas, ou não havia nenhuma.
- D10 está em item próprio, logo abaixo.
- D16: o "não verificado" saiu.
- D17: há prova no e2e de que a rolagem não salta.

**D8 (L55) · Libera**
- Há prova de que os dois lados dizem o mesmo: `tests/integracao/agenda.test.ts` passa o mesmo conjunto de membros por `ehColuna` e pela gravação no banco.
- `ler-dia.test.ts` confere a forma exata da resposta: cada coluna com `{ id, nome, pode }` e nenhum `criado_por`.

**D10 (L57) · Libera**
- `comEstudio` passa a ser derivado de `orgId`, com teste.
- `semCache` está conferido em `src/app/start.ts:7` e `src/server/http/middleware.ts:21`.

**D11 (L58) · Libera**
- O formato está definido: `Readonly<Partial<Record<Chave, Alcance>>>`.
- Cada chave passa pela rotina protegida `alcanceDaSessao` (`executar.ts:44`). Se a fonte falhar numa chave, só ela fica ausente, e há teste disso.
- `alcances` serve só para a tela; quem autoriza é `ctx.alcance`, e há teste da R4.
- A tela recebe `pode` por coluna, calculado no servidor, então a regra não vai para `src/app`.
- Nota para quem constrói: `podeGravarNa` vai receber `ctx.alcances[chave]`, que pode vir `undefined`. A assinatura tem de aceitar `undefined` e devolver `false`, com um caso no `acesso.test.ts`.

**D12 (L59) · Libera (era Bloqueia)**
- Os ícones `Menu`, `ListOrdered`, `CalendarRange` e `Check` existem no `lucide-react` 1.79.0 (`dist/lucide-react.d.ts`).
- O §10 do plano agora deixa mexer em `icone.tsx` para esses 4 ícones (`plan.md:514`) e inclui `lista-horarios.tsx` e `.css` (`plan.md:511`), conforme o `DESIGN.md` §7b·14 (`DESIGN.md:170`).
- O ADR registra que a ficha não é fonte para construir.

**D15 (L62) · Libera**
- A janela de datas vai de 2000-01-01 a 2099-12-31.
- `Intl.supportedValuesOf('timeZone')` existe no TypeScript com `lib` ES2022 (`lib.es2022.intl.d.ts:142`) e no Node v22.23.5, que lista 418 fusos.
- Nota para quem constrói: o teste dos fusos faz cerca de 418 × 100 anos × 24 consultas. Criar um único `Intl.DateTimeFormat` por fuso, em vez de um a cada consulta, para o tempo na CI não crescer.

**D18 (L78) · Libera (era Bloqueia)**
- Segue a E70·2·A: as opções são fixas, numa constante do layout, e nenhuma tela entrega opções. As Consequências (L106-110) também foram alinhadas.
- `useMatch` com `shouldThrow` existe (`react-router` 1.170.46, `useMatch.d.ts:9`).
- Fica simples: um único valor no estado do `_app.tsx`, nada na URL.

**D19 (L84) · Libera**
- Vale no que toca o código. A forma das migrations é do Engenheiro de dados.
- `app.estudio_da_sessao()` existe (`20261128002043_trava_por_estudio.sql:5`).
- `src/data/erros.ts:30` traduz `23P01` como `conflito`. `23514` e `23503` não aparecem lá, o que bate com o `erro_interno` que o ADR declara.

## ADR 0021 (`docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`), parte da matriz · Libera

- A ressalva foi atendida: o ADR cita a E64·A (L28-30, L67-68).
- O teste `matriz.test.ts` passa a ter o caso explícito `profissional × agenda.ver → proprios` (L62-64).
- A linha da matriz continua batendo com `spec.md` §3 e `plan.md` §2.1.

Não verificado:
- Não rodei nenhum teste, typecheck nem lint, porque não há código novo; só li.
- O que o servidor desenha numa rota com `ssr: false` antes do `loader` (o `pendingComponent` ou nada): não rodei; o e2e de carregando vai provar.
- O caminho exato de `useMatch({ from: '/_app/agenda' })` com a árvore de rotas que ainda vai ser gerada.
- O tempo do teste dos fusos da D15 na CI, e se o tzdata do Postgres da imagem do Supabase dá o mesmo resultado que o `Intl` do Node.
- O plano de consulta com o piso de 25 h (`explain`), `btree_gist` no schema `extensions` do banco local e a forma final das migrations (ADR 0007, do Engenheiro de dados).
- O `max_rows` do banco remoto.
- Que a chave do servidor feche mesmo a API direta (ADR 0018 · D16).
- O lado de segurança de D10 e D11 fica com o Engenheiro de segurança e o Auditor de risco.

## ADR 0006 · D15 e D20 · 3ª rodada · 28/11/2026

Papel: Revisor de código · Norma: guia de revisão de código do Google

**Revisão da D15 e da D20 do ADR 0006, portão 7b da Agenda, passo (c), 3ª rodada, E16·1**

Li a resposta do dono (`resposta-e71-e73.md` na scratchpad), o commit `134f2e4`, o ADR 0006 (D15 na L80, D20 na L102), a spec (RN-03, RN-09, RN-10, RF-15, RF-23, CA-15, CA-17), o `plan.md` (L350, L358-361, L371-372) e o `tasks.md` (T8, T16, T22b). Rodei só um `node -e` de leitura na scratchpad. Nada foi editado.

**Resumo:** D15 e D20 saem "Libera com ressalvas". Nenhuma ressalva impede a construção nem pede nova revisão minha; todas voltam ao Arquiteto. O "Aceito" não depende do código, mas a leitura "1ª passagem" ainda espera a confirmação do dono (Gerente de projeto).

### Intl do Node v22.23.5 nos casos citados: todos conferem

| Fuso, dia | Instante UTC → hora local |
|---|---|
| `Europe/Lisbon`, 25/10/2026 | `00:00Z` → 01:00 +01:00 (1ª passagem); `00:45Z` → 01:45 +01:00; `01:00Z` → 01:00 +00:00 e `01:45Z` → 01:45 +00:00 (2ª passagem); `02:00Z` → 02:00 +00:00 |
| `Europe/Lisbon`, 29/03/2026 (dia de 23 h) | `00:45Z` → 00:45; `01:00Z` → 02:00 +01:00 (a hora 01:xx não existe) |
| `America/New_York`, 01/11/2026 | `05:00Z` → 01:00 −04:00 (1ª passagem); `06:00Z` → 01:00 −05:00 (2ª); `07:00Z` → 02:00 |

- `new Date("2026-10-25T01:00:00+01:00")` dá `00:00Z`, e `"…+00:00"` dá `01:00Z`. Os dois casos do `bloqueios.test.ts` (aceito e recusado) estão certos.
- `fimSugerido` com Início 01:15 (`00:15Z`): 1 h depois cai em `01:15Z`, que é 2ª passagem. O primeiro horário oferecido depois disso é `02:00Z`, ou seja, Fim 02:00. Confere com a D15.
- Contagem: 92, 96 e 96 entradas nos dias de 23, 24 e 25 h (uma por quarto de hora local), mais a borda final. Confere.
- Caso a mais que encontrei: em `America/Santiago`, em 04/04/2026, a hora repetida é a última do dia (23:00 a 23:59 duas vezes; `03:00Z` → 23:00 −04:00, `04:00Z` → 00:00 do dia 05).

### D15 (L80) · Libera com ressalvas

- **Cumpre a RN-09:**
  - cada hora aparece uma vez só na lista;
  - vale a 1ª passagem (horário de verão);
  - não há rótulo de "2ª vez";
  - o servidor recusa o que estiver fora da lista. Conferir contra a lista calculada no servidor (`horariosDoDia(dia, ctx.fuso)`) é simples e é validação no servidor (ASVS V5.1.3).
- **Ressalva 1 (ordem no `bloqueios.ts`, `plan.md:371`):** o plano faz a checagem do "instante oferecido" antes de ir ao banco. Mas a exceção ("aceito só se for igual ao valor já gravado na mesma linha") precisa da linha antiga, que só vem na leitura. Escrever a ordem:
  - ao criar, recusa antes do banco;
  - ao alterar, o passo, a janela e o dia são conferidos antes do banco; um instante fora da lista só é aceito depois da leitura, se for igual ao gravado.

  Continua 1 leitura e 1 gravação.
- **Ressalva 2 (teste):** acrescentar o caso Santiago 04/04/2026 em `horarios.test.ts`, porque ali a 2ª passagem é a última hora e encosta na borda de 24:00:
  - 23:45 é o instante da 1ª passagem (`02:45Z`);
  - nenhuma entrada entre `03:00Z` e `03:45Z`;
  - `fimSugerido(23:45)` dá 24:00 (`04:00Z`).
- **Ressalva 3:** um bloqueio antigo cujo campo que não muda, depois de uma troca de fuso, caia fora do dia do estúdio continua sendo recusado pelo RN-03 em `bloqueio.ts`. Isso é correto; basta escrever na D15 que a exceção vale só para o "instante oferecido", e não para "mesmo dia" nem para o passo.

### D20 (L102) · Libera com ressalvas

- **Cumpre a RF-23 ao pé da letra** (`spec.md:160`): depois das 23:45, Início 23:45 e Fim 24:00, na mesma Data; em outro dia, 08:00.
- 23:45 a 24:00 cumpre a RN-03 (mínimo de 5 min, mesmo dia) e a RN-10, porque `fimSugerido` para no fim do dia.
- É função pura com casos já listados (`plan.md:361`).
- **Ressalva 1:** fixar no teste o que acontece quando agora cai exatamente num quarto de hora. 10:00:00 dá 10:15, já que "depois de agora" é estrito pela RF-23; 10:00:30 também dá 10:15.
- **Ressalva 2:** na Santiago de 04/04/2026, agora às 23:50 da 2ª passagem (`03:50Z`) dá Início 23:45 da 1ª passagem (`02:45Z`), mais de 1 h no passado, e Fim 24:00. Isso cumpre a regra; é só pôr o caso no teste.

### O que impede o "Aceito"
Nada de código. A leitura "1ª passagem" da E71·4·B está registrada como "a confirmar com o dono" (`spec.md:175`, `plan.md:205`). Se ele disser outra coisa, a D15 muda. Essa pendência é do Gerente de projeto com o dono, não minha.

Não verificado:
- Não rodei teste, typecheck nem lint, porque não há código.
- O `Intl` do Chromium do e2e e o tzdata do Postgres da imagem do Supabase: conferi só o Node v22.23.5.
- A contagem 92/96/96 foi feita à mão, sem rodar `horariosDoDia`.
- O tempo do teste de todos os fusos na CI.
- O rótulo da coluna das horas da grade na 2ª passagem, que espera o Designer e a confirmação do dono.

## Revisor de código · ADR 0006 pela E74 · 4ª rodada · 28/11/2026 · commit `b7d69a9`

Papel: Revisor de código · Norma: guia de revisão de código do Google

**Revisão das decisões de tempo do ADR 0006 pela E74, portão 7b da Agenda, passo (c), 4ª rodada, E16·1**

Li a resposta do dono (`resposta-e74-e75.md` na scratchpad), o commit `b7d69a9` (ADR 0006: D2 na L80, D3 na L81, D15 na L93, D17 na L103, D20 na L115, D19 na L121), a spec com a E74 (`98de424`: RN-01, RN-09, RN-10, CA-01) e o `plan.md` (§3.1, §5.2). Rodei só um `node -e` de leitura na scratchpad. Nada foi editado.

**Resumo:** as decisões cumprem a E74 e a spec (RN-01, RN-09, RN-10): hora de parede fixa, sem conversão para UTC na regra; todo dia com 24 h e 96 horários; Fim = Início + 1 h, parando às 24:00. `hojeEAgoraNoFuso` está certo no Node 22. Não há Bloqueia. D2, D3 e D15 saem com ressalvas pequenas; D17, D19 e D20 saem Libera. As ressalvas voltam ao Arquiteto, e a do plano também ao Analista.

## Prova de `hojeEAgoraNoFuso` (Node v22.23.5)

Montei a função com `Intl.DateTimeFormat` + `formatToParts` e `hourCycle: 'h23'`. Resultado:

| Instante | Fuso | Hora de parede |
|---|---|---|
| `2026-03-29T01:30:00Z` | Europe/Lisbon | 29/03 às 02:30 (caso do plano, confere) |
| `2026-11-28T23:30:00Z` | America/Sao_Paulo | 28/11 às 20:30 (caso do plano, confere) |
| `2026-10-25T00:30:00Z` e `01:30:00Z` | Europe/Lisbon | os dois dão 25/10 às 01:30 (o custo aceito pelo dono, escrito na D2) |
| `2026-11-28T23:00:00Z` | Europe/Madrid | 29/11 às 00:00 |
| `2026-11-28T18:15:00Z` | Asia/Kathmandu | 29/11 às 00:00 |

Nesses casos, a meia-noite sai "00" e não "24", e o dia vira certo.

## Veredito por decisão

**D2 (L80) · Libera com ressalvas**
- Cumpre a RN-01. O único lugar que usa `Intl` está bem isolado e é testável.
- Ressalva 1: fixar `hourCycle: 'h23'` em `hojeEAgoraNoFuso`. Com `hour12: false`, alguns motores devolvem "24" à meia-noite; o Node 22 não, mas a regra não deve depender disso.
- Ressalva 2: a "aritmética de data pura" não pode usar o `Date` local. Provei que `new Date("2026-10-25T01:00")` é lido no fuso da máquina:
  - sem TZ, dá `01:00Z`;
  - com `TZ=America/New_York`, dá `05:00Z`;
  - e `2026-03-08T02:30` (hora que não existe em Nova Iorque) vira `07:30Z`.

  O Workers roda em UTC e esconderia o erro. Escrever na D2: em `src/domain/agenda`, data e hora só por inteiros ou por texto (ou `Date.UTC` com os métodos `getUTC*`), nunca `new Date('AAAA-MM-DDTHH:MM')` nem métodos locais como `getHours`. A prova pode ser um teste que procure esses padrões nos arquivos, no molde do `molde.test.ts`.

**D3 (L81) · Libera com ressalvas**
- Sobreposição com piso `inicio >= inicioDoDia` em hora de parede: certo e simples.
- Ressalva 1: o PostgREST devolve `timestamp` como `2026-10-25T01:00:00`, com segundos, e `HoraLocal` é `AAAA-MM-DDTHH:MM`. A conversão de ida e volta fica em `src/data/agenda/bloqueios.ts`. Pedir um caso na integração: gravado como `01:00` e lido igual.
- Ressalva 2: pôr no teste que um bloqueio de 23:45 a 24:00 (fim no dia seguinte às 00:00) **não** aparece no dia seguinte. A condição estrita `fim > inicioDoDia` já garante isso.

**D15 (L93) · Libera com ressalvas**
- Cumpre a RN-09: 96 horários, iguais em todo dia, cada hora uma vez.
- Recusar hora com deslocamento ou `Z` é essencial, e não só uma questão de forma: o Postgres ignora calado o deslocamento quando grava num `timestamp` sem fuso. O caso do `bloqueios.test.ts` (`…T01:00+01:00` → `entrada_invalida`) cobre isso.
- A ordem em `bloqueios.ts` ficou simples: sem exceção, tudo é conferido antes do banco.
- Ressalva: a janela "de 2000-01-01 a 2099-12-31" também para "as horas" recusaria o Fim às 24:00 de 31/12/2099, que é enviado como `2100-01-01T00:00`. Escrever que a janela vale para `dia` e para Início, e que o Fim pode ser o dia seguinte às 00:00. Pôr o caso no teste.

**D17 (L103) · Libera**
- O "agora" passa por `hojeEAgoraNoFuso` e nunca pelo fuso do navegador.
- O salto de 1 h da linha do agora no dia de troca segue a regra do dono.

**D19·0, ·4, ·5, ·6, ·7 (L121) · Libera**
- Valem no que toca o código; a forma das migrations é do Engenheiro de dados.
- ·0: `timestamp without time zone` é a forma direta da E74.
- ·4: em `timestamp`, `extract(epoch …)` é o tempo nominal e não depende do `TimeZone` da conexão (documentação do Postgres). A prova em dois `TimeZone` pelo pgTAP é boa.
- ·5: `date_trunc('day', timestamp)` serve dentro de um `check` e permite o fim às 24:00 do mesmo dia.
- ·7: `tsrange` com `btree_gist` é a forma certa para o `uuid` com `=`.

**D20 (L115) · Libera**
- Cumpre a RF-23 e a RN-10.
- A regra estrita fica clara: 10:00:00 e 10:00:30 dão 10:15; depois das 23:45, Início 23:45 e Fim 24:00.
- É função pura sobre a hora de parede.

## Fora das decisões
- `plan.md:216-217` ainda diz "RN-01, RN-09, RN-10 e CA-01 ainda citam 23 h e 25 h". A spec já foi corrigida no `98de424`. É preciso tirar essa nota velha (Arquiteto).

Não verificado:
- Não rodei teste, typecheck nem lint, porque não há código.
- O `Intl` do Chromium do e2e e o do Cloudflare Workers em `hojeEAgoraNoFuso`: conferi só o Node v22.23.5.
- O formato exato de `timestamp` que o PostgREST da imagem local devolve: tirei da documentação, não rodei.
- O comportamento real do `check` e do `exclude` no banco local, e `btree_gist` no schema `extensions` (Engenheiro de dados, ADR 0007).
- O plano de consulta com o piso (`explain`).

## Revisor de código · T24, 1ª parte (domínio, dados, servidor) · 1ª rodada · 29/11/2026 · commit `92d5c06`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 1ª parte

**Veredito: Bloqueia.** Há dois pontos em que o código foi feito diferente do que está escrito (pedido do dono de 28/11). Os dois são pequenos de corrigir. O resto passa sem ressalva.

**O que revisei** (pasta principal, commit `92d5c06`, só leitura):
- `src/domain/acesso/{chaves,matriz}.ts` e `src/domain/agenda/*`;
- `src/data/agenda/*` e `src/server/agenda/*`;
- `src/server/portas/{tipos,executar,acao}.ts`, `molde.test.ts` e `src/server/sessao/acoes.ts`;
- os testes de unidade e `tests/integracao/agenda.test.ts`.

**Comparei com:** a spec (Em dia com E74), o `plan.md` §2, §5.1 a §5.5 e §10, o ADR 0006, o ADR 0007 (D8, D9) e o ADR 0021.

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso (`--max-warnings 0`).
- `pnpm test`: 25 arquivos, 822 testes, todos verdes.

### Bloqueia

**B1 · `src/domain/agenda/` diferente do `plan.md` §5.2, da T7 e do ADR 0006 · D2 · volta ao Engenheiro de software; o texto, ao Arquiteto**
1. **Função com outro nome e outra forma.** O plano (`plan.md:364`, `:370`, `:372`) e o ADR 0006 · D2 pedem uma função só, `hojeEAgoraNoFuso(fuso, instanteAtual)`. O código traz duas, `agoraNoFuso(agora, fuso)` e `hojeNoFuso(agora, fuso)` (`dia.ts:57-65`), com os parâmetros na ordem inversa.
2. **Tipo com outra forma.** O plano (`plan.md:363`) põe em `tipos.ts` um `HoraLocal` em texto `AAAA-MM-DDTHH:MM`. O código usa em `tipos.ts` um `MomentoLocal` numérico (`tipos.ts:10`), e o `HoraLocal` texto ficou em `src/data/agenda/bloqueios.ts:19`.
3. **Falta um teste exigido.** O plano manda escrever `sem-data-local.test.ts` (`plan.md:376-378`, `:563`), que é a prova da D2: o domínio não usa datas no fuso da máquina. O arquivo não existe. E, como foi descrito, ele falharia no código atual: `dia.ts:85`, `:101` e `:155` usam `new Date(`. Esses usos são seguros (só `Date.UTC` e métodos `getUTC*`), mas a regra escrita e o código não batem.

Caminhos para resolver:
- O Arquiteto pode ajustar o ADR 0006 · D2 e o `plan.md` §5.2 para o que foi construído, que é sólido e está testado. O teste então proíbe os métodos que usam o fuso da máquina (`getHours`, `getDate`, `getMonth`, `getFullYear`, `getDay`, `getMinutes`, os `set…` deles, `toLocale…`, `Date.parse` e `new Date` com texto) e permite `new Date(número)` com `getUTC*`.
- Ou o Engenheiro alinha o código ao texto.

Nos dois caminhos, o `sem-data-local.test.ts` tem de existir.

**B2 · Leitura do dia sem o filtro `org_id` escrito no ADR 0007 · D9 · volta ao Engenheiro de software (ou ao Engenheiro de dados, se for ele a mudar a D9)**
- O ADR 0007 · D9 diz que a leitura do dia filtra por `org_id`, `profissional_id in (...)` e o intervalo do dia.
- O código não filtra por `org_id`: nem `lerBloqueiosDoDia` (`src/data/agenda/bloqueios.ts:128-136`), nem `lerParaAlterar` (`:150-156`), nem `lerBloqueio` (`:163`).
- O comentário em `:10` diz "nunca filtra por `org_id` vindo de fora". Só que o `ctx.orgId` não vem de fora: vem da sessão (porta 2), e `colunas.ts:38` filtra por ele.
- Hoje a trava por estúdio (RLS) faz o mesmo papel, então não há vazamento. Mesmo assim o código está diferente do escrito.
- Correção: passar `ctx.orgId` e acrescentar `.eq('org_id', orgId)` nas três leituras, como em `colunas.ts`; ou o Engenheiro de dados tira o `org_id` da D9 e diz que a trava basta.

### Libera

- **Acesso (`chaves.ts`, `matriz.ts`):** as 4 chaves `agenda.*` e as 8 linhas da matriz citam a resposta do dono ao lado. `matriz.test.ts:149-161` traz os casos explícitos do ADR 0021.
- **Contrato (D10, D11):**
  - `alcancesDoModulo` (`executar.ts:58-72`) usa a mesma rotina protegida da porta 3; a chave que falha fica de fora, e a ação segue pela sua própria chave. O comentário do tipo (`tipos.ts:28-33`) diz isso. `executar.test.ts` tem 5 casos novos.
  - `orgId` em `SessaoLida`, com `comEstudio` derivado dele (`acoes.ts:143-148`), e o teste de que os dois nunca divergem.
  - `__root.tsx` só mudou o `SEM_SESSAO`.
- **`acao.ts:7` e `molde.test.ts:103`:** são as duas linhas que o §10 permite mudar.
- **Domínio (no comportamento):**
  - todo dia com 24 h e 96 horários;
  - Fim = Início + 1 h, parando às 24:00;
  - `inicioPadrao` estrito, até 23:45 (D20);
  - `fimSugerido`, `estaNoPasso` e `validarBloqueio` (RN-03, RN-09);
  - conflito com intervalo `[início, fim)`, ignorando Cancelado, Ausência e o próprio bloqueio (RN-04);
  - `ehColuna`, `colunasVisiveis` e `podeGravarNa` só por alcance e `usuarioId`, com falha fechada;
  - `hourCycle: 'h23'` (`dia.ts:31`) e um formatador por fuso, reaproveitado.
- **Servidor:**
  - a hora tem de vir na forma exata `AAAA-MM-DDTHH:MM`; com `Z`, deslocamento ou segundos, a porta 4 recusa (`esquemas.ts:13`);
  - a janela vale para `dia` e Início, e o Fim pode ir até `2100-01-01T00:00` (`esquemas.ts:76-81`);
  - a ordem do `bloqueios.ts` é a da D15: permissão só por `ctx.alcance`, depois as horas antes do banco, depois 1 leitura e 1 gravação;
  - a lista de colunas a ler é montada no servidor e vai com `in.(...)`;
  - com M ≤ 1, `escondidas` é ignorada;
  - tetos de 200 colunas e 500 itens;
  - cada coluna sai só com `{ id, nome, pode }`, e nenhum item leva `criado_por`;
  - o motivo nunca vai em erro.
- **Dados:** a conversão de ida e volta fica só em `src/data/agenda/bloqueios.ts`, com texto e sem `Date`. O filtro `or` é montado só com uuid conferido e hora na forma fixa. Todas as respostas do banco passam por esquema `zod`.
- **Camadas:** `src/domain` não importa nada de fora; `src/data` importa só tipos do domínio. O lint está verde.
- **CA-04:** campo de estúdio dentro de `dados` é recusado; há teste do esquema, das portas reais e da integração.
- **CA-15:** hora fora do passo, com deslocamento, com `Z` ou com segundos dá `entrada_invalida` sem ir ao banco; há teste do domínio, do servidor e da integração.
- **CA-16:** nada de RF-16 a RF-20 nem de "Ocupado" foi construído (procurei no diff e no código).
- **Escopo (§10):** o código desta parte está dentro da lista, e `exemplo.ts` e `exemplo.test.ts` foram apagados. Os arquivos de tela do diff (`src/app/**`, `DESIGN.md`, `e2e/vitrine.spec.ts`, `tokens.css`, `tokens.test.ts`, `i18n.test.ts`) ficam para a 2ª parte.

Não verificado:
- `tests/integracao/agenda.test.ts` não rodou: tem `describe.skipIf(!bancoPronto)`, e não subi o banco local. Os casos CA-03, CA-04, CA-13, CA-15, RN-04, D8 e E74 contra o banco real ficaram sem prova.
- Não rodei `pnpm db:test` (pgTAP 110 a 160), `pnpm test:e2e` nem a CI.
- Migrations e testes do banco são do Engenheiro de dados e do Auditor de risco.
- Telas e o escopo de `src/app/**`: 2ª parte.
- O plano de consulta da leitura do dia (`explain`).

## Revisor de código · T24, 1ª parte · 2ª rodada · 29/11/2026 · commit `1b28ce8`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 1ª parte · 2ª rodada

**Veredito: Bloqueia, só por texto.** B1 e B2 estão resolvidos. O código do F1 está certo e testado, mas o F1 não está escrito em nenhum documento da Agenda. Pela regra do dono (o que se constrói diferente do que está escrito é Bloqueia), isso volta ao Arquiteto e ao Documentador. O código não muda.

**O que reli** (pasta principal, HEAD `1b28ce8`, só leitura): commits `068c74b`, `e708400`, `cc7a2e1`, `ea4559f`, `d999e3e` (B1) e `a85c84f` (B2 e F1).

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso (`--max-warnings 0`).
- `pnpm test`: 26 arquivos, 855 testes, todos verdes.

### B1 · Libera (era Bloqueia)
- **O texto agora bate com o código.** O ADR 0006 · D2 (L55-57, L90), o `plan.md` (L363, L376, L561) e a T7 (`tasks.md:34`, `:96`) citam os nomes construídos: `agoraNoFuso` e `hojeNoFuso` em `dia.ts`, `MomentoLocal` numérico em `tipos.ts`, e `HoraLocal` texto só em `src/data`. Não sobra `hojeEAgoraNoFuso` nos três arquivos.
- **O teste exigido existe:** `src/domain/agenda/sem-data-local.test.ts`.
  - Lê os `.ts` da pasta, sem os de teste, e confere que os 6 arquivos esperados entram.
  - Proíbe os métodos que usam o fuso da máquina (`get` e `set` de `FullYear`, `Month`, `Date`, `Day`, `Hours`, `Minutes`, `Seconds`, `Milliseconds`, `TimezoneOffset`, `Year`), `toLocale…`, `Date.parse` e `new Date` construído de texto.
  - Deixa passar `new Date(número)`, `Date.UTC` e os métodos `getUTC*`.
  - Tem casos que provam o próprio filtro: 26 linhas que ele tem de pegar e 8 que tem de deixar passar.
  - A busca antiga saiu de `dia.test.ts`, então não há prova repetida.
- Nota, sem bloquear: o filtro não pega `new Date(variavel)` quando a variável é texto, porque uma expressão regular não sabe o tipo. Quem cobre esse caso é o tipo `MomentoLocal = number` e o `typecheck`. Basta deixar isso dito num comentário do teste.

### B2 · Libera (era Bloqueia)
- As três leituras filtram agora pelo estúdio da sessão, `.eq('org_id', ...)` com `ctx.orgId`, como pede o ADR 0007 · D9:
  - `lerBloqueiosDoDia` e `lerParaAlterar`, no campo `orgId` do pedido;
  - `lerBloqueio(banco, orgId, id)`.
- O servidor passa `ctx.orgId` nas quatro chamadas (`ler-dia.ts` e `bloqueios.ts`).
- O comentário velho ("nunca filtra por `org_id` vindo de fora") foi corrigido.
- Há prova: `ler-dia.test.ts` e `bloqueios.test.ts` conferem `org_id=eq.<estúdio>` no pedido, e `tests/integracao/agenda.test.ts` acompanha.

### F1 · código Libera; texto Bloqueia
- **O código está certo:**
  - `codigoDaGravacao` (`src/data/agenda/bloqueios.ts`) só é usado em `lerIds`, ou seja, só nas três gravações de bloqueio.
  - `42501` vira `sem_permissao`: é o código da política que recusa (a pessoa deixou de ser coluna, ou a chave não deixa).
  - `23503` vira `conflito`: o vínculo com `membros` sumiu entre a conferência e a gravação.
  - Os outros erros seguem `codigoDoPostgrest`.
  - Há teste nos dois casos, com o motivo fora da mensagem de erro (CA-09). A integração confere que quem não é coluna recebe `sem_permissao`, nunca `erro_interno`.
- **Bloqueia, por texto: o F1 não está escrito em lugar nenhum da Agenda.**
  - Procurei "F1" e `42501` em `spec.md`, `plan.md`, `tasks.md`, `revisao-risco.md` e nos ADRs 0006 e 0007: nada.
  - O `plan.md:356-357` ainda diz "erro do banco por `codigoDoErro`", sem essa exceção.
  - O ADR 0006:146 diz que `23503` vira `erro_interno`. Isso fala de apagar membro, conta ou estúdio, um caminho que o F1 não toca. Mesmo assim, lido junto com o código, parece contradição.
- **Correção, só de texto:**
  - o Documentador grava o F1 do Auditor de risco em `revisao-risco.md`;
  - o Arquiteto escreve a exceção no `plan.md` §5.1 e §5.4 (ou num ADR): "nas gravações de bloqueio, `42501` → `sem_permissao` e `23503` → `conflito`";
  - o Arquiteto deixa claro no ADR 0006:146 que o `erro_interno` vale só para os apagamentos de membro, conta e estúdio.

Não verificado:
- `tests/integracao/agenda.test.ts` continua sem rodar (`describe.skipIf(!bancoPronto)`; não subi o banco local), e com ele o caso da integração do F1 e o filtro de `org_id` contra o banco real.
- Que o PostgREST da imagem local devolve mesmo `42501` quando a política recusa e `23503` quando a ligação falha: li no código e nos testes com banco falso, não contra o banco.
- Não rodei `pnpm db:test`, `pnpm test:e2e` nem a CI.
- As telas ficam para a 2ª parte.

## Revisor de código · T24, 1ª parte · conferência do texto do F1 · 29/11/2026 · commit `29d5076`

Veredito: **Libera.** O texto do F1 em `29d5076` bate com o código de `a85c84f`, então a T24, 1ª parte, fica sem nenhum Bloqueia.

Está escrito nos três lugares: ADR 0006 · D19·11 (`codigoDaGravacao`, `42501` → `sem_permissao`, `23503` → `conflito`, os outros por `codigoDoPostgrest`, com motivo e norma), `plan.md` §5.1 e §5.4, e as Consequências do ADR, que agora limitam o `erro_interno` do `23503` ao apagar membro, conta ou estúdio.

Não verificado: o relatório do Auditor ainda não está em `revisao-risco.md` (o Documentador grava no fim), e o `42501`/`23503` contra o banco real segue sem prova (integração não rodou).

## Revisor de código · T24, 2ª parte (telas) · 1ª rodada · 29/11/2026 · commit `d32c115`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas)

**Veredito: Bloqueia.** Há três pontos em que a tela foi construída diferente do que está escrito: B1, B2 e B3. Ficam também duas ressalvas, R1 e R2. O resto passa: as decisões D5, D16, D17, D18 e D20 estão cumpridas, e o escopo está dentro do §10.

**O que revisei** (pasta principal, commit `d32c115`, só leitura): `src/app/routes/{__root,_app,_app/index,_app/agenda}.tsx`, `src/app/navegacao.ts`, `src/app/paginas/adicionar.tsx`, `src/app/paginas/agenda/*`, as peças de `src/app/ui/*` que a Agenda usa, o i18n, `tokens.css` e os e2e da Agenda. Comparei com a spec (RF-08, RF-11, RF-13, RF-21, RF-23 a RF-25, RNF-04, CA-16), o `plan.md` §5.4 a §5.6 e §10, e o ADR 0006 (D4, D5, D12, D16 a D18, D20).

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso (`--max-warnings 0`).
- `pnpm test`: 26 arquivos, 888 testes, todos verdes.

### Bloqueia

**B1 · RF-23 e `plan.md` §5.6: o campo Profissional é decidido pela quantidade de colunas, não pelo alcance · volta ao Arquiteto (contrato) e depois ao Engenheiro de software**
- O que está escrito:
  - RF-23: o Profissional fica "vazio e obrigatório para quem tem alcance 'todos'; com 'próprios', a própria pessoa";
  - `plan.md` §5.6 (`bloqueio-painel.tsx`): "com `proprios`, profissional só a própria pessoa (campo só leitura)".
- O que foi construído:
  - `agenda.tsx:166` preenche o Profissional quando `gravaveis.length === 1`;
  - `bloqueio-painel.tsx:107-110` põe o campo só leitura, com o texto `soASuaAgenda`, quando `pessoas.length === 1`.
- O erro: numa empresa com uma coluna só, a dona ou a recepção (alcance "todos") abre "Bloquear horário" com a pessoa já escolhida, num campo travado que diz que aquela é a agenda dela.
- Causa: a tela só recebe os booleanos `pode`, então não sabe se o alcance é "todos" ou "próprios".
- Correção: `agenda.dia.ler` passa a dizer isso de forma explícita, por exemplo um campo `criarSoNaPropria`, calculado no servidor a partir de `ctx.alcances['agenda.criar'] === 'proprios'`. A tela decide por esse campo. É mudança de contrato, então pede uma linha no ADR 0006 · D11 e no `plan.md` §5.3. Acrescentar um caso no `agenda.test.tsx` e no CA-17.

**B2 · ADR 0006 · D4: o "Desfazer" recria com o que está no formulário, não com o bloqueio excluído · volta ao Engenheiro de software**
- `bloqueio-painel.tsx:156` guarda para o "Desfazer" os valores do formulário (`dados()`).
- Se a pessoa mexer em Início, Fim, Profissional ou Motivo e depois excluir, o "Desfazer" cria um bloqueio diferente do que foi apagado. A D4 diz "criar de novo com os mesmos dados".
- Correção: montar os dados guardados a partir de `abertura` (o bloqueio como foi lido), com teste.

**B3 · ADR 0006 · D12 e `plan.md` §5.6: o menu do horário vazio no computador é uma cópia local, e não o `MenuAcoes` · volta ao Arquiteto (escopo) e depois ao Engenheiro de software**
- O plano diz que o `MenuAcoes` estendido "serve a '+ Adicionar ▾', Opções e ao menu do horário vazio no computador".
- O código monta um menu próprio em `grade.tsx`: o `role="menu"`, a navegação por teclado (`tecladoMenu`), os itens (`botaoDaOpcao`) e o estilo `.agenda-vazio` em `agenda.css`.
- É a mesma dívida da D24 do ADR 0018 (copiar peça dentro da página), que a D12 manda evitar.
- O motivo provável: o `MenuAcoes` só abre pelo próprio botão, e aqui quem abre é o horário tocado.
- Correção, uma de duas:
  - estender o `MenuAcoes` para abrir por um gatilho de fora. Hoje o §10 só permite duas variantes em `camadas.tsx`, então o Arquiteto precisa abrir o escopo;
  - ou o Arquiteto reescreve a D12 e o §5.6 dizendo que esse menu é uma peça nova, e ela vai para `src/app/ui/` com teste e vitrine.

### Ressalvas (não bloqueiam)
- **R1 · regra em `src/app`:** `quartoLivre`, `proximoLivre` e `primeiroLivre` (`grade.tsx:41-58`) decidem o que é um horário livre. Isso é regra do domínio (`ARCHITECTURE.md` §3), e `quartoLivre` conta todo item como ocupado, enquanto o domínio diz que Cancelado e Ausência não ocupam (`ocupaOHorario`, RN-04). Hoje não muda nada, porque ainda não há agendamentos. Recomendo levar essas funções para `src/domain/agenda/grade.ts`, usando `ocupaOHorario`, antes da spec do Agendamento.
- **R2 · `tokens.css`:** os 9 tokens novos (`--r-cartao`, `--w-horas`, `--h-hora` e os outros) usam os valores do `DESIGN.md` §4 e §7b (canto 10, coluna das horas 56 e 44, 64 por hora, 160, 44, 24, 2, 36, 44). Mas os nomes não estão no `DESIGN.md`, e o §10 só permite `tokens.css` "se o `DESIGN.md` ganhar token novo". Aceito a leitura de que o `DESIGN.md` ganhou medidas novas; o Revisor de design confirma.

### Libera
- **D5:** `/agenda` tem `ssr: false`, `loaderDeps` só com `dia`, o `loader` lê `escondidas` do armazenamento local, `pendingComponent` com `pendingMs: 0`, e `router.invalidate()` quando a escolha do Equipe muda. A trava de sessão fica no `beforeLoad` do `_app`. Com `estudio_trocado`, a tela recarrega uma vez só, sem laço.
- **D16:** `/` redireciona para `/agenda` com `throw redirect` no `beforeLoad`. `inicio.tsx` e o teste dele saíram; `e2e/inicio.spec.ts` e `e2e/escolher-estudio.spec.ts` esperam `/agenda`.
- **D17:** o "agora" vem de `agoraNoFuso` com o fuso da resposta do servidor, relido na virada de cada minuto. A rolagem inicial e o "sem salto" quando a faixa se alarga estão em `grade.tsx`.
- **D18:**
  - as opções são fixas, `OPCOES_ADICIONAR`, uma constante só, usada na folha, no "+ Adicionar ▾" e no menu do horário vazio;
  - nenhuma tela entrega opções;
  - o pedido "abrir bloqueio" fica só no estado do layout;
  - "Bloquear horário" aparece conforme o `useMatch(... shouldThrow: false)`;
  - o botão do meio vem do `BarraBaixo` com `adicionar`.
- **D20:** `inicioPadrao(dia, agora ?? NaN)`: sem "agora", vale 08:00.
- **RF-08, RF-11, RF-13, RF-21, RF-24, RF-25:**
  - "Novo agendamento" aparece "em desenvolvimento";
  - o ⋮, o "Bloquear horário" e o horário vazio seguem os booleanos `pode`;
  - "Sem nome" aparece quando falta nome de exibição, nunca o e-mail;
  - Equipe com `users`, e o botão some com uma coluna só;
  - a Agenda do celular não tem "+ Adicionar" no topo.
- **RNF-04:** a URL leva só `dia`. No `sessionStorage` vai só um carimbo de tempo; no `localStorage`, só os uuid das colunas escondidas, por empresa.
- **CA-16:** "Dia ▾", a lupa, a Lista de espera e as Opções aparecem "em desenvolvimento"; nada de RF-16 a RF-20 foi construído.
- **Textos:** nenhum texto fixo nas telas. Os blocos `navegacao` e `agenda` existem nos 3 idiomas, e as telas dizem "empresa"/"business", nunca "estúdio".
- **Peças:**
  - `grade-agenda`, `seletor-data` e `lista-horarios` estão em `src/app/ui/`, com teste em `componentes.test.tsx`, `@import` no `app.css` e lugar na vitrine;
  - a lista de horários é uma `listbox` com `aria-selected`;
  - os 4 ícones novos estão no `icone.tsx`;
  - `agenda.css` só usa `var(--...)`.
- **Escopo:** `git diff --name-only origin/previas...HEAD` contra o §10: todo arquivo de tela está na lista, inclusive `e2e/escolher-estudio.spec.ts` e `e2e/agenda-e72.spec.ts`, que entraram no §10. `tokens.css` fica pela R2.

Não verificado:
- Não rodei `pnpm test:e2e`: precisa de banco local e navegador, e não subi nenhum dos dois. Os e2e da Agenda (CA-05, CA-06, CA-08, CA-13, CA-17, o "sem salto" e as duas larguras) ficaram sem prova nesta revisão.
- Não rodei `pnpm db:test`, a integração nem a CI.
- Não olhei a aparência na prévia, e não conferi o checklist do `DESIGN.md` §10 (é do Revisor de design).
- O que o servidor desenha antes do `loader` numa rota com `ssr: false` não foi observado.

## Revisor de código · T24, 2ª parte · 2ª rodada · 29/11/2026 · commit `7589ff0`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · 2ª rodada

**Veredito: Bloqueia.** Os 3 Bloqueia da rodada anterior (B1, B2, B3) e a ressalva R1 estão resolvidos. Mas as correções de design trouxeram dois pontos novos que vão contra a ADR 0006 · D12 ("`src/app/paginas/agenda/` só compõe; peças novas em `src/app/ui/`"): N1 e N2. Ficam também as ressalvas R2 a R5.

**O que revisei** (commit `7589ff0`, só leitura): os commits `b59704e`, `1a09167`, `cdf3811`, `72d14da`, `d73a531`, `6fde299`, `9a0e818`, `5176d82`, `188a5a2` e `7589ff0`. Comparei com a spec, o `plan.md` (§5.2, §5.3, §5.6 e a lista fechada do §10), o ADR 0006 (D4, D11, D12) e o `DESIGN.md` (§7b, §8).

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso (`--max-warnings 0`).
- `pnpm test`: 26 arquivos, 908 testes, todos verdes.

### Resolvidos
- **B1 · Libera.**
  - O servidor manda `criarSoNaPropria`, que é verdadeiro quando `ctx.alcances['agenda.criar'] === 'proprios'` (`ler-dia.ts`), com teste em `ler-dia.test.ts`.
  - A tela usa esse campo em `agenda.tsx` (`abrirNovo`) e em `bloqueio-painel.tsx` (`soNaPropria`), e não mais a quantidade de colunas.
  - O ADR 0006 · D11, o `plan.md` §5.3 e §5.6 e as tarefas T15, T21 e T22b registram a mudança.
  - Há teste em `agenda.test.tsx` e no CA-17 (`e2e/agenda-e72.spec.ts`).
- **B2 · Libera.** O "Desfazer" recria a partir de `dadosDaAbertura(abertura)`, ou seja, do bloqueio como foi lido (D4), com teste.
- **B3 · Libera.**
  - O `MenuAcoes` ganhou um modo em que abre por um gatilho de fora (`aberto`, `onFechar`, `ancora`), em `camadas.tsx`, com teste em `componentes.test.tsx`.
  - O menu do horário vazio no computador usa esse modo (`grade.tsx:274-276`).
  - A cópia local, `tecladoMenu` e `.agenda-vazio` saíram.
  - O §10 do plano passou a listar as três variantes do `MenuAcoes`.
- **R1 · Libera.** `quartoLivre`, `proximoLivre` e `primeiroLivre` foram para `src/domain/agenda/grade.ts`, usam `ocupaOHorario` (Cancelado e Ausência não ocupam) e têm teste em `grade.test.ts`.

### Bloqueia (novos)

**N1 · peça nova montada dentro da página · volta ao Arquiteto (escopo) e depois ao Engenheiro de software**
- `CampoHorario` (`bloqueio-painel.tsx:298` em diante) é um campo completo: botão de seleção com `aria-haspopup="listbox"`, lista flutuante, fechar com Esc ou tocando fora, devolver o foco. O estilo dele fica em `agenda.css` (`.agenda-horario*`).
- O próprio código diz: "PONTO A MUDAR: … o lugar certo é uma peça 'campo de horário' em src/app/ui/".
- O `plan.md` §5.6 diz que Início e Fim usam a peça `lista-horarios`, e a D12 diz que a página só compõe. É a mesma dívida da D24 do ADR 0018 que o B3 corrigiu.
- Correção: o Arquiteto põe a peça "campo de horário" no §10 e na D12, e ela vai para `src/app/ui/` (por exemplo dentro de `lista-horarios.tsx`), com teste e lugar na vitrine.

**N2 · o ⋮ do painel é enfiado no cabeçalho de outra peça mexendo direto na página do navegador · volta ao Arquiteto (escopo) e depois ao Engenheiro de software**
- `bloqueio-painel.tsx` procura o cabeçalho do `Painel`/`Folha` pelo nome de classe interno da peça (`closest('dialog')…querySelector('.ds-camada__cabecalho')`), cria um `span` à mão (`insertBefore`) e desenha o `MenuAcoes` dentro dele por `createPortal`.
- Isso amarra a tela a detalhes internos de `camadas.tsx`, que podem mudar sem aviso. E o plano diz que `Painel` e `Folha` são reusados sem mudança.
- Correção: `Painel` e `Folha` ganham uma propriedade de ações no cabeçalho (o Arquiteto abre esse item no §10 para `camadas.tsx`), e a tela passa o ⋮ por ela.

### Ressalvas (não bloqueiam)
- **R2 · `tokens.css`, sem mudança desde a rodada anterior:** os nomes dos 9 tokens continuam fora do `DESIGN.md`. O Revisor de design confirma.
- **R3 · erro sem frase:** `agenda.tsx` desenha o erro com `frase=""`, o que deixa um parágrafo vazio na tela, e a frase de cada código de erro (`textos.erros[codigo]`) se perdeu. O `DESIGN.md` §8 pede "o que houve e 'Tentar de novo'". O título cobre a parte geral, mas recomendo voltar com a frase do código, ou não desenhar o parágrafo vazio. Também não achei o relatório T27 do Revisor de design (nem em `revisao-design.md`, nem em `tasks.md`), que seria a fonte escrita das correções de design. Precisa ser gravado.
- **R4 · formatação de data duplicada:** `dataLonga` (`agenda.tsx`) é uma formatação de data com `Intl` dentro da página, quase igual à `dataPorExtenso` de `campos.tsx`. Recomendo levar para `src/app/ui/campos.tsx`, com uma opção sem o ano, como a `semAno` que já entrou na `SeletorData`.
- **R5 · ao alterar um bloqueio, o campo Profissional usa o alcance de criar:** isso é o que o plano escreve, então está certo hoje, porque a matriz dá o mesmo alcance às duas chaves. No item 6a os dois podem ficar diferentes, e aí será preciso um campo próprio para editar.

### Escopo
Todos os arquivos mudados desde `d32c115` estão na lista do §10. O conteúdo de N1 e N2 é que fica fora do que o §10 e a D12 permitem.

Não verificado:
- Não rodei `pnpm test:e2e`: precisa de banco local e navegador. O CA-17, os estados e a acessibilidade não foram provados nesta revisão. Também não li a CI verde do PR #10 em `188a5a2`; usei a palavra do coordenador.
- Não rodei `pnpm db:test` nem a integração.
- Não olhei a aparência na prévia, e o relatório T27 do Revisor de design não está gravado.
- Não testei de verdade o caminho do ⋮ em `Folha` no celular (N2) nem o foco de `CampoHorario`.

## Revisor de código · T24, 2ª parte · 3ª rodada · 29/11/2026 · commit `cbbf2ee`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · 3ª rodada

**Veredito: Bloqueia, por um ponto só (G1).** N1, N2, R3 e R4 estão resolvidos. Os pontos novos (nota do `MenuAcoes`, pílula do agora, carregando) passam. O que sobra é o ponto que o Arquiteto apontou em `grade.tsx`: é da mesma família do N2. A correção cabe no §10 sem abrir escopo e volta ao Engenheiro de software.

**O que revisei** (commit `cbbf2ee`, só leitura): os commits `14d4f1f` e `5fecc7e` (texto), `51a9bf0` (peças), `12f07c3` (tela) e `8fb6b51` (e2e). Comparei com o `plan.md` (topo, §5.6, §10), o ADR 0006 · D12 e o `DESIGN.md`.

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso.
- `pnpm test`: 26 arquivos, 922 testes, todos verdes.

### Resolvidos
- **N1 · Libera.** `CampoHorario` agora está em `src/app/ui/lista-horarios.tsx` e `.css`, com teste em `componentes.test.tsx`, lugar na vitrine e e2e. A cópia local e o `.agenda-horario*` saíram da página. O §10, o §5.6 e a D12 registram a peça.
- **N2 · Libera.** `Painel` e `Folha` recebem `acoes?: ReactNode`, desenhado antes do ✕ (`camadas.tsx`). Em `bloqueio-painel.tsx` saíram o `querySelector`, o `insertBefore`, o `createPortal` e o `useLayoutEffect`.
- **R3 · Libera.** `Erro` aceita `frase?`, e sem frase o parágrafo não é desenhado (`estados.tsx`). O `estados.tsx` só podia mudar "se o §7b pedir", e essa mudança está escrita no plano e na D12.
- **R4 · Libera.** `dataLonga` foi para `campos.tsx`, ao lado da `dataPorExtenso`, as duas com `{ semAno }` e com maiúscula. Há teste nos 3 idiomas, e a página só chama a função.
- **Pontos novos · Libera.**
  - A nota "em desenvolvimento" do `MenuAcoes` fica embaixo do nome (`ds-menu__textos`), conforme o `DESIGN.md` em `5fecc7e`.
  - A pílula do agora usa `posicaoDoAgora` em `grade-agenda.tsx`, com teste.
  - As linhas do carregando deixaram de ter altura 0, com prova no e2e.
  - Escopo: todos os arquivos estão no §10.

### Bloqueia

**G1 · `grade.tsx` mexe por dentro da peça `GradeAgenda` · volta ao Engenheiro de software**
- O que o código faz:
  - procura `'.ds-grade__colunas'` (`grade.tsx:96`) e desenha o estado vazio ou "sem resultado" ali dentro por `createPortal` (`grade.tsx:265-272`);
  - para posicionar esse estado, mede `'.ds-grade__horas'` (`grade.tsx:104`) e escreve na mão `--ini`, `--dur` e `--largura-visivel`;
  - na rolagem inicial, mede `'.ds-grade__topo'` (`grade.tsx:128`).
- É o mesmo problema do N2: a tela depende de nomes de classe internos de uma peça de `src/app/ui/`, e a D12 diz que a página só compõe. O plano não fala desse caminho. Não achei nada sobre isso no `plan.md` nem no ADR.
- Correção, sem abrir escopo, porque `grade-agenda.tsx` e `.css` já estão no §10:
  - `GradeAgenda` passa a receber `estado?: ReactNode`, e a própria peça o desenha e posiciona na área das colunas, no meio da parte à vista, entre 09:00 e 13:00. A medida e o CSS ficam na peça.
  - Para a rolagem, a peça recebe o minuto em que deve abrir (vindo de `rolagemInicial`) e rola sozinha, ou entrega a altura do topo por um `ref` ou retorno próprio, nunca por `querySelector` vindo de fora.
  - Pôr teste na peça e manter o e2e dos estados.

### Ressalva (não bloqueia)
- **R6 · nome repetido:** `posicaoDoAgora` existe com sentidos diferentes em `src/domain/agenda/dia.ts` (minutos desde 00:00, ou nulo) e em `src/app/ui/grade-agenda.tsx` (variáveis de CSS da pílula). Recomendo trocar o da peça para um nome como `estiloDaPilulaDoAgora`.
- **R2** segue com o Revisor de design: os nomes dos tokens não estão no `DESIGN.md`.

Não verificado:
- Não rodei `pnpm test:e2e`: os 114 e2e que passaram são palavra do coordenador.
- Não rodei `pnpm db:test`, a integração nem a CI.
- Não olhei a aparência na prévia, e o relatório T27 do Revisor de design segue sem gravar.
- Não testei no navegador o posicionamento do estado na grade com as colunas rolando para o lado no celular.

## Revisor de código · T24, 2ª parte · 4ª rodada · 29/11/2026 · commit `da9b042`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · 4ª rodada

**Veredito: Libera com ressalvas.** O G1 e a R6 estão resolvidos, e não sobra nenhum Bloqueia na T24, 2ª parte. A falha de uma vez no celular não é risco que bloqueie, mas não é a hidratação do `useDesenho` (R8).

**O que revisei** (commit `da9b042`, só leitura): `6f5f328` (peça), `b0893a7` (`grade.tsx`) e `5248afe` (texto do `DESIGN.md`). Comparei com o `plan.md` §3.2, §5.6 e §10 e o ADR 0006 · D12 e D17.

**Provas:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso.
- `pnpm test`: 26 arquivos, 926 testes, todos verdes.
- A CI do PR #10 terminou sem falha nesse commit, pela palavra do coordenador.

### Resolvidos
- **G1 · Libera.**
  - `grade.tsx` ficou sem `createPortal`, `useLayoutEffect` e `querySelector`. A tela só compõe a `GradeAgenda` e passa `estado` e `rolagem`.
  - A peça desenha o estado ela mesma (`ds-grade__estado`), no trecho pedido. O meio da parte à vista sai por CSS (`container-type: inline-size` e `100cqw`), sem medir nada.
  - A peça mede o próprio cabeçalho por `ref` e rola sozinha. As contas são duas funções puras com teste: `rolagemAoAbrir` (inclusive sem medida e com caixa menor que o cabeçalho) e `ajusteSemSalto`.
  - A rolagem só roda de novo quando o dia muda. O "sem salto" vale só no mesmo dia, como a D17 pede.
  - `EstadoDaGrade` em vez de um `ReactNode` solto está certo: a peça precisa saber o trecho, e a conta das 09:00 às 13:00 continua na tela pelo domínio.
  - As regras de `agenda.test.tsx` e `componentes.test.tsx` que procuram classes conferem o HTML que a própria peça desenha (pelo `renderToString`), não a tela mexendo dentro dela. Isso é aceitável.
- **R6 · Libera.** A função da peça agora se chama `estiloDaPilulaDoAgora`, e `posicaoDoAgora` ficou só no domínio.

### Ressalvas (não bloqueiam)

**R7 · uma linha de texto · Arquiteto**
- O `plan.md` §3.2 diz "cálculo puro em `grade.ts` (`rolagemInicial`), a tela só aplica". Agora quem aplica é a peça `GradeAgenda`.
- Nada escrito é contrariado, porque a conta continua pura no domínio. Mas o §5.6 e a D12 devem citar as duas propriedades novas da peça, `estado` e `rolagem`.

**R8 · a falha de uma vez em `entrar.spec.ts:28` no celular · Engenheiro de software**
- Minha leitura é diferente da do construtor: não vejo diferença de hidratação.
  - `/agenda` tem `ssr: false`, então a `Agenda` e o `useDesenho` não são desenhados no servidor e não há o que hidratar ali.
  - O `MenuSuaConta` não usa `useDesenho`.
- A causa mais provável: o `pendingComponent` (`PaginaCarregando`) e o `component` da rota são árvores diferentes.
  - Durante o carregando, a moldura já mostra o botão Sua conta.
  - Quando o `loader` termina, essa árvore sai e a outra entra. O botão é montado de novo e a folha aberta se perde.
  - O `esperarPagina` usa `networkidle`, que pode terminar antes do `lerDia` começar no navegador.
- **No teste:** é risco de teste instável, não de erro de código. Pôr `abrirSuaConta` para esperar o fim do carregando (a grade, ou a ausência do anúncio "Carregando a agenda") antes de clicar.
- **No produto:** um toque em Sua conta, ou em outro controle da moldura, durante o carregando pode se perder. É pequeno, mas o Analista ou o Documentador devem registrar como proposta na fila (`AGENTS.md` §5), ou o Engenheiro corrige montando uma só árvore. Por exemplo: o `component` desenha o carregando ele mesmo, sem `pendingComponent`.

**R2 · segue com o Revisor de design:** os nomes dos 9 tokens continuam fora do `DESIGN.md`.

Não verificado:
- Não rodei `pnpm test:e2e`: os 114 e2e verdes e a CI são palavra do coordenador.
- A causa da R8 é leitura do código. Não reproduzi a falha nem confirmei que a moldura do carregando é montada de novo.
- Não rodei `pnpm db:test` nem a integração.
- Não olhei a aparência na prévia, e o relatório T27 do Revisor de design segue sem gravar.
- Não conferi o `100cqw` nos navegadores de verdade; o e2e roda só no Chromium.

## Revisor de código · T24, 2ª parte · correção da R8 · 29/11/2026 · commit `e3c3add`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · correção da R8

**Veredito: Bloqueia, só por texto.** O código da correção está certo: a R8 está resolvida, sem corrida entre dias, sem falha de promessa sem tratamento, e o cache do roteador não deixa dado velho parado na tela. Mas o ADR 0006 · D5, o `plan.md` §5.6 e a T19 ainda dizem que a rota usa `pendingComponent` com `pendingMs: 0`, e o código tirou os dois. Pela regra do dono, o que foi construído diferente do que está escrito é Bloqueia. Volta ao Arquiteto, só no texto.

**O que revisei** (commit `e3c3add`, só leitura): os commits `e90804f` e `ec32f0e`. O HEAD local está em `0456bdf`, mas os commits depois de `e3c3add` só mexem em `docs/`; o código é o mesmo.

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso.
- `pnpm test`: 26 arquivos, 926 testes, todos verdes.

### Bloqueia, por texto · volta ao Arquiteto
O texto ainda descreve o caminho que saiu:
- ADR 0006 · D5 (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:101`): "o `pendingComponent` mostra `Carregando` … com `pendingMs: 0`". A linha do "Não verificado" (`:184`) também fala do `pendingComponent`.
- `plan.md` §5.6 (`:447-448`): "`pendingComponent` = `Carregando` … com `pendingMs: 0`".
- `tasks.md:180` (T19/T21): a mesma frase.

Correção: escrever o que foi construído. O `loader` devolve `{ dia, dados: Promise }` sem esperar a leitura. `useLeituraDoDia` dá carregando, pronta ou erro na mesma árvore, com a leitura anterior à vista enquanto o mesmo dia é lido de novo. A tela é montada de novo com `key` igual ao dia pedido. Fica o `errorComponent` para erro fora da leitura. Pôr o motivo: a R8, com Sua conta não se perdendo quando a leitura chega.

### Código · Libera
- **Promessa sem tratamento:** não há. O `loader` põe `dados.catch(() => undefined)` só para o navegador não contar a falha como não tratada (`routes/_app/agenda.tsx`), e o hook trata os dois casos, sucesso e falha. Nos casos de saída (`sem_login`, `sem_estudio`, `estudio_trocado`), a promessa nunca termina, mas a página troca de endereço ou recarrega, então isso é intencional.
- **Corrida entre dias:** não há.
  - O efeito de `useLeituraDoDia` depende da promessa e do dia, e na limpeza marca a leitura antiga como morta (`viva = false`). Uma resposta atrasada do dia anterior é ignorada.
  - A situação só fica "pronta" se a leitura guardada é a mesma promessa, ou se é do mesmo dia.
  - `PaginaAgenda` compara o dia do `loader` com o dia do endereço e mostra o carregando enquanto não batem. A `key` com o dia pedido zera filtros e painel na hora do toque.
- **Cache do roteador:** a versão instalada (`router-core` 1.171.39) usa, por padrão, dado velho logo (`staleTime` 0), recarga em segundo plano (`staleReloadMode: 'background'`) e guarda por 5 minutos (`gcTime`); `src/app/router.tsx` não muda nada disso. Ao voltar a um dia já visto, o roteador entrega a leitura guardada e chama o `loader` de novo. O hook mostra a guardada e troca pela nova quando ela chega. É o comportamento esperado, e o dado velho não fica parado. Como o servidor e o banco decidem em cada gravação, um `pode` velho por um instante não é risco de acesso.
- **`_app.tsx`:** usa o mesmo hook para o `podeBloquear`, sem regra nova.
- **e2e:** `ec32f0e` prova a R8. `entrar.spec.ts` e `preparo-global.ts` estão fora do §10, e não precisam mudar, porque a causa foi corrigida.

### Ressalva (não bloqueia)
- **R9 · sem teste de unidade para a decisão do hook:** a parte que decide a situação (`agenda.tsx:73-76`) cabe numa função pura, por exemplo `situacaoDaLeitura(lida, fonte, dia)`, com casos de promessa nova, mesmo dia com dado anterior, outro dia e erro. Hoje só o e2e prova esse caminho. Volta ao Engenheiro de software.

Não verificado:
- Não rodei `pnpm test:e2e`: os 116 de 116, duas vezes, a reprodução da falha antes da correção e a queda dos avisos de hidratação a zero são palavra do construtor.
- A volta a um dia já visto em menos de 5 minutos foi lida na documentação dos tipos do roteador; não observei no navegador.
- Não rodei `pnpm db:test`, a integração nem a CI, e não olhei a aparência na prévia.

## Revisor de código · T24, 2ª parte · conferência do ponto 4 · 29/11/2026 · commit `4441c84`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · conferência no `4441c84`

**Veredito: Bloqueia, só por texto (ponto 4).** Os pontos 1, 2 e 3 estão resolvidos. Mas a T21 diz que o e2e mede o branco da primeira pintura, e esse e2e não existe. Sim, o texto da T21 tem de mudar: volta ao Arquiteto.

**Provas que rodei:**
- `pnpm typecheck`: sem erro.
- `pnpm lint`: sem erro e sem aviso.
- `pnpm test`: 26 arquivos, 931 testes, todos verdes.

### (1) Bloqueia da rodada anterior · Libera
O ADR 0006 · D5 (`:103`), o histórico (`:62`), o "Não verificado" (`:186`), o `plan.md` §5.6 (`:455`) e as tarefas T20/T21 (`tasks.md:182`) agora descrevem o que foi construído: o `loader` devolve `{ dia, dados: Promise }`, `useLeituraDoDia` resolve na mesma árvore, a tela remonta com `key` = dia pedido, e o `errorComponent` fica só para erro fora da leitura. O motivo (R8) está escrito.

A única citação de `pendingComponent` que sobrou (`plan.md:101`) está na lista do que foi lido na API instalada, e não descreve a construção.

### (2) R9 · Libera
`situacaoDaLeitura` virou função pura (`agenda.tsx`), e `useLeituraDoDia` passou a usá-la. São 5 casos em `agenda.test.tsx:329-355`:
- sem leitura, carregando;
- a mesma promessa, pronta;
- o mesmo dia com leitura nova a caminho, a anterior à vista;
- outro dia, carregando;
- falha, erro.

### (3) `e2e/entrar.spec.ts` · Libera
Só `abrirSuaConta` mudou: na Agenda, espera `.agenda__conteudo` aparecer e o carregando sumir antes de tocar em Sua conta. O arquivo entrou no §10 em `e4934e3`.

### (4) Bloqueia, por texto · volta ao Arquiteto
- O que está escrito em três lugares:
  - a T21 (`tasks.md:214-215`): "`e2e/agenda-estados.spec.ts` mede o branco da primeira pintura … com rede e CPU lentas";
  - o `plan.md` (`:55` e `:742-743`): "o e2e mede";
  - o ADR 0006, no "Não verificado" (`:186-188`): "o e2e da T21 mede".
- O que existe: em `e2e/` não há medida nenhuma; procurei "branco" e "primeira pintura" e não achei nada.
- O motivo do construtor está certo: o e2e roda em modo de desenvolvimento, e o tempo ali (mais de 5 s) não diz nada sobre o que a pessoa vê. Então o que muda é o texto, não o e2e.
- O texto novo deve dizer:
  - onde a medida foi feita: build de produção, fora do e2e;
  - como: a ferramenta, e se foi com rede e CPU lentas, porque a T21 pede isso e o coordenador não disse;
  - o resultado: de 0,32 a 0,54 s, abaixo do limite de 1 s, então a área não precisa mostrar o carregando já na primeira pintura;
  - o arquivo onde o número ficou gravado: o relatório do construtor ou do QA.
- Se a medida não foi feita com rede e CPU lentas, o ADR mantém o item em "Não verificado" com essa condição.

Não verificado:
- Não rodei `pnpm test:e2e`: os 116 de 116 são palavra do coordenador.
- A medida de 0,32 a 0,54 s não está gravada em arquivo que eu tenha lido, e não sei em que condição de rede e CPU foi feita.
- Não rodei `pnpm db:test`, a integração nem a CI.

## Revisor de código · T24, 2ª parte · veredito final · 29/11/2026 · commit `915c3bd`

Papel: Revisor de código · Norma: guia de revisão de código do Google

## T24 · construção, 2ª parte (telas) · veredito final, commit `915c3bd`

**Veredito: Libera com ressalvas.** O ponto 4 está resolvido, e a T24, 2ª parte, fica sem nenhum Bloqueia.

**(4) Branco da primeira pintura · Libera.** O commit `915c3bd` muda só `tasks.md`, `plan.md` e o ADR 0006, e os três agora dizem a mesma coisa:
- T21: `tasks.md:214-217`;
- `plan.md`: topo (`:54-55`) e §12 (`:744-746`);
- ADR 0006 · D5, "Não verificado": `:186-190`.

O texto registra como a medida foi feita: build de produção (`pnpm build`, servido com `srvx serve --prod`), Playwright num teste à parte, rede "Slow 4G" com os números da rede, CPU 4 vezes mais lenta e 7 rodadas. O resultado foi de 0,32 a 0,54 s, abaixo do limite de 1 s, então a área não mostra o carregando na primeira pintura. O texto também explica por que o e2e não mede (roda em modo de desenvolvimento) e diz que o número fica gravado em `revisao-design.md` na T30. Nenhuma frase diz mais que o e2e mede.

**Ressalvas que seguem abertas (não bloqueiam):**
- **R2 · Revisor de design:** os nomes dos 9 tokens novos de `tokens.css` não estão no `DESIGN.md`; ele confirma se está certo.
- **R5 · fica para o item 6a:** ao alterar um bloqueio, o campo Profissional usa o alcance de criar (`criarSoNaPropria`). É o que o plano escreve e está certo hoje, porque a matriz dá o mesmo alcance às duas chaves. Se o item 6a der alcances diferentes a criar e editar, vai precisar de um campo próprio para editar.

Não verificado:
- O número de 0,32 a 0,54 s ainda não está gravado em `revisao-design.md` (fica para a T30), e o teste à parte que o mediu não está no repositório.
- Não rodei `pnpm test:e2e`, `pnpm db:test`, a integração nem a CI.
- Não olhei a aparência na prévia.

## Revisor de código · T24, 2ª parte · R2 fechada · 29/11/2026 · commit `47f796f`

**R2 fechada.** Os nomes dos 9 tokens agora estão escritos, nos mesmos valores do `DESIGN.md`, e o teste os confere.

- **Valores:** o Revisor de design confirmou que os 9 estão no `DESIGN.md` (§7b e §4). O commit `2573e11` só trocou o comentário de `tokens.css`; nenhum valor mudou.
- **`plan.md` §10 (`3bd7523`):** traz a tabela dos 9 nomes, com valor e regra do `DESIGN.md` de cada um, e explica como o `tokens.test.ts` os aceita: os 9 estão em `esperadoRaiz` (e `--w-horas: 56px` também em `esperadoComputador`), não em `aceitosForaDoPlano`. Conferi no `tokens.test.ts`, linhas 95 e 140.
- **Limite do teste:** o §12 registra que, se o `DESIGN.md` mudar uma dessas medidas, o teste não acusa sozinho.
- **ADR 0006 · D12:** a linha "Medidas com nome" está lá.
- **Prova:** rodei só o `tokens.test.ts`: 167 testes, todos verdes.

Com isso a T24, 2ª parte, fica Libera com uma ressalva só, a R5 (ao alterar um bloqueio, o Profissional usa o alcance de criar), que fica para o item 6a.

Não verificado:
- Não rodei a suíte inteira de testes nem a CI nesse commit.
- A aparência dos tokens na tela é do Revisor de design.

## T38 · Item 5·0 (E83·C) · commits 7ff9de8 e 18ca5c1 · 29/11/2026
Papel: Revisor de código · Norma: guia de revisão de código do Google · Veredito: **Libera com ressalvas**
- Escopo: só arquivos do plan.md §13 (agenda.tsx, pt/es/en.ts, agenda.test.tsx, e2e/agenda-estados.spec.ts, e2e/agenda-acessibilidade.spec.ts). OK.
- src/app/paginas/agenda/agenda.tsx:353 — `todos.length > 0 && itens.length === 0` equivale ao ramo antigo para o "sem resultado" e impede o estado no dia vazio; ramo do vazio saiu sem código morto (Icone, podeBloquear, abrirNovo seguem usados). OK.
- i18n: as 4 chaves vazio* saíram de pt, es e en; nenhuma sobra em src/ e e2e/ (src/app/ui/componentes.test.tsx:375 é só o exemplo da peça GradeAgenda). OK.
- Testes: agenda.test.tsx:101–104 (celular, sem ds-estado nem contorno); e2e agenda-estados.spec.ts:92–118 (vazio, linha 102 prova a trava do "sem resultado", toque às 10:00 abre o menu RF-13); sem resultado e acessibilidade pelo "+ Adicionar ▾"/botão do meio (RF-08). RF-08, RF-13, RF-23 intactos.
- R1 (não bloqueia; vai para o Engenheiro de software, numa tarefa futura): o caminho "Bloquear horário" sem hora está escrito 3 vezes (e2e/agenda.spec.ts, e2e/agenda-estados.spec.ts:26, e2e/agenda-acessibilidade.spec.ts:31–38). Juntar em e2e/preparo-global.ts quando o plano permitir.
- R2 (não bloqueia; vai para o Engenheiro de software): e2e/agenda-estados.spec.ts:111 repete à mão a conta de 64 px por hora de e2e/agenda.spec.ts:40. Usar a mesma função junto com a R1.
- Provas: pnpm typecheck e pnpm lint limpos; pnpm test 931/931 (29/11/2026).
- Não verificado: pnpm test:e2e (56/56 relatado pelo Engenheiro, não repetido); CI; conferência do dono na prévia.
