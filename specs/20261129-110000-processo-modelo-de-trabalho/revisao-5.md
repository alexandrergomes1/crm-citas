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

## 2ª rodada · 29/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**Etapa 5 · `/speckit-analyze` (Spec Kit 1.4.5, só leitura), de novo sobre `spec.md`, `plan.md`, `tasks.md`, ADR 0027
e os arquivos da T-10, no commit `358282b`**, depois das correções da 1ª rodada (plano §3.9; `414c187`, `da5d492`,
`17b3c9a`, `7432328`, `5451d5d`, `8be9963`) e da spec (`9336dca`). `.specify/extensions.yml` não existe (sem
ganchos). Conferi com `git diff --name-only a2c723a..358282b` os 40 arquivos mudados: todos estão no plano §2, linhas
1 a 20. Conferi com git a linha da ordem do dono em `docs/decisoes/` (`a919485`).

### O que fechou da 1ª rodada
- **C1:** fechado. O plano §2 tem as linhas 17 a 20 (`SECURITY.md`, ADRs 0002 a 0006, 0018 e 0019, as duas auditorias
  de 29/11), com quem escreve, quem revisa e o motivo; a spec §6 tem o item 10 (`9336dca`).
- **I1:** fechado (`gerente-projeto.md`: "Em cada fechamento (fase 6), escreve a retrospectiva"; guia, fase 6).
- **I2:** fechado (molde "Painel do dono" e `gerente-projeto.md`: estado pelo `tasks.md` e pelos relatórios).
- **L1 a L4:** fechados (`gerente-projeto.md` cita "E73 e E79·2·A"; `documentador.md` sem o parêntese; guia e molde
  com "se a IA não vê o resumo, vale só o PR"; `AGENTS.md` §7 quebrado). **L5, L6:** fechados (`tasks.md` l. 9-10;
  plano §2, linha 13, até o `2c83326`).
- **U1:** trocado. Pela ordem do Gerente (B3·5), o RF-23 voltou a falar só da proposta de papel (`9336dca`), e o
  `AGENTS.md` §5 voltou a "na fila ou no arquivo da área" (`414c187`). Spec e texto batem.

Também neste commit, pela revisão do Gerente: a spec §7 diz que o item 5a muda só o estado da parte (4), e a §9
diz que a fala do dono está em `docs/decisoes/` (`a919485`).

### Achados novos

| ID | Categoria | Gravidade | Onde (arquivo:linha) | Achado | Recomendação | Volta a |
|---|---|---|---|---|---|---|
| H1 | Cobertura (texto sem requisito, tema do dono) | HIGH, corrigido | pergunta.md:33-36; plan.md:181-182 (R2); spec.md:75-81 (RF-05), 155-158 (CA-02), 246-252 (Assumption 14) | O R2 do Auditor de risco pôs no molde o item (f) do Painel (riscos altos e ressalvas de risco e segurança) e, no M2, os pontos da spec de acesso, dado de cliente ou de saúde, dinheiro e produção. Nenhuma linha de decisão descreve isso, e a spec não o tinha. **Corrigido neste commit:** o RF-05 e o CA-02 ganharam o campo (f) e o item do M2, com a fonte "Auditor de risco, R2", e a Assumption 14, que o dono pode recusar. A Assumption não decide nada de acesso, saúde, dinheiro ou produção (`AGENTS.md` §4): só faz esses pontos chegarem ao dono. Recusada, o Arquiteto tira o texto do molde. | O Gerente mostra a Assumption 14 ao dono com as outras (9 a 18), dizendo em uma linha o risco de recusar. | Gerente de projeto |
| I3 | Cobertura (texto sem requisito, processo) | MEDIUM | AGENTS.md:126, 140-142; processo-sdd.md:36, 52-53, 58, 86 | A 1ª rodada de revisão acrescentou regras que a spec não tinha: o sprint segue na conversa nova (T3), branch e PR por fatia à `previas` (T2, R4), "uma rodada" mais as conferências depois de "Bloqueia" (R5) e a conferência do QA nos commits dos revisores (R1). São de processo. **Gravado neste commit** como Assumptions 15 a 18, à vista do dono com as 9 a 14. O R3 ("acesso, dado… vão sempre ao dono", `AGENTS.md` §4) só repete o §4 e o §5 e não precisa de requisito. | Nada mais. | Analista de requisitos (feito) |
| L7 | Fato desatualizado | LOW | plan.md:20 | "A fala ainda não tem linha em `docs/decisoes/`: o Documentador grava": a linha existe desde o `a919485`. | Citar a linha "Ordem do dono (organizar o processo agora)" e o `a919485`. | Arquiteto de software |
| L8 | Escopo (descrição) e rastreio | LOW | plan.md:29, 34, 41 | A linha 13 do §2 para no `2c83326`; não cita o `9336dca` nem este commit (topo, RF-05 (f), CA-02, Assumptions 9 a 18, RF-24, RF-25, §6, §7). As linhas 1 e 6 citam o RF-24, que agora aponta para a Assumption 12. | Ampliar o "O que muda" da linha 13; nas linhas 1 e 6, "RF-22, RF-23, Assumption 12". | Arquiteto de software |
| L9 | Estado | LOW | tasks.md:29-33 | A T-03 diz que o B3 (itens 1 a 4) e o R4 "são do Analista"; já estão na spec (`9336dca`). | Atualizar na próxima passada das tarefas. | Arquiteto de software |

