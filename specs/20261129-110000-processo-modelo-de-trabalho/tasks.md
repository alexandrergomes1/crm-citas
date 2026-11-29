# Tarefas · Modelo de trabalho

- **Em dia com:** E81·3·A (29/11/2026), o mesmo da spec
- **Spec:** `spec.md` (`dfa887d`) · **Plano:** `plan.md` · **ADR:** 0027 · **Escrito por:** Arquiteto de software ·
  **Norma:** modelo C4 e ADR
- **Regra:** um arquivo, um agente por vez; cada agente na sua pasta de trabalho (ADR 0023) e com commit só dos seus
  arquivos antes de devolver; proibido `git stash`, `git reset --hard` e `git checkout -- <arquivo>`. **[P]** = pode
  rodar junto (os arquivos não se cruzam).
- **Fatia:** este PR é uma fatia só, de texto. O limite de 10 tarefas por fatia (E80·2·A) vale depois do merge; aqui
  são 16 (8 já feitas e 8 abertas; a T-01 com a 1ª rodada feita), porque as etapas 5, 5b e 7b ainda correm pelas regras da `previas`.
- **Texto:** o texto exato é o dos arquivos nos commits do plano §2 (ADR 0027, Decisão 8). Achado de revisão muda o
  arquivo e ganha linha em "Mudanças" do plano.

## Feito antes deste plano
- [x] **T-00 · Documentador (outra conversa), por cherry-pick:** registros da `fix/agenda-vazio-sem-bloquear`
  (`3edb058`, `5d6832a`, `2a90a02`, `7bfc0f6`, `017b829`, `4818e6e`), mesmo texto (ADR 0027, Contexto 5).
- [x] **T-10 · Arquiteto:** texto de `AGENTS.md` (`436aa9f`), `processo-sdd.md` (`16e5148`), molde (`8920822`),
  skills (`d243986`) e papéis (`cc494fe`) (plano §3.1 a §3.5).

## Revisão do plano (etapas 5, 5b e 7b)
- [x] **T-01a · Analista de requisitos:** a linha "Aprovação do dono" numa linha só, com as falas, a data e o link;
  a trava `decisao-com-prova.mjs origin/previas` sai 0 · prova: `5d6aafa`.
- [x] **T-01 · Analista de requisitos (5):** análise do Spec Kit de spec, plano, tarefas, ADR 0027 e dos arquivos
  da T-10, sem problema crítico, em `revisao-5.md`; e a spec §8 com o fato do ADR 0027 (Contexto 5: E77·A a E80·3·A
  já na `previas`; o resto, por cherry-pick), com linha em "Mudanças" · prova: 1ª rodada `2c83326` (Não passa, C1);
  2ª rodada no commit filho de `358282b` que grava a "2ª rodada" em `revisao-5.md` (**Passa**; as Assumptions 9 a 18
  vão à vista do dono antes do pedido de merge).
- [x] **T-02 · Gerente de projeto (5b):** fluxo e escopo de spec, plano, tarefas, ADR 0027 e arquivos da T-10;
  confere a fase de cada etapa (plano §4) e que nenhuma conferência sumiu (RF-21); relatório em `revisao-5b.md`. · prova: 1ª rodada Bloqueia (B1, B2), gravada em `5a7fe4e`; 2ª rodada **Libera com ressalvas** sobre `358282b`, gravada em `dac7561`.
- [x] **T-03 · Arquiteto:** achados da T-01 e da T-02 aplicados nos arquivos, com linha em "Mudanças" do plano
  (plano §3.9: `414c187`, `da5d492`, `17b3c9a`, `7432328`, `5451d5d`, `8be9963`); com a 5b sem "Bloqueia" na 2ª
  rodada (`revisao-5b.md`, Libera com ressalvas, `358282b`), ADR 0027 em "Aceito" · prova: `fcfde6e`. A parte da spec (B3, itens 1 a 4, e R4 do Gerente) foi feita pelo Analista de requisitos em `9336dca`; a etapa 5 passou na 2ª rodada (`1ab3d7e`).
