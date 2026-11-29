# Spec · Modelo de trabalho (sprint por entrega, Painel do dono, fatias e revisão do plano antes do código)

- **Pasta:** `specs/20261129-110000-processo-modelo-de-trabalho/` · **Branch:** `chore/processo-modelo-de-trabalho`
  (a partir da `previas` `a2c723a`, pasta de trabalho própria, ADR 0023)
- **Tipo:** texto e regras (`docs/guias/processo-sdd.md` §3) · **Escrita por:** Analista de requisitos ·
  **Norma:** IEEE 29148 e BABOK
- **Em dia com:** E81·3·A (29/11/2026)
- **Status:** Approved
- **Aprovação do dono:** "E77a: o que quero é que façamos como uma empresa física…" · "E79·1·A, E79·2·A, E79·3·A" · "E80·1·A, E80·2·A, E80·3·A" · 29/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 · gravado pelo Analista de requisitos (E16·3)
- **Escopo da aprovação:** o conteúdo desta spec é o das opções que o dono escolheu; nada além delas vira requisito
  sem nova fala do dono. O que o papel decidiu pela norma está nas Assumptions (§5), numeradas, que o dono recusa
  pelo número.
- **Ordem do dono para fazer este PR agora, em paralelo ao item 5·0:** "Então arrume isso de uma vê kct. … organize
  já vc aqui sem interferir na outra conversa e de modo que ela consiga entender no seguimento dela depois. … define
  tudo, configura tudo, tapa todo erro, avalia tudo se já tá organizado e pronto, revisa, estrutura, e depois começa
  pela ordem adequada" · 29/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68. Este PR é a parte (4)
  do item 5a, "as regras novas (E77, E79, E80)" (E80·3·A; RF-25). A ordem dos merges continua do dono.
- **Aprovação do merge:** (pendente — com o dono)
- **Fontes (só leitura):** `docs/decisoes/2026-11-27-fundacao.md` (as l. 193 a 201 já na `previas` `a2c723a`; as
  l. 202 a 207 nesta branch por cherry-pick, com o texto da `origin/fix/agenda-vazio-sem-bloquear`, §8), linhas
  "Pergunta do dono (telas antes de construir? sprint?)" (l. 193), E77·A (l. 194), E78 (l. 195), E79·1·A a E79·3·A
  (l. 196 a 198), E80·1·A a E80·3·A (l. 199 a 201), E81·1·A a E81·3·A e a observação da E81 (l. 202 a 205),
  "Entendimento (Sprint 0 logo depois desta Agenda)" (l. 206) e "Pergunta do dono (linha de corte atual da
  conversa)" (l. 207); `docs/BACKLOG.md` itens 5·0 e 5a e, na seção sem ordem, as linhas "Plano da conversa",
  "Avaliar o formato de trabalho" e "Avaliar o modelo de trabalho inteiro". Na `previas`: `AGENTS.md`,
  `docs/guias/processo-sdd.md`, `docs/moldes/pergunta.md`, `.claude/skills/falar-com-o-dono/SKILL.md`,
  `.claude/agents/*.md`. Modelo de forma: `specs/20261128-213456-processo-conversa-grande/spec.md`.

## 1. Pedido literal do dono
- **Pergunta (29/11, 08:45 UTC):** "Gostaria de saber se o certo seria avaliar as telas do sistema antes de construir
  ou e da forma que tá fazendo mesmo? […] Se tem um backlog ou fila de execução por conversa . Como se fosse por
  sprint ou algo assim. Para entender tudo que será feito e os entregáveis e conseguir mensurar oq precisa de mim e
  oq será feito e não ficar no escuro. […]"
- **E77·A:** "E77a: o que quero é que façamos como uma empresa física e como usamos os papéis todos aqui com IA e cmgo
  decidindo, o ideal é que eu consiga ver o q me cabe e como dono entender as etapas e onde precisa de mim e oq será
  feito, entregáveis etc.. como todo projeto tem. Não sei se são as sprints."
- **Pedidos que a E79 respondeu (29/11, fila, seção sem ordem):** "[…] uma linha de corte entre 40% ou máximo 50% de
  contexto pra nova conversa, ou me diga outra recomendação baseada em sprints. […]" · "pra eu saber qual é
  necessário e recomendável eu ler […] antes de vc sair trabalhando falando que eu aprovei." · "E oq envolver telas
  temos de ver o design system e um artefato como de recente com opções e explicação e eu marco depois copio e colo
  aqui." · "Avaliar se o formato de trabalho todo atual tá massivo […] economia de tokens […]. Mas não podemos
  comprometer o entregavel."