### Cobertura (mudou desde a 1ª rodada)

| Requisito | Tem texto e tarefa? | Onde | Nota |
|---|---|---|---|
| RF-05 (e), Assumption 9 | sim | molde "Painel do dono" · T-10 | — |
| RF-05 (f) e M2, Assumption 14 | sim | molde l. 33-36 · T-10 | H1 |
| RF-18, Assumption 13 | sim | guia etapa 5b · T-10 | Revisor de código com lista de peças |
| RF-20, Assumptions 10 e 11 | sim | guia §2, fase 4 e 6 · `gerente-projeto.md` · T-10 | — |
| RF-24, Assumption 12 | sim | `AGENTS.md` §5 · guia etapa 11 · `documentador.md` · T-10 | — |
| RF-25 | sim | spec topo · plano §1.4 · ADR 0027 D7 · `docs/decisoes/` (`a919485`) | parte (4) do 5a |
| Assumptions 15 a 18 | sim | `AGENTS.md` §7 e §9 · guia · papéis · T-10 | I3 |
| CA-11 | sim | plano §2, linhas 1 a 20 · T-90, T-92 | C1 fechado |
| As outras linhas da 1ª rodada | sim | sem mudança | — |

**Constituição:** sem conflito com regra "deve" do `AGENTS.md`. Escopo estrito: os 40 arquivos do diff estão no plano
§2. Nada de acesso, dado, dinheiro ou produção é decidido nas Assumptions; a 14 só leva esses pontos ao dono.
**Tarefas sem requisito:** T-12, T-13 e T-14 seguem sem RF, agora com motivo escrito (controle, `AGENTS.md` §9; plano
§2, linhas 17 a 20; spec §6, item 10). Aceito.
**Métricas:** 26 requisitos (RF-01 a RF-25 e RF-16a) · 18 Assumptions · 12 CA · 16 tarefas ·
cobertura 26/26 (100%) · ambiguidade 0 · duplicação 0 · CRITICAL 0 · HIGH 1 (H1, corrigido) · MEDIUM 1 (I3,
corrigido) · LOW 3.

**Próximos passos:** o Gerente leva ao dono, numa mensagem só, as Assumptions 9 a 18 (a 14 com o risco de recusar). Os L7 a L9
vão na próxima passada do Arquiteto. Depois disso, a 2ª rodada da 5b.

**Veredito: Passa** (nenhum problema CRITICAL, critério da etapa 5 no `docs/guias/processo-sdd.md` §2). As Assumptions 9 a 18
entraram depois da aprovação e vão à vista do dono antes do pedido de merge.

Não verificado:
- A fala da ordem do dono (B1) no chat: conferi só a linha gravada em `docs/decisoes/` (`a919485`).
- A página "modelo de trabalho completo" do Painel (fonte das Assumptions 9 a 12): não a li.
- A CI e `pnpm typecheck`, `lint` e `test` (não rodei; tipo texto). Rodei só a trava `decisao-com-prova.mjs`.
- Se o Claude Code mostra à IA o primeiro resumo automático, e se um subagente cria o Painel (ADR 0027).
- O conteúdo do `SECURITY.md` e dos ADRs da faxina: conferi só que estão na lista do plano, não o texto (é do
  Auditor de risco e do Gerente).
