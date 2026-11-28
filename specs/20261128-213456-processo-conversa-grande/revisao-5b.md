# Etapa 5b · revisão de fluxo e escopo · processo-conversa-grande

> Relatório literal do Gerente de projeto, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## 1ª rodada · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Revisão 5b · spec `specs/20261128-213456-processo-conversa-grande/spec.md` (Draft)**
Tipo: texto e regras. Conferi fluxo e escopo, não os requisitos. Li só a spec, `AGENTS.md`, `docs/guias/processo-sdd.md` e `docs/moldes/pergunta.md` da pasta de trabalho, e as decisões e a revisão 958 parte 2 na cópia local da `feat/agenda`.

**Achados que bloqueiam (voltam ao Analista de requisitos)**

1. **spec.md:52-58 (RF-05, RF-06).** O Documentador grava os registros e depois ele mesmo confere a conversa contra eles. Ele revisa o próprio trabalho, o que fere `AGENTS.md` §3 item 2. A fala de origem desta spec pede o contrário: "peça a revisão de outro papel dos textos de fechamento da conversa anterior (decisões, STATUS e fila)" (decisões l. 178, `feat/agenda`). A regra precisa de um passo a mais. Outro papel, o Gerente de projeto, revê o fechamento antes de o prompt ir ao dono. Sem "Bloqueia" nessa revisão, o prompt não sai. Esse passo também entra no RF-14, na linha "Revisado por" do molde, e no CA-06.
2. **spec.md:7-9, 20 e 33 (rastreio do pedido).** O "Em dia com" cita a E70·4·A, que é decisão de tela da Agenda (botão Equipe) e não tem nada a ver com esta spec. E falta a linha de origem do pedido, "Ordem (revisão do fechamento e PR da conversa grande)" (decisões l. 178, que reserva a E73). A fala "proponha o PR..." veio da sessão `…7dZ8b7dZ8LuQJTZX4sMo68`, mas a l. 33 dá só o link da sessão 958. A correção: trocar a E70·4·A por essa linha e pôr o link certo no pedido.

**Ressalvas (não bloqueiam)**

3. **spec.md:96-98 e 117-118 (RF-16, CA-09), ao Analista e ao Arquiteto.** Hoje a linha "Regra de conversa grande" não existe na `previas`. Então "tirar da fila na `previas`" não faz nada, e o CA-09 já sai cumprido sem trabalho. Quem tira a linha é a `feat/agenda`, quando trouxer a `previas`. A spec deve dizer isso e nomear o Documentador como quem resolve o conflito nessa hora. Duas coisas a acertar também:
   - O RF-16 tem de incluir a l. 178 (achado 2).
   - As l. 174 e 178 têm link para `blob/feat/agenda/...958-parte2.md`, arquivo que a `previas` não tem. É preciso decidir se o link fica como está ou se o arquivo vem junto. Se vier, aumenta o risco de conflito.
4. **spec.md:181-183 (§8), ao Arquiteto.** Copiar o texto letra por letra não basta. O git só junta sem conflito quando as linhas vizinhas também são iguais, e a `feat/agenda` tem as l. 172-175 a mais nesse trecho. O mesmo vale para a §Como continuar do `docs/STATUS.md`, que o CA-05 reescreve nas duas branches: ali o conflito é certo. O plano deve dizer quem resolve o conflito, quando e qual texto fica.
5. **spec.md:130-135 e 184-186 (E73·1 e §8), ao Analista.** Se o Claude Code não mostrar à IA o sinal de memória cheia, a E73·1 volta ao dono, e isso vira uma parada extra. Proposta: a opção A já diz que, sem o sinal da ferramenta, vale só o critério "um PR juntado nesta conversa". Assim a dúvida não precisa voltar ao dono.
6. **spec.md:73-75 (RF-11), ao Analista.** O prompt de 21:14 apontava a `previas` como branch de início. Pela regra nova, a `previas` só serve de branch de início se não houver registro esperando merge. Vale dizer isso de forma explícita.
7. **spec.md:163-164 (Assumption 6), ao Arquiteto.** A troca de conversa cria um tipo novo de parada do dono. O `docs/guias/processo-sdd.md` §4 diz "Outra parada só se a construção achar algo que a spec não cobre", então convém pôr ali uma linha que aponte para a regra.

