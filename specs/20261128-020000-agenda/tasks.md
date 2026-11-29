# Tarefas · Agenda (primeira versão)

- **Em dia com:** E83 (29/11/2026)
- **Spec:** `spec.md` (Approved; mudanças na tabela §14, até a reescrita limpa `27d81dd` e a E70 `c14fabe`) ·
  **Plano:** `plan.md` · **ADR:** 0006 e 0021 (Arquiteto), 0007 (Engenheiro de dados, na T3; as ressalvas de
  `revisao-dados.md` entram nele) · **Fontes de construção:** a spec (comportamento) e o `DESIGN.md` (inteiro; §5, §6,
  §7b, §8, §8b). **A ficha visual não é fonte para construir** (`processo-sdd.md` etapa 6); só o Revisor de design a usa
  para comparar as capturas (T27)
- **Escrito por:** Arquiteto de software · **Norma:** modelo C4 e ADR · **Revisão:** feita (etapa 5 do Analista de
  requisitos, 3ª rodada, `revisao-5.md`; etapa 5b do Gerente de projeto, com as ressalvas R4 e R6 corrigidas)
- **Correções da revisão do portão 7b (28/11/2026):** pelos relatórios `revisao-5.md` (C1, I1, I3, E1, S5),
  `revisao-codigo.md`, `revisao-design.md` (Parte 2), `revisao-seguranca.md`, `revisao-dados.md` e `revisao-risco.md`:
  a ficha sai das fontes (cabeçalho, Fase 5); T0b nova (pontos de tela que dependem do dono); T3, T5, T13 a T17 e T19
  a T22 com as provas e decisões novas do `plan.md` (só as colunas à vista, `ssr: false`, `pode` por coluna, folha com
  opções fixas, `lista-horarios`, os 4 ícones da Agenda, regras de banco D19); T21 nomeia `filtros.tsx` e
  `equipe-guardada.ts`; T22 com os dois itens do CA-05 que faltavam.
- **Correções da 2ª rodada (28/11/2026; spec com a E72, commit `58404c2`):** C2, M1 e L2 de `revisao-5.md` e as
  ressalvas da 2ª rodada de dados, segurança e risco: RF-25 (E72·2) parada na T0b e provada no CA-17; T0b cita a E72,
  RF-23 a RF-25 e o CA-17; T22b nova (CA-17); T28 até o CA-17; dona única coluna sem o Equipe no e2e; teto de 200
  colunas; `in.(...)` com a lista permitida; `service_role` sem privilégio em `bloqueios`; trava de sessão fora do
  `beforeLoad` de `/agenda`; R5 e R6.
- **Acerto de 28/11/2026 (spec `8bfac31`):** coluna sem nome na **E71·3** (não mais E72·3); T8 com o `inicioPadrao`
  da RF-23 limitado ao último passo do dia (ADR 0006 · D20).
- **Ressalvas R4 e R6 da etapa 5b (28/11/2026):** T0b sem o texto curto do bloqueio (decisão do Designer, `DESIGN.md`
  §7b·4) e com os códigos E71·1 a E71·4; T2 com o que falta (o "sim" à E71).
- **Respostas do dono de 28/11/2026:** T0b fechada (E71·1·B, E71·2·A, E71·3·A, E71·4·B com ajuste, "sim à ficha",
  E72·1·A, E72·2·A); T8, T16 e T22b com a hora do dia de 25 h na 1ª passagem; T21 e T22b sem espera; T28 com o CA-17.
- **Ressalvas do Revisor de código, 3ª rodada:** T8 com Santiago 04/04/2026 e o quarto de hora exato; T16 com a ordem
  ao criar e ao alterar; dia de 25 h esperando a E74 (T0c, com a marca nas tarefas).
- **Regra de tempo do dono, E74 (28/11/2026):** hora de parede fixa, todo dia com 24 h e 96 horários, `timestamp
  without time zone`, `tsrange`, fuso só para "hoje" e "agora" (`plan.md` §3.1, §4.3, §5; ADR 0006). T0c fechada; T3,
  T5, T7, T8, T10, T14, T16, T21 e T22b reescritas; saem os dias de 23 e 25 h, a 2ª passagem e Santiago.
- **T24, 2ª parte (29/11/2026):** T10 com `quartoLivre`/`proximoLivre`/`primeiroLivre` e `ocupaOHorario`; T15 com
  `criarSoNaPropria`; T19 com o `MenuAcoes` aberto de fora; T21 sem as cópias e com o Profissional por
  `criarSoNaPropria`; T22b com o caso da RF-23.
- **Lacunas da construção das telas (29/11/2026):** T15 com o `fuso` na resposta; T19 com o `MenuAcoes` estendido; T20
  e T21 com o `e2e/escolher-estudio.spec.ts` e a tela sem `MenuComNota`.
- **B1 do Revisor de código na T24 (29/11/2026):** T7 com os nomes construídos (`agoraNoFuso`, `hojeNoFuso`,
  `MomentoLocal`; `HoraLocal` só na T14).
- **Ressalvas da 4ª rodada do Revisor de código e ADR 0007 (29/11/2026):** T7 com `hourCycle: 'h23'` e a regra
  contra data no fuso da máquina; T8 e T15 com a janela de `dia` e Início e o Fim até 2100-01-01T00:00; T14 com a conversão do
  texto do `timestamp` e a leitura `inicio >= dia and inicio < dia + 1`; T17 com a ida e volta e o 23:45–24:00; T18 com
  a linha da lista de blocos do `i18n.test.ts`.
