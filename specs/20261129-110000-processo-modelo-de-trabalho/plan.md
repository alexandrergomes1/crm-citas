# Plano · Modelo de trabalho (sprint por entrega, Painel do dono, fatias e revisão do plano antes do código)

- **Em dia com:** E81·3·A (29/11/2026), o mesmo da spec
- **Spec:** `specs/20261129-110000-processo-modelo-de-trabalho/spec.md` (Approved, commit `dfa887d`) · **Branch:**
  `chore/processo-modelo-de-trabalho` (a partir da `previas`, `a2c723a`; pasta de trabalho própria, ADR 0023)
- **Escrito por:** Arquiteto de software · **Norma:** modelo C4 e ADR · **Revisa:** Gerente de projeto (etapa 5b)
- **Tipo:** texto e regras (`docs/guias/processo-sdd.md` §3). Prova: revisão de outro papel e CI verde (`AGENTS.md` §9).
- **Decisão técnica deste plano:** [ADR 0027](../../docs/adr/0027-modelo-de-trabalho-fases-relatorios-e-registros.md)
  (fases sobre as etapas de hoje, relatório de cada revisor, retrospectiva, Painel, registros trazidos da outra
  branch).

## 1. Como fica (resumo)
1. A regra entra curta no `AGENTS.md` (§4 sprint e M1 a M4; §5 resposta na hora, proposta na fila ou no arquivo da
   área, Documentador em lote; §7 Painel e uma conversa por sprint; §9 fatia e retrospectiva).
2. O guia `processo-sdd.md` ganha as 6 fases por cima das etapas de hoje, sem renumerar (ADR 0027, Decisão 1).
3. O molde ganha o "Painel do dono" e a "Troca de conversa" passa ao gatilho novo; os papéis e as skills só apontam.
4. **A ordem é do dono.** Este PR é a parte (4) do item 5a (Sprint 0 de base, E80·3·A: "as regras novas (E77, E79,
   E80)"), feito agora, em paralelo ao item 5·0, por ordem do dono de 29/11/2026: "Então arrume isso de uma vê kct. … organize já vc aqui sem interferir na outra conversa … e depois começa pela ordem adequada". Por isso não espera o PR
   do 5·0. Os registros que estavam só na `fix/agenda-vazio-sem-bloquear` já estão nesta branch (cherry-pick
   `3edb058` a `4818e6e`; ADR 0027, Decisão 7). A fala está gravada em `docs/decisoes/2026-11-27-fundacao.md`, linha "Ordem do dono (organizar o processo agora)" (`a919485`).
5. O texto foi escrito direto nos arquivos (commits `436aa9f` a `cc494fe`); é o texto que a etapa 5 e a 5b revisam
   (ADR 0027, Decisão 8). `docs/STATUS.md`, `CHANGELOG.md` e a fila: o Documentador grava o texto do §3.6 a §3.8.

## 2. Arquivos permitidos (lista fechada, CA-11)
Um papel por arquivo. "Revisa" é a etapa 9 (texto: outro papel que não escreveu).