**Conferido e sem achado**

- **Pedido.** As 4 falas de origem estão em RF-01 a RF-13, com a fonte de cada requisito.
- **Escopo (§6, §7, CA-10).** A lista de arquivos é maior que os destinos da l. 174 (entram `documentador.md`, `pergunta.md` e `STATUS.md`). O acréscimo se justifica: o Documentador é o único que mexe em estado e registros, e o molde é exigido pelo §7. Não entra nada de `src/`, `supabase/`, `e2e/`, `.github/` nem `CLAUDE.md`.
- **Fluxo.** Etapa 1 vem de pedido literal do dono (l. 178); a branch é `chore/...`, criada a partir da `previas`; tipo texto, com 2 paradas; as etapas 5 e 5b ficam como "não verificado" (l. 193).
- **Dúvidas.** São 3, juntas, e cada uma tem o que é, o que muda, opções com código e recomendação com norma ou fato. Nenhuma já foi respondida: a l. 174 não define o sinal, o que fazer com o trabalho em curso nem o número de paradas.
- **Assumptions.** Nenhuma trata de acesso, dado, dinheiro ou produção. O RF-12 (prompt sem segredo nem dado pessoal) está nos requisitos, que é o lugar certo.

**Veredito: Bloqueia (achados 1 e 2).** Volta ao Analista de requisitos; depois, eu mesmo confiro de novo. Os achados 3 a 7 vão junto ao Arquiteto para o `plan.md`. A spec só vai ao dono sem "Bloqueia".

Não verificado:
- Que a `feat/agenda` remota está no `f371769` e que as l. 174, 176, 177 e 178 não mudaram (li a cópia local, sem git).
- Se o Claude Code mostra à IA que a conversa foi resumida.
- O `plan.md` e o `tasks.md`, que ainda não existem.
- Os arquivos `.claude/agents/*.md` e `.claude/skills/falar-com-o-dono/SKILL.md` da pasta de trabalho (não li).

## 2ª rodada · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Revisão 5b, 2ª rodada · spec `specs/20261128-213456-processo-conversa-grande/spec.md` (Draft, commit `fcc2808`)**
Tipo: texto e regras. Conferi fluxo e escopo, não os requisitos. Só li o arquivo; conferi o texto sem git.

**Achados da 1ª rodada**

1. **Resolvido (bloqueava).** O RF-06a (spec.md:64-69) põe o Gerente de projeto para rever o fechamento antes do prompt. Com "Bloqueia", o prompt não sai, o achado volta ao Documentador e o Gerente confere de novo (E16·2). Os pontos que dependem disso também foram ajustados: RF-07 (l. 70-71), RF-14 com "Revisado por" e "só sai com Aprovado" (l. 99-100), RF-15 (l. 108-109), CA-02 (l. 127-128) e CA-06 (l. 135-138). A regra do `AGENTS.md` §3 item 2 fica respeitada.
2. **Resolvido (bloqueava).** O "Em dia com" (l. 7-8) agora aponta para a l. 178 e não cita mais a E70·4·A. O pedido literal está completo, com o link da sessão `…7dZ8` (l. 21-24 e 37-38). As fontes trazem as 4 linhas (l. 12-14).
3. **Resolvido.** O RF-16 (l. 112-121) grava as 4 linhas na `previas` e diz que a linha da fila sai na `feat/agenda`, com o Documentador resolvendo o conflito. Os links das l. 174 e 178 ficam como estão, com o motivo. O CA-09 (l. 142-144) e o §6 (l. 195-199, sem `docs/BACKLOG.md`) batem com isso.
4. **Parcial, não bloqueia. Vai ao Arquiteto.** A l. 211 agora diz quem resolve o conflito e quando, mas ainda traz o exemplo "mesmo texto, letra por letra, para o git juntar sem conflito" (l. 210-211). Esse exemplo engana: as linhas vizinhas são diferentes (l. 172-175 da `feat/agenda`), e a §Como continuar do `docs/STATUS.md` vai conflitar de qualquer forma. O plano não deve se apoiar nesse exemplo.
5. **Resolvido.** A E73·1·A já diz o que vale sem o sinal da ferramenta e que a dúvida não volta ao dono (l. 157-158 e 217-218).
6. **Resolvido.** O RF-11 (l. 87-89) diz quando a `previas` pode ser a branch de início.
7. **Resolvido (fica para o plano).** O §8 (l. 212-214) deixa ao Arquiteto decidir se o `docs/guias/processo-sdd.md` §4 ganha uma linha, o que bate com a Assumption 6.

