# Etapa 5 · análise do Spec Kit · processo-conversa-grande

## 1ª rodada · 28/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**Etapa 5 · `/speckit-analyze` (Spec Kit 1.4.5, `.claude/skills/speckit-analyze/SKILL.md`, só leitura) sobre
`spec.md` (Approved), `plan.md`, `tasks.md` (commit `c65fb15`) e ADR 0026.** Não é revisão: é a checagem de
consistência entre os três arquivos. Constituição: `.specify/memory/constitution.md` aponta para o `AGENTS.md`.
`check-prerequisites.sh --json --require-spec --require-tasks --include-tasks` (com `SPECIFY_FEATURE_DIRECTORY`)
achou a pasta e o `tasks.md`; `.specify/extensions.yml` não existe (sem ganchos). Conferi com git (só leitura) a
`previas` (`bb0d07a`) e a `feat/agenda` no GitHub (`git ls-remote`: `a103614`).

### Achados

| ID | Categoria | Gravidade | Onde (arquivo:linha) | Achado | Recomendação | Volta a |
|---|---|---|---|---|---|---|
| C1 | Inconsistência (fato mudou) | HIGH | plan.md:206-218; tasks.md:21-22 | A `feat/agenda` está agora no `a103614` (o `00fbccd` tirou a linha "Nota (portão 7b da Agenda)" das decisões). As 7 linhas estão nas l. 174, 175, 176, 177, 185, 186, 187, e não mais nas l. 174, 176-178, 186-188. O comando `sed -n '174p;176,178p;186,188p'` do plano copia hoje a linha errada: pula "Ordem (prompt e branch de início registrados)" e traz a "E71·1·B" e a "E73·1·A" fica de fora. A conferência da T-10 ("`tail -7` igual à saída do comando") não pega o erro, porque compara o comando com ele mesmo. O texto das 7 linhas não mudou (conferido pelo código, igual ao `ff9e9a3`). | Trocar o comando por busca pelo código (ex.: `grep -F` de cada um dos 7 códigos na 1ª coluna, nesta ordem) e trocar a conferência por uma que não dependa do comando: cada um dos 7 códigos aparece 1 vez no fim do arquivo da `previas` e a linha é igual à da `feat/agenda` (`grep -Fx`). Atualizar o "Em dia com" do plano para o `a103614`. | Arquiteto de software |
| C2 | Cobertura | MEDIUM | spec.md:52-53 (RF-03); plan.md:26, 57-66 | O RF-03 (o dono pede a troca: vale o mesmo procedimento, sem o aviso do RF-02) está na linha 2 do plano §2 ("RF-01 a RF-04"), mas nenhum texto do plano §3 o diz. Nenhum CA o confere. | No item do `AGENTS.md` §7 (plano §3.1b), uma frase curta: "Se o dono pede a troca, vale o mesmo, sem o aviso." | Arquiteto de software |
| I1 | Inconsistência (ordem das tarefas) | MEDIUM | spec.md:7-8; plan.md:3; tasks.md:3, 17-18, 37 | O "Em dia com" da spec ainda é "Ordem (revisão do fechamento e PR da conversa grande)", e o do plano e das tarefas é "E73·3·A". A T-03 (portão 7b) pede o mesmo "Em dia com" nos três, mas a T-41, que acerta a spec, vem depois, no commit 4. Assim o portão falha. | Acertar o "Em dia com" da spec para E73·3·A antes da T-03, com uma linha em "Mudanças". Na T-41 ficaria só o §6. | Analista de requisitos (spec); Arquiteto de software (tasks.md) |
| I2 | Inconsistência (spec × plano) | MEDIUM | spec.md:117-119 (RF-16), 146-148 (CA-09); plan.md:38, 267-274; tasks.md:49-50 | O caso B do plano (a `feat/agenda` entra antes) faz este PR tirar a linha "Regra de conversa grande" da fila da `previas`. A spec diz que quem tira é a `feat/agenda` e que "este PR não mexe na fila da `previas`". No caso B, o CA-09 sai reprovado ao pé da letra. | Na spec, o RF-16 e o CA-09 dizem o caso B: se a `feat/agenda` entrar antes, este PR tira a linha, e quem faz é o Documentador. É mudança de texto e regra, sem nova aprovação (`AGENTS.md` §4), e entra em "Mudanças". | Analista de requisitos |
| D1 | Constituição (quem faz não revisa) | MEDIUM | plan.md:26-28, 298; tasks.md:25, 45 | O Analista escreve o `AGENTS.md`, o molde e o guia (T-20) e depois confere, na etapa 10 (T-92), os CA-01, CA-03, CA-04, CA-07 e CA-08, que são desses mesmos arquivos. A etapa 9, feita pelo Gerente, cobre a revisão, e há o precedente do 4b. Mesmo assim, o arquivo de papel do Analista diz "nunca revisa o que você mesmo fez". | O plano diz qual instância faz a T-92: uma instância do Analista que não fez a T-20. Ou diz por que a etapa 10 não conta como revisão. | Arquiteto de software |
| L1 | Fato | LOW | adr/0026:13; plan.md:207-208 | "iguais no `ff9e9a3`" vem citado como conferência do `23d4e6a`. Mas o `23d4e6a` tem 178 linhas e nele não estão as 3 linhas E73. Elas só existem a partir do `ff9e9a3`. | Citar o `ff9e9a3` (ou o `a103614`, C1) como fonte das 7 linhas. | Arquiteto de software |
| L2 | Fato desatualizado | LOW | plan.md:262, 323; adr/0026:67-69 | A trava reprova pela linha "Nota (portão 7b da Agenda)", mas essa linha não está mais nas decisões da `feat/agenda` (`00fbccd`). | Reescrever o risco e a conferência do caso A: o erro esperado sai. | Arquiteto de software |
| L3 | Rastreio | LOW | plan.md:177; spec.md:68-70 | O RF-06a manda gravar o relatório do Gerente a cada rodada. O texto do plano para o `documentador.md` grava o relatório "com Aprovado" e, com "Bloqueia", só manda corrigir. O "Faz" geral já cobre a gravação, mas o trecho novo diz menos que a spec. | "Grava o relatório literal do Gerente a cada rodada; com Aprovado, faz commit…" | Arquiteto de software |
| L4 | Referência | LOW | spec.md:60; plan.md:177 | O formato aponta para `docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md`, que a `previas` não tem até o merge da `feat/agenda`. O texto descreve as colunas, e isso basta para usar. | Deixar como está ou acrescentar "(na `feat/agenda` até o merge)". | Arquiteto de software |
| L5 | Estado | LOW | spec.md:204-205 | O §9 diz que a 5b "ainda não foi conferida de novo", mas a 2ª rodada já saiu (Libera com ressalvas). Diz também que a etapa 5 não foi feita, e esta é a 1ª rodada. | Atualizar junto do I1. | Analista de requisitos |
| L6 | Forma | LOW | plan.md:81-84 | No molde, as linhas "Só sai quando" e "Uma parada só" são regra para quem escreve e vêm antes de "▶ PRECISA DE VOCÊ". Quem lê pode achar que entram na mensagem. | Marcar as duas como "(regra; não vai na mensagem)". | Arquiteto de software |

