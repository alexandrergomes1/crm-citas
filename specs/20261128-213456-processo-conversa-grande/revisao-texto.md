# Revisão de texto (etapa 9) · processo-conversa-grande

Uma seção por arquivo e por revisor, pela coluna "Revisa" do [plano](plan.md) §2.

## Documentador · gerente-projeto.md · 28/11/2026

Papel: Documentador · Norma: Diátaxis

- **Arquivo:** `.claude/agents/gerente-projeto.md`, commit `9c1a152` (T-C). Linha 6 do §2 do plano: escreve o
  Arquiteto, revisa o Documentador (Assumption 7).
- **Descrição (§3.5 a):** a troca está igual ao plano, letra por letra: "Use nas etapas 1, 5b, 7b e 12 do
  docs/guias/processo-sdd.md e a cada parada (conversa grande)." O resto da descrição está igual ao da `previas`.
- **"Quando" (§3.5 b):** a linha é idêntica ao bloco do plano (conferida como linha inteira).
- **"Faz" (§3.5 c):** o trecho novo é idêntico ao bloco do plano e fica logo antes de "Seu relatório, o Documentador
  grava.", como o plano manda. O texto anterior do "Faz" não mudou.
- **Resto do arquivo:** `git diff origin/previas` mostra só essas 3 linhas trocadas (3 a mais, 3 a menos); `tools`,
  título, "Nunca" e "Toda entrega começa com" não mudaram.
- **Referências citadas no texto novo:** existem `AGENTS.md` §7 "Conversa grande (E73)", E73·1·A e E16·2 em
  `docs/decisoes/2026-11-27-fundacao.md` e o molde "Troca de conversa" em `docs/moldes/pergunta.md`.
- **Observação (não bloqueia):** a `description` do cabeçalho só ganhou "a cada parada (conversa grande)" e não cita a
  revisão do fechamento; é o que o plano manda ("o resto da descrição fica igual").

**Veredito: Libera.**

Não verificado: se a ferramenta usa a `description` nova para chamar o Gerente a cada parada (comportamento em uso
real); revisão dos outros arquivos do plano (não são deste relatório).

## Gerente de projeto · AGENTS.md, molde, guia, documentador.md, decisões, STATUS, CHANGELOG e spec · 28/11/2026

> Relatório literal do Gerente de projeto, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Revisão de texto (T-90) · regra de conversa grande · arquivos do Gerente (pasta `wt-processo`, `82d77af`)**
Tipo: texto. Só li os arquivos. Comparei cada texto com o `plan.md` §3, letra por letra onde o plano dá o texto exato. Nas cópias das decisões e do `docs/STATUS.md`, comparei também com a cópia local da `feat/agenda` em `/home/user/crm-citas`.

| Arquivo | Contra o plano | Veredito |
|---|---|---|
| `AGENTS.md`, topo (l. 3) e §7 (l. 101-109) | igual ao §3.1 (a) e (b), na posição certa (entre "Toda vez que parar…" e "Pedido para o dono…") | **Libera** |
| `docs/moldes/pergunta.md`, topo (l. 3-4), "Troca de conversa" (l. 74-107) e "Proibido" (l. 117-118) | igual ao §3.2 (a), (b) e (c); a seção fica logo antes de "## Proibido" | **Libera** |
| `docs/guias/processo-sdd.md` §4 (l. 53-59) | igual ao §3.3 | **Libera** |
| `.claude/agents/documentador.md` (l. 11-12) | "Quando" e "Faz" iguais ao §3.6, com o texto novo depois de "Grava o relatório literal de quem só lê (revisores, Gerente)." | **Libera** |
| `docs/decisoes/2026-11-27-fundacao.md` (l. 166-173) | as 8 linhas estão depois da l. 165, na ordem do §3.8 e iguais às da cópia local da `feat/agenda` (l. 174-177, 185-187 e 189); as linhas da Agenda não entraram; os links das linhas "Ordem (parar…)" e "Ordem (revisão…)" ficaram como estavam | **Libera** |
| `docs/STATUS.md` §Como continuar (l. 117-160) | o parágrafo da regra (l. 127-131) é igual ao §3.7; a parte variável é igual à da cópia local da `feat/agenda` (l. 182-222); só as 2 linhas "Regra (ordens do dono de 28/11)" foram trocadas | **Libera** |
| `CHANGELOG.md` (l. 6-12) | igual ao §3.9, antes da entrada do 4b | **Libera** |
| `spec.md` | §6 igual ao `plan.md` §2 (16 arquivos, com o `revisao-7b.md`); "Aprovação do merge" ainda vazia | **Libera com ressalvas** (1 a 4) |

**Ressalvas da spec (vão ao Analista de requisitos e não bloqueiam)**

