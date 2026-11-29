# Revisão de texto · processo-modelo-de-trabalho

## 1ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 1 · 29/11/2026 · commit `bf8228e`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como o Gerente pediu: esta é a parte (c), a faxina contra a auditoria de 29/11 e o fim do relatório; a abertura e a parte (a) estão em `revisao-5b.md`; a parte (b) está em `revisao-7b.md`.

## (c) Revisão de texto · Libera com ressalvas

Uma conversa nova, lendo só o `AGENTS.md` e o guia, consegue seguir quase tudo:
- as 6 fases (guia l. 24-31);
- M1 a M4 (`AGENTS.md` l. 54-59, guia §4);
- o Painel (`AGENTS.md` l. 110-114, que aponta para o molde);
- a lista de peças (etapa 6, guia l. 39);
- a revisão conjunta (etapa 5b, l. 41);
- os relatórios (§3, l. 77-81);
- o Documentador em lote (etapa 11, `AGENTS.md` §5);
- o fechamento (fase 6).

Ficam duas lacunas: T2 e T3.

| # | Achado | Onde | Quem corrige |
|---|---|---|---|
| T1 | **Contradição sobre quem publica o Painel.** O molde e a skill dizem que o Gerente "monta e atualiza". O ADR diz que o Gerente monta e a conversa principal publica. | `docs/moldes/pergunta.md` l. 26; `.claude/skills/falar-com-o-dono/SKILL.md` l. 12; ADR 0027 l. 60-62 (e `gerente-projeto.md` l. 12, para o Documentador) | Arquiteto |
| T2 | **Falta a branch de cada fatia.** As etapas 8 a 13 se repetem, mas a 2 (abrir a branch) não. Não está escrito se a fatia 2 abre branch nova da `previas` depois do squash da fatia 1. | guia l. 51-52; `construir-tarefa` l. 23; `AGENTS.md` l. 127 | Arquiteto |
| T3 | **Conversa que fecha no meio do sprint**, pelo resumo automático. Não está escrito se o sprint segue na conversa nova, se o Painel continua e se a retrospectiva sai ali ou no fim do sprint. O `AGENTS.md` diz "o sprint fecha com retrospectiva" e o guia diz "no fechamento". | `AGENTS.md` l. 115-117 e 138; guia l. 53-56; molde l. 101-102 | Arquiteto |
| T4 | Para sprint de tela, não fica claro se o Revisor de código entra na 5b (ver R4). | guia l. 41 e 73; `revisor-codigo.md` l. 11 | Arquiteto (depois do Analista) |
| T5 | **O M2 parece ter duas mensagens.** "Aprovação da spec" e "Ficha visual" saem por dois papéis, contra "uma mensagem por parada". Escrever que as decisões da ficha vão dentro da mensagem "Aprovação da spec". | `planejar-tarefa` l. 21; molde l. 55 e 66-73 | Arquiteto |
| T6 | "Como está hoje: o fato, com o link do arquivo" puxa o dono para ler arquivo (contra o RF-06). Mandar o link para "Só para informar". | molde l. 44 | Arquiteto |
| T7 | O cabeçalho das 3 skills diz "Revisado por: Gerente de projeto", mas quem revisa é o Analista (plano §2, linha 4), e a revisão ainda não foi feita. | `falar-com-o-dono` l. 5; `planejar-tarefa` l. 5; `construir-tarefa` l. 6 | Arquiteto |
| T8 | O `engenheiro-dados.md` não tem a linha "Ferramentas" restrita, que o plano §3.5 dá a todos os revisores. | `.claude/agents/engenheiro-dados.md` l. 12-13 | Arquiteto |
| T9 | O `planejar-tarefa` não tem o passo da 7b. Ele só aparece em l. 25, e uma conversa nova pode pular o portão. | `.claude/skills/planejar-tarefa/SKILL.md` l. 18-21 | Arquiteto |
| T10 | A linha 120 está fora da quebra de linha do arquivo. É só aparência. | `AGENTS.md` l. 120 | Arquiteto |
| T11 | "(RF-15)" não diz de qual spec é. Não verifiquei se este PR mudou essa linha. | `designer-produto.md` l. 12 | Arquiteto |

Não há contradição com o `AGENTS.md` §3, §6 e §8: eles não mudaram (spec §7).

---

## Faxina contra a auditoria · Libera com ressalvas