- [x] **T-04 · Gerente de projeto (7b):** spec, plano e tarefas com o mesmo "Em dia com"; 5 e 5b sem "pendente" e
  sem "Bloqueia", em `revisao-7b.md`. Falhou: nada mais entra. · prova: 3ª rodada **Passa** sobre `f41f712`, gravada em `95edede` (1ª e 2ª rodadas Bloqueia, `5a7fe4e` e `dac7561`).

## Controle (plano §3.6 a §3.8)
- [x] **T-11 · Documentador** · prova: `919b070`: `docs/STATUS.md` (§3.6), `CHANGELOG.md` (§3.7) e `docs/BACKLOG.md`
  (§3.8), num commit. Confere: `git diff origin/fix/agenda-vazio-sem-bloquear -- docs/STATUS.md` mostra a linha nova
  fora dos trechos que a `fix/` mudou; trava `decisao-com-prova.mjs origin/previas` com saída 0.

## Faxina da auditoria do Gerente (`docs/auditorias/2026-11-29-pendencias.md`, gravada em `eef1759`)
- [x] **T-12 · Documentador:** fila sem as 8 linhas já feitas ou decididas, com gatilho, papel e destino nas outras
  (plano §3.8) · prova: `f63a0e9`; estado e versões em dia · prova: `11d7e4a` e `8d69a39`.
- [x] **T-13 · Arquiteto:** status dos ADRs 0002 a 0006, 0018 e 0019 com a prova (0002 e 0003 seguem com a revisão
  pendente, sem relatório gravado) · prova: `3bff8b9`.
- [x] **T-14 · Engenheiro de segurança:** `SECURITY.md` §7 com o gitleaks e o Dependabot marcados, com prova em
  `docs/auditorias/2026-11-29-seguranca-p7.md` · prova: `131e00b`.

## Revisão e merge (etapas 9 a 13)
- [ ] **T-90 · Revisores (plano §2, coluna "Revisa"):** Gerente (`AGENTS.md`, guia, molde, papéis menos o dele,
  `docs/STATUS.md`, `CHANGELOG.md`, fila, spec), Analista de requisitos (as 3 skills), Documentador
  (`gerente-projeto.md`). Cada um grava a própria seção em `revisao-texto.md` (plano §5). Nenhum "Bloqueia".
- [x] **T-91 · QA:** veredito com a CI verde, `pnpm typecheck`, `pnpm lint`, `pnpm test` e a trava com saída 0, em
  `revisao-qa.md` · prova: **Aprovado com ressalvas** (Q1) sobre `e9669b2`, gravado em `6b0cc06`; os 4 comandos com
  saída 0. **Condição:** a CI de `e9669b2` fica verde (rodava na conferência); se algum check falhar, o veredito passa
  a Reprovado e esta caixa volta a aberta.
- [ ] **T-92 · Analista de requisitos (10), numa instância que não fez a T-01:** RF-01 a RF-25 e CA-01 a CA-11, item
  por item, em `revisao-10.md`; CA-12 "não verificado".
- [ ] **T-93 · Gerente de projeto (12):** pedido de merge no molde, com o commit e o aviso de uma linha do ADR 0027.
- [ ] **T-94 · Engenheiro de DevOps (13):** grava "Aprovação do merge" e junta só o commit autorizado.

## Depois do merge (fora deste PR)
- [ ] **Documentador da `fix/agenda-vazio-sem-bloquear`:** ao trazer a `previas`, resolve o conflito esperado (ADR
  0027, Decisão 7), como no caso A do ADR 0026: `docs/BACKLOG.md` com a versão da `previas`; `docs/STATUS.md` com as
  duas mudanças (o item 5·0 e o modelo de trabalho juntado, sem a frase "viram regra só pelo PR de processo, ainda
  por fazer"); nenhuma linha de decisão editada; a trava `decisao-com-prova.mjs origin/previas` sai 0. O Gerente de
  projeto confere.
