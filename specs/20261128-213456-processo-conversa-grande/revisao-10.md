# Etapa 10 · conferência do pedido · processo-conversa-grande

> Relatório literal do Analista de requisitos, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## T-92 · 28/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**T-92 (etapa 10), pasta wt-processo no commit 5335c74. Só li, não editei e não fiz commit.**

Nesta pasta, `AGENTS.md` é o arquivo da pasta wt-processo. "Molde" é `docs/moldes/pergunta.md`; "Doc." é `.claude/agents/documentador.md`; "Ger." é `.claude/agents/gerente-projeto.md`; "Dec." é `docs/decisoes/2026-11-27-fundacao.md`.

| Item | Resultado | Onde |
|---|---|---|
| RF-01 | cumprido | AGENTS.md:101-103 (sinal da ferramenta ou PR juntado, o que vier primeiro; sem o aviso, vale só o PR; Gerente confere a cada parada e entrega); Ger.:11-12 |
| RF-02 | cumprido | AGENTS.md:104 (Gerente avisa e propõe); Ger.:12 ("sem trocar sozinho"); AGENTS.md:108-109 |
| RF-03 | cumprido | AGENTS.md:108, a frase exata "Se o dono pede a troca, vale o mesmo, sem o aviso." |
| RF-04 | cumprido | AGENTS.md:103-104 ("termina só o passo atual, com commit"); Molde:82 |
| RF-05 | cumprido | Doc.:12 (cada fala desde a última revisão gravada, contra decisões, fila, estado, specs e guias, no formato da 958 parte 2, com os 4 campos); AGENTS.md:104-105 |
| RF-06 | cumprido | Doc.:12 (o que faltar, cada papel grava no seu arquivo; o que depende do dono vira pendência no prompt e no `docs/STATUS.md`); Molde:76-78 |
| RF-06a | cumprido | Ger.:12 (revê revisão, decisões, STATUS, fila e prompt; dá "Aprovado" ou "Bloqueia"; com "Bloqueia" volta e confere de novo, E16·2); Doc.:12 (não confere o próprio trabalho; grava o relatório literal do Gerente); AGENTS.md:105-106 |
| RF-07 | cumprido | Doc.:12 (arquivo em `docs/auditorias/conversas/<…>.md`; relatório do Gerente no mesmo arquivo; commit na branch de início) |
| RF-08 | cumprido | Molde:84-96 (prompt pronto com a branch); `docs/STATUS.md`:125 |
| RF-09 | cumprido | Molde:84-96 (bloco `text`; 1ª linha `Branch de início:`; repositório, o que ler, regras, próximo passo e pendente, o que é do dono, proibições fixas); AGENTS.md:107-108; Molde:117 |
| RF-10 | cumprido | Doc.:12 (grava no `docs/STATUS.md` §Como continuar com o mesmo texto, antes da mensagem); `docs/STATUS.md`:127-131 (só vale o que está ali, o anterior fica no git) |
| RF-11 | cumprido | Molde:99-100; `docs/STATUS.md`:130-131; Doc.:12 (a branch tem de estar no GitHub antes da mensagem) |
| RF-12 | cumprido | Molde:98 |
| RF-13 | cumprido | AGENTS.md:108-109 ("Só o dono troca e abre a conversa nova"); Molde:101 |
| RF-14 | cumprido | Molde:74-107, com todos os campos (título com código, Gerente e Kanban :75; ▶ :80; o que é :81-82; revisão em uma linha com link :83-84; bloco :84-96; opções :101-102; recomendação :103; Revisado por com veredito e link :104; voltar atrás :105; aviso no celular :107); só sai com "Aprovado" :76-78; uma parada :79 |
| RF-15 | cumprido | os 5 destinos: AGENTS.md:3 e 101-109; `.claude/skills/falar-com-o-dono/SKILL.md`:3 e passo 3 (igual ao plano, T-90); Ger.:3, 11 e 12; Doc.:11-12; Molde:74 |
| RF-16 | cumprido | Dec.:166-173, as 8 linhas na ordem (4 "Ordem", E73·1·A, ·2·A, ·3·A, E75·A); cada uma é igual à da `origin/feat/agenda` (8eb379b, comparei linha a linha); os links das l. 174 e 178 estão como na feat/agenda; `docs/BACKLOG.md` não muda (caso A, contagem 0) |
| CA-01 | cumprido | AGENTS.md:101-109 |
| CA-02 | cumprido | Ger.:11 ("Quando") e :12 ("Faz"); Doc.:12 ("Faz": revisão e registro no STATUS) |
| CA-03 | cumprido | Molde:74-107; SKILL.md, passo 3 |
| CA-04 | cumprido | Molde:86-96 |
| CA-05 | cumprido | `docs/STATUS.md`:127-131; o prompt gravado começa com `Branch de início: feat/agenda` (:136) |
| CA-06 | cumprido | Doc.:12; Ger.:12; Molde:76-78 e :104 |
| CA-07 | cumprido | AGENTS.md:103-104 e :108-109; Molde:79 e :101; `docs/guias/processo-sdd.md`:57-58 |
| CA-08 | cumprido | Molde:98 |
| CA-09 | cumprido até aqui | 8 linhas iguais às da feat/agenda e BACKLOG sem mudança (ver RF-16); a parte "na `previas`, depois do merge" fica não verificada |
| CA-10 | cumprido | os 17 arquivos do `git diff --name-only origin/previas...HEAD` estão todos na lista do plan.md §2 (itens 1-13; o 14 não muda, caso A); nenhum em `src/`, `supabase/`, `e2e/` ou `.github/` |
| CA-11 | não verificado | não houve troca de conversa depois do merge |

**Veredito: Libera.** Os 16 RF e os CA-01 a CA-10 foram cumpridos no texto. O CA-11 fica não verificado, como manda a própria spec.

**Uma observação, que não é nenhum dos itens acima.** O prompt que já está em `docs/STATUS.md`:125-160 manda começar na `feat/agenda`. Hoje essa branch ainda não tem este `AGENTS.md` §7 nem este STATUS. Pelo RF-11, isso só se cumpre quando a `feat/agenda` trouxer a `previas` (caso A, E75·A). Recomendo que o Gerente confira esse ponto na hora dessa junção. Não bloqueia.

Não verificado:
- CA-11: não houve troca de conversa.
- CA-09 na `previas` depois do merge. Também não verifiquei a tirada futura da linha "Regra de conversa grande" da fila da `feat/agenda`.
- CA-10 no PR do GitHub: conferi só o diff local contra `origin/previas`, não a lista de arquivos do PR.
- A CI.
- O conteúdo do prompt gravado no STATUS (o próximo passo da Agenda, E69·A) contra as falas do dono: está fora destes itens.
- As falas do dono contra a conversa original: confiei no que está gravado em `docs/decisoes/`.

Arquivos lidos (todos na pasta /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo):
- specs/20261128-213456-processo-conversa-grande/spec.md
- specs/20261128-213456-processo-conversa-grande/plan.md
- AGENTS.md
- docs/moldes/pergunta.md
- docs/STATUS.md
- docs/decisoes/2026-11-27-fundacao.md
- docs/guias/processo-sdd.md
- .claude/agents/gerente-projeto.md
- .claude/agents/documentador.md
- .claude/skills/falar-com-o-dono/SKILL.md
