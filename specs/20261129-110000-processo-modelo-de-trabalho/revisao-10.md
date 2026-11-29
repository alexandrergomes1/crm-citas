# Etapa 10 · Conferir o pedido · processo-modelo-de-trabalho

## Rodada 1 · 29/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 (verificação de requisitos) e BABOK (avaliação da solução) ·
rodada 1 · 29/11/2026 · commit revisado `f41f712` (mais `5137c4c`, que só acerta a spec §6, §7 e §9). Instância que
não escreveu a spec e não fez a etapa 5 (T-92). Gravado pelo próprio revisor (RF-16).

Como conferi: leitura e busca de texto em `AGENTS.md`, `docs/guias/processo-sdd.md`, `docs/moldes/pergunta.md`, as 3
skills e os papéis em `.claude/agents/`, contra as linhas de `docs/decisoes/2026-11-27-fundacao.md` l. 194 a 208 e a
spec; `git diff --stat origin/previas...HEAD` para o escopo.

**Veredito: Cumprido com ressalvas.** Todas as escolhas do dono (E77·A, E79·1·A a ·3·A, E80·1·A a ·3·A) estão
escritas como regra. Ficam 4 ressalvas (P1 a P4), nenhuma bloqueia; P1 e P2 têm de ir à vista do dono no pedido de
merge.

### 1. O pedido do dono, item por item

| Pedido | O que o dono escolheu (linha de decisão) | Onde está escrito | Resultado |
|---|---|---|---|
| E77·A (l. 194) | trabalhar como empresa: ver o que lhe cabe, as etapas, onde precisa dele, o que será feito, as entregas | `AGENTS.md` §4 (sprint, M1 a M4) e §7 (Painel); molde "Painel do dono" (a), (b), (c), (e) e "No M1" (meta, entregas, fatias); guia §2 (fases com o momento do dono) e §4 | Cumprido. O nome "sprint" veio da E79·1·A |
| E79·1·A (l. 196) | sprint por entrega, 4 momentos: meta e entregas; spec e telas em imagem com opções; telas prontas; merge | `AGENTS.md` §4 (M1 a M4); guia §2 e §4; molde "Aprovação da spec" e "Pedido de merge" | Cumprido. O M1 traz também as fatias, por causa da E80·2·A (spec §8) |
| E79·2·A (l. 197) | um sprint por conversa; fecha no PR juntado ou no primeiro resumo automático; sprint cortado para caber | `AGENTS.md` §7 "Conversa grande: uma conversa por sprint"; guia etapa 1 e fase 6; molde "Troca de conversa"; `gerente-projeto.md` (corte no M1) | Cumprido. "PR juntado" lido como o da última fatia (Assumption 1) |
| E79·3·A (l. 198) corte 1 | itens grandes viram sprints menores | `AGENTS.md` §4 ("vira fatias ou mais de um sprint"); guia etapa 1 | Cumprido |
| E79·3·A corte 2 | antes de construir, o Revisor de código confere no plano quais peças vão ser criadas | guia etapa 5b ("com lista de peças, o Revisor de código entra sempre") | Cumprido com ressalva P3 |
| E79·3·A corte 3 | cada revisor grava o próprio relatório, sem cópia | guia §3 "Relatório"; os 6 revisores e o `gerente-projeto.md`; `documentador.md` ("Não copia relatório") | Cumprido |
| E79·3·A corte 4 | fechamento conferido uma vez, de novo só com bloqueio | `AGENTS.md` §7; guia fase 6; molde "Troca de conversa"; `gerente-projeto.md`, `documentador.md` | Cumprido |
| E80·1·A (l. 199) | lista de peças na fase de desenho; revisão conjunta do plano por todos os revisores (design, código, banco, segurança, risco) antes do código | guia etapas 6 e 5b, §3; `designer-produto.md`, `arquiteto-software.md`, os revisores | Cumprido com ressalva P1 |
| E80·2·A (l. 200) | PRs em fatias de até 10 tarefas; cada uma funciona sozinha, testada, revisada numa rodada; o dono autoriza o merge de cada uma | `AGENTS.md` §4 (M4 por fatia), §8 (branch por fatia) e §9 "Fatia"; guia §2 "Fatia"; `arquiteto-software.md` | Cumprido |
| E80·3·A (l. 201) | Sprint 0 de base, item 5a, depois da Agenda e antes do item 6, em 4 partes; a (4) são as regras novas | este PR é a parte (4) (spec RF-25); `docs/BACKLOG.md` item 5a igual ao da `fix/agenda-vazio-sem-bloquear`; nenhum arquivo das partes (1) a (3) | Cumprido |
| Ordem do dono de 29/11 (l. 208) | organizar o processo agora, em paralelo ao 5·0, sem interferir na outra conversa e de modo que ela entenda depois; "define tudo, configura tudo, tapa todo erro, avalia tudo […], revisa, estrutura, e depois começa pela ordem adequada"; "Se precisar skill do mercado avalie" | PR próprio (`chore/processo-modelo-de-trabalho`), sem tocar na `fix/`; `tasks.md` "Depois do merge" e plano §3.6 dizem à outra conversa como resolver o conflito; faxina da auditoria (plano §2, linhas 17 a 20); revisões 5, 5b, 7b, risco e texto | Cumprido com ressalva P2 |