- **Revisões da construção (29/11/2026; código T24 2ª parte e design T27 2ª rodada):** T19 com `CampoHorario` em
  `lista-horarios`, `acoes` em `Painel`/`Folha`, `Erro` sem frase, `dataLonga`/`dataPorExtenso` com `semAno` e
  maiúscula, nota embaixo do nome e pílula do agora; T21 com a tela que só compõe essas peças.
- **R8, R9 e ressalva do design (29/11/2026):** T20 sem `pendingComponent` (`e90804f`); T21 com `useLeituraDoDia`,
  `key` = dia pedido, `situacaoDaLeitura` com teste; o branco da primeira pintura medido fora do e2e (`plan.md` §12).
- **Fechamento, T30 (29/11/2026):** T1 a T29 marcadas como feitas, cada uma com a prova (o veredito que a fecha). Os
  relatórios literais estão em `revisao-codigo.md`, `revisao-design.md`, `revisao-dados.md`, `revisao-seguranca.md`,
  `revisao-risco.md` e `revisao-qa.md` (QA e Analista). T30 e T31 seguem abertas.
- Só os arquivos do `plan.md` §10. Cada tarefa termina com `pnpm typecheck`, `pnpm lint` e `pnpm test`; mais
  `pnpm db:test` se mexeu em `supabase/` ou na matriz, `pnpm test:integracao` se mexeu em servidor ou dados e
  `pnpm test:e2e` se mexeu em tela. Commits pequenos, Conventional Commits, citando a spec. Nada no banco remoto
  (`AGENTS.md` §1). Biblioteca, API ou comando só depois de lido na fonte (`AGENTS.md` §6).
- **Fora desta spec (E57·B, E58·A):** "Ocupado", chave de ocupação e RF-16 a RF-20. Nenhuma tarefa os constrói.

## Antes de construir (portão)
- [x] **T0** · E59 respondida (E59·A, spec §14): grade 08:00–20:00 que se alarga; a Assumption 1 e a RN-11 já estão
  na spec. Pessoa que deixou de ser coluna: pendência da Equipe (spec §12).
- [x] **T0a** · E63 respondida pela E70·3·A (ficha T7, 28/11/2026): ícone do Equipe `users`; `ICONE_EQUIPE = 'users'`
  (`plan.md` §5.6). Junto: E70·1·A, E70·2·A e E70·4·A.