**O que bate com a auditoria:**
- As 8 linhas da parte (c) saíram da fila.
- A moldura (E81·2·A) e o "custo medido" ficaram na fila, esperando o dono (fila l. 62 e 69).
- O b6 entrou (fila l. 48-49).
- Os itens d1, d5, d6, d12 (ADRs 0002 e 0003 honestos, com proposta na l. 70) e d13 estão feitos.
- A entrada do CHANGELOG é a do plano §3.7.

**O que falta:**
- **F1** · `docs/STATUS.md` l. 53-55 ainda diz que o cabeçalho do ADR 0006 "marca a revisão como pendente", mas o ADR 0006 l. 3 já diz "Aceito" (a11 e d4). Corrige: Documentador.
- **F2** · `docs/STATUS.md` l. 82-83 ainda diz "`5cf0e08` na `feat/agenda`" (d2). Corrige: Documentador.
- **F3** · O prompt em `docs/STATUS.md` l. 252 ainda diz "Pendente: nada" (d8). Ainda está no prazo, mas tem de ser corrigido no próximo fechamento. A l. 120 e as l. 192-195 contradizem a l. 19 de propósito (plano §3.6). Aceito, com a correção já prevista no `tasks.md` l. 59-63. Corrige: Documentador.
- **F4** · Os links para a branch `chore/processo-modelo-de-trabalho` (`docs/BACKLOG.md` l. 37 e 71, `docs/STATUS.md` l. 128) quebram quando a branch for apagada. Apontar para a `previas` no lote. Corrige: Documentador.

---

**Gravação:** este agente não tem Write. Pelo plano §5, o Documentador grava este relatório palavra por palavra:
- parte (a) em `specs/20261129-110000-processo-modelo-de-trabalho/revisao-5b.md`;
- parte (b) em `revisao-7b.md`;
- parte (c) e a faxina em `revisao-texto.md`.

Cada parte vai com papel, rodada 1, data 29/11/2026 e commit `bf8228e`. Depois das correções, eu confiro de novo os mesmos pontos (E16·2).