- **E79:** "E79·1·A, E79·2·A, E79·3·A".
- **Pedido que a E80 respondeu (29/11, junto da E79):** "Observação: Tem que ver proposta sobre qtde de tarefas por pr
  […] sobre os bloqueios achados tarde e que revisores achariam antes. Sobre o trabalho do documentador que está
  pesado. […] E temos de ver sobre a questão da criação das telas antes de construir. […]"
- **E80:** "E80·1·A, E80·2·A, E80·3·A". No mesmo pedido, sobre a página "modelo de trabalho completo" do Painel, mostrada
  antes da E80: "E gostei desse formato." (`docs/auditorias/conversas/2026-11-29-sessao-7dZ.md`, fala 19).
- **Ordem para fazer este PR (29/11):** a fala citada no topo, "Ordem do dono para fazer este PR agora".

Link de todas as falas: https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68. As opções foram mostradas no Painel
do dono (https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9); o texto que vale aqui é o gravado nas linhas de
`docs/decisoes/` citadas acima.

## 2. O que muda (requisitos)
Cada requisito diz de onde vem. O "como" e a lista final de arquivos são do Arquiteto, no `plan.md`.
Palavras: **sprint** = um pedaço de trabalho com meta e entregas, feito numa conversa · **fatia** = parte de um
sprint que tem o próprio PR · **peça** = componente de tela do design system (`DESIGN.md`) · **Painel do dono** =
uma página do Claude (artefato) que o dono abre pelo link.

### 2.1 Sprint por entrega
- **RF-01 (E77·A; E79·1·A).** Cada sprint é um item de `docs/BACKLOG.md` ou uma fatia dele, na ordem da fila (a ordem
  continua do dono, `AGENTS.md` §5). O sprint tem meta, entregas e fatias escritas antes de começar.
- **RF-02 (E79·1·A; E80·2·A).** Cada sprint tem **4 momentos fixos do dono**: (M1) aprovar a meta, as entregas e as
  fatias; (M2) aprovar a spec e as telas em imagens com opções; (M3) ver as telas prontas (na prévia); (M4) autorizar
  o merge, uma vez por fatia (E80·2·A).
- **RF-03 (E79·1·A; `AGENTS.md` §4 e §5).** Fora dos 4 momentos, a IA só pergunta ao dono o que a norma não decide
  e que é tema do dono (tela, dinheiro, dado de cliente ou de saúde, acesso, produção, ordem da fila), ou o que a spec
  não cobre. A troca de conversa (§2.3) e o pedido de publicação (`AGENTS.md` §8) continuam como paradas próprias.
- **RF-04 (E79·1·A; `AGENTS.md` §3 item 1).** O M2 não substitui a regra de spec aprovada: a spec continua com
  "Status: Approved" e a linha "Aprovação do dono"; em tela, a aprovação vem com as imagens (`processo-sdd.md`
  etapa 6).

### 2.2 Painel do dono
- **RF-05 (E77·A; E79·1·A).** Cada sprint tem **um** Painel do dono, uma página (artefato do Claude), que mostra:
  (a) o que precisa do dono agora; (b) as etapas do sprint com o estado de cada uma; (c) o que o dono já aprovou, com
  as palavras dele; (d) as telas em imagem; (e) as decisões em aberto, cada uma com opções com código e recomendação
  (o botão que copia a resposta: Assumption 9); (f) os riscos altos e as ressalvas do Auditor de risco e do
  Engenheiro de segurança, nas palavras deles (Auditor de risco, R2; Assumption 14). No M2, o Painel mostra também os
  pontos da spec de acesso, dado de cliente ou de saúde, dinheiro e produção, um por um (Auditor de risco, R2;
  Assumption 14).
- **RF-06 (E77·A, "ver o q me cabe"; pedido "pra eu saber qual é necessário […] eu ler").** O Painel é a única coisa
  que o dono precisa ler; os arquivos do repositório são da equipe. Nenhuma parada pede ao dono que leia um arquivo do
  repositório para decidir.
- **RF-07 (pedido "oq envolver telas temos de ver o design system e um artefato […] com opções"; E65·8).** Toda
  decisão de tela no Painel vem com imagem feita com o `DESIGN.md` ou a ficha visual, e opções; a opção que segue o
  `DESIGN.md` é a recomendada, e a que muda regra aprovada leva o rótulo "muda regra aprovada" (molde "Ficha visual").
- **RF-08 (`AGENTS.md` §7).** A mensagem no chat continua no molde (`docs/moldes/pergunta.md`: título com código e
  papel, "▶ PRECISA DE VOCÊ", recomendação, aviso no celular) e traz o link do Painel. O Painel não troca a mensagem;
  ela resume e aponta.