- [x] **T0b** · Respondida pelo dono em 28/11/2026 (`plan.md` §3.1, com a fala): **E72·1·A** (RF-13 teclado, RF-15
  Fim depois do Início, **RF-23**, **RF-24**), **E72·2·A** (**RF-25**, Agenda do celular sem "+ Adicionar" no topo),
  **E71·3·A** ("Sem nome" com `user`), **E71·4·B com o ajuste** (cada hora uma vez; a parte de horário de verão foi trocada pela E74), **E71·1·B**
  (horário vazio com canto 10), **E71·2·A** (janelinha só com o título) e o texto do teto de 200 colunas ("sim à
  ficha"). O texto curto do bloqueio é decisão do Designer (`DESIGN.md` §7b·4). O dia de troca de horário ficou com a E74 (T0c). Cada
  resposta entra na spec (Analista) e no `DESIGN.md` (Designer) antes da tarefa de tela que a usa.
- [x] **T0c** · **E74 respondida** (28/11/2026, `plan.md` §3.1): "Se agendou as 01:00, vai continuar as 01:00. Nosso
  calendário não regride de horário de verão e é fixo." Hora de parede fixa; todo dia com 24 h e 96 horários; cada hora
  uma vez na lista e na grade; Fim = Início + 1 h, parando às 24:00. Nada mais fica parado.
- [x] **T1** · Engenheiro de DevOps: conferir que a `feat/agenda` está em dia com a `previas` e abrir o PR de rascunho
  com base na `previas`.
  **Feito · prova:** PR #10 de rascunho, `feat/agenda` → `previas`; CI verde em `296f8e5` (verificar, travas, segredos, banco, telas).

## Fase 1 · Ficha visual (etapa 6)
- [x] **T2** · Designer de produto: **ficha v4 feita** (390 e 1440) com "+ Adicionar ▾" (Novo agendamento · Bloquear
  horário), botão do meio só com ícone e a folha "Adicionar", menu do horário vazio, linha do agora em `--id`, grade
  08–20 alargada, profissional sem "Equipe", botões claros `--btn` nos estados, os seis estados; `DESIGN.md` §7b gravado.
  **Feito:** "sim à ficha" e E71 respondidos pelo dono em 28/11/2026. **Gravado depois (era o que faltava):** no `DESIGN.md` a E71·1·B (§4 e
  §7b·13, canto 10), a E71·3·A, a E71·4·B e o texto do teto (Designer).
  **Feito · prova:** ficha v4, 4ª rodada: Libera com uma ressalva (Revisor de design, `c29726d`, `revisao-design.md`); `DESIGN.md` §4, §5 e §7b com a E71.

## Fase 2 · Banco (Engenheiro de dados)
- [x] **T3** · **Decide** tabela por tabela (`plan.md` §4.1) e a forma das migrations de `nome_exibicao` e de
  `public.bloqueios`, **aplicando as regras da ADR 0006 · D19** (`org_id default app.estudio_da_sessao()`; `revoke all` de `public`, `anon`,
  `authenticated` e `service_role`; `grant select, delete` e `grant insert`/`grant update` por coluna; "é coluna" numa condição só no `with check`; `inicio` e `fim` em `timestamp without time zone` (E74);
  passo por `extract(epoch …) % 900`; "mesmo dia" também no banco, por `check (fim <= date_trunc('day', inicio) +
  interval '1 day')`, sem gatilho; exclusão com `tsrange`; `btree_gist with schema extensions`; `revoke all` nas funções
  de gatilho; ligação sem cascata; `nome_exibicao` com `btrim` e sem caractere de controle). Escreve
  `docs/adr/0007-agenda-tabelas-do-antigo.md` com as ressalvas de `revisao-dados.md`; leitura do antigo só das
  migrations citadas na spec (nada copiado).
  **Feito · prova:** T25: Libera com ressalvas (Engenheiro de dados, `92d5c06`; ressalvas em `ad5fee8`) e Auditor de risco, Libera com ressalvas (`1b28ce8`); ADR 0007 escrito.
- [x] **T4** · Migrations M1 (`agenda_nome_exibicao`), M2 (`agenda_permissoes`: chaves, 8 linhas,
  `app.acoes_que_gravam`) e M3 (`agenda_bloqueios`), com `pnpm exec supabase migration new`; data e hora depois de
  `20261128035000`.
  **Feito · prova:** T25: Libera com ressalvas (Engenheiro de dados, `92d5c06`); QA, `pnpm db:test` com 432 testes pgTAP, PASS (`915c3bd`).
- [x] **T5** · pgTAP `110_` (só a linha entre os marcadores, igual a `JSON.stringify(exportarMatriz())` da T6), `120_`
  a `160_` como no `plan.md` §4.4 (passo e valor lido iguais em dois `TimeZone` da conexão; `check` de mesmo dia; mudar o fuso do estúdio não move
  nenhum bloqueio; mover para outra coluna e de volta; política
  sozinha recusando outras colunas) e `010_` (se preciso); `pnpm db:start`, `pnpm db:test`, `pnpm db:stop` verdes. Numa cópia local, tirar uma
  linha da M2 deixa o `110_` vermelho (visto e desfeito).
  **Feito · prova:** QA, `pnpm db:test`: matriz 2 de 2 e pgTAP 17 arquivos, 432 testes, PASS (`915c3bd`); T25: Libera com ressalvas. A linha tirada da M2 deixou o `110_` vermelho e foi desfeita (relatório de quem construiu o banco).

## Fase 3 · Matriz e domínio (Engenheiro de software; teste antes do código)
- [x] **T6** · `src/domain/acesso/chaves.ts` (`MODULOS.agenda` com `ver`, `criar`, `editar`, `remover`), `matriz.ts`
  (8 linhas, resposta ao lado) e `matriz.test.ts` (com o caso explícito `profissional × agenda.ver → proprios`, citando a
  ordem de 28/11 e a E58·A; ADR 0021); `supabase/matriz/matriz.test.ts` verde com a linha nova do `110_`.
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-03 (`matriz.test.ts` e `supabase/matriz/matriz.test.ts`), Passou.
- [x] **T7** · `tipos.ts` (`MomentoLocal` numérico, `DataLocal`), `dia.ts` + `dia.test.ts` (RN-01 com todo dia de 24 h em
  hora de parede, também 29/03/2026 e 25/10/2026; `posicaoDoAgora` da RF-14; `agoraNoFuso(agora, fuso)` e
  `hojeNoFuso(agora, fuso)` como os únicos usos de `Intl`, com `hourCycle: 'h23'` e os casos do `plan.md` §5.2; o arquivo
  próprio **`sem-data-local.test.ts`**, que lê as fontes da pasta (sem os testes) e proíbe `get`/`set` de `Hours`,
  `Date`, `Month`, `FullYear`, `Day`, `Minutes`, `Seconds`, `Milliseconds`, `TimezoneOffset` e `Year`, `toLocale…`,
  `Date.parse` e `new Date` com texto, e permite `new Date(número)` e `Date.UTC` com `getUTC*`; E74; a RN-02 não vale para bloqueio). O texto `HoraLocal` fica em `src/data/agenda/bloqueios.ts` (T14).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-01 (`dia.test.ts` 48, `sem-data-local.test.ts` 41), Passou.
- [x] **T8** · `horarios.ts` + `horarios.test.ts` (RN-09, RN-10: **96 horários** de 15 em 15 min em todo dia, cada hora
  uma vez, também nos dias de troca de horário, mais a borda 24:00 só para o Fim (E71·4·B, E74); `estaNoPasso`;
  `fimSugerido` = Início + 1 h em hora de parede, parando às 24:00; `inicioPadrao` da RF-23 (E72·1·A; D20: 10:00:00 e
  10:00:30 → 10:15; 23:50 → 23:45, Fim 24:00; outro dia → 08:00); janela: `dia` e Início de 2000-01-01 a 2099-12-31, Fim até 2100-01-01T00:00, com o
  caso 23:45–24:00 de 31/12/2099; ADR 0006 · D15). O
  teste de todos os fusos com deslocamento múltiplo de 15 min sai (não há UTC na regra).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-01 e CA-15 (`horarios.test.ts` 23), Passou.
- [x] **T9** · `bloqueio.ts` + teste (RN-03, RN-04, passo; encostar; Cancelado e Ausência; alterar ignora o próprio).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-01 e CA-15 (`bloqueio.test.ts` 14), Passou.
- [x] **T10** · `grade.ts` + teste (RN-05, RN-06, RN-08, RN-11, contador; no máximo 3 lado a lado e o "+N";
  `faixaVisivel` 08:00–20:00 que se alarga por item e, só no dia de hoje, até a hora atual, ADR 0006 · D17;
  `rolagemInicial`; casos do `plan.md` §5.2; faixa nunca passa de 00:00–24:00, também nos dias de troca de horário,
  E74; **`quartoLivre`, `proximoLivre` e `primeiroLivre`** trazidos de `paginas/agenda/grade.tsx`, contando só o que
  `ocupaOHorario` conta, com teste de Cancelado e Ausência que não ocupam).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-01 (`grade.test.ts` 33), Passou.
- [x] **T11** · `acesso.ts` + teste: `ehColuna`, `colunasVisiveis`, `podeGravarNa` (linha antiga e nova); só alcance e
  `usuarioId`, nunca papel.
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); QA, CA-01 (`acesso.test.ts` 15), Passou.
- [x] **T12** · Apagar `src/domain/exemplo.ts` e `exemplo.test.ts`.
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`) ("`exemplo.ts` e `exemplo.test.ts` foram apagados").

## Fase 4 · Contrato, dados e servidor (Engenheiro de software)
- [x] **T13** · Contrato (`plan.md` §2.6 e §2.7): `alcances: Readonly<Partial<Record<Chave, Alcance>>>` no
  `ContextoEstudio` (`tipos.ts`, com o comentário "só para devolver à tela; autoriza só `alcance`"; `executar.ts` por
  `alcanceDaSessao`; `executar.test.ts`: ausente = não pode, fonte que lança numa chave que não é a da ação → só essa
  ausente e a ação segue); `orgId` em `SessaoLida` (`acoes.ts` com `comEstudio` derivado de `orgId` e o comentário novo;
  `acoes.test.ts`: lista exata de chaves, `orgId` nulo sem sessão e sem estúdio; `tests/integracao/entrar.test.ts`,
  `SEM_SESSAO` em `__root.tsx`); em `src/server/portas/molde.test.ts`, só o caso "chave fora do catálogo" troca
  `agenda.remover` (chave de verdade depois da T6) por `agenda.exportar`, que não existe no catálogo (`plan.md` §5.3, §10).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); T26, 1ª parte: Libera (Engenheiro de segurança, `92d5c06`); QA, CA-04, Passou.
- [x] **T14** · `src/data/agenda/{colunas,bloqueios}.ts` (colunas com `nome_exibicao`; com `proprios`, só a própria;
  colunas com teto de 200, `limit 201`; bloqueios só da lista permitida montada no servidor, com `in.(...)`, nunca
  `not.in` com a lista do navegador, `inicio >= dia 00:00 and inicio < dia seguinte 00:00`, `order by inicio, id`, `limit 501` (ADR
  0007 · D9); a conversão de ida e volta mora aqui: envia `AAAA-MM-DDTHH:MM:00`, lê o texto com segundos do PostgREST
  (`"2026-10-25T01:00:00"`) e corta para `AAAA-MM-DDTHH:MM`, sem `Date`; criar sem `org_id` nem `criado_por`); o Engenheiro de dados confere as consultas e o plano de consulta.
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); T26, 1ª parte: Libera; Auditor de risco, F2 fechada (`1b28ce8`); QA, CA-13, Passou.
- [x] **T15** · `src/server/agenda/esquemas.ts` e `ler-dia.ts` + teste (`agenda.ver`, `grava: false`; `{ dia?,
  escondidas }` com no máximo 200 `uuid`, ignorada com M ≤ 1 (R6); teto de 200 colunas; janela de `dia`; CA-04; CA-13: só a própria coluna com `proprios`; colunas
  escondidas não pedidas ao banco; coluna só com `id`, `nome`, `pode`; item sem `criado_por`; **`criarSoNaPropria`** (`ctx.alcances['agenda.criar'] === 'proprios'`;
  `proprios` → verdadeiro, `todos` e ausente → falso); **`fuso` na resposta**, tirado de
  `ctx.fuso` sem ida nova ao banco, com o teste comparando ao contexto falso; ≤ 2 leituras contadas pelo `fetch` falso de
  `criarCliente`).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); T26, 1ª parte: Libera; QA, CA-03, CA-04 e CA-13, Passou.
- [x] **T16** · `src/server/agenda/bloqueios.ts` + teste (antes, em `src/server/portas/acao.ts`, só a linha 7 do comentário
  de exemplo troca `agenda.bloqueio.criar`/`agenda.criar` por `modulo.recurso.criar`/`modulo.criar`, para o caso "nome de
  ação não se repete entre arquivos" do `molde.test.ts` não confundir o exemplo com a ação real; `plan.md` §5.3, §10; três ações; só `ctx.alcance` autoriza, com caso de `alcances`
  divergente; outra pessoa ou mover entre colunas → `sem_permissao`; hora com deslocamento
  ou `Z`, fora do passo, Início fora de 2000–2099, Fim depois de 2100-01-01T00:00 ou de outro dia → `entrada_invalida` sem ir ao banco, ao criar e ao alterar
  (CA-15; ADR 0006 · D15); `2026-10-25T01:00` gravado e lido igual (E74); ≤ 1 leitura + 1 gravação contadas; `23P01` → `conflito`; CA-09).
  **Feito · prova:** T24, 1ª parte: Libera (Revisor de código, `29d5076`); T26, 1ª parte: Libera; Auditor de risco, F1 fechada (`1b28ce8`); QA, CA-09 e CA-15, Passou.
- [x] **T17** · `tests/integracao/agenda.test.ts` (CA-03, CA-04, CA-13, CA-15; "é coluna" igual em `ehColuna` e no
  banco, ADR 0006 · D8; ida e volta de `2026-10-25T01:00` e o bloqueio 23:45–24:00 que não aparece no dia seguinte,
  D3) com o banco local.
  **Feito · prova:** QA, `pnpm test:integracao`: 5 arquivos, 64 testes passaram (`915c3bd`; CA-03, CA-04, CA-13, CA-15); T24, 1ª parte: Libera.

## Fase 5 · Telas (Engenheiro de software; fontes: spec e `DESIGN.md`, nunca a ficha)
- [x] **T18** · Blocos `agenda` (com os 5 atalhos de motivo e os nomes do `DESIGN.md` §7b) e `navegacao` (Adicionar,
  Novo agendamento, Bloquear horário, itens da barra) em `src/app/i18n/{pt,es,en}.ts`; em `i18n.test.ts` muda **só a linha da lista de blocos** (ganha `agenda` e
  `navegacao`; `plan.md` §10), e o teste fica verde. Textos da
  T0b ("Sem nome", aviso do teto) quando o Designer os gravar no `DESIGN.md` §7b.
  **Feito · prova:** T24, 2ª parte: Libera com ressalvas (Revisor de código, `915c3bd`; R2 fechada em `47f796f`); QA, `pnpm test`: 931 testes, 0 falhas (`915c3bd`).
- [x] **T19** · Peças do `DESIGN.md` §7b em `src/app/ui/` (`plan.md` §5.6; ADR 0006 · D12): `grade-agenda` (faixa,
  cabeçalho de coluna, cartões, "+N", aviso do teto, linha do agora em `--id`, horário vazio escolhido), `seletor-data`,
  **`lista-horarios`** (peça nova, §7b·14), ajustes em `campos` (campo só leitura) e `botao` (atalho de 36, lupa
  esmaecida), **`MenuAcoes` estendido em `camadas.tsx`/`.css`** (gatilho preto para "+ Adicionar ▾", item com a nota
  "em desenvolvimento" e abertura por um gatilho de fora, com `aberto`, `onFechar` e a âncora; ADR 0006 · D12) e **`icone.tsx` com `menu`, `list-ordered`, `calendar-range` e `check`**
  (`DESIGN.md` §5); com `componentes.test.tsx`, `app.css`, vitrine e `e2e/vitrine.spec.ts`. **Das revisões de 29/11
  (`plan.md` §5.6; D12):** **`CampoHorario`** em `lista-horarios.tsx`/`.css` (trazido de `bloqueio-painel.tsx`; estilo
  `.ds-campo-horario*`; teste dos atributos e e2e da vitrine: abre, Esc fecha com o foco de volta, tocar fora fecha,
  escolher fecha; quadro na vitrine); **`acoes?` em `Painel` e `Folha`** (`camadas.tsx`/`.css`, antes do ✕; teste da
  ordem); **`Erro` com `frase` opcional** (`estados.tsx`; teste sem `ds-estado__frase`); **`dataLonga`** em
  `campos.tsx` ao lado de `dataPorExtenso`, as duas com `{ semAno }` e a primeira letra em maiúscula, e o `SeletorData`
  sem `semOAno` (testes em pt, es-ES e en); nota "em desenvolvimento" **embaixo do nome** no `MenuAcoes`; na
  `grade-agenda`, a pílula do agora **não cobre** o rótulo da hora cheia (o rótulo na linha dele, a pílula logo abaixo).
  **Feito · prova:** T24, 2ª parte: Libera com ressalvas (Revisor de código, `915c3bd`; R2 fechada em `47f796f`); T27: Libera (Revisor de design, `da9b042`; R8 medida, Libera com ressalvas, `4441c84`); QA, `pnpm test` e e2e da vitrine, Passou.
- [x] **T19a** · **Botão do meio em todo o app (E60·2; `plan.md` §5.6; ADR 0006 · D18):** em `src/app/ui/estrutura.tsx`
  e `estrutura.css`, trocar o `Agendar` pelo `BotaoAdicionar`: círculo 52 `--ink`, só o ícone `calendar-plus`, sem nome
  escrito, `aria-label="Adicionar"` (texto do bloco `navegacao`), `aria-haspopup="dialog"`, `aria-expanded`; `BarraBaixo`
  com `adicionar` no lugar de `agendar`. Vitrine: quadro "RC-5 · Adicionar" e barra de exemplo (`vitrine.tsx`,
  `vitrine-dados.ts`, `vitrine.css` se preciso); `e2e/vitrine.spec.ts` prova círculo 52, nenhum texto visível e o nome
  acessível; `componentes.test.tsx` prova os atributos. Comentário do `icone.tsx`. `--d-agendar` não muda de nome.
  Folha "Adicionar" em `src/app/paginas/adicionar.tsx` com **opções fixas** (Novo agendamento · Bloquear horário, uma
  constante única; nenhuma tela entrega opções; E70·2·A, ADR 0006 · D18), com teste.
  **Feito · prova:** T24, 2ª parte: Libera com ressalvas (Revisor de código, `915c3bd`; R2 fechada em `47f796f`); T27: Libera (Revisor de design, `da9b042`; R8 medida, Libera com ressalvas, `4441c84`); QA, CA-05 (`e2e/vitrine.spec.ts:163`), Passou.
- [x] **T20** · `src/app/navegacao.ts`, `src/app/routes/_app.tsx` (menu, barra de baixo com o `BotaoAdicionar`, a folha
  "Adicionar" e o pedido "abrir bloqueio" na memória; visibilidade de "Bloquear horário" por `useMatch({ from:
  '/_app/agenda', shouldThrow: false })`), `src/app/routes/_app/agenda.tsx` (**`ssr: false`**; `validateSearch` só
  `dia`; `loaderDeps` com `dia`; `loader` lê `equipe-guardada.ts` e chama `lerDia` com `estudioDaTela` e `{ dia,
  escondidas }` e devolve `{ dia, dados: Promise }` sem esperar a leitura (sem `pendingComponent`, `e90804f`); `errorComponent` só para
  erro fora da leitura; a trava de sessão fica no `beforeLoad` do `_app.tsx`, nunca no
  de `/agenda`; ADR 0006 · D5) e `src/app/routes/_app/index.tsx`
  com `throw redirect({ to: '/agenda' })` no `beforeLoad` (RF-12; D16); apagar `src/app/paginas/inicio.tsx` e
  `inicio.test.tsx`; `e2e/inicio.spec.ts` prova o redirecionamento; em `e2e/escolher-estudio.spec.ts`, só o endereço
  esperado depois de escolher a empresa passa de `/` a `/agenda` (RF-12; `plan.md` §10).
  **Feito · prova:** T24, 2ª parte: Libera com ressalvas (Revisor de código, `915c3bd`; R2 fechada em `47f796f`); T26, 2ª parte: Libera (`d32c115`); QA, CA-05 (`e2e/inicio.spec.ts:12`), Passou.
- [x] **T21** · `src/app/paginas/agenda/*` + `agenda.test.tsx`: "+ Adicionar ▾" em `adicionar.tsx` pelo `MenuAcoes`
  estendido da T19 (gatilho preto, "Novo agendamento" com "em desenvolvimento"; a cópia `MenuComNota` sai; o menu do horário vazio no computador também pelo `MenuAcoes`, aberto de fora, sem a cópia
  em `grade.tsx`; `quartoLivre`/`proximoLivre`/`primeiroLivre` importados do domínio (T10); o Profissional do
  bloqueio por `criarSoNaPropria`, nunca pela quantidade de colunas (RF-23); D12) (Novo
  agendamento · Bloquear horário; RF-08, E60·1·A, E60·5); linha do agora, faixa até a hora atual e Início padrão de
  hoje pelo `fuso` da resposta de `agenda.dia.ler` (T15; nunca o fuso do navegador, E74); com a mesma constante de opções da folha "Adicionar"; a Agenda lê e limpa o
  pedido "abrir bloqueio" do layout; **sem "+ Adicionar" no topo do celular** (RF-25, E72·2·A); grade na faixa 08–20 que se alarga (RN-11);
  linha do agora em `--id` (RF-14); menu do horário vazio (RF-13); seletor de horários pela `lista-horarios`, sem campo
  de digitar e 1 h (RF-15; 96 horários em todo dia, E74; grade sempre de 24 h); atalhos (RF-22); nome de exibição (RF-21); "Equipe N de M" (**M = colunas que a pessoa pode
  ver**, R5) com `ICONE_EQUIPE = 'users'`
  (E70·3·A) e **escondido para quem vê uma coluna só** (E70·4·A, spec §12; `DESIGN.md` §6) em `equipe.tsx`, com a
  escolha guardada por **`equipe-guardada.ts`** (D5) e `router.invalidate()` ao mudar; **`filtros.tsx`** com status e
  bloqueio, contador e "Limpar filtros" (RF-06); vazio com o nome do item do menu (na v1, "Bloquear horário"; E70·1·A);
  botão do meio cria na agenda (E70·2·A); "Ver equipe", "Limpar filtros" e "Tentar de novo" em botão claro `--btn`;
  "Dia ▾" e lupa "em desenvolvimento" (CA-16); ⋮ e entradas de bloqueio pelos booleanos `pode` de cada coluna (RF-11).
  Nenhum botão "Novo" sozinho nem "Agendar". RF-13 teclado, RF-15, RF-23 e RF-24 (E72·1·A); "Sem nome" com `user` (E71·3·A); horário vazio com canto
  10 (E71·1·B); janelinha só com o título (E71·2·A); aviso do teto de colunas; cada um depois de gravado na spec e no
  `DESIGN.md`. **A tela só compõe (29/11; D12):** Início e Fim pelo `CampoHorario`; o ⋮ do bloqueio por `acoes` do
  `Painel`/`Folha` (saem `querySelector`, `insertBefore`, `createPortal` e `useLayoutEffect` do cabeçalho); erro só com
  o título e "Tentar de novo" (`Erro` sem `frase`); subtítulo por `dataLonga(..., { semAno: true })` de `campos.tsx`
  (sai a `dataLonga` de `agenda.tsx`); saem de `agenda.css` `.agenda-horario*`, `.agenda-bloqueio__opcoes` e
  `.agenda__erro .ds-estado__frase:empty`. **Leitura do dia na mesma árvore (R8, `plan.md` §5.6; D5):** `useLeituraDoDia`
  dá carregando, pronta ou erro, com a leitura anterior à vista enquanto o mesmo dia é lido de novo; a tela com `key` =
  dia pedido; Sua conta aberta não se perde quando a leitura chega. **R9:** a decisão de `useLeituraDoDia` sai para a
  função pura **`situacaoDaLeitura`** (em `agenda.tsx`), com teste de unidade em `agenda.test.tsx` (sem leitura →
  carregando; mesma fonte → pronta ou erro; mesmo dia com dados anteriores → pronta com eles; outro dia → carregando).
  **Ressalva do design, branco da primeira pintura:** medido fora do e2e, num build de produção (`pnpm build`, servido com `srvx serve --prod`), com
  Playwright num teste à parte, rede "Slow 4G" do DevTools (150 ms de latência, 1,6 Mbit/s para baixo, 750 kbit/s para
  cima) e CPU 4 vezes mais lenta, em 7 rodadas: **branco de 0,32 a 0,54 s**, abaixo do limite de 1 s, então a área
  **não** mostra o carregando já na primeira pintura. O e2e não mede: roda em modo de desenvolvimento, onde o número
  passa de 5 s e não diz nada sobre produção. O número fica gravado em `specs/20261128-020000-agenda/revisao-design.md`,
  que o Documentador grava na T30 (`plan.md` §12, com as ressalvas 1 e 2 do design e a
  proposta da medida automática).
  **Feito · prova:** T24, 2ª parte: Libera com ressalvas (Revisor de código, `915c3bd`; R2 fechada em `47f796f`); T27: Libera (Revisor de design, `da9b042`; R8 medida, Libera com ressalvas, `4441c84`); T26, 2ª parte: Libera; QA, CA-05, CA-06 e CA-15, Passou.
- [x] **T22** · `e2e/preparo-global.ts` (contas com nome fictício), `e2e/agenda.spec.ts` (CA-05 inteiro como no
  `plan.md` §7, **inclusive o botão Equipe ausente para a profissional e para a dona que é a única coluna** (L2), M =
  colunas que a pessoa pode ver (R5), a profissional que escondeu a própria coluna continua vendo-a (R6), a escolha do
  Equipe que volta depois de recarregar, a rolagem sem salto ao alargar pelo "agora" e o `estudio_trocado` sem laço, com `page.clock.setFixedTime`
  para a hora atual; CA-09, CA-13, CA-15, CA-16), `e2e/agenda-estados.spec.ts` (CA-06, **inclusive o vazio com o nome
  do item do menu**, E70·1·A), `e2e/agenda-acessibilidade.spec.ts` (CA-08); verdes em 390 e 1440.
  **Feito · prova:** QA, `pnpm test:e2e`: 116 passaram em 390 e 1440 (`915c3bd`); CA-05, CA-06, CA-08, CA-09, CA-13, CA-15 e CA-16, Passou.
- [x] **T22b** · `e2e/agenda-e72.spec.ts` (CA-17; E72·1·A, E72·2·A, E71·3·A, E71·4·B, E74: RF-13 teclado, RF-15, RF-21
  "Sem nome", RF-23, RF-24, RF-25; no dia de troca de horário, 96 horários, cada hora uma vez, grade de 24 h e o
  bloqueio das 01:00 continua às 01:00 depois de recarregar; RF-23 com a dona numa empresa só com ela: Profissional vazio
  e obrigatório, e a profissional com o campo preso a ela); verdes em 390 e 1440.
  **Feito · prova:** QA, CA-17 (`e2e/agenda-e72.spec.ts`, nos 2 projetos), Passou (`915c3bd`).
- [x] **T23** · Conferir o escopo: `git diff --name-only origin/previas...HEAD` contra o `plan.md` §10; todos os
  comandos verdes; CI verde no PR de rascunho.
  **Feito · prova:** escopo contra o §10 conferido pelo Revisor de código (T24, partes 1 e 2); comandos verdes (QA, `915c3bd`); CI verde no PR #10 em `296f8e5`.

## Fase 6 · Revisão (etapa 9; quem construiu não revisa)
- [x] **T24** · Revisor de código: camadas, contrato tocado (T13), CA-04, CA-15, CA-16, escopo, ADR 0006.
  **Feito · prova:** 1ª parte: Libera (`29d5076`); 2ª parte: Libera com ressalvas (`915c3bd`), R2 fechada (`47f796f`); `revisao-codigo.md`.
- [x] **T25** · Engenheiro de dados (outra instância) e Auditor de risco: migrations, políticas, pgTAP, cópia da matriz,
  coluna `nome_exibicao`, ADR 0007 item por item (E16·1, CA-10, CA-11, CA-14).
  **Feito · prova:** Engenheiro de dados: Libera com ressalvas (`92d5c06`, `revisao-dados.md`); Auditor de risco: Libera com ressalvas, F1 e F2 fechadas (`1b28ce8`, `revisao-risco.md`).
- [x] **T26** · Engenheiro de segurança e Auditor de risco: chaves e alcance, só a própria coluna nas duas camadas,
  `alcances` e `orgId` na tela, nome de exibição (nunca e-mail), CA-03, CA-09, CA-13.
  **Feito · prova:** Engenheiro de segurança: Libera nas 2 partes (`92d5c06`, `d32c115`; `revisao-seguranca.md`); Auditor de risco: Libera com ressalvas (`1b28ce8`).
- [x] **T27** · Revisor de design: capturas 390 e 1440 contra o `DESIGN.md` §10 (CA-07) e comparadas com a ficha v4
  (o único uso da ficha), inclusive a vitrine com o botão do meio novo.
  **Feito · prova:** Libera (conferência final, `da9b042`); R8: Libera com ressalvas (`e3c3add`), medida em produção, Libera com ressalvas (`4441c84`); R2: Libera (`915c3bd`); `revisao-design.md`.
- [x] **T28** · QA: veredito CA-01 a CA-17, com os links da CI.
  **Feito · prova:** Aprovado com ressalvas (QA, `915c3bd`; CI verde em `296f8e5`); `revisao-qa.md`.

## Fase 7 · Fechar
- [x] **T29** · Analista de requisitos: confere o pedido item por item (etapa 10).
  **Feito · prova:** Cumprido com ressalvas (Analista de requisitos, `296f8e5`); `revisao-qa.md`.
- [ ] **T30** · Documentador: `docs/STATUS.md`, `docs/BACKLOG.md`, `CHANGELOG.md`, `docs/decisoes/` no mesmo PR.
- [ ] **T31** · Gerente de projeto: pedido de merge no molde, com o commit, a CI verde e o link da prévia, citando
  a E70 (ficha T7); aviso no celular.

## Fase 8 · Item 5·0 · vazio sem "Bloquear horário" (`plan.md` §13; E80·2·A, até 10 tarefas)
- [x] **T32** · Designer de produto: a ficha da E83 (`ficha-visual.md` e `ficha/*.png`, opções A, B e C em 390 e 1440);
  `DESIGN.md` §6 (linhas 104–105) e §8 com o vazio da Agenda sem "Bloquear horário"; nas duas regras do §8 aprovadas na
  E81·3·A (data com maiúscula nos controles; nota "em desenvolvimento" embaixo do nome num item de menu), E81·3·A no
  lugar de "decisão do Designer".
  **Feito · prova:** `4b3795e`, `ed6c525`; com a E83·C, `0a5822b`.
- [x] **T33** · Revisor de design: confere a ficha e o texto da T32 contra a E83 e a E81·3·A (`DESIGN.md` §10, item 9);
  relatório gravado antes de a ficha ir ao dono.
  **Feito · prova:** Libera com ressalvas (`revisao-design.md`, item 5·0; gravado em `38bce33`).
- [x] **T34** · Analista de requisitos: a E83·C gravada na spec §4 (Estados), com a exceção E81·2·A em texto e a linha
  na tabela "Mudanças"; o Designer grava a exceção E83·C no `DESIGN.md` §8 e o "Sim do dono" na ficha.
  **Feito · prova:** `2db2231`, `40dd95e`, `b4a7218`, `15abf8f` (spec); `0a5822b` (`DESIGN.md` e ficha).
- [ ] **T35** · Gerente de projeto, portão 7b (`docs/guias/processo-sdd.md`): spec, plano, tarefas, ficha e `DESIGN.md`
  com o mesmo "Em dia com"; revisões sem "pendente" e sem "Bloqueia"; ficha com "Sim do dono". Falhou: não constrói.
- [ ] **T36** · Engenheiro de software, teste antes do código: `agenda.test.tsx` com a E83·C (dia vazio sem
  `ds-estado` na grade e sem contorno fora das camadas; o caso do computador não muda); depois `agenda.tsx` (sai o ramo
  do vazio; comentário do topo) e `pt.ts`, `es.ts`, `en.ts` (saem `vazioBloqueios*` e `vazioAgendamentos*`);
  `pnpm typecheck`, `pnpm lint` e `pnpm test` verdes.
- [ ] **T37** · Engenheiro de software: `e2e/agenda-estados.spec.ts` (dia vazio só com a grade, sem `.ds-estado` e sem
  botão na grade, captura `agenda-vazio`; "sem resultado" cria pelo "+ Adicionar ▾" ou pelo botão do meio) e
  `e2e/agenda-acessibilidade.spec.ts` (linha 31, o mesmo caminho); `pnpm test:e2e` verde em 390 e 1440.
- [ ] **T38** · Revisor de código: escopo (`git diff --name-only origin/previas...HEAD` contra o `plan.md` §13), RF-08,
  RF-13, RF-23 e bloqueio intactos, nenhuma chave morta nos 3 idiomas.
- [ ] **T39** · Revisor de design: capturas `agenda-vazio` em 390 e 1440 contra o `DESIGN.md` §8 e §10 e a ficha da E83·C.
- [ ] **T40** · QA: veredito do CA-05 e do CA-06 (dia vazio só com a grade, E83·C), com os links da CI.
- [ ] **T41** · Analista de requisitos confere o pedido (etapa 10); Documentador grava controle e relatórios; Gerente de
  projeto pede o merge no molde, com o commit e a CI verde.