### 2. Requisitos e critérios de aceite (spec §2 e §3)

| Item | Resultado | Prova (onde) |
|---|---|---|
| RF-01 a RF-04 · CA-01 | Cumprido | `AGENTS.md` §4, item "Sprint"; §3 item 1 sem mudança (`git diff`); guia etapa 7 |
| RF-05 a RF-10 · CA-02 | Cumprido | molde "Painel do dono" com (a) a (f), "No M2", "Decisão de tela", "A mensagem do chat", "Não é registro", "Nunca leva"; `AGENTS.md` §7, item "Painel do dono" |
| RF-11 a RF-13, RF-16a · CA-03 | Cumprido | `AGENTS.md` §7 "Conversa grande"; molde "Troca de conversa" com o gatilho novo |
| RF-14, RF-15 | Cumprido | `AGENTS.md` §4; guia etapas 1 e 6 |
| RF-16 · CA-04 | Cumprido | guia §3 "Relatório"; `revisor-codigo`, `revisor-design`, `engenheiro-dados`, `engenheiro-seguranca`, `auditor-risco`, `analista-qa`, `gerente-projeto`; `documentador.md` sem "relatório literal" e ainda o único em fila, `docs/STATUS.md` e `docs/decisoes/` |
| RF-17, RF-18 · CA-05 | Cumprido (P1, P3) | guia etapas 6 e 5b, com a Assumption 13, `/speckit-analyze` como opção e "Só se constrói sem nenhum Bloqueia" |
| RF-19 · CA-06 | Cumprido | `AGENTS.md` §9 "Fatia"; guia §2 "Fatia" |
| RF-20, RF-21 · CA-07 | Cumprido com ressalva P4 | guia §2 (6 fases, ordem dentro da fatia, retrospectiva, fase de cada etapa), §4 com M1 a M4; plano §4 |
| RF-22 a RF-24 · CA-08 | Cumprido | `AGENTS.md` §5 (resposta na hora, proposta, Documentador em lote); `documentador.md` |
| CA-09 | Cumprido (ressalvas de texto K1 a K8 em `revisao-texto.md`) | `gerente-projeto.md` (Painel, corte no M1, retrospectiva); `falar-com-o-dono` passo 3b; `planejar-tarefa` e `construir-tarefa` com as fases |
| RF-25 · CA-10 | Cumprido | itens 5·0 e 5a da fila iguais, letra por letra, aos da `origin/fix/agenda-vazio-sem-bloquear` (vieram do cherry-pick, plano §6); nenhum arquivo do Sprint 0 criado |
| CA-11 | Cumprido | `git diff --stat origin/previas...HEAD`: 40 arquivos, todos na lista do plano §2; nada em `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`, `DESIGN.md`, `ARCHITECTURE.md` |
| CA-12 | Não verificado | só no primeiro sprint depois do merge |

### 3. Ressalvas

| # | Ressalva | Por quê | Quem faz |
|---|---|---|---|
| P1 | **"Todos os revisores" lido como "os do tipo".** A E80·1·A diz "revisão conjunta do plano por todos os revisores (design, código, banco, segurança e risco)". A spec lê como os revisores do tipo de trabalho (Assumption 13): num sprint de texto não entra o revisor de banco. É uma leitura do papel sobre uma fala do dono. | O dono pode querer todos sempre. A Assumption 13 já está na lista que vai à vista dele (spec §4). | Gerente de projeto: mostrar a Assumption 13 em uma linha no pedido de merge, para o dono recusar pelo número |
| P2 | **"Se precisar skill do mercado avalie" não tem registro.** A ordem do dono (l. 208) pede para avaliar skills do mercado e do GitHub "se precisar". Não achei em nenhum arquivo deste PR (spec, plano, ADR 0027, auditoria de 29/11, fila) se a avaliação foi feita, nem a conclusão. O projeto já usa o Spec Kit 1.4.5 (guia §5), que é solução de mercado, mas isso não está escrito como resposta a esse pedido. | `AGENTS.md` §3 item 6 (reuse antes de criar) e §5 (proposta nunca fica só na conversa). | Arquiteto de software: registrar no plano (ou numa linha do ADR 0027) a avaliação feita, ou, se não foi feita, uma proposta na fila (seção sem ordem, pelo Documentador); o Gerente diz isso ao dono em uma linha no pedido de merge |
| P3 | **Corte 2 só pela metade nos papéis.** O guia diz que, com lista de peças, o Revisor de código entra sempre na 5b; mas o `revisor-codigo.md` diz "em trabalho de código" e "lê … a lista de peças", sem dizer que entra também em sprint de tela e que confere quais peças vão ser criadas (E79·3·A, corte 2). Quem chama o papel pode deixá-lo de fora num sprint só de tela. | O guia vale (está acima do papel, `AGENTS.md` §6), mas o papel deve só apontar sem divergir. | Arquiteto: uma frase no `revisor-codigo.md` ("Quando" e "Faz"); o Gerente confere (plano §2, linha 5) |
| P4 | **Plano sem o §8 e uma linha do §4 sem norma.** (a) O `fcfde6e` mudou o `AGENTS.md` §8 ("Uma tarefa (ou fatia), uma branch"), mas o plano §2 linha 1, §3.1 e "Mudanças" não citam o §8; a spec já foi acertada (`5137c4c`). (b) No plano §4, a 5b é a única etapa "juntada", e a linha dá o motivo (E80·1·A, ADR 0001), mas não uma norma, que o RF-21 pede. | RF-21; `AGENTS.md` §3 item 3; CA-11 (a lista do plano tem de dizer o que muda). | Arquiteto: §2 linha 1, §3.1 e "Mudanças" do plano com o §8; a norma na linha da 5b (por exemplo, guia de revisão de código do Google ou Kanban) |