**Achado novo (ressalva, volta ao Analista de requisitos)**

8. **spec.md:105-106 (RF-15) e 125-126 (CA-01).** O item que vai para o `AGENTS.md` §7 lista o gatilho, o aviso, a revisão, o prompt e a branch, mas não a revisão do fechamento por outro papel (RF-06a). Isso não bloqueia, porque o RF-06a está nos arquivos do Gerente e no molde. Mas a regra principal deve dizer isso também. Proposta: acrescentar "RF-06a" na l. 106 e no CA-01.

**Conferido de novo e sem achado**

- **Escopo.** Os arquivos continuam os mesmos, mais o RF-06a, que vai em arquivos já previstos. Não entra nada de `src/`, `supabase/`, `e2e/`, `.github/` nem `CLAUDE.md`.
- **Dúvidas e Assumptions.** Continuam 3 dúvidas, cada uma com o que é, o que muda, opções e recomendação com norma. Nenhuma Assumption trata de acesso, dado, dinheiro ou produção, e nenhuma pergunta já respondida voltou.
- **Fluxo.** O §9 (l. 225-226) registra que a etapa 5 não foi feita e que a 5b bloqueou a 1ª versão.

**Veredito: Libera com ressalvas (achados 4 e 8).** Não há "Bloqueia". A spec pode seguir para a etapa 5, a análise do Spec Kit pelo Analista, e para o plano. A ressalva 4 vai ao Arquiteto e a 8 ao Analista, de preferência antes de a spec ir ao dono.

Não verificado:
- Que o `fcc2808` é o commit que eu li (li o arquivo da pasta de trabalho, sem git).
- Que a `feat/agenda` está no `23d4e6a` e que as l. 174, 176, 177 e 178 não mudaram.
- Se o Claude Code mostra à IA que a conversa foi resumida.
- O `plan.md` e o `tasks.md`, que ainda não existem.
- Os arquivos `.claude/agents/*.md` e `.claude/skills/falar-com-o-dono/SKILL.md` (não li).

## 3ª rodada · plano, tarefas e ADR 0026 · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Revisão 5b, 3ª rodada · plano, tarefas e ADR 0026 da regra de conversa grande (pasta `wt-processo`, `959a157`)**
Tipo: texto e regras. Conferi fluxo e escopo, não os requisitos. Só li os arquivos. Também conferi, no texto atual, os trechos que o plano usa como ponto de inserção: `AGENTS.md` l. 3, 99 e 101 e as linhas de `.claude/` citadas no §3.4 a §3.6. Todos existem como o plano diz.

**Achados (nenhum bloqueia)**

1. **plan.md:38 (linha 13 do §2), volta ao Arquiteto.** A lista é fechada (CA-10), mas não inclui o `revisao-5.md`, que já está na pasta (gravado pelo Documentador, `d8bc827`). Proposta: a linha 13 passa a dizer `revisao-5.md`, `revisao-5b.md` e `revisao-texto.md`.
2. **Desvio de fluxo, registro do Documentador; o Gerente leva no pedido de merge.** O `processo-sdd.md` §2 põe o plano (etapa 4) e a 5b antes da aprovação (etapa 7). Desta vez o dono aprovou a spec (spec.md:8-9) antes de existir plano, e esta 5b do plano vem depois. Não bloqueia: o plano não muda nada do que o dono aprovou. Ele só detalha o RF-15 e o RF-16, e a linha nova do §4 do guia estava à vista na Assumption 6 e no §8 da spec. Mesmo assim, o desvio fica escrito, em uma linha, nesta revisão e no pedido de merge.
3. **tasks.md:18-19 (T-02a), volta ao Analista.** A spec aprovada muda (caso B no RF-16 e no CA-09, RF-03 num CA). Por isso a mudança entra na tabela "Mudanças" com o commit (`AGENTS.md` §4). Não é tela, acesso, dado, dinheiro nem produção, então não precisa de nova aprovação do dono. O portão 7b (T-03) confere essa linha.
4. **ADR 0026:7, Arquiteto (já previsto).** A linha "Revisão: pendente" tem de mudar junto com a T-02. Sem isso, o portão 7b não passa.

