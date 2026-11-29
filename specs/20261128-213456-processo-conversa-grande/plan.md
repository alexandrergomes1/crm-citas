# Plano · Regra de conversa grande (troca de conversa com revisão e prompt pronto)

- **Em dia com:** E75·A (28/11/2026), o mesmo da spec · achados 4 e 7 da revisão 5b (`revisao-5b.md`, 2ª rodada) e
  achados da etapa 5 (`revisao-5.md`, 1ª rodada: C1, C2, I1, D1, L1 a L4, L6) · `feat/agenda` lida em `a103614` e, para a E75·A, em `ba799aa` · portão 7b (1ª tentativa, não passou)
- **Spec:** `specs/20261128-213456-processo-conversa-grande/spec.md` (Approved, commit `94ab491`) · **Branch:**
  `chore/processo-conversa-grande` (a partir da `previas`, `bb0d07a`; pasta de trabalho própria, ADR 0023)
- **Escrito por:** Arquiteto de software · **Norma:** modelo C4 e ADR · **Revisa:** Gerente de projeto (etapa 5b)
- **Tipo:** texto e regras (`docs/guias/processo-sdd.md` §3). Prova: revisão de outro papel e CI verde (`AGENTS.md` §9).
- **Decisão técnica deste plano:** [ADR 0026](../../docs/adr/0026-conversa-grande-registros-em-duas-branches.md)
  (registros que já estão na `feat/agenda`, conflito de git e sinal da ferramenta).

## 1. Como fica (resumo)
1. Primeiro commit: o Documentador grava na `previas` (por esta branch) as 4 linhas "Ordem" e as 3 linhas E73,
   **cópia letra por letra** das linhas da `feat/agenda`. Isso libera a mudança do `AGENTS.md` (topo dele).
2. A regra entra curta em 6 arquivos de regra (§3.1 a §3.6) e no `docs/STATUS.md` §Como continuar (§3.7).
3. Os 3 arquivos de `.claude/` vão num bloco só, na conversa principal, com o dono presente para a permissão (§5).
4. O conflito com a `feat/agenda` é **esperado** em 2 arquivos e tem quem, quando e qual texto fica (§4).
5. Prova no §6; o que fica sem prova, no §9.

## 2. Arquivos permitidos (lista fechada, CA-10)
Um papel por arquivo. "Revisa" é a etapa 9 (texto: outro papel que não escreveu). O Gerente de projeto só lê
(Read, Grep, Glob): revisa e não escreve; o relatório dele, o Documentador grava com o texto literal.

