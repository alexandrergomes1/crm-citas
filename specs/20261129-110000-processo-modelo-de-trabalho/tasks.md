# Tarefas · Modelo de trabalho

- **Em dia com:** E81·3·A (29/11/2026), o mesmo da spec
- **Spec:** `spec.md` (`dfa887d`) · **Plano:** `plan.md` · **ADR:** 0027 · **Escrito por:** Arquiteto de software ·
  **Norma:** modelo C4 e ADR
- **Regra:** um arquivo, um agente por vez; cada agente na sua pasta de trabalho (ADR 0023) e com commit só dos seus
  arquivos antes de devolver; proibido `git stash`, `git reset --hard` e `git checkout -- <arquivo>`. **[P]** = pode
  rodar junto (os arquivos não se cruzam).
- **Fatia:** este PR é uma fatia só, de texto. O limite de 10 tarefas por fatia (E80·2·A) vale depois do merge; aqui
  são 12 (2 já feitas e 10 abertas), porque as etapas 5, 5b e 7b ainda correm pelas regras da `previas`.
- **Texto:** o texto exato é o dos arquivos nos commits do plano §2 (ADR 0027, Decisão 8). Achado de revisão muda o
  arquivo e ganha linha em "Mudanças" do plano.

## Feito antes deste plano
- [x] **T-00 · Documentador (outra conversa), por cherry-pick:** registros da `fix/agenda-vazio-sem-bloquear`
  (`3edb058`, `5d6832a`, `2a90a02`, `7bfc0f6`, `017b829`, `4818e6e`), mesmo texto (ADR 0027, Contexto 5).
- [x] **T-10 · Arquiteto:** texto de `AGENTS.md` (`436aa9f`), `processo-sdd.md` (`16e5148`), molde (`8920822`),
  skills (`d243986`) e papéis (`cc494fe`) (plano §3.1 a §3.5).

## Revisão do plano (etapas 5, 5b e 7b)
- [ ] **T-01 · Analista de requisitos (5):** análise do Spec Kit de spec, plano, tarefas, ADR 0027 e dos arquivos
  da T-10, sem problema crítico, em `revisao-5.md`. Na mesma tarefa, a spec §8 com o fato do ADR 0027 (Contexto 5:
  E77·A a E80·3·A já na `previas`; o resto, por cherry-pick), com linha em "Mudanças". **Antes de tudo**, a linha "Aprovação do dono" numa linha
  só, com as falas, a data e o link: a trava `decisao-com-prova.mjs origin/previas` lê só a primeira linha do campo e
  hoje sai 1 ("sem: data, link da conversa"; conferido no `1a9849e`). A CI do job `travas` fica vermelha até isso.
- [ ] **T-02 · Gerente de projeto (5b):** fluxo e escopo de spec, plano, tarefas, ADR 0027 e arquivos da T-10;
  confere a fase de cada etapa (plano §4) e que nenhuma conferência sumiu (RF-21); relatório em `revisao-5b.md`.
- [ ] **T-03 · Arquiteto:** achados da T-01 e da T-02 aplicados nos arquivos, com linha em "Mudanças" do plano; com a
  5b sem "Bloqueia", ADR 0027 passa a "Aceito".
- [ ] **T-04 · Gerente de projeto (7b):** spec, plano e tarefas com o mesmo "Em dia com"; 5 e 5b sem "pendente" e
  sem "Bloqueia", em `revisao-7b.md`. Falhou: nada mais entra.

## Controle (plano §3.6 a §3.8)
- [ ] **T-11 · Documentador (depois da T-04):** `docs/STATUS.md` (§3.6), `CHANGELOG.md` (§3.7) e `docs/BACKLOG.md`
  (§3.8), num commit. Confere: `git diff origin/fix/agenda-vazio-sem-bloquear -- docs/STATUS.md` mostra a linha nova
  fora dos trechos que a `fix/` mudou; trava `decisao-com-prova.mjs origin/previas` com saída 0.

## Revisão e merge (etapas 9 a 13)
- [ ] **T-90 · Revisores (plano §2, coluna "Revisa"):** Gerente (`AGENTS.md`, guia, molde, papéis menos o dele,
  `docs/STATUS.md`, `CHANGELOG.md`, fila, spec), Analista de requisitos (as 3 skills), Documentador
  (`gerente-projeto.md`). Cada um grava a própria seção em `revisao-texto.md` (plano §5). Nenhum "Bloqueia".
- [ ] **T-91 · QA:** veredito com a CI verde, `pnpm typecheck`, `pnpm lint`, `pnpm test` e a trava com saída 0, em
  `revisao-qa.md`.
- [ ] **T-92 · Analista de requisitos (10), numa instância que não fez a T-01:** RF-01 a RF-25 e CA-01 a CA-11, item
  por item, em `revisao-10.md`; CA-12 "não verificado".
- [ ] **T-93 · Gerente de projeto (12):** pedido de merge no molde, com o commit e o aviso de uma linha do ADR 0027.
- [ ] **T-94 · Engenheiro de DevOps (13):** grava "Aprovação do merge" e junta só o commit autorizado.

## Depois do merge (fora deste PR)
- [ ] **Documentador da `fix/agenda-vazio-sem-bloquear`:** ao trazer a `previas`, confere que o merge saiu sem
  conflito (ou resolve como no ADR 0026, sem editar linha de decisão), atualiza a frase "viram regra só pelo PR de
  processo, ainda por fazer" do `docs/STATUS.md` e, no lote, tira da fila as linhas cumpridas (plano §3.8). O
  Gerente de projeto confere.
