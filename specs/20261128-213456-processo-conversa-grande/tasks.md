# Tarefas · Regra de conversa grande

- **Em dia com:** E73·3·A (28/11/2026) · achados 4 e 7 da revisão 5b
- **Spec:** `spec.md` (`94ab491`) · **Plano:** `plan.md` · **ADR:** 0026 · **Escrito por:** Arquiteto de software ·
  **Norma:** modelo C4 e ADR
- **Regra:** um arquivo, um agente por vez; cada agente na sua pasta de trabalho (ADR 0023) e com commit só dos seus
  arquivos antes de devolver; proibido `git stash`, `git reset --hard` e `git checkout -- <arquivo>`. **[P]** = pode
  rodar junto (os arquivos não se cruzam).
- **Texto:** quem escreve copia o texto do plano §3, como está. Mudança de redação volta antes ao plano.
- **Nada se constrói** antes da etapa 5, da 5b sem "Bloqueia" e do portão 7b.

## Antes da construção (etapas 5, 5b e 7b)
- [ ] **T-00 · Analista de requisitos (5):** análise do Spec Kit de spec, plano e tarefas, sem problema crítico.
- [ ] **T-01 · Gerente de projeto (5b):** revisa plano, tarefas e ADR 0026 (só lê); o **Documentador** grava o
  relatório literal em `revisao-5b.md`, 3ª rodada.
- [ ] **T-02 · Arquiteto:** com a 5b sem "Bloqueia", ADR 0026 passa a "Aceito".
- [ ] **T-03 · Gerente de projeto (7b):** spec, plano e tarefas com o mesmo "Em dia com"; 5 e 5b sem "pendente" e
  sem "Bloqueia". Falhou: não se constrói.

## Commit 1 · Decisões (plano §3.8)
- [ ] **T-10 · Documentador:** confere pelo código as 7 linhas na `feat/agenda` e roda o comando do plano §3.8.
  Confere: `tail -7` igual à saída do comando; trava `decisao-com-prova.mjs origin/previas` com saída 0.

## Commit 2 · Regra, molde e guia (plano §3.1 a §3.3)
- [ ] **T-20 · Analista de requisitos (depois da T-10):** `AGENTS.md` topo e §7; `docs/moldes/pergunta.md` topo,
  seção "Troca de conversa" e "Proibido"; `docs/guias/processo-sdd.md` §4.

## Commit 3 · `.claude/` (plano §3.4 a §3.6 e §5; E38·A: permissão do dono na hora)
- [ ] **T-C · Arquiteto, na conversa principal, com o dono presente [P com T-20 e T-40]:** `falar-com-o-dono/SKILL.md`,
  `agents/gerente-projeto.md`, `agents/documentador.md`, um de cada vez. Recusado ou sem o dono: o arquivo fica
  "pendente" na spec §9 e no pedido de merge; os outros seguem.

## Commit 4 · Estado e versões (plano §3.7 e §3.9)
- [ ] **T-40 · Documentador [P com T-20 e T-C]:** `docs/STATUS.md` §Como continuar (parte variável copiada da
  `feat/agenda`, parágrafo da regra do plano); `CHANGELOG.md`. Confere: na seção, o `diff` contra a `feat/agenda`
  mostra só o parágrafo da regra.
- [ ] **T-41 · Analista de requisitos [P com T-40]:** spec: "Em dia com" e §6 iguais à lista do plano §2.

## Revisão e merge (etapas 9 a 13)
- [ ] **T-90 · Revisores (plano §2, coluna "Revisa"):** Gerente (`AGENTS.md`, molde, guia, `documentador.md`,
  decisões, `docs/STATUS.md`, `CHANGELOG.md`, spec), Analista (`SKILL.md`), Documentador (`gerente-projeto.md`). Cada
  um confere o texto contra o plano §3. O Documentador grava os relatórios literais em `revisao-texto.md` (o dele,
  ele mesmo grava). Nenhum "Bloqueia".
- [ ] **T-91 · QA:** veredito com a CI verde e a trava de aprovações com saída 0.
- [ ] **T-92 · Analista de requisitos (10):** RF-01 a RF-16 e CA-01 a CA-10; CA-11 "não verificado" se não houve troca.
- [ ] **T-93 · Gerente de projeto (12):** pedido de merge no molde, com o commit, a recomendação de ordem (caso A do
  plano §4.3) e o aviso de uma linha do ADR 0026.
- [ ] **T-94 · Engenheiro de DevOps (13):** grava "Aprovação do merge" e junta só o commit autorizado.
- **Caso B** (a `feat/agenda` entrou antes): antes da T-93, o **Documentador** traz a `previas` para esta branch e
  resolve pelo plano §4.3, caso B (inclui tirar a linha da fila, linha 14 do plano §2); o Gerente confere.

## Depois do merge (caso A; na `feat/agenda`, fora deste PR)
- [ ] **Documentador:** na primeira vez que a `feat/agenda` trouxer a `previas`, e antes do pedido de merge da Agenda,
  resolve o conflito pelo plano §4.3, caso A; num commit próprio, tira da fila a linha "Regra de conversa grande".
  O **Gerente de projeto** confere; o **Engenheiro de DevOps** confirma a CI verde.