| # | Arquivo | O que muda | Requisito | Escreve | Revisa |
|---|---|---|---|---|---|
| 1 | `docs/decisoes/2026-11-27-fundacao.md` | 8 linhas no fim, cópia letra por letra (§3.8) | RF-16, CA-09 | Documentador | Gerente |
| 2 | `AGENTS.md` | topo (§3.1a) e um item no §7 (§3.1b). **Só depois da linha 1 gravada** (topo do `AGENTS.md`) | RF-01 a RF-04, RF-06a, RF-09, RF-10, RF-13, RF-15; CA-01, CA-07 | Analista de requisitos | Gerente |
| 3 | `docs/moldes/pergunta.md` | topo e a seção "Troca de conversa"; uma linha em "Proibido" (§3.2) | RF-09, RF-11, RF-12, RF-14; CA-03, CA-04, CA-06, CA-07, CA-08 | Analista de requisitos | Gerente |
| 4 | `docs/guias/processo-sdd.md` | §4: uma linha (§3.3; decisão do achado 7) | E73·3·A, Assumption 6 | Analista de requisitos | Gerente |
| 5 | `.claude/skills/falar-com-o-dono/SKILL.md` | descrição e passo 3 (§3.4) | RF-14, RF-15; CA-03 | Arquiteto | Analista de requisitos |
| 6 | `.claude/agents/gerente-projeto.md` | descrição, "Quando" e "Faz" (§3.5) | RF-01, RF-02, RF-06a, RF-15; CA-02, CA-06 | Arquiteto | Documentador (o Gerente não revê o texto do próprio papel; spec, Assumption 7) |
| 7 | `.claude/agents/documentador.md` | "Quando" e "Faz" (§3.6) | RF-05 a RF-07, RF-10, RF-11; CA-02, CA-06 | Arquiteto | Gerente |
| 8 | `docs/STATUS.md` | só §Como continuar numa conversa nova (§3.7) | RF-10; CA-05 | Documentador | Gerente |
| 9 | `CHANGELOG.md` | uma entrada em "Ainda não lançado" (§3.9). Fora da lista provável da spec §6: é documento de controle do fecho (`AGENTS.md` §9; precedente do 4b) | AGENTS.md §9 | Documentador | Gerente |
| 10 | `specs/20261128-213456-processo-conversa-grande/spec.md` | "Em dia com" e §6 (casar com esta lista); "Aprovação do merge" na etapa 13 | RF-15, CA-10 | Analista (merge: Engenheiro de DevOps) | Gerente |
| 11 | `specs/20261128-213456-processo-conversa-grande/plan.md`, `tasks.md` | estes arquivos | — | Arquiteto | Gerente (5b) |
| 12 | `docs/adr/0026-conversa-grande-registros-em-duas-branches.md` (novo) | este commit; "Aceito" depois da 5b sem "Bloqueia" | spec §8 | Arquiteto | Gerente (5b) |
| 13 | `specs/20261128-213456-processo-conversa-grande/revisao-5.md` (etapa 5, Analista), `revisao-5b.md` (etapa 5b, Gerente), `revisao-7b.md` (portão 7b, Gerente), `revisao-texto.md` (novo, etapa 9), `revisao-qa.md` (etapa 9, QA) e `revisao-10.md` (etapa 10, Analista; acrescentados pelo Documentador como registro, 28/11) | relatórios literais de quem revisa, uma seção por rodada | — | Documentador (o da etapa 5, o próprio Analista) | — |
| 14 | `docs/BACKLOG.md` | **só no caso B do §4.2** (a `feat/agenda` entrou antes na `previas`): sai a linha "Regra de conversa grande" da seção sem ordem | RF-16 | Documentador | Gerente |

Fora da lista, nada muda. Não mudam: `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`, `.claude/settings.json`,
`.claude/hooks/` (spec §7). As regras já aprovadas do §7 do `AGENTS.md` ficam como estão; só se acrescenta um item.

## 3. Texto exato de cada mudança (texto final de cada trecho)
Quem escreve copia o texto como está aqui. Mudança de redação na construção volta a este plano antes (o Arquiteto
reescreve e o Gerente confere), senão a revisão bloqueia por divergência entre o escrito e o construído.

### 3.1 `AGENTS.md`
**(a) Topo, linha 3.** Troca `mudança aprovada em 28/11/2026 (E66).**` por `mudanças aprovadas em 28/11/2026 (E66 e
E73).**`. A linha fica:

~~~markdown
> **Aprovado pelo dono em 27/11/2026 (E7); mudanças aprovadas em 28/11/2026 (E66 e E73).** Vale para qualquer IA (Claude Code, Cursor, Codex) e qualquer pessoa.
~~~

**(b) §7, item novo**, entre "Toda vez que parar esperando o dono…" e "Pedido para o dono fazer algo…":

~~~markdown
- **Conversa grande (E73).** A conversa conta como grande no que vier primeiro: a ferramenta resumiu a conversa ou
  avisou que a memória está perto do limite, ou um PR foi juntado nesta conversa; se a IA não vê o aviso da
  ferramenta, vale só o PR juntado. O Gerente de projeto confere a cada parada e a cada entrega. Com o sinal, a IA
  termina só o passo atual, com commit, e o Gerente avisa o dono e propõe conversa nova. Antes do prompt, o
  Documentador revê a conversa contra os arquivos e o que faltar é gravado; depois, o Gerente revê esse fechamento,
  e com "Bloqueia" o prompt não sai. O prompt e a branch de início ficam gravados antes em `docs/STATUS.md`
  §Como continuar e vão numa mensagem só, no molde "Troca de conversa": bloco de copiar, com
  `Branch de início: <branch>` na primeira linha. Se o dono pede a troca, vale o mesmo, sem o aviso. Só o dono
  troca e abre a conversa nova.
~~~

### 3.2 `docs/moldes/pergunta.md`
**(a) Topo, linhas 3 e 4.** Fica:

~~~markdown
> Aprovado pelo dono em 27/11/2026 (E9). Ajustes da revisão aprovados em 27/11/2026 (E12·2). Mudanças aprovadas em
> 28/11/2026 (E66 e E73), escritas pelo Analista de requisitos.
~~~