- **RF-09 (`AGENTS.md` §3 item 1 e §5, "nunca fica só na conversa"; l. 207, Painel "não lido pelo Documentador").**
  O Painel não é registro. Cada opção mostrada ao dono e cada resposta dele ficam escritas no repositório
  (`docs/decisoes/` e, se for da spec, na spec) no mesmo turno da resposta, com o texto das opções, para que quem não
  abre o Painel saiba o que foi escolhido.
- **RF-10 (`AGENTS.md` §6).** O Painel não leva segredo (senha, chave, token) nem dado pessoal ou de saúde; as
  imagens de tela usam só dados de exemplo.

### 2.3 Uma conversa por sprint
- **RF-11 (E79·2·A).** Cada sprint é feito numa conversa. A conversa fecha no que vier primeiro: (a) o sprint entregou
  (o PR da última fatia foi juntado) ou (b) a ferramenta fez o primeiro resumo automático da conversa. Esse gatilho
  substitui o gatilho de conversa grande de hoje (`AGENTS.md` §7, E73·1·A). Se a IA não vê o sinal (b), vale só o (a),
  como hoje.
- **RF-12 (E79·2·A).** No M1, o sprint é cortado para caber numa conversa; o Gerente de projeto diz no Painel por que
  cabe (número de fatias e de tarefas, RF-19).
- **RF-13 (E73, mantido; E79·3·A corte 4).** O fechamento continua como na regra de hoje: termina só o passo atual,
  com commit; o Documentador revê a conversa contra os arquivos e grava o que falta; o Gerente de projeto confere o
  fechamento **uma vez** e só confere de novo se der "Bloqueia"; o prompt e a branch de início ficam gravados em
  `docs/STATUS.md` §Como continuar antes da mensagem "Troca de conversa"; só o dono abre a conversa nova.

### 2.4 Cortes no processo
- **RF-14 (E79·3·A corte 1).** Item da fila grande demais para um sprint vira fatias (RF-19), ou mais de um sprint,
  no M1.
- **RF-15 (E79·3·A corte 2; E80·1·A).** O plano traz a lista de peças (RF-17) antes de construir.
- **RF-16 (E79·3·A corte 3).** Cada revisor grava o próprio relatório em `specs/<pasta>/revisao-<área>.md`, com papel,
  rodada, data e commit revisado. O Documentador deixa de copiar relatórios. Ele continua o único que mexe em
  `docs/BACKLOG.md`, `docs/STATUS.md` e `docs/decisoes/`. Um revisor continua sem editar o que revisa: grava só o
  próprio relatório.
- **RF-16a (E79·3·A corte 4).** Ver RF-13: a conferência do fechamento é uma, e só se repete com "Bloqueia".

### 2.5 Lista de peças e revisão conjunta do plano
- **RF-17 (E80·1·A).** Na fase de desenho, o Designer de produto e o Arquiteto de software listam cada peça de tela do
  sprint: nome no `DESIGN.md`, se **existe** (com o arquivo em `src/`) ou é **nova**. Peça nova vai como proposta ao
  dono no M2 e entra no `DESIGN.md` só depois do "sim" (`processo-sdd.md` etapa 6).
- **RF-18 (E80·1·A; E79·3·A corte 2).** Antes do código, os revisores (design, código, banco, segurança e risco)
  leem juntos a spec, o plano e a lista de peças, cada um com o próprio relatório (RF-16); quais entram em cada
  sprint é a Assumption 13. Pode usar a skill `speckit-analyze`. Só se constrói sem nenhum "Bloqueia" nessa revisão.

### 2.6 Fatias
- **RF-19 (E80·2·A).** Uma fatia tem **até 10 tarefas** do `tasks.md`. Cada fatia funciona e se testa sozinha, é
  revisada numa rodada e tem o próprio PR e o próprio pedido de merge (M4).

### 2.7 Ordem das fases de um sprint
- **RF-20 (E79·1·A; E80·1·A; E80·2·A).** As fases são, nesta ordem: (1) **planejar** (M1; spec e plano); (2)
  **desenhar** (lista de peças, telas em imagem); (3) **revisar o plano** (RF-18; depois o M2); (4) **construir por
  fatias** (ordem dentro da fatia: Assumption 10); (5) **entregar** (revisão da fatia, M3, M4); (6) **fechar**
  (RF-13), com a retrospectiva da Assumption 11.
- **RF-21.** O guia `docs/guias/processo-sdd.md` diz em que fase cai cada etapa da tabela §2. Etapa que deixa de
  existir ou se junta a outra (por exemplo a 5b ou a 7b na revisão do plano) fica escrita no plano, com o motivo e a
  norma; nenhuma conferência some sem estar escrita.

### 2.8 Registros (pedido da E80, "trabalho do documentador que está pesado")
- **RF-22 (`AGENTS.md` §5; E65·3).** A resposta do dono é gravada na hora em `docs/decisoes/` (e na spec, pelo
  Analista).