| # | Arquivo | O que muda | Requisito | Escreve | Revisa |
|---|---|---|---|---|---|
| 1 | `AGENTS.md` | topo, §4, §5, §7, §8 ("Uma tarefa (ou fatia), uma branch", `fcfde6e`), §9 (`436aa9f`) | RF-01 a RF-04, RF-06, RF-08, RF-09, RF-11, RF-13, RF-19, RF-22, RF-23; Assumptions 11, 12, 15 a 17; CA-01 a CA-03, CA-06, CA-08 | Arquiteto | Gerente |
| 2 | `docs/guias/processo-sdd.md` | topo, §1 palavras, §2 fases e etapas, §3 relatórios, §4 M1 a M4, §5 comando (`16e5148`) | RF-12, RF-14, RF-15, RF-17 a RF-21, RF-24; CA-05 a CA-07 | Arquiteto | Gerente |
| 3 | `docs/moldes/pergunta.md` | topo, seção "Painel do dono", "Ficha visual", "Aprovação da spec", "Pedido de merge", "Troca de conversa", "Proibido" (`8920822`) | RF-05 a RF-12; CA-02, CA-03 | Arquiteto | Gerente |
| 4 | `.claude/skills/falar-com-o-dono/SKILL.md`, `planejar-tarefa/SKILL.md`, `construir-tarefa/SKILL.md` | passos com as fases, o Painel e o gatilho novo (`d243986`) | RF-05, RF-11, RF-20; CA-09 | Arquiteto | Analista de requisitos |
| 5 | `.claude/agents/revisor-codigo.md`, `revisor-design.md`, `engenheiro-dados.md`, `engenheiro-seguranca.md`, `auditor-risco.md`, `analista-qa.md` | relatório próprio, 5b, ferramentas (`cc494fe`) | RF-16, RF-18; CA-04 | Arquiteto | Gerente |
| 6 | `.claude/agents/documentador.md` | na hora, em lote, sem copiar relatório (`cc494fe`) | RF-16, RF-22, RF-23; Assumption 12; CA-04, CA-08 | Arquiteto | Gerente |
| 7 | `.claude/agents/gerente-projeto.md` | Painel, M1 a M4, uma conferência, retrospectiva, relatório próprio, ferramentas (`cc494fe`) | RF-05, RF-12, RF-13, RF-16, RF-16a, RF-20; CA-04, CA-09 | Arquiteto | Documentador (o Gerente não revê o próprio papel) |
| 8 | `.claude/agents/designer-produto.md`, `arquiteto-software.md` | lista de peças; fatias (`cc494fe`) | RF-17, RF-19 | Arquiteto | Gerente |
| 9 | `docs/STATUS.md` | uma linha (§3.6). Já mudou pelo cherry-pick `017b829` e `4818e6e` (registro, ADR 0027) | spec §6 item 8 | Documentador | Gerente |
| 10 | `CHANGELOG.md` | entrada "Em revisão" (§3.7) | spec §6 item 8; `AGENTS.md` §9 | Documentador | Gerente |
| 11 | `docs/BACKLOG.md` | seção sem ordem: 8 linhas tiradas (§3.8), as outras com gatilho, papel e destino, mais os itens 1 e 7 do `SECURITY.md` §7, pela auditoria de 29/11 (`919b070`, `f63a0e9`); nada nos itens 5·0 e 5a (CA-10). Já mudou pelo cherry-pick `5d6832a` e `2a90a02` | `AGENTS.md` §9 (controle no mesmo PR) | Documentador | Gerente |
| 12 | `docs/decisoes/2026-11-27-fundacao.md`, `docs/auditorias/conversas/2026-11-29-sessao-7dZ.md` | nada além do cherry-pick (`3edb058`, `2a90a02`, `7bfc0f6`, `4818e6e`); resposta nova do dono neste PR, em linha nova | spec §6 item 9 | Documentador | Gerente |
| 13 | `specs/20261129-110000-processo-modelo-de-trabalho/spec.md` | linha "Aprovação do dono" numa linha só (`5d6aafa`); fontes, RF-23, Assumption 7, §8 e §9 com o fato do ADR 0027 (`2c83326`); ordem do dono, Assumptions 9 a 13, parte (4) do 5a e a faxina no §6 (`9336dca`); topo, RF-05 (f), CA-02, Assumptions 14 a 18, RF-24, RF-25, §6, §7 e §9 (`1ab3d7e`); "Aprovação do merge" na etapa 13 | spec §8 | Analista (merge: Engenheiro de DevOps) | Gerente |
| 14 | `specs/20261129-110000-processo-modelo-de-trabalho/plan.md`, `tasks.md` | estes arquivos | — | Arquiteto | Gerente (5b) |
| 15 | `docs/adr/0027-modelo-de-trabalho-fases-relatorios-e-registros.md` (novo) | "Aceito" depois da 5b sem "Bloqueia" | spec §8 | Arquiteto | Gerente (5b) |
| 16 | `specs/20261129-110000-processo-modelo-de-trabalho/revisao-*.md` (novos: `revisao-5.md`, `revisao-5b.md`, `revisao-7b.md`, `revisao-texto.md`, `revisao-risco.md`, `revisao-qa.md`, `revisao-10.md`) | relatório de quem revisa, uma seção por rodada | RF-16 | o próprio revisor (§5) | — |
| 17 | `SECURITY.md` | §7: gitleaks e Dependabot marcados, com prova (`131e00b`) | faxina da auditoria de 29/11 (d13); `AGENTS.md` §9 (controle em dia no mesmo PR); não é RF desta spec | Engenheiro de segurança | Auditor de risco (feito, "Libera com ressalvas", S1 a S3) |
| 18 | `docs/adr/0002`, `0003`, `0004`, `0005`, `0006`, `0018`, `0019` | só o cabeçalho de status e revisão, com a prova (`3bff8b9`) | faxina da auditoria de 29/11 (a11, d4, d12); `AGENTS.md` §3 item 3 (decisão escrita e em dia); não é RF desta spec | Arquiteto | Gerente |
| 19 | `docs/auditorias/2026-11-29-pendencias.md` (novo) | auditoria do que está aberto, do Gerente, gravada palavra por palavra (`eef1759`) | origem da faxina; `docs/guias/pastas.md` (auditorias em `docs/auditorias/`) | Documentador (texto do Gerente) | — (registro) |
| 20 | `docs/auditorias/2026-11-29-seguranca-p7.md` (novo) | prova do `SECURITY.md` §7 (`131e00b`) | prova da linha 17 | Engenheiro de segurança | Auditor de risco (feito) |