**As duas perguntas**

- **A lista está dentro do pedido do dono? Sim.** O §2 tem 14 linhas; o `CHANGELOG.md` é a linha 9 e o `docs/BACKLOG.md` (só no caso B) é a linha 14. Contando arquivo por arquivo, são 16, e 17 com o `revisao-5.md` do achado 1. Cada um tem origem:
  - **Pedidos literais.** O dono citou `AGENTS.md` §7, a skill `falar-com-o-dono` e o agente `gerente-projeto` (decisões l. 174 da `feat/agenda`). O `docs/STATUS.md` §Como continuar vem das falas das l. 176 e 177. O PR de processo em si vem da l. 178.
  - **Spec aprovada.** O RF-15 e o RF-16 cobrem `documentador.md`, o molde, as decisões e o `BACKLOG` no caso B. A Assumption 6 cobre o `processo-sdd.md` §4.
  - **Regras fixas.** O ADR vem do `AGENTS.md` §3 item 3. O `CHANGELOG.md` é documento de controle do PR (`AGENTS.md` §9). O plano justifica a entrada dele (l. 34), e a T-41 iguala a spec §6 a esta lista.
  - **Fora da lista.** Ficam fora `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md`, `.claude/settings.json` e `.claude/hooks/` (plan.md:41-42).
- **Os arquivos de `.claude/` podem mudar neste PR? Sim, os 3 de texto (agents e skill).** A E38·A e a E38·A1 (decisões l. 84 e 130) tratam das **travas** do Claude Code, isto é, os ganchos e as configurações, que vão num PR só para elas. Este PR não mexe nisso: o plano tira `settings.json` e `hooks/` (l. 41, 310), e o ADR deixa o gancho `SessionStart` como proposta para a E38·A1 (ADR 0026:51-53 e 73-76). Os arquivos de papel e a skill são texto de regra, e o dono os nomeou como destino (l. 174). A única condição que vem da E38·A, a permissão do dono na hora, está tratada no plan.md:304-310 e na T-C: eles são feitos num bloco só, com o dono presente, e sem a permissão o arquivo fica "pendente".

**Conferido e sem achado**

- O "Em dia com" (E73·3·A) é o mesmo na spec, no plano e nas tarefas.
- Ninguém revisa o próprio trabalho: o `gerente-projeto.md` é revisto pelo Documentador, e a etapa 10 é feita por outra instância do Analista.
- A ordem dos commits segue um arquivo por agente, e os passos que rodam em paralelo não cruzam arquivos.
- O conflito com a `feat/agenda` tem quem resolve, quando e qual texto fica, nos casos A e B. Isso resolve o meu achado 4 da 2ª rodada.
- O item do `AGENTS.md` §7 já inclui a revisão do fechamento por outro papel. Isso resolve o meu achado 8.
- Nada no plano trata de acesso, dado, dinheiro ou produção. A ordem dos merges fica com o dono (plan.md:301-302).

**Veredito: Libera com ressalvas (achados 1 a 4).** Não há "Bloqueia", e a T-02 (ADR 0026 passa a "Aceito") pode seguir. O 1 volta ao Arquiteto, o 3 ao Analista, o 2 é registro do Documentador, e o 4 já está na T-02. Todos precisam estar resolvidos antes do portão 7b (T-03).

Não verificado:
- Que `959a157` e `ebba2c4` são os commits lidos (li a pasta de trabalho sem git).
- O `revisao-5.md` por dentro (não li).
- O estado da `feat/agenda` em `a103614` e a simulação da trava contada no plan.md:345.
- O que diz a documentação do Claude Code citada no ADR 0026:24-29 (não abri).
- Se um subagente consegue pedir ao dono a permissão de `.claude/`.