- **RF-23 (`AGENTS.md` §5, "Proposta para o futuro").** A proposta de um papel vai no mesmo turno para o arquivo da
  área daquele papel (por exemplo o §12 do plano). Nunca fica só na conversa.
- **RF-24.** O Documentador em lote: Assumption 12.

### 2.9 Sprint 0
- **RF-25 (E80·3·A).** O Sprint 0 de base é o item 5a da fila e vem depois do item 5·0. **Este PR é a parte (4) do
  item 5a** ("as regras novas (E77, E79, E80)"), feita agora por ordem do dono (topo desta spec). As partes (1) a (3)
  **não são escopo desta spec**; ela só as cita.

## 3. Critérios de aceite
Verificáveis por leitura e busca de texto (prova do tipo "texto": revisão de outro papel, `AGENTS.md` §9).
- **CA-01 (RF-01 a RF-04).** `AGENTS.md` §4 diz que o trabalho anda por sprint (item da fila ou fatia), com os 4
  momentos do dono (M1 a M4, M4 por fatia), e que fora deles só se pergunta o que a norma não decide; `AGENTS.md` §3
  item 1 não muda.
- **CA-02 (RF-05 a RF-10).** `docs/moldes/pergunta.md` tem a seção "Painel do dono" com os campos (a) a (f) do RF-05,
  o item do M2 (pontos de acesso, dado de cliente ou de saúde, dinheiro e produção), a regra de imagem e opções em decisão de tela, a frase de que a mensagem do chat aponta para o Painel, a regra de
  gravar opções e respostas no repositório no mesmo turno e a proibição de segredo e dado pessoal ou de saúde.
  `AGENTS.md` §7 cita o Painel em um item.
- **CA-03 (RF-11 a RF-13).** `AGENTS.md` §7 "Conversa grande" passa a dizer: uma conversa por sprint; fecha quando o
  PR da última fatia é juntado ou no primeiro resumo automático, o que vier primeiro; sem o sinal visível, vale só o
  PR. O fechamento (passo atual com commit, revisão do Documentador, uma conferência do Gerente que só se repete com
  "Bloqueia", prompt e branch em `docs/STATUS.md`, só o dono abre a nova) continua escrito. O molde "Troca de
  conversa" usa o gatilho novo.
- **CA-04 (RF-16).** Os `.claude/agents/` dos revisores (Revisor de design, Revisor de código, Engenheiro de dados como
  revisor, Engenheiro de segurança, Auditor de risco, Analista de QA e Gerente de projeto quando revisa) dizem que
  gravam o próprio relatório em `specs/<pasta>/revisao-<área>.md` com papel, rodada, data e commit;
  `documentador.md` não diz mais que grava o relatório literal de quem só lê, e ainda diz que é o único que mexe em
  fila, `docs/STATUS.md` e `docs/decisoes/`.
- **CA-05 (RF-15, RF-17, RF-18; Assumption 13).** `docs/guias/processo-sdd.md` tem a lista de peças na fase de
  desenho (Designer e Arquiteto; existe ou nova, com o arquivo) e a revisão conjunta do plano antes do código, com os
  revisores da Assumption 13 (com lista de peças, o Revisor de código sempre entra), a skill `speckit-analyze` como opção e a regra "só se constrói sem Bloqueia".
- **CA-06 (RF-19).** `AGENTS.md` §9 e `docs/guias/processo-sdd.md` dizem: fatia de até 10 tarefas, funciona e se testa
  sozinha, uma rodada de revisão, PR e pedido de merge próprios.
- **CA-07 (RF-20, RF-21; Assumptions 10 e 11).** `docs/guias/processo-sdd.md` traz as 6 fases na ordem do RF-20, a
  ordem dentro da fatia (Assumption 10), a retrospectiva (Assumption 11) e a fase de cada etapa da tabela §2; o §4 (paradas do
  dono) fala em M1 a M4. Etapa retirada ou juntada está no `plan.md` com motivo e norma.
- **CA-08 (RF-22, RF-23; Assumption 12).** `AGENTS.md` §5 e `documentador.md` dizem: resposta do dono gravada na hora; proposta de
  papel no arquivo da área no mesmo turno; fila, `docs/STATUS.md` e `CHANGELOG.md` numa passada só no fim de cada
  fatia, ou no fechamento se a conversa fecha antes.
- **CA-09 (RF-05, RF-12; Assumption 11).** `gerente-projeto.md` diz que o Gerente monta e mantém o Painel do sprint, corta o
  sprint para caber no M1 e escreve a retrospectiva; `.claude/skills/falar-com-o-dono/SKILL.md` aponta para a seção
  "Painel do dono" do molde; `planejar-tarefa` e `construir-tarefa`, se citam as etapas, citam as fases novas.