**(b) Seção nova**, logo antes de "## Proibido". O bloco de código interno é parte do molde:

~~~~markdown
## Troca de conversa
**[Código] · Trocar de conversa** (fala o Gerente de projeto · norma Kanban) · regra: `AGENTS.md` §7, "Conversa grande"
- **Só sai quando** (regra; não vai na mensagem): o Documentador reviu a conversa, o que faltava foi gravado, o prompt está gravado em
  `docs/STATUS.md` §Como continuar numa conversa nova e o Gerente de projeto deu "Aprovado" ao fechamento. Com
  "Bloqueia", não sai.
- **Uma parada só** (regra; não vai na mensagem; E73·3·A): aviso, resultado da revisão e prompt pronto na mesma mensagem.
- **▶ PRECISA DE VOCÊ:** copiar o prompt e abrir a conversa nova, ou responder "[Código] continuar aqui".
- **O que é:** o sinal que apareceu (a ferramenta resumiu a conversa, avisou que a memória está perto do limite, ou
  um PR foi juntado nesta conversa). O trabalho parou no fim do passo atual, com commit (E73·2·A).
- **Revisão da conversa:** uma linha: [N] falas conferidas, [M] faltavam e foram gravadas, [P] pendências suas, com
  o link clicável do arquivo em `docs/auditorias/conversas/`.
- **Prompt**, num bloco de copiar, igual letra por letra ao gravado em `docs/STATUS.md`, com no mínimo:
  ```text
  Branch de início: <branch>
  Repositório: alexandrergomes1/crm-citas

  Leia antes de tudo: <arquivos>.
  Valem as regras: <regras>.
  Próximo passo: <o passo exato>. Pendente: <o que está pendente, ou "nada">.

  O que é meu vai numa mensagem só, no molde.
  Nada se copia do projeto antigo sem a minha autorização item por item.
  Nada se junta, nada se publica, banco só local.
  ```
- O prompt **não leva** segredo (senha, chave, token) nem dado pessoal ou de saúde.
- A branch de início existe no GitHub e tem o commit da revisão e do `docs/STATUS.md`. A `previas` só serve se
  nenhum registro do fechamento estiver esperando merge.
- **Opções:** **[Código]·A** trocar → você copia o prompt e abre a conversa nova; só você abre, a IA não abre ·
  **[Código]·B** continuar aqui → a conversa segue e o sinal é conferido de novo na próxima parada.
- **Recomendo [A]:** o motivo (o sinal que apareceu e o risco de o resumo perder detalhe).
- **Revisado por:** Gerente de projeto, o veredito ("Aprovado") e o link clicável do relatório.
- **Como voltar atrás:** a conversa antiga continua aberta; dá para voltar a ela.
- **Responda:** abra a conversa nova com o prompt, ou "[Código] continuar aqui".
- Sai com o aviso no celular (regras de toda mensagem). Depois, **Só para informar**.
~~~~

**(c) "Proibido", item novo no fim:**

~~~markdown
- Prompt de troca de conversa fora de um bloco de copiar, sem `Branch de início:` na primeira linha ou diferente do
  gravado em `docs/STATUS.md`.
~~~

### 3.3 `docs/guias/processo-sdd.md` §4 (decisão do achado 7: a linha entra)
Entra uma linha entre "**Texto e regras:** …" e "Outra parada só se…". O §4 fica:

~~~markdown
## 4. Paradas do dono por tarefa
- **Tela:** ficha visual · aprovação da spec · pedido de merge com o link da prévia (3 paradas).
- **Código, banco e integração:** aprovação da spec · pedido de merge (2 paradas).
- **Texto e regras:** aprovação · pedido de merge (2 paradas).
- **Troca de conversa:** 1 parada, no molde "Troca de conversa" (`AGENTS.md` §7, E73·3·A); não conta por tarefa e
  não é etapa da tabela §2.
- Outra parada só se a construção achar algo que a spec não cobre.
~~~

Motivo: sem a linha, o §4 diz que não há outra parada, e a troca de conversa é uma; o leitor do guia acharia a regra
em conflito (achado 7). A tabela §2 não muda (Assumption 6).

### 3.4 `.claude/skills/falar-com-o-dono/SKILL.md`
**(a) Descrição (cabeçalho `description`).** Fica:

~~~markdown
description: "Montar a mensagem ao dono do crm-citas em toda parada (pergunta, ficha visual, aprovação da spec, pedido de merge ou de publicação, troca de conversa), pelo molde docs/moldes/pergunta.md. Use sempre que for parar esperando o dono."
~~~

**(b) Passo 3.** Fica:

~~~markdown
3. **Escolha o molde** da parada em `docs/moldes/pergunta.md`: pergunta, ficha visual, aprovação da spec, pedido de merge ou de publicação, ou troca de conversa. **Antes, confira o sinal de conversa grande** (`AGENTS.md` §7, "Conversa grande"): com ele, a parada é a "Troca de conversa", que só sai com a revisão do Documentador, o "Aprovado" do Gerente de projeto e o prompt já gravado em `docs/STATUS.md` (E73).
~~~

### 3.5 `.claude/agents/gerente-projeto.md`
**(a) Descrição.** Troca `Use nas etapas 1, 5b, 7b e 12 do docs/guias/processo-sdd.md.` por `Use nas etapas 1, 5b,
7b e 12 do docs/guias/processo-sdd.md e a cada parada (conversa grande).` O resto da descrição fica igual.

**(b) "Quando".** Fica:

~~~markdown
- **Quando:** etapas 1, 5b (revisa spec e plano antes do dono), 7b (portão antes de construir), 9 (revisão de texto, quando o plano pedir) e 12; e a cada parada e a cada entrega ao dono (sinal de conversa grande, `AGENTS.md` §7).
~~~

**(c) "Faz".** Acrescenta no fim, antes de "Seu relatório, o Documentador grava.":

~~~markdown
A cada parada e a cada entrega ao dono, confere o sinal de conversa grande (`AGENTS.md` §7, E73·1·A); com ele, avisa o dono e propõe conversa nova, sem trocar sozinho. Antes do prompt, revê o fechamento do Documentador (a revisão da conversa, as linhas novas em decisões, `docs/STATUS.md`, fila e o prompt) contra as falas do dono e dá "Aprovado" ou "Bloqueia"; com "Bloqueia", o prompt não sai, o achado volta ao Documentador e você confere de novo (E16·2). Com "Aprovado", manda a mensagem no molde "Troca de conversa".
~~~

### 3.6 `.claude/agents/documentador.md`
**(a) "Quando".** Fica:

~~~markdown
- **Quando:** etapa 11, depois de cada resposta do dono e na troca de conversa (`AGENTS.md` §7, "Conversa grande").
~~~

**(b) "Faz".** Acrescenta no fim, depois de "Grava o relatório literal de quem só lê (revisores, Gerente).":

~~~markdown
Na troca de conversa, antes do prompt: revê cada fala do dono desde a última revisão gravada contra os arquivos (decisões, fila, estado, specs, guias), no formato de `docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md` (na `feat/agenda` até o merge dela; fala literal curta, tipo, onde está gravado, onde deveria estar), em `docs/auditorias/conversas/<AAAA-MM-DD>-sessao-<final do código da sessão>[-parteN].md`; o que faltar, cada papel grava no seu arquivo, e o que depende de resposta do dono vai como pendência no prompt e no `docs/STATUS.md`. Grava o prompt e a branch de início em `docs/STATUS.md` §Como continuar numa conversa nova, com o mesmo texto que vai na mensagem, e pede a revisão do fechamento ao Gerente; não confere o próprio fechamento. Grava o relatório literal do Gerente no arquivo da revisão a cada rodada. Com "Bloqueia", corrige e pede a revisão de novo; com "Aprovado", faz commit na branch de início, que tem de estar no GitHub antes de a mensagem sair.
~~~

Ordem que o texto fixa: revisão da conversa → lacunas gravadas → prompt e branch gravados no `docs/STATUS.md`
(RF-10) → revisão do Gerente sobre o que está gravado (RF-06a) → relatório gravado → commit e envio da branch de
início (RF-07, RF-11) → mensagem.

### 3.7 `docs/STATUS.md` §Como continuar numa conversa nova
Escolha para o conflito (§4): a seção na `previas` passa a ter **a mesma forma e o mesmo conteúdo** da
`feat/agenda` (`a103614`; a seção é a mesma desde o `23d4e6a`), menos o parágrafo "Regra (ordens do dono de 28/11): …" (2 linhas),
que é trocado pelo parágrafo da regra abaixo. Assim o conflito fica só nesse parágrafo.