Também à vista do dono antes do merge, como a spec §4 já manda: as Assumptions 9 a 18 (entraram depois da aprovação),
inclusive a 16, que é a fonte da linha nova do `AGENTS.md` §8.

### 4. O que falta para o "Pronto" (`AGENTS.md` §9), fora desta etapa
- T-04: 3ª rodada do portão 7b (a 2ª deu "Bloqueia" só pelo G1, o ADR 0027 ainda "Proposto"; o `fcfde6e` passou o
  ADR a "Aceito", mas a 7b não foi conferida de novo).
- T-90: as partes do Gerente e do Documentador; a correção dos K1 a K8 e a minha conferência de novo.
- T-91: veredito do QA, com CI verde e a trava com saída 0.
- T-93 e T-94: pedido de merge e "Aprovação do merge".

### Não verificado
- CA-12 (primeiro sprint depois do merge).
- O texto do Painel do dono (https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9) e a página "modelo de trabalho
  completo", fonte das Assumptions 9 a 12: não abri; valeu o texto de `docs/decisoes/`.
- A fala da ordem do dono no chat: conferi só a linha gravada (l. 208), não a conversa.
- Se a avaliação de skills do mercado (P2) foi feita na conversa sem ser gravada.
- A CI do PR #11.
- Se os papéis e skills carregados numa pasta de trabalho são os da branch ou os da pasta principal (plano §10).

## Rodada 2 · 29/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK · rodada 2 · 29/11/2026 · commit revisado `b3fe990`
(correções em `412cf0e`, P3, e `b3fe990`, P2 e P4). Confiro só P2 a P4 (E16·2); o P1 vai ao dono no pedido de merge.

**Veredito final: Cumprido.** O pedido do dono (E77·A, E79·1·A a ·3·A, E80·1·A a ·3·A e a ordem de 29/11) está
escrito como regra, item por item; RF-01 a RF-25 e CA-01 a CA-11 cumpridos; CA-12 "não verificado". Resta só o P1,
que não é falha de texto: é a leitura da Assumption 13, que o dono aceita ou recusa pelo número.

| # | Resultado | Onde (no `b3fe990`) |
|---|---|---|
| P1 | **com o dono:** a Assumption 13 ("todos os revisores" lido como "os do tipo") vai em uma linha no pedido de merge (T-93), pelo Gerente de projeto | spec §5, Assumption 13 |
| P2 | corrigido: a avaliação das skills do mercado está escrita, com a conclusão (nenhuma nova; o Spec Kit fica; `speckit-analyze` na 5b; skill nova só por ADR) e a norma (`AGENTS.md` §3 itens 3 e 6). O Gerente diz isso ao dono em uma linha no pedido de merge | ADR 0027, Decisão 10; plano §9 item 10 |
| P3 | corrigido: o Revisor de código entra na 5b em todo sprint com lista de peças, também só de tela, e "confere quais peças vão ser criadas" (E79·3·A, corte 2). O `gerente-projeto.md` (7b) também cita o Revisor de código com lista de peças | `revisor-codigo.md` (descrição, "Quando", "Faz"); `gerente-projeto.md` "Faz" |
| P4 | corrigido: (a) o plano cita o `AGENTS.md` §8 no §2 linha 1, no §3.1 e em "Mudanças"; (b) a linha da 5b juntada no §4 tem norma (Kanban e guia de revisão de código do Google), como o RF-21 pede | plano §2, §3.1, §4, "Mudanças" |

Para o "Pronto" (`AGENTS.md` §9) continuam fora desta etapa: T-04 (7b, 3ª rodada), o resto da T-90, T-91 (QA), T-93
e T-94.

### Não verificado
- P2: que a avaliação foi feita mesmo pela conversa principal em 29/11 (ADR 0027 diz isso; não vi a conversa).
- Os mesmos da rodada 1 (CA-12, Painel do dono, CI do PR #11, papéis carregados na pasta de trabalho).
