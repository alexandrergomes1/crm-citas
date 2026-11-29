# Spec · Regra de conversa grande (troca de conversa com revisão e prompt pronto)

- **Pasta:** `specs/20261128-213456-processo-conversa-grande/` · **Branch:** `chore/processo-conversa-grande`
  (a partir da `previas`, pasta de trabalho própria, ADR 0023)
- **Tipo:** texto e regras (`docs/guias/processo-sdd.md` §3) · **Escrita por:** Analista de requisitos ·
  **Norma:** IEEE 29148 e BABOK
- **Em dia com:** E75·A (28/11/2026)
- **Status:** Approved
- **Aprovação do dono:** "E73·1·A, E73·2·A, E73·3·A" (parte E73 da resposta do dono, que trouxe junto E71 e E72 da Agenda) · 28/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 · gravado pelo Analista de requisitos (E16·3)
- **Aprovação do merge:** "E76 juntar" · 29/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 · commit `c854855` (PR #9) · gravado pelo Engenheiro de DevOps.
- **Fontes (só leitura):** na `feat/agenda` (`23d4e6a`): `docs/decisoes/2026-11-27-fundacao.md` (linhas "Ordem
  (parar o pacote e trocar de conversa)" l. 174, "Ordem (prompt e branch de início registrados)" l. 176, "Ordem
  (prompt num bloco de copiar)" l. 177, "Ordem (revisão do fechamento e PR da conversa grande)" l. 178 e,
  como precedentes, "Pedido (conferência)" e "Pedido (conversa nova)"); `docs/BACKLOG.md`, seção
  sem ordem, linha "Regra de conversa grande"; `docs/STATUS.md` §Como continuar numa conversa nova (o prompt de
  21:14, exemplo de forma); `docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md` (falas 17 a 20).
  Modelo de forma: `specs/20261128-180247-processo-revisao/spec.md`.

## 1. Pedido literal do dono
- **Pedido desta spec (28/11/2026, l. 178, https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68):** "Antes do
  portão da Agenda: peça a revisão de outro papel dos textos de fechamento da conversa anterior (decisões, STATUS e
  fila) e proponha o PR de processo da regra de conversa grande. E prossiga." Repetido ao Analista: "proponha o PR
  de processo da regra de conversa grande".
- **Regra (28/11, 21:14):** "Pare. Notei que esse contexto está muito grande. Tem de pôr regra tbm para analisar
  contexto grande e propor nova conversa. Antes de irmos para nova, deves revisar para garantir que nada daqui se
  perdeu e está devidamente anotado nos arquivos necessários e então me envie o necessário para iniciar nova
  conversa"
- **Prompt e branch registrados (28/11):** "Me envie o prompt de início de forma clara e qual branch inicia . Isso
  deve sempre estar registrado"
- **Bloco de copiar (28/11):** "Mande num markdown ou equivalente pra eu só clicar em copiar e organizado a branch
  que inicia no texto e pra mim saber tbm. Como já fez antes"
- **Precedentes (só contexto, já cumpridos):** "Pedido (conferência)" ("...começar uma nova. Só que com a sua
  devida orientação e com prompt, desde que você tenha registrado tudo para não se perder...") e "Pedido (conversa
  nova)" ("O contexto dessa conversa está grande. Grave oque tiver de gravar e vamos iniciar uma nova").

Link das falas "Regra", "Prompt e branch" e "Bloco de copiar" (28/11): https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK ·
link do pedido desta spec: https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68

## 2. O que muda (requisitos)
Cada requisito diz de onde vem. O "como" e a lista final de arquivos são do Arquiteto, no `plan.md`.
Palavras: **contexto** = tudo o que a IA tem na memória da conversa; quando enche, a ferramenta resume a conversa
sozinha (**compactação**) e detalhes podem se perder.

### 2.1 Quando trocar
- **RF-01 (fala 21:14, "analisar contexto grande"; E73·1·A).** A conversa conta como "grande" no que vier primeiro:
  (a) o sinal da ferramenta (ela resumiu a conversa ou avisou que a memória está perto do limite) ou (b) um PR
  juntado nesta conversa. Se a ferramenta não mostrar o sinal (a) à IA, vale só o (b), sem nova pergunta ao dono. O
  Gerente de projeto confere o sinal a cada parada e a cada entrega ao dono.
- **RF-02 (fala 21:14, "propor nova conversa").** Com o sinal, o Gerente de projeto **avisa o dono e propõe**
  conversa nova. A IA não troca de conversa sozinha: quem decide é o dono.
- **RF-03 (fala 21:14, "Pare.").** Se o próprio dono pede a troca, vale o mesmo procedimento (RF-05 a RF-10), sem
  o aviso do RF-02.
- **RF-04 (trabalho em curso; E73·2·A).** Quando o sinal aparece, a IA termina só o passo atual, faz o commit dele e
  avisa; nada fica pela metade nem sem commit na pasta de trabalho de quem fez (`AGENTS.md` §6).

### 2.2 Revisão antes de trocar
- **RF-05 (fala 21:14, "antes de irmos para nova, deves revisar").** Antes de mandar o prompt, o **Documentador**
  revê a conversa: cada fala do dono desde a última revisão gravada é conferida contra os arquivos (decisões, fila,
  estado, specs, guias), no formato de `docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md` (fala literal
  curta, tipo, onde está gravado, onde deveria estar).
- **RF-06 (mesma fala, "devidamente anotado").** O que a revisão achar como "não registrado" ou "incompleto" é
  gravado no arquivo certo **antes** do prompt, por cada papel no seu arquivo (E65·3). O que não pode ser gravado
  sem o dono (resposta que não existe) vai como pendência no prompt e no `docs/STATUS.md`.
- **RF-06a (l. 178, "revisão de outro papel dos textos de fechamento"; `AGENTS.md` §3 item 2).** O Documentador
  grava e por isso não confere o próprio fechamento. Depois do RF-05 e do RF-06, o **Gerente de projeto** revê o
  fechamento (a revisão da conversa, as linhas novas em decisões, `docs/STATUS.md` e fila, e o prompt do RF-09)
  contra as falas do dono e dá o veredito "Aprovado" ou "Bloqueia". Com "Bloqueia", o prompt **não sai**: o achado
  volta ao Documentador, e o Gerente confere de novo (`docs/guias/processo-sdd.md` §2, E16·2). O Documentador grava
  o relatório literal do Gerente.
- **RF-07.** A revisão da conversa e o relatório do Gerente ficam em `docs/auditorias/conversas/` e entram num
  commit na branch de início.

### 2.3 O prompt e a branch de início
- **RF-08 (fala "prompt de início de forma clara e qual branch inicia").** O dono recebe o prompt pronto para a
  conversa nova e o nome da branch em que ela começa.
- **RF-09 (fala "markdown ou equivalente pra eu só clicar em copiar").** O prompt vai **num bloco de copiar**
  (bloco de código), e a **primeira linha** do texto é `Branch de início: <branch>`. O prompt tem, no mínimo:
  repositório; o que ler antes; as regras que valem; o próximo passo exato, com o que está pendente; o que é do dono
  ("o que é meu vai numa mensagem só, no molde"); e as proibições fixas (nada se copia do antigo sem autorização
  item por item; nada se junta, nada se publica; banco só local). Forma de exemplo: o prompt de 21:14 em
  `docs/STATUS.md` da `feat/agenda`.
- **RF-10 (fala "isso deve sempre estar registrado").** O **Documentador** grava o prompt e a branch em
  `docs/STATUS.md` §Como continuar numa conversa nova, **antes** de a mensagem ir ao dono. O texto do prompt na
  mensagem é idêntico ao gravado. A seção diz só o que vale agora (o anterior fica no histórico do git).
- **RF-11.** A branch de início citada existe no GitHub e contém o commit da revisão (RF-07) e do `docs/STATUS.md`
  (RF-10); senão a conversa nova não acha o que foi gravado. O envio da branch segue `AGENTS.md` §8 (nunca direto à
  `previas` ou à `main`). Por isso a `previas` **só serve de branch de início se não houver nenhum registro do
  fechamento esperando merge**; havendo, a branch de início é a branch da tarefa (ou do fechamento) que tem esses
  commits.
- **RF-12 (`AGENTS.md` §6).** O prompt não leva segredo (senha, chave, token) nem dado pessoal ou de saúde.
- **RF-13 (fala "me envie o necessário para iniciar").** A conversa nova é aberta pelo dono, colando o prompt. A IA
  não abre conversa por conta própria.

### 2.4 A mensagem ao dono
- **RF-14 (`AGENTS.md` §7; uma parada, E73·3·A).** A troca de conversa ganha um molde próprio, "Troca de
  conversa", em `docs/moldes/pergunta.md`, com: título com código e papel (Gerente de projeto · norma Kanban); bloco
  "▶ PRECISA DE VOCÊ"; o que é (o sinal que apareceu); o resultado da revisão em uma linha (quantas falas, quantas
  faltavam e foram gravadas) com link clicável; o prompt no bloco de copiar; as opções (trocar ou continuar aqui);
  recomendação; **"Revisado por: Gerente de projeto"** com o veredito do RF-06a e o link do relatório; como voltar
  atrás; aviso no celular. A mensagem só sai com o veredito "Aprovado". É **uma parada só** (E73·3·A): aviso, resultado da revisão e prompt
  pronto juntos; o dono copia o prompt ou responde "continuar aqui".

### 2.5 Onde a regra é escrita
- **RF-15 (linha da fila: "aplicar em `AGENTS.md` §7, `falar-com-o-dono`, `gerente-projeto`").** A regra entra,
  curta, em:
  - `AGENTS.md` §7: um item com o gatilho (RF-01), o aviso (RF-02), a revisão (RF-05), a revisão do fechamento
    pelo Gerente de projeto, que com "Bloqueia" segura o prompt (RF-06a), o prompt e a branch (RF-09, RF-10). O topo do `AGENTS.md` passa a citar esta aprovação.
  - `.claude/skills/falar-com-o-dono/SKILL.md`: um passo que aponta para o molde "Troca de conversa".
  - `.claude/agents/gerente-projeto.md`: em "Quando" e "Faz", conferir o sinal a cada parada, avisar e propor, e
    rever o fechamento antes do prompt (RF-06a).
  - `.claude/agents/documentador.md`: em "Faz", a revisão (RF-05 a RF-07) e o registro do prompt e da branch (RF-10).
  - `docs/moldes/pergunta.md`: o molde "Troca de conversa" (RF-14).
- **RF-16 (registro na `previas`).** As linhas de decisão desta regra e a linha da fila "Regra de conversa grande"
  existem hoje só na `feat/agenda`.
  - O Documentador grava neste PR, na `previas`, **8 linhas** em `docs/decisoes/`, achadas pelo código (`plan.md`
    §3.8): as 4 "Ordem" de 28/11, as 3 da resposta do dono a esta spec (E73·1·A, E73·2·A, E73·3·A) e, como 8ª, a
    E75·A (a ordem dos merges).
  - A linha da fila "Regra de conversa grande" depende da ordem dos merges, que é do dono (`plan.md` §4.3). **O dono
    escolheu a E75·A: este PR entra primeiro na `previas` (caso A).** O caso B fica só como saída se a ordem mudar
    por nova decisão do dono.
    - **Caso A (vale, E75·A; este PR entra primeiro na `previas`):** este PR não mexe na fila, porque a linha não está na
      `previas`. Ela sai na `feat/agenda`, quando trouxer a `previas` para dentro dela; nessa hora o
      **Documentador** resolve o conflito e tira a linha num commit próprio; o **Gerente de projeto** confere.
    - **Caso B (só se a ordem mudar; a `feat/agenda` entra primeiro):** a linha chega à `previas` com a Agenda. Antes do pedido de merge
      deste PR, o **Documentador** traz a `previas` para esta branch, resolve o conflito e este PR tira a linha da
      fila.
  - As l. 174 e 178 têm link para `blob/feat/agenda/docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md`,
    arquivo que a `previas` não tem. **O link fica como está** (a `feat/agenda` existe no GitHub e o link abre); o
    arquivo chega à `previas` com o merge da `feat/agenda`. Copiar o arquivo neste PR é a alternativa, não
    recomendada (o mesmo arquivo em dois PRs aumenta o conflito).

## 3. Critérios de aceite
Verificáveis por leitura e busca de texto (prova do tipo "texto": revisão de outro papel, `AGENTS.md` §9).
- **CA-01 (RF-01, RF-02, RF-06a, RF-15).** `AGENTS.md` §7 tem um item que diz o sinal da E73·1·A (sinal da
  ferramenta ou um PR juntado, o que vier primeiro), que o
  Gerente avisa e propõe, que o fechamento é revisto por outro papel (o Gerente) antes do prompt e, com "Bloqueia", o
  prompt não sai, e que a troca só acontece com o dono.
- **CA-02 (RF-15).** `.claude/agents/gerente-projeto.md` cita, em "Quando" e em "Faz", a conferência do sinal, o
  aviso e a revisão do fechamento antes do prompt; `.claude/agents/documentador.md` cita, em "Faz", a revisão antes da troca e o registro em `docs/STATUS.md`.
- **CA-03 (RF-14, RF-15).** `docs/moldes/pergunta.md` tem a seção "Troca de conversa" com todos os campos do RF-14,
  e `.claude/skills/falar-com-o-dono/SKILL.md` tem um passo que aponta para ela.
- **CA-04 (RF-09).** O molde mostra o prompt dentro de um bloco de código cuja primeira linha começa com
  `Branch de início:` e lista os campos mínimos do RF-09.
- **CA-05 (RF-10).** `docs/STATUS.md` §Como continuar numa conversa nova diz a regra (prompt e branch sempre
  gravados ali, bloco de copiar, branch na primeira linha) e que a seção é reescrita a cada troca.
- **CA-06 (RF-05 a RF-07, RF-06a).** O texto do Documentador diz: revisão desde a última gravada, no formato da
  revisão 958 parte 2, gravada em `docs/auditorias/conversas/`, lacunas gravadas antes do prompt. O texto do Gerente
  e o molde dizem: o Gerente revê o fechamento antes do prompt; com "Bloqueia", o prompt não sai; o molde tem a linha
  "Revisado por: Gerente de projeto" com o veredito e o link do relatório.
- **CA-07 (RF-03, RF-04, RF-13, RF-14).** O texto diz que, se o dono pede a troca, vale o mesmo procedimento, sem o
  aviso (RF-03); que o trabalho em curso termina só o passo atual, com commit (E73·2·A); que a troca é uma parada só
  (E73·3·A); e que só o dono abre a conversa nova.
- **CA-08 (RF-12).** O molde diz que o prompt não leva segredo nem dado pessoal ou de saúde.
- **CA-09 (RF-16).** Na `previas`, depois do merge: as 8 linhas estão em `docs/decisoes/` (as 4 "Ordem", E73·1·A,
  E73·2·A, E73·3·A e, como 8ª, E75·A), iguais às da `feat/agenda`, com os links das l. 174 e 178 como estão. Caso A: este PR não
  muda `docs/BACKLOG.md`, e depois a `feat/agenda` fica sem a linha "Regra de conversa grande" na fila. Caso B: este
  PR tira essa linha, e na `previas` `grep -c "Regra de conversa grande" docs/BACKLOG.md` dá 0. Vale o caso A
  (E75·A); o caso B só se a ordem mudar por nova decisão do dono.
- **CA-10 (escopo).** O PR só muda os arquivos que o `plan.md` permitir; nenhum arquivo de `src/`, `supabase/`,
  `e2e/` ou `.github/`.
- **CA-11 (primeiro uso).** Na primeira troca de conversa depois do merge, o prompt enviado ao dono é igual, letra
  por letra, ao gravado em `docs/STATUS.md`, e a branch da primeira linha existe no GitHub (conferido pelo Analista
  na etapa 10 só se a troca acontecer antes; senão fica "não verificado").

## 4. Respostas do dono (28/11/2026, "E73·1·A, E73·2·A, E73·3·A", https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68)
- **E73·1·A · Quando a conversa conta como "grande":** o sinal da ferramenta ou um PR juntado nesta conversa, o que
  vier primeiro; sem o sinal da ferramenta visível à IA, vale só o PR juntado (RF-01).
- **E73·2·A · Trabalho em curso:** termina só o passo atual, com commit, e avisa (RF-04).
- **E73·3·A · Paradas:** uma mensagem só, com aviso, resultado da revisão e prompt pronto (RF-14); a linha do
  `docs/guias/processo-sdd.md` §4, se o Arquiteto a puser, diz 1 parada (§8).

## 5. Assumptions (o papel decidiu; recuse pelo número)
1. A revisão cobre as falas desde a última revisão gravada em `docs/auditorias/conversas/`, não a conversa inteira
   de novo (evita trabalho repetido; BABOK, rastreabilidade).
2. O arquivo da revisão segue o nome que já existe: `docs/auditorias/conversas/<AAAA-MM-DD>-sessao-<final do
   código da sessão>[-parteN].md`.
3. O molde se chama "Troca de conversa" e fica em `docs/moldes/pergunta.md`, junto dos outros (não um arquivo novo).
4. A seção §Como continuar do `docs/STATUS.md` é reescrita a cada troca; o prompt antigo fica só no histórico do git.
5. `CLAUDE.md` não muda: ele só aponta para o `AGENTS.md`.
6. `docs/guias/processo-sdd.md` só ganha, se o Arquiteto achar preciso, uma linha que aponta para a regra; a troca
   de conversa não é etapa nova da tabela §2.
7. Revisão do texto (etapa 9): o Gerente de projeto revê o que o Documentador escrever, e o Documentador revê o que
   o Gerente escrever (quem escreve não revisa, `AGENTS.md` §3 item 2).

## 6. Arquivos que mudam (igual à lista fechada do `plan.md` §2)
1. `docs/decisoes/2026-11-27-fundacao.md`: 8 linhas no fim, cópia letra por letra (RF-16).
2. `AGENTS.md`: topo e um item no §7.
3. `docs/moldes/pergunta.md`: topo, seção "Troca de conversa" e uma linha em "Proibido".
4. `docs/guias/processo-sdd.md`: §4, uma linha (Assumption 6; achado 7).
5. `.claude/skills/falar-com-o-dono/SKILL.md`: descrição e passo 3.
6. `.claude/agents/gerente-projeto.md`: descrição, "Quando" e "Faz".
7. `.claude/agents/documentador.md`: "Quando" e "Faz".
8. `docs/STATUS.md`: só §Como continuar numa conversa nova.
9. `CHANGELOG.md`: uma entrada em "Ainda não lançado" (documento de controle do fecho, `AGENTS.md` §9).
10. Esta pasta: `spec.md`, `plan.md`, `tasks.md` e os relatórios `revisao-5.md`, `revisao-5b.md`, `revisao-7b.md`
    e `revisao-texto.md`.
11. `docs/adr/0026-conversa-grande-registros-em-duas-branches.md` (novo).
12. `docs/BACKLOG.md`: só no caso B (RF-16); com a E75·A (caso A), não muda neste PR.

## 7. O que não muda
- Nenhuma tela, nenhum dado, acesso, dinheiro ou produção.
- `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`.
- As regras já aprovadas do §7 (bloco "▶ PRECISA DE VOCÊ", link clicável, aviso no celular) ficam como estão; o
  molde novo só as usa.

## 8. Dependências e riscos (para o Arquiteto)
- **Conflito de git com a `feat/agenda` (achado 4 da revisão do Gerente, 5b):** as 8 linhas de decisão, a linha
  da fila e o §Como continuar do `docs/STATUS.md` estão lá e não na `previas`. Este PR grava na `previas`; trazer a
  `previas` para a `feat/agenda` depois conflita nessas linhas. O conflito é esperado; a forma está no `plan.md` §4.
  Na hora, quem resolve o conflito é o Documentador (RF-16).
- **Paradas do dono (achado 7 da revisão do Gerente, 5b):** o Arquiteto decide no plano se
  `docs/guias/processo-sdd.md` §4 ("Paradas do dono por tarefa") ganha uma linha para a troca de conversa (1 ou 2
  parada, E73·3·A).
- **Sinal da ferramenta (E73·1·A e B):** se a IA consegue ver que a conversa foi resumida ou que a memória está perto
  do limite depende do Claude Code; o Arquiteto confere na documentação oficial antes do plano (`AGENTS.md` §6,
  proibido adivinhar). Se não der para ver, vale só "um PR juntado nesta conversa" (E73·1·A), sem nova pergunta.
- **Mudança no `AGENTS.md`:** só com a aprovação do dono gravada em `docs/decisoes/` (topo do `AGENTS.md`).

## 9. Não verificado
- Se o Claude Code mostra à IA, de forma confiável, que a conversa foi resumida ou está perto do limite (§8).
- CA-11: só se verifica na primeira troca de conversa depois do merge.
- Que a `feat/agenda` não mudou as 8 linhas de decisão depois da cópia (T-10, `40c87a7`).
- Estado das etapas: a 5 passou na 1ª rodada (`revisao-5.md`, "Passa"); a 5b do Gerente liberou na 3ª rodada
  (`revisao-5b.md`); o portão 7b passou na 2ª rodada (`revisao-7b.md`). A revisão do texto (T-90) e o veredito do QA
  (T-91) ainda não terminaram.

## Mudanças
| Data | Código | Fala literal | O que mudou | Commit |
|---|---|---|---|---|
| 28/11/2026 | E73·1·A, E73·2·A, E73·3·A | "E73·1·A, E73·2·A, E73·3·A" (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) | "Status: Approved" e linha "Aprovação do dono"; RF-01 com o sinal da ferramenta ou um PR juntado, o que vier primeiro; RF-04 termina só o passo atual, com commit; RF-14 uma parada só; CA-01 e CA-07; §4 com as respostas no lugar das dúvidas; §8 sem a saída da E73·1·B | `94ab491` |
| 28/11/2026 | revisão 5 (I1, I2) | — (acerto da análise do Spec Kit, `revisao-5.md`, `d8bc827`; sem fala nova do dono) | "Em dia com" igual ao do plano e das tarefas (E73·3·A); RF-16 e CA-09 com os casos A e B do `plan.md` §4.3 para a linha da fila, a escolha fica com o dono na E75 | `ebba2c4` |
| 28/11/2026 | E75·A; T-02a (revisão 5: C2, I2, L5; ressalva 3 da 5b) | "E75a" (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) | RF-16 e CA-09: vale o caso A (este PR entra primeiro na `previas`; o Documentador junta as linhas na `feat/agenda` e o Gerente confere); o caso B fica só se a ordem mudar por nova decisão do dono; RF-03 entra no CA-07; §9 com o estado das etapas 5 e 5b; SHAs das duas linhas acima | `e5b972e` |
| 28/11/2026 | E75·A (portão 7b) | "E75a" (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) | "Em dia com" passa de E73·3·A a E75·A, igual ao plano e às tarefas | `7f55ee5` |
| 29/11/2026 | T-41 (e trava de aprovações) | — (tarefa do `tasks.md`; sem fala nova do dono) | "Aprovação do merge" como "(pendente; …)" (`cec5122`); §6 igual à lista fechada do `plan.md` §2 | `b2838b2` |
| 29/11/2026 | T-90 (ressalvas do Gerente) | — (revisão do texto; sem fala nova do dono) | RF-16 e CA-09 com as 8 linhas (E75·A como 8ª); §8 diz que o conflito é esperado e aponta para o `plan.md` §4; §9 em dia (5b na 3ª rodada, 7b na 2ª, 8 linhas); SHA da linha acima | (este commit) |