- **Parte variável** ("Onde estão as coisas", "Branch de início: …" e o prompt): o Documentador copia letra por letra
  da `feat/agenda` no momento do commit (é o registro da última troca de conversa do projeto; RF-10, "só o que vale
  agora"). Confere com `diff` contra `git show origin/feat/agenda:docs/STATUS.md` nessa seção: só o parágrafo da regra
  pode aparecer.
- **Parágrafo da regra** (fixo), no lugar das 2 linhas "Regra (ordens do dono de 28/11): …":

~~~markdown
Regra (`AGENTS.md` §7, "Conversa grande", E73): esta seção guarda sempre o prompt e a branch de início da próxima
conversa e é reescrita pelo Documentador a cada troca, antes de a mensagem ir ao dono; vale só o que está aqui (o
anterior fica no histórico do git). O prompt vai num bloco de copiar, com `Branch de início: <branch>` na primeira
linha, igual letra por letra ao da mensagem. A branch de início existe no GitHub com o commit da revisão e desta
seção; a `previas` só serve se nenhum registro do fechamento estiver esperando merge.
~~~

O resto do `docs/STATUS.md` da `previas` não muda neste PR (está velho, mas a `feat/agenda` traz o dela; mexer ali
só aumenta o conflito).

### 3.8 `docs/decisoes/2026-11-27-fundacao.md`
No fim da tabela (depois da linha 165 da `previas`), nesta ordem, **cópia letra por letra** das 8 linhas da
`feat/agenda`, achadas **pelo código da 1ª coluna, nunca pelo número da linha** (a numeração já mudou uma vez:
no `a103614` as 7 primeiras estão nas l. 174 a 177 e 185 a 187; o texto delas é o mesmo desde o `ff9e9a3`, primeiro
commit com as 3 linhas E73; a 8ª, E75·A, a ordem dos merges escolhida pelo dono, está na l. 189 do `ba799aa`). Os 8
códigos, nesta ordem: "Ordem (parar o pacote e trocar de conversa)", "Ordem (prompt e branch de
início registrados)", "Ordem (prompt num bloco de copiar)", "Ordem (revisão do fechamento e PR da conversa grande)",
"E73·1·A", "E73·2·A", "E73·3·A", "E75·A". Comando de cópia (sem editar à mão):

~~~bash
F=docs/decisoes/2026-11-27-fundacao.md
git show origin/feat/agenda:$F > /tmp/agenda-decisoes.md
for c in 'Ordem (parar o pacote e trocar de conversa)' 'Ordem (prompt e branch de início registrados)' \
         'Ordem (prompt num bloco de copiar)' 'Ordem (revisão do fechamento e PR da conversa grande)' \
         'E73·1·A' 'E73·2·A' 'E73·3·A' 'E75·A'; do
  [ "$(grep -cF "| $c |" /tmp/agenda-decisoes.md)" = 1 ] || { echo "código não achado 1 vez: $c"; exit 1; }
  grep -F "| $c |" /tmp/agenda-decisoes.md >> $F
done
~~~

(`/tmp/agenda-decisoes.md` é só o nome de exemplo: usa-se a pasta temporária da sessão.) Se um código não aparece
uma vez só, o comando para e o Documentador relata; não se escolhe a linha à mão.

**Conferência, que não depende do comando:** (1) cada um dos 8 códigos aparece 1 vez nas últimas 8 linhas do arquivo
da `previas`, nesta ordem; (2) cada uma dessas 8 linhas aparece igual, inteira, no arquivo da `feat/agenda`
(`tail -8 $F | while IFS= read -r l; do grep -Fxc -- "$l" /tmp/agenda-decisoes.md; done` dá oito vezes "1"); (3) as
165 linhas de antes não mudaram (`git diff origin/previas -- $F` só com linhas acrescentadas); (4) a trava
`decisao-com-prova.mjs origin/previas` com saída 0.

Links das linhas "Ordem (parar o pacote…)" e "Ordem (revisão do fechamento…)" ficam como estão (RF-16). As linhas da
Agenda (E69 a E72, "Sim (ficha v4)", notas e pedidos do pacote) **não** entram: são da Agenda (spec §2.5, RF-16).

### 3.9 `CHANGELOG.md`
Em "## Ainda não lançado", antes de "### Em revisão (branch `chore/processo-revisao`)…":