### Cobertura (requisito → onde no plano §3 → tarefa)

| Requisito | Tem texto e tarefa? | Onde | Nota |
|---|---|---|---|
| RF-01, RF-02, RF-04 | sim | §3.1b, §3.5 · T-20, T-C | — |
| RF-03 | **não** | — | C2 |
| RF-05, RF-06, RF-07 | sim | §3.6 · T-C | L4 |
| RF-06a | sim | §3.1b, §3.2b, §3.5c, §3.6b · T-20, T-C | L3 |
| RF-08, RF-09 | sim | §3.2b · T-20 | campos mínimos completos |
| RF-10, RF-11 | sim | §3.1b, §3.2b, §3.6b, §3.7 · T-20, T-C, T-40 | — |
| RF-12, RF-13, RF-14 | sim | §3.2b, §3.1b · T-20 | todos os campos do RF-14 |
| RF-15 | sim | §3.1 a §3.6 · T-20, T-C | âncoras conferidas nos 5 arquivos atuais |
| RF-16 | sim | §3.8, §4 · T-10, depois do merge | C1, I2 |
| CA-01 a CA-08 | sim | T-90, T-92 | D1 |
| CA-09 | em parte | T-10 | I2 |
| CA-10 | sim | plano §2 · T-90 | — |
| CA-11 | adiado | T-92 | "não verificado" previsto |

**Constituição:** sem conflito com regra "deve" do `AGENTS.md` (um papel por arquivo, ordem do commit 1 antes do
`AGENTS.md`, `.claude/` com o dono presente, fora de `src/`, `supabase/`, `e2e/`, `.github/`). D1 é ponto a deixar claro, não
violação: há o precedente do 4b e a revisão da etapa 9.
**Tarefas sem requisito:** nenhuma (T-00 a T-03 e T-90 a T-94 são do fluxo).
**Métricas:** 17 requisitos (RF-01 a RF-16 e RF-06a) · 11 CA · 15 tarefas · cobertura 16/17 (94%) · ambiguidade 0 ·
duplicação 0 · CRITICAL 0 · HIGH 1 · MEDIUM 4 · LOW 6.

**Próximos passos:** o C1 é corrigido antes da T-10, e o I1 antes da T-03. O C2, o I2 e o D1 vão de preferência
junto, na mesma volta ao Arquiteto e ao Analista. O resto é opcional.

**Veredito: Passa** (nenhum problema CRITICAL, critério da etapa 5 no `docs/guias/processo-sdd.md` §2). Os achados
C1 e I1 têm de estar corrigidos antes do portão 7b.

Não verificado:
- Que a `feat/agenda` não muda de novo entre esta leitura (`a103614`) e a T-10.
- O resultado real do merge entre `previas` e `feat/agenda` (não rodei merge nem a trava `decisao-com-prova.mjs`).
- A CI e `pnpm typecheck`, `lint` e `test` (não rodei; tipo texto).
- Se o Claude Code mostra à IA que a conversa foi resumida (ADR 0026 §Não verificado).
- Os 3 arquivos de `.claude/`: li o texto de hoje só para conferir as âncoras do plano. Não conferi a permissão
  do dono (E38·A).
