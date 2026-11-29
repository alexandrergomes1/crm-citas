# Etapa 5 · análise do Spec Kit · processo-modelo-de-trabalho

## 1ª rodada · 29/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**Etapa 5 · `/speckit-analyze` (Spec Kit 1.4.5, `.claude/skills/speckit-analyze/SKILL.md`, só leitura) sobre
`spec.md` (Approved), `plan.md`, `tasks.md`, ADR 0027 e os arquivos da T-10 (`AGENTS.md`, `processo-sdd.md`, molde,
3 skills, 10 papéis), no commit `bf8228e`.** Não é revisão: é a checagem de consistência entre os três arquivos e o
texto que eles apontam (ADR 0027, Decisão 8). Constituição: `.specify/memory/constitution.md` aponta para o
`AGENTS.md`. `check-prerequisites.sh --json --require-spec --require-tasks --include-tasks` (com
`SPECIFY_FEATURE_DIRECTORY`) achou a pasta e o `tasks.md`; `.specify/extensions.yml` não existe (sem ganchos).
Conferi com git (só leitura) a `previas` (`a2c723a`) e a `fix/agenda-vazio-sem-bloquear` (`c9522f6`):
`docs/decisoes/2026-11-27-fundacao.md` l. 1 a 201 iguais à `previas`, e o arquivo inteiro igual ao da `fix/`; itens
5·0 e 5a da fila iguais aos da `fix/` (CA-10).

### Achados