- **CA-10 (RF-25).** O PR não muda o item 5a nem o 5·0 da fila além do estado (o 5a pode marcar a parte (4) como
  feita); nenhum arquivo do Sprint 0 é criado.
- **CA-11 (escopo).** O PR só muda os arquivos que o `plan.md` permitir (§6); nenhum arquivo de `src/`, `supabase/`,
  `e2e/` ou `.github/`.
- **CA-12 (primeiro uso).** No primeiro sprint depois do merge, o Painel tem os campos (a) a (e), e cada resposta do
  dono dada nele está em `docs/decisoes/` no mesmo turno (conferido pelo Analista na etapa 10 só se o sprint
  acontecer antes; senão fica "não verificado").

## 4. Respostas do dono (29/11/2026, https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68)
- **E77·A:** plano por conversa, como empresa: o dono vê o que lhe cabe, as etapas, onde precisa dele e as entregas
  (RF-01, RF-05, RF-06). O nome "sprint" o dono deixou em aberto; a E79·1·A adotou "sprint por entrega".
- **E78:** "continuar aqui" na troca de conversa daquele momento (só contexto; não muda requisito).
- **E79·1·A:** sprint por entrega com 4 momentos fixos do dono (RF-02 a RF-04).
- **E79·2·A:** um sprint por conversa; fecha no sprint entregue ou no primeiro resumo automático (RF-11 a RF-13).
- **E79·3·A:** quatro cortes (RF-14 a RF-16a).
- **E80·1·A:** lista de peças na fase de desenho e revisão conjunta do plano (RF-17, RF-18).
- **E80·2·A:** fatias de até 10 tarefas, com PR e merge próprios (RF-19).
- **E80·3·A:** Sprint 0 de base, item 5a; este PR é a parte (4) dele (RF-25).
- **E81:** só contexto (merge da Agenda e o item 5·0, que vem antes do 5a).

O que faltava de detalhe é processo, decidido pela norma em §5. As Assumptions 9 a 18 vão à vista do dono na próxima
mensagem do Gerente de projeto (revisão 5b, B3), porque entraram depois da aprovação.


## 5. Assumptions (o papel decidiu; recuse pelo número)
1. "O sprint entregou" (RF-11 a) = o PR da **última** fatia do sprint foi juntado; o merge de uma fatia do meio não
   fecha a conversa (E79·2·A diz "PR juntado"; com fatias, vale o fim do sprint; Scrum Guide, "Sprint Goal").
2. O M1 lista as fatias; mudar as fatias depois do M1 volta ao dono como mudança do M1, no Painel.
3. O M3 (ver as telas prontas) é na prévia, junto do pedido de merge da fatia que tem tela, como hoje
   (`processo-sdd.md` §3); sprint sem tela não tem M3.
4. A retrospectiva de 3 linhas é escrita pelo Gerente de projeto; o lugar (por exemplo `docs/STATUS.md`, pelo
   Documentador, ou um arquivo na pasta da spec) é decidido pelo Arquiteto no plano.
5. O nome do relatório do RF-16 segue os que já existem (`revisao-design.md`, `revisao-codigo.md`, `revisao-5.md`…);
   rodada nova acrescenta ao mesmo arquivo, sem apagar a anterior.
6. A contagem de "até 10 tarefas" é das tarefas do `tasks.md` daquela fatia; tarefas de registro do Documentador
   (RF-24) contam.
7. O Painel é atualizado a cada parada do dono; o estado das etapas nele segue o `tasks.md` do sprint (tarefa marcada
   com o commit de prova) e os relatórios gravados, porque o `docs/STATUS.md` só muda na passada do fim da fatia
   (RF-24) e ficaria atrasado no M1 e no M2.
8. Revisão do texto (etapa 9): o Gerente de projeto revê o que o Documentador escrever, e outro papel revê o que o
   Gerente escrever (quem escreve não revisa, `AGENTS.md` §3 item 2).

9. **Botão de copiar no Painel:** cada decisão em aberto no Painel tem um botão que copia a resposta para colar no
   chat (RF-05 e). Vem da página "modelo de trabalho completo" do Painel, mostrada ao dono antes da E80; nenhuma
   linha de decisão o descreve. O dono respondeu a E80 e disse "gostei desse formato" (§1). Norma: Nielsen
   (prevenção de erro: o código colado não se digita errado).
10. **Ordem dentro da fatia:** peças, depois servidor e banco, depois tela (RF-20, fase 4). Mesma fonte da 9. Norma:
   Clean Architecture (de dentro para fora: o que a tela usa já existe quando ela é feita).
