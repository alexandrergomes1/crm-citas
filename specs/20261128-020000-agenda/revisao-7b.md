# Portão 7b · agenda

> Relatório literal do Gerente de projeto, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## Passo (f) · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

### Portão 7b da Agenda · passo (f) · 28/11/2026

**O que li:** a branch `origin/feat/agenda` no commit `e2dd02c`. O HEAD local está na `claude/affectionate-albattani-bgzhey`, que aponta para o mesmo commit. A `feat/agenda` local está atrasada, em `4321863`. Li também spec, plano, tarefas, ficha, `DESIGN.md`, as 7 revisões, os ADRs 0006 e 0021 e o `.git/logs/HEAD`.

### Itens do portão

| # | Item | Passa? | Onde |
|---|---|---|---|
| 1 | "Em dia com" igual nos 5 arquivos | **Passa.** Os 5 dizem E72 | spec.md:3 · plan.md:3 · tasks.md:3 · ficha-visual.md:3 · DESIGN.md:3 |
| 2 | Revisão 5, última rodada | **Passa.** A 3ª rodada dá "Passa", sem Bloqueia. O "pendente" de :262 só cita outros arquivos | revisao-5.md:221 |
| 3 | Revisão 5b, última rodada | **Passa.** "Libera com ressalvas", e as R1 a R7 estão corrigidas. A 5b é minha: aqui só confirmo que ela existe e não tem Bloqueia | revisao-5b.md:13, :80-88 |
| 4 | Revisão de design, última rodada | **Passa.** A 4ª rodada dá "Libera, com uma ressalva", e os dois Bloqueia da 3ª rodada "saíram" | revisao-design.md:319, :323-324 |
| 5 | Revisão de código | **Passa.** A 2ª rodada libera D1 a D19. A 3ª dá "Libera com ressalvas" na D15 e na D20 | revisao-codigo.md:138, :229 |
| 6 | Revisão de segurança | **Passa.** A 2ª rodada diz "Nenhuma decisão bloqueia". O "Fica pendente" de :94 é o ADR 0007, que é trabalho da T3 (tasks.md:5), e não uma revisão em aberto. Esta é a minha leitura da regra | revisao-seguranca.md:77, :94 |
| 7 | Revisão de dados | **Passa.** A 2ª rodada dá "Libera com ressalvas" | revisao-dados.md:73 |
| 8 | Revisão de risco | **Passa.** A 2ª rodada diz "Nada fica bloqueado". O R5 e o R6 foram corrigidos | revisao-risco.md:90 · ADR 0006:26-27 · tasks.md:106 |
| 9 | ADRs 0006 e 0021 "Aceito" | **Passa** | 0006:3 · 0021:3 |
| 10 | Relatório de design gravado antes de a ficha ir ao dono | **Passa.** A 2ª rodada da v4 foi gravada no `1c1b7aa`, antes do `ede0486`, que grava as respostas E71 | .git/logs/HEAD:21-22 |
| 11 | Ficha com o "Sim do dono" | **Passa.** Há a fala literal "sim à ficha" e a tabela parte por parte | ficha-visual.md:28-30, :125 |
| 12 | Spec "Approved", com a linha de aprovação da mudança | **Passa com ressalva.** A linha tem fala literal, data e link. Mas a coluna Commit diz "commit seguinte ao `920cff6`", e não o SHA, e o `AGENTS.md` §4 pede o commit | spec.md:4-5, :328 |

### A E74 deixa o portão passar?

**Sim. O processo não manda parar tudo.**
- O `AGENTS.md` §4 diz "o que a spec não cobre vira pergunta ao dono, e o trabalho para". Para só o trabalho que a spec não cobre.
- O portão (processo-sdd.md:28) só falha pelos itens da lista acima, e nenhum falhou.
- A etapa 5 já usou o mesmo critério (revisao-5.md:138-139, :217-219): o que espera o dono não bloqueia, se fica parado.

**Mas o que está parado hoje é menos do que depende da E74.** O plano (plan.md:208) e a T0b (tasks.md:45-46) param só a lista de horários e a grade. A leitura da 1ª passagem e o Fim do dia de 25 h também pesam em mais três pontos:
- **T16** (tasks.md:111): o servidor recusa a 2ª passagem como `entrada_invalida`. Não tem a marca "espera a E74".
- **T22b** (tasks.md:162-163): prova a lista do dia de 25 h "na 1ª passagem". Não tem a marca.
- **RN-10** (spec.md:176): diz "Fim = Início + 1 h" e não marca o dia de 25 h. A spec também não cita a E74.

A T8 já marca a espera (tasks.md:84), e o ADR 0006:140 admite que a regra pode mudar.

### Ressalvas (não bloqueiam; precisam estar feitas antes da tarefa que tocam)

1. **Arquiteto de software:** marcar "espera a E74" na T16 e na T22b.
2. **Arquiteto de software:** a T0b está como feita (`[x]`, tasks.md:41), mas ainda tem algo em espera. Pelo Kanban, uma tarefa com espera aberta não fica como feita. Proposta: uma linha `[ ]` própria para a E74.
3. **Arquiteto de software:** no ADR 0006:8-9, a frase "D20 e D15 nova conferidas na etapa 9 (T24)" ficou velha. A revisão já foi feita (revisao-codigo.md:221).
4. **Analista de requisitos:** marcar na RN-10 e na RN-09 que o dia de 25 h espera a E74.
5. **Analista de requisitos:** trocar "commit seguinte ao `920cff6`" pelo SHA em spec.md:328.
6. **Revisões feitas antes das respostas do dono:**
   - As etapas 5 e 5b conferiram a spec, o plano e as tarefas quando ainda estavam em E70, antes das respostas E71 e E72 do dono.
   - As 2ªs rodadas de dados, segurança e risco são de antes das correções que elas mesmas pediram (teto de 200, `grant select, delete`, R5, R6).
   - O ADR diz que tudo foi corrigido, mas nenhum desses revisores conferiu de novo. Isso fica para a etapa 9.