| ID | Categoria | Gravidade | Onde (arquivo:linha) | Achado | Recomendação | Volta a |
|---|---|---|---|---|---|---|
| C1 | Constituição (escopo estrito) | CRITICAL | plan.md:22-47; tasks.md:39-45; diff `a2c723a..bf8228e` | O plano §2 é a "lista fechada" (CA-11; `AGENTS.md` §6, "só os arquivos que o plano permite"), mas o PR já muda 10 arquivos que não estão nela: `SECURITY.md` (T-14), `docs/adr/0002`, `0003`, `0004`, `0005`, `0006`, `0018`, `0019` (T-13), `docs/auditorias/2026-11-29-pendencias.md` (T-12, `eef1759`) e `docs/auditorias/2026-11-29-seguranca-p7.md` (T-14). A linha 11 só cita o `SECURITY.md` como fonte da fila, e a 12 só a revisão da conversa 7dZ. As T-12 a T-14 também não têm requisito na spec (são a faxina da auditoria do Gerente). | Acrescentar ao plano §2 uma linha por grupo, com o que muda, a origem (auditoria de 29/11, não um RF), quem escreve e quem revisa (o `SECURITY.md` com o Auditor de risco ou outro papel que não o Engenheiro de segurança); e uma linha em "Mudanças" do plano. Ou tirar essas mudanças deste PR. A spec não muda: o §6 já manda à lista do plano. | Arquiteto de software |
| I1 | Inconsistência (spec × papel) | MEDIUM | spec.md:121-126 (RF-20, fase 6); processo-sdd.md:53-56; gerente-projeto.md:12 | O RF-20 e o guia põem a retrospectiva em todo fechamento (fase 6, os dois gatilhos). O `gerente-projeto.md` diz "No fim do sprint, escreve a retrospectiva". Se a conversa fecha pelo resumo automático antes do fim do sprint, os textos dizem coisas diferentes. | No `gerente-projeto.md`: "Em cada fechamento (fase 6), escreve a retrospectiva de 3 linhas no `revisao-fechamento.md`". | Arquiteto de software |
| I2 | Inconsistência (Assumption × regra) | MEDIUM | spec.md:212-214 (Assumption 7); pergunta.md:27; gerente-projeto.md:12 | A Assumption 7 dizia que o estado no Painel segue o `docs/STATUS.md`. Com o Documentador em lote (RF-24), o `docs/STATUS.md` só muda no fim da fatia; no M1 e no M2 o Painel mostraria estado velho. **Corrigido na spec neste commit:** segue o `tasks.md` (tarefa com o commit de prova) e os relatórios gravados. | No molde ("Painel do dono") e no `gerente-projeto.md`, trocar "com o estado de `docs/STATUS.md`" pelo texto novo da Assumption 7. | Arquiteto de software (molde, papel); Analista de requisitos (spec, feito) |
| U1 | Rastreio | LOW | AGENTS.md:78-80; spec.md:134-136 (RF-23) | O `AGENTS.md` §5 manda a proposta do dono para `docs/decisoes/`; o RF-23 só falava da proposta de papel. É consequência do RF-22 e do RF-24, sem regra nova. **Corrigido na spec neste commit** (RF-23 cita a do dono). | Nada mais. | Analista de requisitos (feito) |
| U2 | Fato da spec (§8) | LOW | spec.md:13-18, 248-263, 268-277 | A §8 e as fontes diziam que a E77 à E81 só existiam na `fix/` e pediam ao Arquiteto a ordem com o PR do 5·0. O ADR 0027 (Contexto 5 e 6, Decisões 5 a 7) respondeu, e o git confirma: l. 193 a 201 na `previas`, o resto por cherry-pick. **Corrigido na spec neste commit** (fontes, §8 e §9, linha em "Mudanças"). O ponto "Divergência de texto a conferir" segue para a 5b. | Nada mais. | Analista de requisitos (feito) |
| L1 | Terminologia | LOW | gerente-projeto.md:12 | "confere o sinal de conversa grande (`AGENTS.md` §7, E73·1·A)": o gatilho que vale passa a ser o da E79·2·A. | Citar "E79·2·A" (ou "E73, E79·2·A", como o `AGENTS.md` §7). | Arquiteto de software |
| L2 | Fato desatualizado | LOW | documentador.md:12 | "`2026-11-28-sessao-958-parte2.md` (na `feat/agenda` até o merge dela)": a Agenda já foi juntada (PR #10, `a2c723a`) e o arquivo está na `previas`. | Tirar o parêntese. | Arquiteto de software |
| L3 | Forma | LOW | processo-sdd.md:53-54; pergunta.md (Troca de conversa, "O que é") | O guia (fase 6) e o molde dão os dois gatilhos sem a frase "se a IA não vê o resumo, vale só o PR", que está no `AGENTS.md` §7 e no RF-11. Quem lê só o guia ou o molde não a vê. | Acrescentar a frase nos dois, ou apontar para o `AGENTS.md` §7. | Arquiteto de software |
| L4 | Forma | LOW | AGENTS.md:120 | A linha 120 tem 168 caracteres (o resto do arquivo quebra em ~118); só leitura no celular e no diff. | Quebrar a linha. | Arquiteto de software |
| L5 | Estado | LOW | tasks.md:9-10, 23-27 | Quando a T-01 fechar (2ª rodada), a nota "16 (7 já feitas e 9 abertas)" passa a "8 e 8". Nesta rodada a T-01 fica aberta, com a nota da 1ª rodada. | Acertar na T-03. | Arquiteto de software |
| L6 | Escopo (descrição) | LOW | plan.md:39 (linha 13) | A linha 13 diz que a spec muda "§8 com o fato do ADR 0027"; este commit também muda as fontes, o RF-23, a Assumption 7 e o §9 (U1, U2, I2). O arquivo é o mesmo e o papel também. | Ampliar o "O que muda" da linha 13. | Arquiteto de software |

### Cobertura (requisito → onde está o texto → tarefa)

| Requisito | Tem texto e tarefa? | Onde | Nota |
|---|---|---|---|
| RF-01 a RF-04 | sim | `AGENTS.md` §4 · guia §2 e §4 · T-10 | CA-01: §3 item 1 sem mudança |
| RF-05 a RF-10 | sim | molde "Painel do dono" · `AGENTS.md` §7 · T-10 | I2 |
| RF-11 a RF-13, RF-16a | sim | `AGENTS.md` §7 · molde "Troca de conversa" · `gerente-projeto.md` · `documentador.md` · T-10 | L1, L3 |
| RF-14, RF-15, RF-17 | sim | `AGENTS.md` §4 · guia etapa 6 · `designer-produto.md`, `arquiteto-software.md` · T-10 | — |
| RF-16 | sim | guia §3 · 7 papéis · ADR 0027 D3 · T-10 | CA-04 conferido: `documentador.md` não grava mais relatório de outro |
| RF-18 | sim | guia etapa 5b e §3 · papéis dos revisores · T-10, T-02 | — |
| RF-19 | sim | `AGENTS.md` §9 · guia §2 · T-10 | este PR tem 16 tarefas, explicado no `tasks.md` |
| RF-20, RF-21 | sim | guia §2 · plano §4 · ADR 0027 D1 e D2 · T-10, T-02 | I1 |
| RF-22 a RF-24 | sim | `AGENTS.md` §5 · guia etapa 11 · `documentador.md` · skill `falar-com-o-dono` · T-10 | U1 |
| RF-25 | sim (nada muda) | fila 5·0 e 5a iguais aos da `fix/` · T-00 | CA-10 |
| CA-01 a CA-11 | sim | T-90, T-92 | C1 reprova o CA-11 como está hoje |
| CA-12 | adiado | T-92 | "não verificado" previsto |

**Constituição:** C1 é conflito com regra "deve" do `AGENTS.md` §6 (escopo estrito) e com o CA-11, por isso CRITICAL.
O resto segue o `AGENTS.md`: um papel por arquivo; quem escreveu não revisa (T-92 em outra instância; T-90 com a
coluna "Revisa"); fora de `src/`, `supabase/`, `e2e/`, `.github/`; nada de acesso, dado, dinheiro ou produção nas
Assumptions.
**Tarefas sem requisito:** T-12, T-13 e T-14 (faxina da auditoria; C1). As outras são do fluxo.
**Métricas:** 26 requisitos (RF-01 a RF-25 e RF-16a) · 12 CA · 16 tarefas deste PR · cobertura 26/26 (100%) ·
ambiguidade 0 · duplicação 0 (RF-16a repete o RF-13 de propósito) · CRITICAL 1 · HIGH 0 · MEDIUM 2 · LOW 8.

**Próximos passos:** o C1 é corrigido pelo Arquiteto antes da 5b (T-02), e esta análise roda de novo só sobre o
plano §2 (2ª rodada). O I1, o I2 e os LOW vão juntos na T-03. U1, U2 e a parte da spec do I2 já estão neste commit.

**Veredito: Não passa** (1 problema CRITICAL, critério da etapa 5 no `docs/guias/processo-sdd.md` §2). Falta só o
C1: o plano §2 cobrir os 10 arquivos de fora da lista, ou o PR deixar de mudá-los.

Não verificado:
- Se as mudanças do `SECURITY.md` §7 (prazos "antes do 1º estúdio real") mexem em produção: li só como texto; é do
  Engenheiro de segurança e de quem revisar (C1).
- A CI e `pnpm typecheck`, `lint` e `test` (não rodei; tipo texto). Rodei só a trava `decisao-com-prova.mjs`.
- Se o Claude Code mostra à IA o primeiro resumo automático, e se um subagente cria o Painel (ADR 0027, Não
  verificado).
- O texto do Painel do dono (artefato), que não li; valeu o de `docs/decisoes/`.
- A permissão do dono para os arquivos de `.claude/` (E38·A): li o texto, não a permissão.