11. **Retrospectiva de 3 linhas** em cada fechamento (RF-20, fase 6): o que funcionou, o que atrapalhou, o que muda no
   próximo sprint; quem escreve e onde, Assumption 4. Mesma fonte da 9. Norma: Scrum Guide (Sprint Retrospective).
12. **Documentador em lote** (RF-24): o Documentador leva tudo à fila, ao `docs/STATUS.md` e ao `CHANGELOG.md` numa
   passada só, no fim de cada fatia, no PR da fatia (`AGENTS.md` §9); se a conversa fecha antes do fim da fatia, a
   passada é feita no fechamento, antes do prompt (RF-13). A resposta do dono continua gravada na hora (RF-22). Mesma
   fonte da 9, e o pedido da E80 ("trabalho do documentador que está pesado"). Norma: Kanban (menos passadas, mesmo
   controle).
13. **Quais revisores entram na revisão conjunta do plano (RF-18):** a E80·1·A diz "todos os revisores (design,
   código, banco, segurança e risco)"; esta spec lê como os revisores do tipo de trabalho (`processo-sdd.md` §3),
   para um sprint de texto não chamar o revisor de banco. Quando há lista de peças, o **Revisor de código sempre
   entra** na 5b, mesmo em sprint só de tela (E79·3·A, corte 2: "o Revisor de código confere no plano quais peças").
   Norma: guia de revisão de código do Google (revisa quem conhece a área).
14. **Riscos e temas do dono no Painel** (RF-05 f e o item do M2; fonte: Auditor de risco, R2, `revisao-risco.md`):
   o Painel mostra os riscos altos e as ressalvas do Auditor de risco e do Engenheiro de segurança, nas palavras
   deles, e, no M2, os pontos da spec de acesso, dado de cliente ou de saúde, dinheiro e produção, um por um. Nenhuma
   linha de decisão descreve isso. Não decide nada de acesso, saúde, dinheiro ou produção (isso continua só com o
   dono, `AGENTS.md` §4): só faz esses pontos chegarem ao dono na única página que ele lê (RF-06). Recusada, o
   Arquiteto tira o texto do molde, e o risco do R2 volta: o dono pode aprovar sem ver um risco alto. Norma: ISO 31000
   (comunicar o risco a quem decide).
15. **Conversa que fecha antes do fim do sprint** (RF-11 b): o sprint segue na conversa nova, com o mesmo Painel, da
   fase e da fatia onde parou (revisão 5b, T3). Norma: Scrum Guide (o sprint termina na meta, não na ferramenta).
16. **Branch e PR por fatia** (RF-19): cada fatia tem a própria branch, que sai da `previas` (a da fatia seguinte,
   depois do merge da anterior), e o PR dela vai à `previas`, com os 5 checks da CI (`AGENTS.md` §8, aplicado à
   fatia; revisão 5b, T2). Norma: trunk-based development.
17. **"Uma rodada de revisão"** (RF-19) conta a revisão da fatia; as conferências depois de um "Bloqueia" não contam
   como rodada nova (E16·2). Norma: guia de revisão de código do Google.
18. **Conferência dos commits dos revisores** (RF-16): até a trava do E38·A existir, o QA confere em cada fatia, com
   `git diff --stat`, que os commits dos revisores mexem só em `revisao-*.md` (Auditor de risco, R1). Norma: ISO 31000
   (controle do risco que a própria regra cria).

Nada de acesso, dado de cliente ou de saúde, dinheiro ou produção é decidido nestas Assumptions (a 14 só faz esses pontos chegarem ao dono); a publicação continua só
com pedido e autorização clara do dono (`AGENTS.md` §8), sem mudança.

## 6. Arquivos que mudam (a lista fechada é a do `plan.md` §2)
1. `AGENTS.md`: topo (cita esta aprovação), §4 (sprint, 4 momentos, fatias), §5 (Documentador em lote, resposta na
   hora, proposta no arquivo da área), §7 (Painel do dono; conversa grande vira uma conversa por sprint), §8 (só a
   linha da branch: "Uma tarefa (ou fatia), uma branch", Assumption 16) e §9 (fatia, PR e merge por fatia,
   retrospectiva).
2. `docs/guias/processo-sdd.md`: as fases e a fase de cada etapa, a lista de peças, a revisão conjunta do plano, as
   fatias, o §4 com M1 a M4.
3. `docs/moldes/pergunta.md`: seção nova "Painel do dono"; "Troca de conversa" com o gatilho novo.
4. `.claude/skills/falar-com-o-dono/SKILL.md`: passo que aponta para o Painel; gatilho novo da troca.
5. `.claude/skills/planejar-tarefa/SKILL.md` e `.claude/skills/construir-tarefa/SKILL.md`: só se citam as etapas, para
   citar as fases.
