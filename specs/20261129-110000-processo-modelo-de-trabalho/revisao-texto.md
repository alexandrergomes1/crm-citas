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