As linhas 17 a 20 entraram depois do plano, pela auditoria do Gerente de 29/11 (`docs/auditorias/2026-11-29-pendencias.md`),
para que os documentos de controle fiquem em dia no mesmo PR (`AGENTS.md` §9). Não mudam regra nem requisito.

Fora da lista, nada muda: `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`, `.claude/settings.json`,
`.claude/hooks/`, `DESIGN.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, os outros agentes (spec §7). Os agentes
`engenheiro-software`, `engenheiro-integracoes`, `engenheiro-devops` e `analista-requisitos` citam etapas por número,
que não mudou (ADR 0027, Decisão 1), e ficam como estão.

## 3. O que muda em cada arquivo
O texto exato dos itens 1 a 8 do §2 é o dos arquivos nos commits citados, mais as correções da 1ª rodada de
revisão (§3.9) (ADR 0027, Decisão 8). Achado de revisão
muda o arquivo, com uma linha em "Mudanças" deste plano.

### 3.1 `AGENTS.md`
- Topo: "e em 29/11/2026 (E77·A, E79 e E80)".
- §4: item "Sprint": item da fila ou fatia, meta, entregas e fatias antes; item grande vira fatias ou mais sprints;
  M1 a M4 (M4 por fatia); fora deles, só o que a norma não decide e é tema do dono, ou o que a spec não cobre; troca
  de conversa e publicação seguem paradas próprias. §3 item 1 não muda (CA-01).
- §5: resposta do dono na hora em `docs/decisoes/`, com o texto das opções; proposta no mesmo turno na fila ou no
  arquivo da área, como antes (a frase "a do dono em `docs/decisoes/`" saiu: não tinha fonte do dono, B3·5);
  Documentador em lote no fim de cada fatia, ou no fechamento.
- §7: item "Painel do dono" (o que é, única leitura, mensagem aponta, não é registro, sem segredo nem dado pessoal);
  item "Conversa grande" com o título "uma conversa por sprint", o gatilho novo e "o Gerente confere uma vez; de
  novo só com Bloqueia". O resto do fechamento fica como estava (CA-03). O nome "Conversa grande" fica no título,
  porque o molde, o `docs/STATUS.md` e os papéis citam `AGENTS.md` §7, "Conversa grande".
- §8: "Uma tarefa (ou fatia), uma branch" (2ª rodada do Auditor de risco; só a palavra, a regra não muda).
- §9: parágrafo "Fatia" e a retrospectiva de 3 linhas.

### 3.2 `docs/guias/processo-sdd.md`
- Topo com a aprovação de 29/11 (E79 e E80); §1 com as palavras sprint, fatia, peça, Painel.
- §2: tabela das 6 fases (com as etapas de cada uma e o momento do dono) e a tabela das etapas na ordem das fases,
  com 1 (M1), 4 (fatias), 6 (lista de peças), 5b (revisão conjunta), 7 (M2), 7b, 8 (ordem dentro da fatia), 9 a 13
  por fatia, 12 (M3 e M4); notas da fatia, da fase 6 (retrospectiva), das respostas e propostas.
- §3: os mesmos revisores na 5b e na 9; nomes dos relatórios e regra do relatório próprio.
- §4: paradas por sprint com M1 a M4; troca de conversa e publicação como paradas próprias.
- §5: `/speckit-analyze` nas etapas 5 e 5b.

### 3.3 `docs/moldes/pergunta.md`
Seção nova "Painel do dono" (campos (a) a (e) do RF-05, M1 com o porquê de caber, decisão de tela com imagem e
opções, única leitura, a mensagem aponta, não é registro, sem segredo nem dado pessoal ou de saúde). "Aprovação da
spec": no "▶ PRECISA DE VOCÊ", o link do Painel; o da spec vai em "Só para informar" (RF-06). "Ficha visual" vai no
M2. "Pedido de merge" é o M4 (com o M3 em tela). "Troca de conversa": gatilho novo, uma conferência, relatório em
`revisao-fechamento.md`. "Proibido": parada que pede ler arquivo para decidir; opção ou resposta só no Painel.

### 3.4 Skills
`falar-com-o-dono`: passo 3 com M1 a M4 e o gatilho novo; passo 3b do Painel; passo 9 e a linha das propostas com o
lote. `planejar-tarefa`: passos pelas fases 1 a 3 (M1 na etapa 1; 6 antes de 5; 5b conjunta; M2 na 7).
`construir-tarefa`: fases 4 a 6, por fatia, ordem dentro da fatia, fechamento com a retrospectiva.

### 3.5 Papéis (`.claude/agents/`)
- Revisores (código, design, dados, segurança, risco, QA): etapas 5b e 9 (QA só a 9), relatório próprio em
  `specs/<pasta>/revisao-<área>.md` com papel, rodada, data e commit; "Ferramentas": edita só o próprio relatório
  (ADR 0027, Decisão 3).
- `documentador.md`: resposta na hora com o texto das opções; lote; não copia relatório; continua o único em fila,
  `docs/STATUS.md` e `docs/decisoes/`; uma conferência do fechamento.
- `gerente-projeto.md`: M1 (corte, por que cabe), Painel, M1 a M4, uma conferência do fechamento, retrospectiva,
  relatório próprio; "Ferramentas" restrita.
- `designer-produto.md` e `arquiteto-software.md`: lista de peças (existe com o arquivo, ou nova); fatias.

### 3.6 `docs/STATUS.md` (Documentador)
Troca, no ponto da linha 19, o trecho `, ainda não escritas no `AGENTS.md`: viram regra só pelo PR de processo,
ainda por fazer (Analista de requisitos escreve a spec).` por:

~~~markdown
. **O modelo novo de trabalho entra por este PR de processo** (sprint com M1 a M4, Painel do dono, uma conversa por
  sprint, revisão do plano antes do código, fatias de até 10 tarefas), branch `chore/processo-modelo-de-trabalho`
  ([spec](https://github.com/alexandrergomes1/crm-citas/blob/chore/processo-modelo-de-trabalho/specs/20261129-110000-processo-modelo-de-trabalho/spec.md)),
  em revisão; vale depois do merge.
~~~

O resto do ponto ("O **Sprint 0 de base** …") fica. O conflito com a `fix/agenda-vazio-sem-bloquear` no
`docs/STATUS.md` é esperado (ADR 0027, Decisão 7); a frase "E77·A, E79 e E80 viram regra
só pelo PR de processo, ainda por fazer" de "Esperando o dono" fica, porque está no trecho que a `fix/` mudou; quem
a atualiza é o Documentador daquela branch, quando trouxer a `previas` depois deste merge.

### 3.7 `CHANGELOG.md` (Documentador)
Em "## Ainda não lançado", antes de "### Em revisão (PR #10, branch `feat/agenda`)…":

~~~markdown
### Em revisão (branch `chore/processo-modelo-de-trabalho`) · modelo de trabalho
Spec [`specs/20261129-110000-processo-modelo-de-trabalho/`](https://github.com/alexandrergomes1/crm-citas/tree/chore/processo-modelo-de-trabalho/specs/20261129-110000-processo-modelo-de-trabalho)
aprovada pelo dono (E77·A, E79, E80); o merge ainda espera a autorização dele. Só muda texto e regra; nada de tela,
código ou banco.
- O trabalho anda por sprint, com 4 momentos do dono: aprovar meta, entregas e fatias; aprovar a spec e as telas em
  imagem; ver as telas prontas; autorizar o merge de cada fatia.
- Um Painel do dono por sprint é a única coisa que o dono precisa ler; opções e respostas continuam gravadas no
  repositório.
- Uma conversa por sprint: fecha quando o PR da última fatia é juntado ou no primeiro resumo automático.
- Antes do código, os revisores leem juntos o plano e a lista de peças; os PRs vão em fatias de até 10 tarefas; cada
  revisor grava o próprio relatório, e o Documentador atualiza fila e estado numa passada só por fatia.
~~~

### 3.8 `docs/BACKLOG.md` (Documentador)
**Feito** (T-11 em `919b070` e faxina em `f63a0e9`). O Documentador tirou da seção sem ordem 8 linhas, pela
auditoria do Gerente de projeto (`docs/auditorias/2026-11-29-pendencias.md`, parte (c), "Já feitas ou já decididas:
saem da seção"):
- as 3 linhas "Plano da conversa…", "Avaliar o formato de trabalho…" e "Avaliar o modelo de trabalho inteiro…":
  respondidas pela E77·A, E79 e E80 e escritas como regra por este PR;
- "Prévia na Cloudflare" (decidida, E23·2·A e E80·3·A; vai para o Sprint 0, parte 2), "Travas do Claude" (repete o
  item 2 da fila), "Autonomia do Designer" (já está em `designer-produto.md`), "Acertar o CHANGELOG do 4b" (já feito)
  e "`documentador.md` cita a troca de conversa" (já cita).

Motivo: a seção sem ordem guarda só o que falta decidir ou fazer (`AGENTS.md` §5); linha cumprida ou repetida ali
engana quem lê a fila. Isto troca a regra de antes ("não tira linha antes do merge", que vinha do PR #9): as linhas
saem no mesmo PR que as cumpre, e o histórico fica no git e na auditoria. Os itens 5·0 e 5a não mudaram (CA-10).

### 3.9 Correções da 1ª rodada de revisão (29/11/2026)
Fontes: revisão do Gerente de projeto (5b, 7b e texto, no `bf8228e`), do Auditor de risco e a etapa 5
(`revisao-5.md`). Commits: `414c187` (`AGENTS.md`), `da5d492` (guia), `17b3c9a` (molde), `7432328` (skills),
`5451d5d` (papéis) e o deste plano, com o ADR 0027 e as tarefas.
- **B1:** a ordem deste PR é do dono (§1.4; ADR 0027, Decisão 7).
- **B3·5:** a proposta volta à fila ou ao arquivo da área (`AGENTS.md` §5, guia, skill, `documentador.md`).
- **C1, B2, L6:** linhas 13 e 17 a 20 do §2.
- **T1:** o Gerente monta o Painel e a conversa principal publica (molde, skill, `gerente-projeto.md`).
- **T2, R4:** uma branch por fatia, a partir da `previas`; o PR da fatia vai à `previas`, com os 5 checks
  (`AGENTS.md` §9, guia etapa 2, `construir-tarefa`).
- **T3, I1:** a retrospectiva sai em cada fechamento; se a conversa fecha antes do fim do sprint, o sprint segue na
  conversa nova, com o mesmo Painel (`AGENTS.md` §7 e §9, guia fase 6, molde, `gerente-projeto.md`).
- **T4:** com lista de peças, o Revisor de código entra sempre na 5b (E79·3·A, corte 2; guia etapa 5b).
- **T5:** as decisões da ficha vão dentro da mensagem "Aprovação da spec" (molde, `planejar-tarefa`).
- **T6:** o link do arquivo vai em "Só para informar" (molde, "Pergunta").
- **T7:** cabeçalho das 3 skills com quem revisa as mudanças de 29/11 (Analista, pendente).
- **T8:** linha "Ferramentas" no `engenheiro-dados.md`.
- **T9:** passo 7b no `planejar-tarefa`.
- **T10, L4:** quebra da linha longa do `AGENTS.md` §7.
- **T11:** "(RF-15)" do `designer-produto.md` cita a spec `specs/20261128-180247-processo-revisao/`.
- **I2:** o estado no Painel segue o `tasks.md` e os relatórios (molde, `gerente-projeto.md`).
- **L1:** `gerente-projeto.md` cita "E73 e E79·2·A". **L2:** `documentador.md` sem o parêntese da `feat/agenda`.
  **L3:** "se a IA não vê o resumo, vale só o PR" no guia e no molde. **L5:** contagem do `tasks.md`.
- **R1:** nos 6 papéis com Write (e no `engenheiro-dados.md`), no guia §3 e no `construir-tarefa`: até a trava do
  E38·A existir, o QA confere em cada fatia, com `git diff --stat`, que os commits dos revisores mexem só em
  `revisao-*.md`.
- **R2:** item (f) do Painel (riscos altos e ressalvas de risco e segurança, nas palavras deles) e, no M2, os pontos
  de acesso, saúde, dinheiro e produção da spec.
- **R3:** "acesso, dado de cliente ou de saúde, dinheiro e produção vão sempre ao dono" (`AGENTS.md` §4).
- **R5:** "mais as conferências depois de Bloqueia" (`AGENTS.md` §9, guia, `construir-tarefa`).

## 4. Fase de cada etapa e o que se juntou (RF-21)
| Etapa de hoje | Fase | O que muda | Motivo e norma |
|---|---|---|---|
| 1 Pegar a tarefa | 1 | vira "Pegar o sprint" e o M1 (meta, entregas, fatias, Painel) | E79·1·A, E79·2·A; Scrum Guide (Sprint Planning) |
| 2 Branch, 3 Spec | 1 | nada | — |
| 4 Planejar | 1 | tarefas em fatias de até 10 | E80·2·A |
| 6 Ficha visual | 2 | ganha a lista de peças (Designer + Arquiteto); deixa de ser parada própria: vai no M2; a conferência do Revisor de design passa para a 5b | E80·1·A, E79·1·A; Kanban (menos paradas, mesmo controle) |
| 5 Conferir os três | 3 | depois da 6 | a análise lê a lista de peças e a ficha (E80·1·A) |
| 5b Revisar spec e plano | 3 | **juntada** com a revisão conjunta: Gerente (fluxo e escopo) e os revisores do tipo, cada um com o próprio relatório | E80·1·A; ADR 0001 segue valendo para a parte do Gerente. Norma: Kanban (o mesmo controle num passo só, sem fila de espera entre revisores) e guia de revisão de código do Google (revisar antes de escrever o código barateia o ajuste) |
| 7 Aprovação | 3 | é o M2: spec e telas juntas, no Painel | E79·1·A |
| 7b Portão | 3 | fica; confere todos os relatórios da 5b | RF-18 ("só se constrói sem Bloqueia"); E65·4 |
| 8 Construir | 4 | por fatia, ordem: peças, servidor e banco, tela | RF-20, E80·2·A |
| 9 a 13 | 5 | por fatia; 9 numa rodada, relatório próprio; 11 é o lote do Documentador; 12 é o M4 (com o M3 em tela) | E80·2·A, E79·3·A, RF-24 |
| — | 6 | fechar: troca de conversa (regra de hoje, uma conferência) e retrospectiva de 3 linhas | E79·2·A, E79·3·A corte 4; Scrum Guide (Retrospective) |

Nenhuma etapa deixa de existir. A 5b é a única juntada; a conferência da ficha muda de etapa, não some.

## 5. Relatórios deste PR (RF-16)
Este PR ainda corre pelas regras da `previas`, mas o texto novo dos papéis já está nesta branch. Cada revisor grava o
próprio relatório no arquivo da linha 16 do §2. Se o agente carregado ainda é o da `previas` (sem Write), o
Documentador grava o relatório literal, como hoje, e diz isso no arquivo (ADR 0027, Não verificado).

## 6. Prova (`AGENTS.md` §9, tipo texto)
- **Revisão de texto por outro papel** (coluna "Revisa" do §2), em `revisao-texto.md`; nenhum "Bloqueia". Cada
  revisor confere o texto contra a spec (RF e CA) e contra este plano.
- **Etapa 10:** o Analista confere RF-01 a RF-25 e CA-01 a CA-11 por leitura e busca de texto; CA-12 fica "não
  verificado" até o primeiro sprint depois do merge. CA-10: o cherry-pick traz o item 5·0 e a fila como estão na
  `fix/` (mesmo texto); não é mudança deste PR nos itens (ADR 0027, Contexto 5).
- **Antes de enviar, na sessão:** `pnpm typecheck`, `pnpm lint`, `pnpm test` e
  `node specs/20261128-005000-fundacao-tecnica/travas-claude-propostas/decisao-com-prova.mjs origin/previas` com
  saída 0.
- **CI verde** nos jobs da `previas`.

## 7. Ordem dos commits
1. Cherry-pick dos registros (`3edb058` a `4818e6e`) · feito antes deste plano.
2. `AGENTS.md` (`436aa9f`), guia (`16e5148`), molde (`8920822`), skills (`d243986`), papéis (`cc494fe`) · Arquiteto.
3. ADR 0027, plano e tarefas · Arquiteto.
4. Etapas 5, 5b e 7b; achados aplicados nos arquivos.
5. `docs/STATUS.md`, `CHANGELOG.md`, `docs/BACKLOG.md` (§3.6 a §3.8) · Documentador, num commit.
6. Relatórios · cada revisor. Cada commit cita a spec (Conventional Commits, `docs:`).

## 8. Riscos
| Risco | Como se trata |
|---|---|
| Revisor com Write edita o que revisa | linha "Ferramentas" de cada papel; até a trava do E38·A, o QA confere em cada fatia, com `git diff --stat`, que os commits dos revisores só têm `revisao-*.md` (R1 do Auditor de risco) |
| Texto escrito antes da 5 e da 5b | o texto revisado é o dos commits citados; achado muda o arquivo; nada se junta sem 5b e 7b (ADR 0027, Decisão 8) |
| Conflito com a `fix/agenda-vazio-sem-bloquear` | conflito **esperado** no `docs/STATUS.md` (4 trechos) e no `docs/BACKLOG.md` (1 trecho), pelo `git merge-tree` desta branch (`4b5a7d3`) com a `fix/` (`c9522f6`); o Documentador da `fix/` resolve ao trazer a `previas`, como no caso A do ADR 0026 (ADR 0027, Decisão 7) |
| `docs/STATUS.md` fica com "viram regra só pelo PR de processo, ainda por fazer" em "Esperando o dono" | de propósito (§3.6); o Documentador da `fix/` atualiza ao trazer a `previas` |
| A IA não vê o primeiro resumo automático | vale só o PR da última fatia (RF-11) |
| O Painel não pode ser criado por um subagente | a conversa principal cria e atualiza; o Gerente monta o conteúdo (ADR 0027, Decisão 5) |
| Mudança em `.claude/` pede permissão do dono na hora (E38·A) | feita nesta sessão; se a permissão for revogada, o arquivo fica "pendente" no pedido de merge |

## 9. Decisões técnicas deste plano (uma linha cada; ADR 0027)
1. Fases por cima das etapas, sem renumerar; a ordem é a das fases.
2. A 5b vira a revisão conjunta do plano; a conferência da ficha vai da 6 para a 5b; a 6 deixa de ser parada própria
   (vai no M2); a 7b fica.
3. Cada revisor grava o próprio relatório, com Write restrito ao próprio arquivo.
4. Retrospectiva e conferência do fechamento em `specs/<pasta>/revisao-fechamento.md`, pelo Gerente.
5. O Gerente monta o Painel; a conversa principal publica; o registro é `docs/decisoes/`.
6. Gatilho novo sem gancho; a proposta do gancho segue no ADR 0026.
7. Registros da `fix/` trazidos por cherry-pick: este PR não espera o PR do 5·0.
8. Texto escrito direto nos arquivos; o plano aponta os commits.
9. `docs/STATUS.md`, `CHANGELOG.md` e fila pelo Documentador, com o texto do §3.6 a §3.8.
10. Skills do mercado: nenhuma nova; o Spec Kit fica e o `speckit-analyze` entra na 5b; skill nova só por ADR, quando um papel mostrar a falta.

## 10. Não verificado
- Se um subagente consegue criar ou atualizar o Painel (artefato do Claude).
- Se a IA vê, sem gancho, o primeiro resumo automático (ADR 0026).
- A resolução real do conflito com a `fix/agenda-vazio-sem-bloquear` (o `git merge-tree` mostra onde; a resolução é na `fix/`, depois deste merge).
- Se os agentes carregados numa pasta de trabalho são os da branch ou os da pasta principal (§5).
- CA-12 (primeiro sprint depois do merge).

## 11. Propostas para o futuro (`AGENTS.md` §5; o Documentador leva à fila no lote)
- Uma trava na CI que reprova o PR quando o commit de um revisor muda arquivo fora de `specs/<pasta>/revisao-*.md`
  (proposta do Arquiteto; entra, se o dono quiser, no PR das travas, E38·A1).

## Mudanças
| Data | O que mudou | Motivo |
|---|---|---|
| 29/11/2026 | plano criado | spec `dfa887d` |
| 29/11/2026 | §2 linha 1 e §3.1 com o `AGENTS.md` §8; norma na linha da 5b do §4; §9 item 10 (skills do mercado) | etapa 10 (`revisao-10.md`, P2 e P4) |
| 29/11/2026 | §2: linha 13 com os commits `9336dca` e `1ab3d7e` da spec; linhas 1 e 6 com as Assumptions no lugar do RF-24 | etapa 5, 2ª rodada (`revisao-5.md`, L8) |
| 29/11/2026 | §1.4 com a linha da fala do dono em `docs/decisoes/` (`a919485`) | a fala foi gravada pelo Documentador |
| 29/11/2026 | §1.4 com a ordem do dono (B1); §2 com as linhas 17 a 20 (C1, B2) e a linha 13 ampliada (L6); §3.1 com a proposta de volta à fila (B3·5) | revisão 5b do Gerente e etapa 5 (`revisao-5.md`) no `bf8228e` |
| 29/11/2026 | §3.8 diz o que o Documentador fez na fila (8 linhas tiradas); §3.6, §8 e §10 com o conflito esperado no merge com a `fix/` | fila em `919b070` e `f63a0e9`; `git merge-tree` no `4b5a7d3` |
