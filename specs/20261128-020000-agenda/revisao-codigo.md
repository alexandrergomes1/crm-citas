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