**Conversa grande:** o sinal já estava ligado (PRs #9 e #10 juntados nesta conversa, auditoria l. 161). Na próxima parada ao dono, o Gerente propõe conversa nova, depois que este passo tiver commit.

## Não verificado
- A lista real dos arquivos mudados: não rodei `git diff origin/previas...HEAD --stat`. Usei o plano e o `tasks.md`.
- Se a pasta está mesmo no commit `bf8228e`.
- O conteúdo do Painel do dono e qualquer fala do dono fora de `docs/decisoes/`, inclusive uma ordem literal para fazer este PR antes do 5·0 (B1).
- A CI do PR #11 e a trava `decisao-com-prova.mjs`.
- O `gerente-projeto.md` como texto: a revisão é do Documentador.
- Se o T11 vem deste PR ou de antes.

Arquivos principais (caminho absoluto):
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/spec.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/plan.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/tasks.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/adr/0027-modelo-de-trabalho-fases-relatorios-e-registros.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/AGENTS.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/guias/processo-sdd.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/moldes/pergunta.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/STATUS.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/BACKLOG.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/auditorias/2026-11-29-pendencias.md

---

## 2ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 2 · 29/11/2026 · commit `358282b`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como na 1ª rodada: esta é a parte (c), a faxina e o fim do relatório; a abertura e a parte (a) estão em `revisao-5b.md`; a parte (b) está em `revisao-7b.md`.

## (c) Revisão de texto · Libera com ressalvas
**Os 11 achados de texto da 1ª rodada estão corrigidos:**
- T1: molde l. 26-27 e `falar-com-o-dono` l. 12 (o Gerente monta, a conversa principal publica).
- T2: `AGENTS.md` l. 140-142, guia l. 36 e 51-53 (uma branch por fatia).
- T3: `AGENTS.md` l. 125-126 e 142-143, guia l. 54-59, molde l. 29-30 (conversa que fecha no meio do sprint).
- T4: guia l. 41.
- T5: molde l. 61-62 e 78, `planejar-tarefa` l. 21 (a ficha vai dentro da mensagem da spec).
- T6: molde l. 49-50.
- T7: cabeçalhos das 3 skills.
- T8: `engenheiro-dados.md` l. 14.
- T9: `planejar-tarefa` l. 22.
- T10: `AGENTS.md` l. 117-126.
- T11: `designer-produto.md` l. 12.

As ressalvas do Auditor de risco também entraram: R3 em `AGENTS.md` l. 58-59, R1 no guia l. 85-86.

**X1 · ressalva nova, a corrigir antes do pedido de merge.** O molde l. 33-34 criou o campo **(f)** do Painel (riscos altos e ressalvas de risco e segurança), e l. 36 criou o item **"No M2: os pontos de acesso, dado, dinheiro e produção"**. Os dois vêm do R2 do Auditor de risco, mas a spec não os tem: o RF-05 (l. 75) e o CA-02 (l. 155) só falam de (a) a (e). É regra que a spec não tem. Não bloqueia, porque só dá mais informação ao dono e não tira controle.
- **Quem corrige:** o Analista põe (f) e o item do M2 no RF-05 e no CA-02, com a fonte "Auditor de risco, R2". O Gerente leva os dois ao dono junto das Assumptions 9 a 13.

Uma conversa nova, lendo o `AGENTS.md` e o guia, agora segue também as duas lacunas da 1ª rodada: a branch de cada fatia e a conversa que fecha no meio do sprint.

## Faxina · Passa
- **F1 · feito.** `docs/STATUS.md` l. 54 diz que o ADR 0006 já está em dia.
- **F2 · feito.** `5cf0e08` não aparece mais no STATUS, na fila nem no CHANGELOG.
- **F4 · feito.** A fila não tem mais links para a branch deste PR.
  - Ainda há esse link em `docs/STATUS.md` l. 22 e `CHANGELOG.md` l. 7, nos trechos "em revisão". Pode ficar até o merge; na passada do merge, o Documentador troca pela `previas`.
- **F3 · fica para o fechamento.** É o "Pendente: nada" do prompt (`docs/STATUS.md` l. 252). Confiro na conferência do fechamento.

## O que destrava o merge, nesta ordem
1. O Analista faz a 2ª rodada da etapa 5 e corrige o X1, a spec l. 277 e a spec l. 306-307.
2. O Arquiteto corrige o plano l. 20 e o ADR l. 72, e passa o ADR 0027 para "Aceito".
3. Eu confiro de novo a 7b.
4. A mensagem ao dono, na etapa 12, leva junto: as Assumptions 9 a 13 e o X1 para ele recusar pelo número, o R1 em uma linha e o S2, o R1 e o R2 do `revisao-risco.md`.

O Documentador grava esta 2ª rodada em `revisao-5b.md`, `revisao-7b.md` e `revisao-texto.md` (esta sessão não tem Write, plano §5).

**Conversa grande:** o sinal continua ligado. Recomendo a troca de conversa logo depois do merge deste PR.

## Não verificado
- Que a pasta está no `358282b` e quais commits mudaram cada arquivo: não tenho git, só li os arquivos.
- O `gerente-projeto.md` (T1, T3, I1, L1): a revisão é do Documentador.
- O resto do `revisao-texto.md`, que não li nesta rodada (por exemplo, a parte do Analista sobre as skills).
- A CI do `358282b` e a trava `decisao-com-prova.mjs`.
- O Painel do dono, que é a fonte das Assumptions 9 a 12.

Arquivos principais:
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/spec.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/plan.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/revisao-5.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/adr/0027-modelo-de-trabalho-fases-relatorios-e-registros.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/moldes/pergunta.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/decisoes/2026-11-27-fundacao.md

---

## Documentador · gerente-projeto.md · rodada 1

Papel: Documentador · Norma: Diátaxis · rodada 1 · 29/11/2026 · commit revisado `f41f712` (último commit do arquivo:
`5451d5d`). T-90, plano §2 linha 7. Conferi `.claude/agents/gerente-projeto.md` contra `AGENTS.md` (§4, §7 e §9),
`docs/guias/processo-sdd.md` (§2, §3 "Relatório" e fase 6), `docs/moldes/pergunta.md` ("Painel do dono"), a spec
(RF-05, RF-12, RF-13, RF-16, RF-16a, RF-20, CA-04, CA-09, Assumptions 13 e 14) e o ADR 0027 (Decisões 3 a 5).

**Veredito: Libera com ressalvas.** O texto é claro e não tem regra fora da spec. Nenhum achado é contradição que
mude o que o Gerente faz; são quatro lacunas baixas, para o Arquiteto.

**Bate, sem achado**
- M1 (corte para caber numa conversa e o "por que cabe" no Painel) = RF-12, guia etapa 1.
- O Gerente monta o conteúdo do Painel e a conversa principal publica = molde l. 26-27, ADR 0027 (o T1 da 1ª rodada
  do Gerente está fechado neste arquivo).
- Estado do Painel pelo `tasks.md` e pelos relatórios = molde l. 27-29 (I2).
- Uma conferência do fechamento, de novo só depois de "Bloqueia" = RF-13, RF-16a (E79·3·A, corte 4); é o mesmo texto
  do `documentador.md`.
- Retrospectiva de 3 linhas em cada fechamento = guia l. 57-58 (RF-20).
- Relatório próprio em `revisao-5b.md`, `revisao-7b.md`, `revisao-texto.md` e `revisao-fechamento.md`, rodada nova
  acrescenta = guia §3 "Relatório" (RF-16).
- "Ferramentas": Write, Edit e Bash só para os próprios relatórios, e a conferência do QA com `git diff --stat` até a
  trava = ADR 0027 l. 56-57, Assumption 18.
- Nunca põe no Painel segredo ou dado pessoal ou de saúde = `AGENTS.md` §6 e §7 (RF-10).

**Ressalvas (baixas; quem corrige: Arquiteto)**
| # | Achado | Onde | Sugestão |
|---|---|---|---|
| D1 | Na 7b, "o relatório de design está gravado antes de a ficha ir ao dono" diz menos que o guia, que pede todos os relatórios da 5 e da 5b "gravados antes do M2". | `gerente-projeto.md` l. 12; guia l. 43 | "que os relatórios da 5 e da 5b estão gravados antes do M2" |
| D2 | Na 7b, "da 5b (todos os revisores do tipo)" não diz que, com lista de peças, o Revisor de código entra sempre (Assumption 13). | `gerente-projeto.md` l. 12; guia l. 41; spec l. 241 | "(os revisores do tipo; com lista de peças, também o Revisor de código)" |
| D3 | "Lê a fila e pega o primeiro item livre" não tem "ou o pedido literal do dono", que estão no `AGENTS.md` §5 e na etapa 1 do guia. Vem de antes deste PR, mas a etapa 1 mudou aqui. | `gerente-projeto.md` l. 3 e l. 12; guia l. 35 | "o primeiro item livre da fila ou o pedido literal do dono" |
| D4 | O `description` (l. 3), que escolhe o agente, não cita a etapa 9 (revisão de texto) nem que ele grava o próprio relatório; o corpo (l. 11 e 12) cita. | `gerente-projeto.md` l. 3 | acrescentar "9 (texto)" e "grava o próprio relatório" |

O Painel (f) e o item do M2 (Assumption 14) não estão escritos no papel, mas o papel aponta para o molde "Painel do
dono", que os tem: não é achado.

**Não verificado**
- Se o agente carregado nesta sessão é o desta branch (plano §10): li o arquivo, não o agente em uso.
- Os outros 9 papéis e as 3 skills (não são desta revisão).
## Analista de requisitos · skills · rodada 1

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK · rodada 1 · 29/11/2026 · commit revisado `f41f712`.
Gravado pelo próprio revisor (RF-16; plano §2, linha 4, coluna "Revisa"). Não escrevi as skills nem a spec.
Lidos: `.claude/skills/falar-com-o-dono/SKILL.md`, `planejar-tarefa/SKILL.md`, `construir-tarefa/SKILL.md`, contra
`AGENTS.md`, `docs/guias/processo-sdd.md`, `docs/moldes/pergunta.md`, a spec (RF, CA, Assumptions) e o plano §3.4.

**Veredito: Libera com ressalvas.** As 3 skills são curtas, só apontam e citam as fases novas (CA-09). Não achei
regra fora da spec: cada passo novo tem fonte (RF-02, RF-05, RF-11 a RF-13, RF-16 a RF-20; Assumptions 10, 11, 12,
16, 18; ADR 0027, Decisão 5). Não achei contradição que mude o resultado; achei 4 pontos que confundem quem segue a
receita ao pé da letra (K1 a K4) e 4 leves (K5 a K8).

| # | Achado | Onde | Quem corrige |
|---|---|---|---|
| K1 | **Branch da 1ª fatia aberta duas vezes.** O `planejar-tarefa` passo 2 abre a branch; o `construir-tarefa` passo 7c abre "a branch da fatia" de novo, já na 1ª fatia. O guia (etapa 2) diz que a branch da fatia **seguinte** sai da `previas` depois do merge da anterior. Escrever no 7c: "da 2ª fatia em diante; a 1ª usa a branch do passo 2 do `planejar-tarefa`". O nome "7c" também não existe no guia; melhor "2 (cada fatia)", como no guia ("a etapa 2 e as etapas 8 a 13 se repetem"). | `construir-tarefa` l. 13 e 24; `planejar-tarefa` l. 11 | Arquiteto |
| K2 | **5b sem a regra do Revisor de código e com a lista toda.** O passo 5b lista os 5 revisores; quem lê pode chamar todos sempre. A spec (Assumption 13) e o guia (etapa 5b) dizem: só os do tipo, e com lista de peças o `revisor-codigo` entra sempre. Acrescentar essas duas frases (só apontar o guia). | `planejar-tarefa` l. 20 | Arquiteto |
| K3 | **Qual molde no M1.** O passo 3 diz "nos momentos do sprint, a parada é a do molde daquele momento", mas o molde não tem parada com o nome M1: tem o Painel, "No M1", e as paradas "Pergunta", "Aprovação da spec" (M2) e "Pedido de merge" (M3 e M4). Dizer qual: M1 = "Pergunta ou aprovação de arquivo" com o Painel ("No M1"); M2 = "Aprovação da spec"; M3 e M4 = "Pedido de merge". Se o Gerente (revisor do molde) achar que falta a parada M1 no molde, o achado é dele. | `falar-com-o-dono` l. 11 | Arquiteto |
| K4 | **Fechamento no meio do sprint.** A Fase 6 do `construir-tarefa` não diz o que o `AGENTS.md` §5 e §7 dizem: se a conversa fecha antes do fim da fatia, o lote do Documentador é feito no fechamento, antes do prompt; e o sprint segue na conversa nova, com o mesmo Painel (Assumptions 12 e 15). Do jeito que está, a Fase 6 parece só vir depois do passo 13. Apontar as duas regras. | `construir-tarefa` l. 26-27 | Arquiteto |
| K5 | O passo 9 diz "Fila, `STATUS` e `CHANGELOG`: numa passada só no fim da fatia". O `AGENTS.md` §5 diz "o **resto** da fila": a proposta pode ir à fila no mesmo turno (a l. 23 da mesma skill diz isso). Trocar por "o resto da fila" e acrescentar "ou no fechamento, se a conversa fecha antes". | `falar-com-o-dono` l. 18 | Arquiteto |
| K6 | A ordem 6 → 5 → 5b → 7 → 7b está certa (guia §2: "a ordem que vale é a das fases"), mas a skill não diz isso; quem lê pensa que é erro de número. Uma frase no topo: "o número é o da etapa no guia; a ordem é a das fases". | `planejar-tarefa` l. 7-19 | Arquiteto |
| K7 | A linha "A regra vale onde está escrita" lista `AGENTS.md` §3, §6, §8 e §9, mas a skill usa também §4, §5 e §7 (pergunta ao dono, lote, conversa grande). | `construir-tarefa` l. 8 | Arquiteto |
| K8 | Os cabeçalhos dizem "revisão pendente, T-90". Depois desta rodada, apontar para esta seção de `revisao-texto.md` com o veredito. | `falar-com-o-dono` l. 5; `planejar-tarefa` l. 5; `construir-tarefa` l. 6 | Arquiteto |

Fora do escopo deste PR (já estavam na `previas`, não bloqueiam; ficam para a proposta de faxina, se o Arquiteto
quiser): o passo 1 do `falar-com-o-dono` não cita "o que a spec não cobre" (`AGENTS.md` §4; o `construir-tarefa`
l. 30 cita); o "(dedução)" no passo 0 do `construir-tarefa`; o passo 3 do `planejar-tarefa` não diz que o papel da
área também lê o antigo (guia, etapa 3).

**Sem contradição com:** `AGENTS.md` §3 a §9 (inclusive a linha do §8 "Uma tarefa (ou fatia)"), o guia §2 a §4 e o
molde ("Painel do dono", "Aprovação da spec", "Pedido de merge", "Troca de conversa", "Proibido").
Depois da correção, eu confiro de novo só K1 a K8 (E16·2).

### Não verificado
- Se a skill `construir-tarefa`, com `disable-model-invocation: true`, é carregada na pasta de trabalho com o texto
  desta branch ou da pasta principal (plano §10).
- O texto do Painel do dono (artefato): não abri.
- O molde e os papéis como texto: a revisão é do Gerente (e do Documentador, no `gerente-projeto.md`).

---

## Documentador · gerente-projeto.md · rodada 2

Papel: Documentador · Norma: Diátaxis · rodada 2 · 29/11/2026 · commit revisado `b3fe990` (último commit do arquivo:
`412cf0e`). Conferi de novo D1 a D4 com `git diff c9b062c b3fe990 -- .claude/agents/gerente-projeto.md`.

**Veredito: Libera.**

| # | Rodada 1 | Rodada 2 |
|---|---|---|
| D1 | só o relatório de design antes da ficha | **fechado:** l. 12, "que os relatórios da 5 e da 5b estão gravados antes do M2" = guia l. 43 |
| D2 | sem o Revisor de código na 5b com lista de peças | **fechado:** l. 12, "(os revisores do tipo; com lista de peças, também o Revisor de código)" = guia l. 41, Assumption 13 |
| D3 | sem "ou o pedido literal do dono" | **fechado:** l. 3 e l. 12, "o primeiro item livre da fila ou o pedido literal do dono (`AGENTS.md` §5 …)" |
| D4 | `description` sem a etapa 9 e sem o relatório próprio | **fechado:** l. 3, "9 (texto)" e "grava o próprio relatório" |

O commit só mexe nessas duas linhas do arquivo; o resto é o da rodada 1, já conferido.

**Observação (não é ressalva):** "Nunca: escolhe tarefa fora da fila" (l. 3 e l. 13) fica ao lado de "ou o pedido
literal do dono". Não contradiz o `AGENTS.md` §5, porque seguir o pedido literal não é escolher; se o Arquiteto quiser
deixar à prova de leitura errada: "fora da fila ou do pedido literal do dono".

**Não verificado**
- Se o agente carregado nas sessões é o desta branch.
- O `revisor-codigo.md`, que também mudou no `412cf0e` (não é desta revisão).

---

## Analista de requisitos · skills · rodada 2

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK · rodada 2 · 29/11/2026 · commit revisado `b3fe990`
(correção em `6555988`). Confiro só K1 a K8 (E16·2).

**Veredito: Libera.** Os 8 achados estão corrigidos, sem regra nova fora da spec e sem contradição com `AGENTS.md`,
o guia e o molde.

| # | Resultado | Onde (no `b3fe990`) |
|---|---|---|
| K1 | corrigido: passo "2 (etapa 2, cada fatia)"; a 1ª fatia usa a branch do `planejar-tarefa`, da 2ª em diante sai da `previas` depois do merge da anterior; o passo 13 volta ao 2 | `construir-tarefa` l. 13 e 24 |
| K2 | corrigido: "só os revisores do tipo de trabalho … conforme o tipo; com lista de peças, o `revisor-codigo` entra sempre" (Assumption 13) | `planejar-tarefa` passo 5b |
| K3 | corrigido: M1 = "Pergunta ou aprovação de arquivo" com o Painel; M2 = "Aprovação da spec"; M3 e M4 = "Pedido de merge" (todos existem no molde) | `falar-com-o-dono` passo 3 |
| K4 | corrigido: o resumo pode vir em qualquer passo; lote no fechamento, antes do prompt (`AGENTS.md` §5); sprint segue com o mesmo Painel (`AGENTS.md` §7) | `construir-tarefa`, Fase 6 |
| K5 | corrigido: "O resto da fila … ou no fechamento, se a conversa fecha antes" | `falar-com-o-dono` passo 9 |
| K6 | corrigido: "O número de cada passo é o da etapa no guia; a ordem é a das fases" | `planejar-tarefa`, topo |
| K7 | corrigido: "`AGENTS.md` §3 a §9" | `construir-tarefa` l. 8 |
| K8 | corrigido: cabeçalhos apontam para esta seção, com o veredito da rodada 1 | as 3 skills, l. 5-6 |

Os 3 pontos "fora do escopo" da rodada 1 seguem como estavam na `previas`; não bloqueiam.

### Não verificado
- Os mesmos da rodada 1 (skill carregada na pasta de trabalho; texto do Painel).
