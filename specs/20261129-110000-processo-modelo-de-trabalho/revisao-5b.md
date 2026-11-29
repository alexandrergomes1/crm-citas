# Etapa 5b · revisão de fluxo e escopo · processo-modelo-de-trabalho

## 1ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 1 · 29/11/2026 · commit `bf8228e`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como o Gerente pediu: esta é a parte (a), com a abertura e os vereditos; a parte (b) está em `revisao-7b.md`; a parte (c), a faxina e o fim estão em `revisao-texto.md`.

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

# Revisão do PR #11 (`chore/processo-modelo-de-trabalho`, commit `bf8228e`), só leitura

Li a pasta de trabalho `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo`. Os caminhos abaixo partem dessa pasta. Esta sessão só tem Read, Grep e Glob: não rodei `git diff` e tirei a lista dos arquivos mudados do `plan.md` §2 e do `tasks.md`. Não fiz a revisão de texto do `gerente-projeto.md`: pelo plano §2, linha 7, quem revisa esse arquivo é o Documentador.

## Vereditos

| Parte | Veredito |
|---|---|
| (a) Etapa 5b: fluxo e escopo | **Bloqueia** (B1, B2) |
| (b) Etapa 7b: portão e cobertura das decisões | **Bloqueia** (G1, B3) |
| (c) Revisão de texto | **Libera com ressalvas** (T1 a T11) |
| Faxina contra a auditoria de 29/11 | **Libera com ressalvas** (F1 a F4) |

---

## (a) Etapa 5b: fluxo e escopo · Bloqueia

**B1 · A ordem da fila foi decidida por um papel. Bloqueia.**
- **Onde:**
  - `docs/adr/0027-…md` l. 66-74 (Decisão 7: "Este PR não espera o PR do item 5·0").
  - `plan.md` l. 17-18 e l. 204.
  - `spec.md` l. 140-141 (RF-25).
- **O problema:**
  - Pela E80·3·A (`docs/decisoes/2026-11-27-fundacao.md` l. 201) e pela fila (`docs/BACKLOG.md` l. 22), "as regras novas (E77, E79, E80)" são a **parte (4) do item 5a**. Esse item vem depois do 5·0, que está "livre" (l. 21).
  - O prompt gravado (`docs/STATUS.md` l. 252) põe o 5·0 em (1) e o PR de processo em (2).
  - A revisão da conversa 7dZ (`docs/auditorias/conversas/2026-11-29-sessao-7dZ.md` l. 260) já mandava levar essa ordem ao dono.
  - A pergunta E82·1 da minha auditoria nunca foi respondida nem gravada.
  - A spec diz que "a ordem dos merges é do dono" (`spec.md` l. 248), e o ADR decide essa ordem mesmo assim. A ordem da fila é tema do dono (`AGENTS.md` §5).
- **Quem corrige:**
  - O **Gerente de projeto** leva a ordem ao dono numa mensagem só: este PR antes ou depois do 5·0, e se ele conta como a parte (4) do 5a. Junto vão a E82·1 e a pergunta do "custo medido", que está na fila, l. 62.
  - O **Documentador** grava a resposta.
  - O **Arquiteto** reescreve a Decisão 7 do ADR e o plano §1.4: "a ordem dos merges é a da E8x".
  - Se o dono já deu essa ordem no chat com palavras dele, o Documentador grava a fala e este achado fecha.

**B2 · Arquivos mudados fora da lista fechada do plano. Bloqueia (CA-11, `AGENTS.md` §6, "Escopo estrito").**
- **Onde:** o `plan.md` §2 (l. 25-42) não tem:
  - `SECURITY.md` (T-14, `131e00b`);
  - os ADRs 0002 a 0006, 0018 e 0019 (T-13, `3bff8b9`);
  - `docs/auditorias/2026-11-29-pendencias.md` (`eef1759`);
  - `docs/auditorias/2026-11-29-seguranca-p7.md`.
  
  A spec §6 (l. 217-235) também não tem esses arquivos.
- **Quem corrige:** o **Arquiteto** põe as linhas no §2, com quem escreve, quem revisa e o motivo: faxina da auditoria e `AGENTS.md` §9. O **Analista** ajusta a spec §6, se for preciso.

**Ressalvas de fluxo**
- **R1 · Texto escrito antes da 5 e da 5b** (ADR 0027 l. 75-78, Decisão 8). Isso foi construir antes do portão (E65·4), "por ordem da conversa principal", que não é o dono. O desvio está escrito. Nada se junta sem 5b e 7b, mas o dono precisa saber disso em uma linha no pedido de merge.
  - **Quem corrige:** o Gerente, na etapa 12.
- **R2 · `tasks.md` l. 9-10.** São 16 tarefas numa fatia. Aceito, porque o limite de 10 só vale depois do merge.
- **R3 · Nenhuma conferência some.** Plano §4 (l. 144-159), ADR Decisão 2: a conferência da ficha foi da etapa 6 para a 5b, a 7b ficou e a revisão de texto do Gerente na etapa 9 ficou. Passa.

---


---

## 2ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 2 · 29/11/2026 · commit `358282b`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como na 1ª rodada: esta é a abertura, com os vereditos, e a parte (a); a parte (b) está em `revisao-7b.md`; a parte (c), a faxina e o fim estão em `revisao-texto.md`.

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

# 2ª rodada · PR #11, commit `358282b`

Os pontos do Bloqueia da 1ª rodada estão resolvidos, mas o portão 7b ainda não passa por dois motivos que só se resolvem com a ordem de trabalho: a etapa 5 ainda não tem 2ª rodada e o ADR 0027 ainda está "Proposto". Os caminhos abaixo partem de `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo`.

| Parte | 1ª rodada | 2ª rodada |
|---|---|---|
| (a) Etapa 5b: fluxo e escopo | Bloqueia | **Libera com ressalvas** |
| (b) Etapa 7b: portão e cobertura | Bloqueia | **Bloqueia** (só G1) |
| (c) Revisão de texto | Libera com ressalvas | **Libera com ressalvas** (uma nova, X1) |
| Faxina | Libera com ressalvas | **Passa** |

## (a) Etapa 5b · Libera com ressalvas
- **B1 · fechado.**
  - A fala do dono está gravada em `docs/decisoes/2026-11-27-fundacao.md` l. 208, com o texto inteiro: "…organize já vc aqui sem interferir na outra conversa…". É pedido literal do dono (`AGENTS.md` §5).
  - A spec l. 13-17, o plano §1.4 (l. 17-20) e o ADR 0027 l. 68-73 citam essa fala. O ADR diz que "não decide a ordem".
- **B2 · fechado.** O plano §2 tem as linhas 17 a 20 (l. 45-51), e a spec §6 tem o item 10 (l. 266-269).
- **R1 · segue.** O texto foi escrito antes do portão (ADR 0027 l. 81-84). O dono precisa saber disso em uma linha no pedido de merge. Quem faz: o Gerente, na etapa 12.
- **Ressalva nova:** três trechos ainda dizem que a fala do dono "ainda não está em `docs/decisoes/`", mas ela já foi gravada no `a919485`:
  - `plan.md` l. 20: corrige o Arquiteto;
  - ADR 0027 l. 72: corrige o Arquiteto;
  - `spec.md` l. 306-307 (§9): corrige o Analista.