6. `.claude/agents/` dos revisores: `revisor-design.md`, `revisor-codigo.md`, `engenheiro-dados.md`,
   `engenheiro-seguranca.md`, `auditor-risco.md`, `analista-qa.md` (gravam o próprio relatório); `designer-produto.md`
   e `arquiteto-software.md` só se o plano mandar (lista de peças).
7. `.claude/agents/documentador.md` (lote; deixa de copiar relatórios) e `.claude/agents/gerente-projeto.md` (Painel,
   corte do sprint, uma conferência do fechamento, retrospectiva, relatório próprio).
8. `docs/STATUS.md` (estado e §Como continuar com o gatilho novo) e `CHANGELOG.md` (uma entrada em "Ainda não
   lançado"), pelo Documentador.
9. `docs/decisoes/2026-11-27-fundacao.md` e `docs/auditorias/conversas/2026-11-29-sessao-7dZ.md`: só o cherry-pick
   das linhas que não estão na `previas` (§8) e resposta nova do dono, em linha nova.
10. **Faxina da auditoria do Gerente de projeto** (`docs/auditorias/2026-11-29-pendencias.md`, 29/11; `AGENTS.md` §9,
   documentos de controle em dia no mesmo PR): `SECURITY.md` (§7 com a prova do gitleaks e do Dependabot), os ADRs
   0002, 0003, 0004, 0005, 0006, 0018 e 0019 (status com a prova), `docs/auditorias/2026-11-29-pendencias.md` e
   `docs/auditorias/2026-11-29-seguranca-p7.md`. Não é requisito desta spec; entra por ser controle.
11. Esta pasta: `spec.md`, `plan.md`, `tasks.md` e os relatórios de revisão.

## 7. O que não muda
- Nenhuma tela, nenhum dado, acesso, dinheiro ou produção; `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`.
- `AGENTS.md` §3 (regras fixas) e §6 (travas). No §8 (branches, merge e publicação), só a linha da branch muda, para
  "Uma tarefa (ou fatia), uma branch `tipo/area-assunto`, criada a partir da `previas`" (Assumption 16; `fcfde6e`);
  o resto do §8 (PR com CI verde, pedido e autorização do merge, publicação só com autorização do dono, commits)
  não muda.
- As regras do §7 já aprovadas (bloco "▶ PRECISA DE VOCÊ", link clicável, aviso no celular, prompt em bloco de
  copiar).
- O item 5·0 da fila; o item 5a muda só o estado da parte (4) (RF-25).

## 8. Dependências e riscos (para o Arquiteto)
- **Linhas de decisão de outra branch (resolvido no plano, ADR 0027, Contexto 5 e Decisão 7).** As linhas da
  "Pergunta do dono (telas…)", da E77·A, da E78 e da E79·1·A à E80·3·A já estão na `previas` `a2c723a` (l. 193 a
  201, iguais às desta branch). As da E81·1·A à E81·3·A, a observação da E81, o "Entendimento (Sprint 0…)", a
  "Pergunta do dono (linha de corte…)", a fila com os itens 5·0 e 5a e a revisão da conversa 7dZ vieram por
  cherry-pick, com o texto da `fix/agenda-vazio-sem-bloquear` (`decisoes/` igual ao da `c9522f6`). Este PR não
  espera o do item 5·0, pela ordem do dono citada no topo; o conflito esperado no `docs/STATUS.md` e no `docs/BACKLOG.md` resolve-se na `fix/`, depois
  deste merge. A ordem dos merges continua do dono.
- **Sinal do resumo automático (E79·2·A):** a documentação oficial do Claude Code fala da compactação automática e
  dos ganchos `PreCompact`, `PostCompact` e `SessionStart`, mas não diz que a IA recebe um aviso sem gancho (ADR 0027,
  Contexto 6; ADR 0026). O plano não cria gancho (Decisão 6). Sem o sinal, vale só o PR da última fatia (RF-11).
- **Painel como artefato do Claude:** o dono abre por link; o conteúdo não fica no repositório. Por isso o RF-09.
  O plano decidiu: o Gerente monta o conteúdo e a conversa principal cria e atualiza a página (ADR 0027, Decisão 5);
  se um subagente pode fazer isso segue "não verificado" (§9).
- **Mudança no `AGENTS.md`:** só com a aprovação do dono gravada em `docs/decisoes/` (topo do `AGENTS.md`); as
  linhas citadas no topo (E77·A, E79, E80) estão na `previas`.
- **Divergência de texto a conferir:** a linha E79·1·A diz "(1) aprovar a meta e as entregas"; esta spec diz "meta,
  entregas e fatias", porque a E80·2·A criou as fatias. A linha E79·3·A diz "o Revisor de código confere no plano
  quais peças"; esta spec segue a E80·1·A, lida como na Assumption 13, com o Revisor de código sempre na 5b quando
  há lista de peças.

## 9. Não verificado
- O texto das opções no Painel do dono (https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9): não foi lido; valeu o
  texto das linhas de `docs/decisoes/` na `origin/fix/agenda-vazio-sem-bloquear`.
- A página "modelo de trabalho completo" do Painel, fonte das Assumptions 9 a 12: não a li; a fonte gravada é a fala
  19 da revisão da conversa 7dZ ("gostei desse formato"). Se a página disse outra coisa, vale a página, e o Analista
  corrige.
- A fala da ordem do dono no topo ("Então arrume isso…"): veio da conversa principal; não a conferi no chat. Está
  gravada em `docs/decisoes/2026-11-27-fundacao.md`, linha "Ordem do dono (organizar o processo agora)" (`a919485`).
- Se o Claude Code mostra à IA o primeiro resumo automático, sem gancho (§8).
- Se um subagente pode criar ou atualizar o Painel do dono (§8; ADR 0027, Decisão 5).
- CA-12: só se verifica no primeiro sprint depois do merge.
- A análise do Spec Kit (etapa 5, 2 rodadas) está em `revisao-5.md`; a 5b (2 rodadas) em `revisao-5b.md`; a revisão
  das 3 skills (T-90, parte do Analista) em `revisao-texto.md` e a etapa 10 em `revisao-10.md`. A 3ª rodada do
  portão 7b, as outras partes da T-90 e o veredito do QA ainda não foram feitos.

## Mudanças
| Data | Código | Fala literal | O que mudou | Commit |
|---|---|---|---|---|
| 29/11/2026 | E77·A, E79·1·A a E79·3·A, E80·1·A a E80·3·A | "E77a: o que quero é que façamos como uma empresa física…" · "E79·1·A, E79·2·A, E79·3·A" · "E80·1·A, E80·2·A, E80·3·A" (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) | spec criada com "Status: Approved" | `dfa887d` |
| 29/11/2026 | — (etapa 5, `revisao-5.md`) | — (sem fala nova; texto e regra, sem tela, acesso, dado, dinheiro ou produção, `AGENTS.md` §4) | Fontes e §8 com o fato do ADR 0027 (Contexto 5 e 6, Decisões 5 a 7); RF-23 diz onde vai a proposta do dono (RF-22); Assumption 7: o estado no Painel segue o `tasks.md` e os relatórios, não o `docs/STATUS.md`; §9 em dia | `2c83326` |
| 29/11/2026 | — (revisão 5b e 7b do Gerente, B1, B2, B3, R4, R5) | "Então arrume isso de uma vê kct. … organize já vc aqui sem interferir na outra conversa e de modo que ela consiga entender no seguimento dela depois. … define tudo, configura tudo, tapa todo erro, avalia tudo se já tá organizado e pronto, revisa, estrutura, e depois começa pela ordem adequada" (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) | topo com a ordem do dono para este PR (B1); botão de copiar, ordem dentro da fatia, retrospectiva e Documentador em lote passam a Assumptions 9 a 12 (B3); leitura dos revisores da 5b e o Revisor de código com lista de peças na Assumption 13 (R4); este PR é a parte (4) do 5a (R5); §6 com a faxina (B2); RF-23 volta a falar só da proposta de papel; §9 em dia | `9336dca` |
| 29/11/2026 | — (etapa 5, 2ª rodada, `revisao-5.md`) | — (sem fala nova; as Assumptions novas não decidem acesso, dado, dinheiro nem produção: a 14 só leva esses pontos ao dono, `AGENTS.md` §4) | Assumptions 15 a 18 com o texto que a 1ª rodada de revisão acrescentou (conversa que fecha antes do fim do sprint, branch e PR por fatia, rodada de revisão, conferência dos commits dos revisores); RF-05 e CA-02 com o campo (f) do Painel e o item do M2 (Auditor de risco, R2), na Assumption 14; as de processo viram 15 a 18; §7: o item 5a muda só o estado da parte (4); §9 com a fala da ordem gravada (`a919485`) | `1ab3d7e` |
| 29/11/2026 | — (etapa 10, `revisao-10.md`; Assumption 16) | — (sem fala nova; branch e PR por fatia é processo, sem tela, acesso, dado, dinheiro ou produção, `AGENTS.md` §4) | §7 e §6 item 1: o `AGENTS.md` §8 muda só na linha da branch, "Uma tarefa (ou fatia), uma branch" (`fcfde6e`, Assumption 16); o resto do §8 não muda. §9 em dia com as revisões feitas | (este commit) |
