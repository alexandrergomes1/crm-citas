# Tarefas · Regra de conversa grande

- **Em dia com:** E75·A (28/11/2026), o mesmo da spec · achados 4 e 7 da revisão 5b e da etapa 5 (`revisao-5.md`)
- **Spec:** `spec.md` (`94ab491`) · **Plano:** `plan.md` · **ADR:** 0026 · **Escrito por:** Arquiteto de software ·
  **Norma:** modelo C4 e ADR
- **Regra:** um arquivo, um agente por vez; cada agente na sua pasta de trabalho (ADR 0023) e com commit só dos seus
  arquivos antes de devolver; proibido `git stash`, `git reset --hard` e `git checkout -- <arquivo>`. **[P]** = pode
  rodar junto (os arquivos não se cruzam).
- **Texto:** quem escreve copia o texto do plano §3, como está. Mudança de redação volta antes ao plano.
- **Nada se constrói** antes da etapa 5, da 5b sem "Bloqueia" e do portão 7b.

## Antes da construção (etapas 5, 5b e 7b)
- [x] **T-00 · Analista de requisitos (5):** análise do Spec Kit de spec, plano e tarefas, sem problema crítico
  (`revisao-5.md`, 1ª rodada, "Passa", `d8bc827`; achados do Arquiteto corrigidos neste plano).
- [x] **T-01 · Gerente de projeto (5b):** revisa plano, tarefas e ADR 0026 (só lê); o **Documentador** grava o
  relatório literal em `revisao-5b.md`, 3ª rodada.
- [x] **T-02 · Arquiteto:** com a 5b sem "Bloqueia", ADR 0026 passa a "Aceito".
- [x] **T-02a · Analista de requisitos (antes da T-03):** spec com "Em dia com: E73·3·A" (achado I1), RF-16 e CA-09
  com o caso B (I2), RF-03 num CA (C2) e §9 em dia (L5), com linha em "Mudanças".
- [x] **T-03 · Gerente de projeto (7b):** spec, plano e tarefas com o mesmo "Em dia com"; 5 e 5b sem "pendente" e
  sem "Bloqueia". Falhou: não se constrói.

## Commit 1 · Decisões (plano §3.8)
- [x] **T-10 · Documentador:** roda o comando do plano §3.8, que acha as 8 linhas na `feat/agenda` (as 7 da spec e a E75·A) pelo código (nunca
  pelo número) e para se um código não aparece 1 vez. Confere pelos 4 passos do plano §3.8: os 8 códigos no fim, em
  ordem; cada linha igual na `feat/agenda` (`grep -Fx`, oito vezes "1"); diff só com acréscimos; trava
  `decisao-com-prova.mjs origin/previas` com saída 0.

## Commit 2 · Regra, molde e guia (plano §3.1 a §3.3)
- [x] **T-20 · Analista de requisitos (depois da T-10):** `AGENTS.md` topo e §7; `docs/moldes/pergunta.md` topo,
  seção "Troca de conversa" e "Proibido"; `docs/guias/processo-sdd.md` §4.

## Commit 3 · `.claude/` (plano §3.4 a §3.6 e §5; E38·A: permissão do dono na hora)
- [ ] **T-C · Arquiteto, na conversa principal, com o dono presente [P com T-20 e T-40]:** `falar-com-o-dono/SKILL.md`,
  `agents/gerente-projeto.md`, `agents/documentador.md`, um de cada vez. Recusado ou sem o dono: o arquivo fica
  "pendente" na spec §9 e no pedido de merge; os outros seguem.

## Commit 4 · Estado e versões (plano §3.7 e §3.9)
- [ ] **T-40 · Documentador [P com T-20 e T-C]:** `docs/STATUS.md` §Como continuar (parte variável copiada da
  `feat/agenda`, parágrafo da regra do plano); `CHANGELOG.md`. Confere: na seção, o `diff` contra a `feat/agenda`
  mostra só o parágrafo da regra.
- [x] **T-41 · Analista de requisitos [P com T-40]:** spec §6 igual à lista do plano §2 (o "Em dia com" já foi na T-02a).

## Revisão e merge (etapas 9 a 13)
- [x] **T-90 · Revisores (plano §2, coluna "Revisa"):** Gerente (`AGENTS.md`, molde, guia, `documentador.md`,
  decisões, `docs/STATUS.md`, `CHANGELOG.md`, spec), Analista (`SKILL.md`), Documentador (`gerente-projeto.md`). Cada
  um confere o texto contra o plano §3. O Documentador grava os relatórios literais em `revisao-texto.md` (o dele,
  ele mesmo grava). Nenhum "Bloqueia".
- [x] **T-91 · QA:** veredito com a CI verde e a trava de aprovações com saída 0.
- [x] **T-92 · Analista de requisitos (10), numa instância que não fez a T-20 nem a T-41 (plano §6, D1):** RF-01 a
  RF-16 e CA-01 a CA-10, com o RF-03 conferido pela frase do `AGENTS.md` §7; CA-11 "não verificado" se não houve troca.
- [ ] **T-93 · Gerente de projeto (12):** pedido de merge no molde, com o commit e o aviso de uma linha do ADR 0026.
  A ordem dos merges já foi decidida pelo dono (E75·A, caso A): não vai como recomendação.
- [ ] **T-94 · Engenheiro de DevOps (13):** grava "Aprovação do merge" e junta só o commit autorizado.
- **Caso B** (só vale se a ordem mudar por nova decisão do dono, que hoje é a E75·A, caso A; a `feat/agenda` entraria
  antes): antes da T-93, o **Documentador** traz a `previas` para esta branch e
  resolve pelo plano §4.3, caso B (inclui tirar a linha da fila, linha 14 do plano §2); o Gerente confere.

## Depois do merge (caso A; na `feat/agenda`, fora deste PR)
- [ ] **Documentador:** na primeira vez que a `feat/agenda` trouxer a `previas`, e antes do pedido de merge da Agenda,
  resolve o conflito pelo plano §4.3, caso A; num commit próprio, tira da fila a linha "Regra de conversa grande".
  O **Gerente de projeto** confere; o **Engenheiro de DevOps** confirma a CI verde.