~~~markdown
### Em revisão (branch `chore/processo-conversa-grande`) · regra de conversa grande
Spec [`specs/20261128-213456-processo-conversa-grande/`](https://github.com/alexandrergomes1/crm-citas/tree/chore/processo-conversa-grande/specs/20261128-213456-processo-conversa-grande)
aprovada pelo dono (E73); o merge ainda espera a autorização dele. Só muda texto e regra; nada de tela, código ou banco.
- Quando a conversa fica grande, o Gerente de projeto avisa e propõe conversa nova; antes, a conversa é revista e o
  fechamento é conferido por outro papel.
- O prompt da conversa nova vai num bloco de copiar, com a branch de início na primeira linha, e fica gravado em
  `docs/STATUS.md`.
~~~

## 4. Conflito com a `feat/agenda` (achado 4)
### 4.1 Fato (conferido com git nesta sessão)
- A `feat/agenda` (`a103614`) já contém a `previas` (`bb0d07a` é a base comum).
- `docs/decisoes/`: a `feat/agenda` (`ba799aa`) tem as 165 linhas da `previas` e mais 25 no fim; as 8 linhas do §3.8
  estão entre essas 25, com outras no meio (as linhas E71, "Sim (ficha v4)", E72 e E74).
- `docs/STATUS.md`: a `feat/agenda` reescreveu §Como continuar; este PR também. `docs/BACKLOG.md`: só a
  `feat/agenda` mudou (a linha "Regra de conversa grande" e outras). `AGENTS.md`, molde, guia, `.claude/` e
  `CHANGELOG.md`: a `feat/agenda` não mudou nenhum; sem conflito.
- A trava "Aprovações com prova" (`decisao-com-prova.mjs`) compara as linhas das decisões como **conjunto**: cada
  linha já gravada na base tem de existir igual, em qualquer posição; não olha a ordem.

### 4.2 Por que "mesmo texto, letra por letra" não evita o conflito, e para que serve
O git junta sem conflito só quando as mudanças de cada lado caem em trechos diferentes. Aqui os dois lados
acrescentam no mesmo ponto (fim da tabela) com blocos diferentes (8 linhas × 25 linhas): **o conflito é certo** em
`docs/decisoes/`. Em `docs/STATUS.md` também é certo (os dois lados reescrevem §Como continuar). A cópia letra por
letra não evita o conflito; ela serve para que **a resolução seja escolher um lado inteiro** e para que a trava passe
(as linhas da `previas` existem iguais no resultado). É isso que este plano usa, e não o exemplo da spec §8.

### 4.3 Quem, quando e qual texto fica
**Quem:** o Documentador (RF-16), na pasta de trabalho dele da branch que recebe o merge (ADR 0023), um agente de cada
vez; o Gerente de projeto confere depois (só lê). O Engenheiro de DevOps só confirma a CI verde.

**Caso A, recomendado: este PR entra primeiro na `previas`.** Quando: logo depois do merge deste PR, na primeira vez
que a `feat/agenda` trouxer a `previas` (`git merge origin/previas`), e sempre antes do pedido de merge da Agenda.

| Arquivo | Qual texto fica | Como confere |
|---|---|---|
| `docs/decisoes/2026-11-27-fundacao.md` | o da `feat/agenda` inteiro (ele já tem as 8 linhas da `previas`, iguais, e as outras 17) | cada uma das 8 linhas acrescentadas pela `previas` aparece 1 vez no resultado (`grep -Fxc`); `node specs/20261128-005000-fundacao-tecnica/travas-claude-propostas/decisao-com-prova.mjs origin/previas` com saída 0 |
| `docs/STATUS.md` §Como continuar | o parágrafo da regra vem da `previas` (§3.7); "Onde estão as coisas", a branch de início e o prompt vêm da `feat/agenda` (o registro mais novo) | `git diff origin/previas HEAD -- docs/STATUS.md`: o parágrafo da regra não aparece; na seção, só a parte variável pode aparecer |
| resto do `docs/STATUS.md` | o da `feat/agenda` | sem conflito fora da seção |
| `docs/BACKLOG.md` | sem conflito. Num commit próprio, logo depois do merge, sai a linha "Regra de conversa grande" da seção sem ordem (regra cumprida; RF-16) | `grep -c "Regra de conversa grande" docs/BACKLOG.md` = 0 |

**Caso B: a `feat/agenda` entra primeiro.** Quando: nesta branch, antes do pedido de merge deste PR (`git merge
origin/previas`); se o pedido já saiu, a revisão e o pedido são refeitos (`AGENTS.md` §8).

| Arquivo | Qual texto fica | Como confere |
|---|---|---|
| `docs/decisoes/2026-11-27-fundacao.md` | o da `previas` inteiro (já tem as 8 linhas desta branch) | as 8 linhas desta branch aparecem 1 vez; trava com saída 0 |
| `docs/STATUS.md` §Como continuar | o parágrafo da regra desta branch; a parte variável da `previas` | como no caso A, ao contrário |
| `docs/BACKLOG.md` | o da `previas`, menos a linha "Regra de conversa grande" (linha 14 do §2) | `grep -c` = 0 |

**Nos dois casos:** se um lado tiver uma troca de conversa gravada depois da do outro, a parte variável é a da troca
mais nova (`git log -1 -- docs/STATUS.md` de cada lado). Nenhuma linha das decisões se edita para resolver: só se
escolhe o lado (a trava só aceita acrescentar).

**Congelamento até os dois merges:** na `feat/agenda`, ninguém muda as 8 linhas do §3.8 (resposta nova vai em linha
nova) nem o parágrafo "Regra (ordens do dono de 28/11)" do `docs/STATUS.md`. Se mudar, o Documentador leva a mudança
para esta branch, como linha nova, antes do pedido de merge.

**A ordem dos merges é do dono** (ordem da fila, `AGENTS.md` §5). **Decidida: E75·A, caso A** (este PR entra
primeiro; plano §8).

## 5. Arquivos de `.claude/` (E38·A: permissão do dono na hora)
- Os 3 arquivos (linhas 5 a 7 do §2) são feitos juntos, num bloco só (tarefa T-C do `tasks.md`), na conversa
  principal, com o dono presente, para que os 3 pedidos de permissão cheguem a ele de uma vez (precedente do 4b,
  plano §5). Não verificado se um subagente consegue fazer esse pedido.
- Sem a permissão (dono ausente ou recusa): o arquivo não muda e fica "pendente" na spec (§9) e no pedido de merge;
  CA-02 e CA-03 saem "em parte"; o resto segue. O dono decide se junta assim.
- Nenhum é `settings.json` nem gancho (`.claude/hooks/`).

## 6. Prova (`AGENTS.md` §9, tipo texto)
- **Revisão de texto por outro papel** (coluna "Revisa" do §2), gravada em `revisao-texto.md`; nenhum "Bloqueia".
  Cada revisor confere também que o texto construído é igual ao do §3 (divergência bloqueia).
- **Etapa 10:** o Analista confere RF-01 a RF-16 e CA-01 a CA-10 por leitura e busca de texto; CA-11 fica "não
  verificado" se não houver troca de conversa antes.
- **Antes de enviar, na sessão:** `pnpm typecheck`, `pnpm lint`, `pnpm test` (`AGENTS.md` §1) e
  `node specs/20261128-005000-fundacao-tecnica/travas-claude-propostas/decisao-com-prova.mjs origin/previas` com saída
  0 (se a E38·A1 entrar antes: `node .claude/hooks/decisao-com-prova.mjs origin/previas`).
- **Conferência das cópias:** os 4 passos de conferência do §3.8 (códigos, `grep -Fx` contra a `feat/agenda`, diff só
  com acréscimos, trava); §Como continuar igual à da `feat/agenda`, menos o parágrafo da regra.
- **RF-03 (a spec não tem CA para ele):** o item do `AGENTS.md` §7 tem a frase "Se o dono pede a troca, vale o mesmo,
  sem o aviso." Conferem o Gerente (T-90) e o Analista (T-92). Recomendo ao Analista pôr o RF-03 no CA-07 da spec.
- **Quem faz a etapa 10 (D1):** a T-92 é feita por uma instância do Analista de requisitos que **não** fez a T-20 nem
  a T-41 (outro subagente, aberto sem o contexto delas). A etapa 10 confere se o pedido do dono foi cumprido, item por
  item; não é a revisão do texto. A revisão do texto é a etapa 9, feita por outro papel (T-90).
- **CI verde** nos jobs da `previas`; o job `travas` confere as decisões (só acrescentar) e a linha de aprovação da spec.

## 7. Ordem dos commits (um agente por arquivo de cada vez)
1. Decisões (§3.8) · Documentador.
2. `AGENTS.md`, molde e `processo-sdd.md` §4 (§3.1 a §3.3) · Analista de requisitos (depois do commit 1).
3. `.claude/` (§3.4 a §3.6) · Arquiteto, na conversa principal, com o dono presente.
4. `docs/STATUS.md` §Como continuar e `CHANGELOG.md` (§3.7, §3.9) · Documentador. Pode rodar junto do 2 ou do 3
   (arquivos não se cruzam).
5. Relatórios de revisão gravados · Documentador. Cada commit cita a spec (Conventional Commits, `docs:` ou `chore:`).

## 8. Riscos
| Risco | Como se trata |
|---|---|
| Conflito no merge com a `feat/agenda` | esperado e com regra (§4.3); só em 2 arquivos. **O dono escolheu E75·A: este PR entra primeiro na `previas` (caso A do §4.3).** O caso B fica só como saída se a ordem mudar por nova decisão do dono |
| Alguém edita, na `feat/agenda`, uma das 8 linhas antes dos merges | congelamento (§4.3); a trava da CI da Agenda reprova se a linha mudar depois de estar na `previas` |
| O sinal da ferramenta não chega à IA | vale só "um PR juntado nesta conversa" (E73·1·A); ver ADR 0026 §Sinal |
| Os links das linhas E73 apontam para `blob/chore/processo-conversa-grande/...` | abrem enquanto a branch existir no GitHub; depois do merge, o mesmo arquivo está na `previas`. A linha não se edita (trava); se a branch for apagada, o Documentador acrescenta uma "Nota" com o link novo |
| Dono ausente na construção de `.claude/` | os 3 arquivos ficam "pendentes" (§5) |
| A trava reprova o resultado do merge | simulei a trava com as funções do `decisao-com-prova.mjs` numa pasta temporária, com a `feat/agenda` no `ba799aa`: as 165 linhas da `previas` mais as 8 do §3.8 (com a E75·A) passam, e o arquivo da `feat/agenda` sobre esse resultado (caso A) também passa (lista vazia nos dois). O erro da linha "Nota (portão 7b da Agenda)" visto no `ff9e9a3` já saiu (o `00fbccd` tirou a linha) |

## 9. Decisões técnicas deste plano (uma linha cada; ADR 0026)
1. As 8 linhas (as 7 da spec e a E75·A) entram por cópia letra por letra, achadas pelo código e conferidas com `grep -Fx` (§3.8), para a resolução do conflito ser "escolher um lado"
   e a trava passar; o conflito em si é esperado.
2. §Como continuar na `previas` copia a parte variável da `feat/agenda`, para o conflito ficar só no parágrafo da regra.
3. Quem resolve: Documentador; quando e qual texto fica: §4.3 (casos A e B). O dono escolheu o caso A (E75·A).
4. `docs/guias/processo-sdd.md` §4 ganha uma linha: "Troca de conversa: 1 parada" (achado 7, E73·3·A).
5. Sinal da ferramenta: a documentação oficial do Claude Code descreve a compactação (resumo automático) e um gancho
   que avisaria a IA depois dela; o gancho fica para o PR das travas (E38·A1) como proposta, não entra aqui.
6. `CHANGELOG.md` entra na lista (documento de controle do fecho), fora da lista provável da spec §6.
7. `gerente-projeto.md` é revisto pelo Documentador, não pelo Gerente (Assumption 7).
8. A etapa 10 (T-92) é feita por uma instância do Analista que não escreveu a T-20 nem a T-41 (D1).

## 10. Não verificado
- Que a IA vê, de forma confiável e sem gancho, que a conversa foi resumida (ADR 0026 §Sinal). Por isso vale o PR juntado.
- Que um subagente consegue pedir ao dono a permissão de `.claude/`.
- Que a `feat/agenda` não mude as 8 linhas nem a §Como continuar entre esta leitura (`ba799aa`) e o commit 1 (o comando para se um código não for achado 1 vez).
- O resultado real do merge (calculado pela forma dos arquivos e por simulação das funções da trava no `ba799aa`,
  sem rodar o merge nem a CI; confere-se na hora, §4.3).
- CA-11 (primeira troca depois do merge).