1. **spec.md:113-115 (RF-16) e 152-153 (CA-09).** Esses trechos ainda falam em "as 4 linhas Ordem e a resposta a esta spec", mas o §6 (l. 184) e o que foi construído têm 8 linhas, com a E75·A. É a ressalva 8 do portão, ainda aberta. Proposta: citar a E75·A como 8ª linha nos dois trechos, para a etapa 10 (T-92) não a tomar por fora de escopo.
2. **spec.md:207-208 (§8).** Continua o exemplo "mesmo texto, letra por letra, para o git juntar sem conflito", que o `plan.md` §4.2 desmente. Proposta: trocar por "o conflito é esperado; a forma está no `plan.md` §4".
3. **spec.md:220-222 (§9).** O texto está desatualizado: cita o `23d4e6a` e "4 linhas" e diz que a 5b liberou "na 2ª rodada", mas já houve a 3ª rodada da 5b e o portão 7b passou na 2ª rodada. É a ressalva 7 do portão, ainda aberta.
4. **spec.md:231 ("Mudanças").** A coluna do commit diz "(este commit)". O `AGENTS.md` §4 pede o SHA; vale `b2838b2`, se for esse.

**Observações (fora da T-90, para o registro)**

- `.claude/agents/documentador.md:3`: a descrição não cita a troca de conversa. O plano §3.6 não pede essa mudança, então o texto construído está certo. Se o Arquiteto achar que a descrição deve citar, a mudança volta ao plano antes.
- `CHANGELOG.md:14-16`: a entrada do 4b ainda diz "o merge ainda espera a autorização dele", embora o 4b já esteja na `previas` (E69·A). Corrigir não está no plano deste PR. Fica para o Documentador registrar na fila ou acertar quando fechar a versão.

**Veredito geral: Libera com ressalvas.** Não há "Bloqueia". Sete arquivos liberados; a spec é liberada com as ressalvas 1 a 4, que convém fechar antes da T-92.

Não verificado:
- Que os commits `40c87a7`, `839769c`, `9c1a152`, `82d77af` e `b2838b2` são os que li (li a pasta de trabalho, sem git).
- Que a cópia local da `feat/agenda` em `/home/user/crm-citas` é igual à `origin/feat/agenda` (`ba799aa`). Comparei as linhas com a cópia local, não com o remoto, e só a olho, sem `grep -Fx`.
- Que o resto do `docs/STATUS.md` e as 165 primeiras linhas das decisões não mudaram em relação à `previas` (sem `git diff`).
- Que a trava `decisao-com-prova.mjs` sai com 0 e que a CI está verde.
- `.claude/skills/falar-com-o-dono/SKILL.md` e `.claude/agents/gerente-projeto.md`: não são meus nesta revisão (revisam o Analista e o Documentador).

## Analista de requisitos · falar-com-o-dono/SKILL.md · 28/11/2026

> Relatório literal do Analista de requisitos, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**Veredito: Libera.** O arquivo `.claude/skills/falar-com-o-dono/SKILL.md` no commit 9c1a152 traz exatamente o texto do plano §3.4. Fora a descrição e o passo 3, nada mudou.

**Conferência letra por letra.** Comparei com `diff` as linhas do arquivo com as linhas do plano (`specs/20261128-213456-processo-conversa-grande/plan.md`), byte a byte:
- **Descrição (`description`):** igual à linha 144 do plano, §3.4(a). O `diff` não acusou diferença.
- **Passo 3:** igual à linha 150 do plano, §3.4(b). O `diff` não acusou diferença.

**O resto do arquivo.** Rodei `git diff origin/previas -- .claude/skills/falar-com-o-dono/SKILL.md`. Ele mostra 1 arquivo, 2 linhas novas e 2 tiradas, e são só a descrição e o passo 3. Ficaram como estavam:
- o cabeçalho `name`;
- a linha "Aprovado pelo dono em 27/11/2026 (E16)…";
- a linha "Receita: só aponta…";
- os passos 1, 2, 4, 5 e 6, e o restante do arquivo.

Os commits depois de 9c1a152 (839769c, b2838b2, 82d77af) não mexem neste arquivo: `git diff 9c1a152 HEAD` sobre ele saiu vazio. Não há mudança local pendente nele.

**As referências citadas existem:**
- "Conversa grande (E73)" está no `AGENTS.md` §7, linha 101 da pasta da revisão.
- A seção "Troca de conversa" está em `docs/moldes/pergunta.md`, linha 74.
- E73 está em `docs/decisoes/2026-11-27-fundacao.md`.

**Ligação com os requisitos.** O plano liga esta linha a RF-14, RF-15 e CA-03. O texto segue o plano, e a coluna "Revisa" da linha 5 do plano diz Analista de requisitos, como pedido.

**Ressalvas:** nenhuma.

Não verifiquei:
- O texto de RF-14, RF-15 e CA-03 na `spec.md` contra o plano. Conferi o arquivo contra o plano, não o plano contra a spec.
- Se a frase do `AGENTS.md` §7 "Conversa grande" fala das mesmas três condições citadas no passo 3: revisão do Documentador, "Aprovado" do Gerente e prompt gravado em `docs/STATUS.md`. Só vi que a seção existe.
- Se E73 tem fala literal registrada em `docs/decisoes/`. Só confirmei que o código aparece no arquivo.
- Os outros dois arquivos do commit 9c1a152 (`.claude/agents/gerente-projeto.md` e `.claude/agents/documentador.md`), que não eram meus.
- CI e `pnpm lint`: não rodei.

Arquivos lidos (não editei nada nem fiz commit):
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo/.claude/skills/falar-com-o-dono/SKILL.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo/specs/20261128-213456-processo-conversa-grande/plan.md