### Veredito

**Passa com a parte do dia de 25 h parada.** Fica parado tudo o que trata do dia de 25 h:
- a lista de horários e o Fim (T8, T19 `lista-horarios`, T21);
- a grade nesse dia (T10, T21);
- a recusa da 2ª passagem no servidor (T16);
- o caso do dia de 25 h no e2e (T22b).

O resto da Agenda pode ser construído. As ressalvas 1 e 4 precisam estar feitas antes de a T16 e a T22b começarem.

Não verificado:
- Quando a mensagem E71 foi enviada ao dono. Só vi a ordem dos commits, não a conversa.
- Se a mensagem da E74 já saiu para o dono.
- O conteúdo da 5b além de ela existir e não ter Bloqueia, porque a 5b é minha.
- As imagens da ficha. Não abri nenhuma.
- Os ADRs inteiros. Li só o cabeçalho e as linhas citadas.
- O relatório de CI do Engenheiro de DevOps. Não se aplica ao portão, porque ainda não há código.
- Se a Agenda continua sendo o primeiro item livre de `docs/BACKLOG.md`.

Arquivos: `/home/user/crm-citas/specs/20261128-020000-agenda/tasks.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/spec.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/plan.md` · `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` · destino: `/home/user/crm-citas/specs/20261128-020000-agenda/revisao-7b.md`

## Item 5·0 · 29/11/2026 · Gerente de projeto · Scrum Guide e Kanban
Veredito: Não passa (só B1; com B1 corrigido, Passa com ressalvas R1 a R5). Spec com "Aprovação do dono" da E83·C (fala, 29/11/2026, link …6MGJ…) em spec.md:344, sem "(a aprovar, E83)"; spec §4 (:133-137), CA-06 (:222) e DESIGN.md:104-105, :183, :248, :264 dizem o mesmo; arquivos de plan.md:816-828 fechados e suficientes para a C; relatório de design (38bce33) antes da E83; nada pendente do dono antes de construir.
B1 (Bloqueia) · "Em dia com" diferente: spec.md:3 e DESIGN.md:3 E83; plan.md:3 e tasks.md:3 E81; ficha-visual.md:3 E74 → Arquiteto (plano, tarefas) e Designer (ficha). Igualar em E83.
R1 · plan.md:806-809 → Arquiteto: o §13 ainda "serve às três opções"; registrar que vale a C (E83·C) e o que sai: ramo do vazio, `vazioBloqueios*` e `vazioAgendamentos*` dos 3 idiomas.
R2 · plan.md:820 → Arquiteto: "a spec do Agendamento as cria de novo quando precisar" contradiz a leitura gravada (spec.md:135-137, sem vazio também depois do Agendamento). Trocar por "a leitura se confirma no pedido de merge".
R3 · plan.md:824 → Arquiteto: ainda manda marcar o DESIGN.md "(a aprovar, E83)"; passar ao que vale (exceção E83·C no §8).
R4 · tasks.md:285-293 → Documentador: T32 a T34 feitas e sem marca [x]. ficha-visual.md:120-129 → Designer: a tabela "Sim do dono" não tem a linha da E83·C (a fala está só em :473).
R5 · DESIGN.md:104-105, :183, :248, :264 (0a5822b) → Revisor de design: o texto novo da E83·C não foi conferido por ele; conferir na T39, junto com as capturas. src/app/AGENTS.md ("toda tela tem vazio") vale com a exceção do dono, que tem precedência.
Não verificado: a CI (não há código); o diff de cada commit (li o estado dos arquivos e .git/logs/HEAD); as imagens e83-*.png; a 5b é minha (só confirmei que não tem Bloqueia); não há revisão da etapa 5 do Analista para o item 5·0.

## Item 5·0 · 2ª rodada · 29/11/2026 · Gerente de projeto · Scrum Guide e Kanban (E16·2)
Veredito: Passa com ressalvas. A construção pode começar (T36). Conferido no estado atual (3f689ba do Arquiteto, 85687a1 do Designer).
B1 resolvido · "Em dia com: E83" em spec.md:3, plan.md:3, tasks.md:3, ficha-visual.md:3 e DESIGN.md:3. R1 a R3 resolvidos · plan.md:804-822: vale só a C; saem o ramo do vazio e as 4 chaves `vazio*` dos 3 idiomas; a leitura "depois do Agendamento" fica para o pedido de merge; não há mais "(a aprovar, E83)" nem "três opções".
R4 resolvido · tasks.md:285-295: T32 a T34 marcadas [x], com a prova; ficha-visual.md:130: a linha da E83·C com a fala literal e o link. Ressalva de forma: a prova da T34 (tasks.md:295) não cita o 85687a1 → Arquiteto, sem bloquear.
R5 segue aberta → Revisor de design, na T39: conferir o texto da E83·C no DESIGN.md (0a5822b) junto com as capturas `agenda-vazio`.
Não verificado: a CI (não há código); o diff de cada commit (li os arquivos e .git/logs/HEAD); as imagens e83-*.png; não há revisão da etapa 5 do Analista para o item 5·0.
