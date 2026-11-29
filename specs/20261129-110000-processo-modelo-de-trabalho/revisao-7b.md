# Etapa 7b · portão · processo-modelo-de-trabalho

## 1ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 1 · 29/11/2026 · commit `bf8228e`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como o Gerente pediu: esta é a parte (b); a abertura e a parte (a) estão em `revisao-5b.md`; a parte (c), a faxina e o fim estão em `revisao-texto.md`.

## (b) Etapa 7b: portão e cobertura das decisões · Bloqueia

**G1 · O portão não passa agora.**
- O "Em dia com" bate: spec, plano e tarefas dizem E81·3·A. O `DESIGN.md` e a ficha não se aplicam aqui.
- Falta o `revisao-5.md`: a T-01 está aberta (`tasks.md` l. 23-26).
- Esta 5b tem "Bloqueia" e ainda não está gravada em `revisao-5b.md`.
- O ADR 0027 está "Proposto · Revisão: pendente" (l. 3-7).
- **Quem corrige:** o Analista faz a T-01. O Arquiteto aplica os achados. Depois, eu confiro de novo.

**B3 · Requisitos sem fonte gravada do dono. Bloqueia.**
- **O conflito:** a spec diz, no "Escopo da aprovação" (l. 10-11), que "nada além delas vira requisito sem nova fala do dono". Mesmo assim, ela e o `AGENTS.md` trazem itens que nenhuma linha de decisão (l. 194-201) descreve:
  1. o botão que copia a resposta no Painel (RF-05 e; `docs/moldes/pergunta.md` l. 30);
  2. a ordem dentro da fatia: peças, depois servidor e banco, depois tela (RF-20; `docs/guias/processo-sdd.md` l. 29 e 44);
  3. a retrospectiva de 3 linhas (RF-20; `AGENTS.md` l. 138-139);
  4. o Documentador em lote (RF-22 a RF-24; `AGENTS.md` l. 81-82);
  5. "a proposta do dono vai para `docs/decisoes/`" (`AGENTS.md` l. 78-79). Esse item nem está na spec: o RF-23 só fala da proposta de papel, e ele muda a regra de antes (proposta na fila).
- A própria spec reconhece isso em §9 (l. 261-263).
- **Quem corrige:** o **Analista** passa os itens 1 a 4 para "Assumptions", que o dono pode recusar pelo número. O item 5 sai do `AGENTS.md` (Arquiteto) ou entra como Assumption. O **Gerente** mostra a lista ao dono em uma linha, na mesma mensagem do B1, porque mudança no `AGENTS.md` só vale com aprovação do dono (topo, l. 4).

**Ressalvas de cobertura**
- **R4 · "Todos os revisores" virou "os revisores do tipo".** A E80·1·A diz "todos os revisores (design, código, banco, segurança e risco)". O RF-18 (l. 112) leu como "os que valem para o tipo". E a E79·3·A, corte 2, nomeia o **Revisor de código** para conferir as peças. Pelo `processo-sdd.md` §3 (l. 73), um sprint de tela só tem o Revisor de design.
  - **Quem corrige:** o Analista grava essa leitura como Assumption (junto do B3). O Arquiteto escreve que, com lista de peças, o Revisor de código sempre entra na 5b (ver T4).
- **R5 · A spec não diz que este PR é a parte (4) do 5a.** A E80·3·A põe as regras na parte (4) do item 5a. O RF-25 (l. 140-141) trata o Sprint 0 como "fora do escopo" e não diz isso.
  - **Quem corrige:** o Analista põe essa frase na spec. O Documentador marca o estado "parte (4) feita (PR #11)" no 5a no lote, o que o CA-10 permite.
- **Cobertas sem achado:** E77·A, E79·1·A (com "fatias", que vêm da E80·2·A, justificado no §8), E79·2·A, E79·3·A cortes 1, 3 e 4, E80·2·A.

---


---

## 2ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 2 · 29/11/2026 · commit `358282b`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). O relatório é um só, dividido em três arquivos como na 1ª rodada: esta é a parte (b); a abertura e a parte (a) estão em `revisao-5b.md`; a parte (c), a faxina e o fim estão em `revisao-texto.md`.

## (b) Etapa 7b · Bloqueia (só G1)
- **B3 · fechado.**
  - Os itens 1 a 4 viraram as Assumptions 9 a 12 (spec l. 225-237), com a fonte e a norma.
  - O item 5 saiu do `AGENTS.md`: l. 79-81 voltaram à regra de antes.
  - O RF-23 fala só da proposta de papel.
  - **Condição:** as Assumptions 9 a 13 vão ao dono antes do merge, para ele recusar pelo número. A spec l. 204-205 diz "na próxima mensagem do Gerente"; a coordenação diz "no pedido de merge". Vale o que vier primeiro, mas tem de ser antes do "juntar".
- **R4 · fechado.** A Assumption 13 (l. 238-242) e o guia l. 41 dizem que, com lista de peças, o Revisor de código entra sempre na 5b.
- **R5 · fechado.** O RF-25 (l. 146-148), o CA-10 (l. 183-184) e o §4 (l. 200) dizem que este PR é a parte (4) do 5a.
  - Resta um detalhe: `spec.md` §7 l. 277 diz que o item 5a "não muda", mas o CA-10 deixa marcar a parte (4) como feita. Corrige: o Analista ("muda só o estado da parte (4)").
- **G1 · segue. Por isso o veredito é Bloqueia.**
  - O `revisao-5.md` só tem a 1ª rodada, com o veredito "Não passa" (l. 61), por causa do C1 (o mesmo ponto do B2). Falta a 2ª rodada do Analista.
  - O ADR 0027 l. 3-7 ainda está "Proposto · Revisão: pendente". Com esta 5b sem "Bloqueia", o Arquiteto já pode passar o ADR para "Aceito" (T-03).
  - Depois disso, eu confiro de novo a 7b (T-04).


---

## 3ª rodada · 29/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban · rodada 3 · 29/11/2026 · commit `f41f712`. Gravado palavra por palavra pelo Documentador (o Gerente só lê; plano §5). Portão 7b (T-04).

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

# Portão 7b (T-04), 3ª rodada · PR #11, commit `f41f712`

**Veredito da 7b: Passa.** Pode construir. Neste PR o texto já está escrito; a 7b libera o que vem depois, a revisão de texto, o QA e a etapa 10.

O PR ainda **não está pronto para o pedido de merge**: faltam as tarefas T-90, T-91 e T-92.

## Conferência do portão
| Item | Resultado | Onde está |
|---|---|---|
| Mesmo "Em dia com" | sim: E81·3·A na spec, no plano e nas tarefas. `DESIGN.md` e ficha não se aplicam | `spec.md` l. 7 · `plan.md` l. 3 · `tasks.md` l. 3 |
| Etapa 5 | **Passa** na 2ª rodada, sem nenhum problema crítico. O H1 e o I3 foram corrigidos; o L7 também. O L8 e o L9 são baixos e não verifiquei se já mudaram | `revisao-5.md` l. 73-133 |
| Etapa 5b | **Libera com ressalvas** na 2ª rodada, sem "Bloqueia" | `revisao-5b.md` l. 64 em diante |
| Auditor de risco | **Libera com ressalvas** na 2ª rodada. S2 e R1 ficam abertos e precisam ser ditos ao dono | `revisao-risco.md` l. 71-87 |
| ADRs | ADR 0027 "Aceito", com a revisão citada | ADR 0027 l. 3-10 |
| X1 | fechado: RF-05 (f), CA-02 e Assumption 14 | `spec.md` l. 246-252 |
| Ressalvas da 2ª rodada | fechadas: spec l. 277 e l. 327 (era l. 306-307), plano l. 20, ADR l. 76 (era l. 72) | — |
| Novas desde a 2ª rodada | Assumptions 15 a 18 (l. 253-262). São regras que eu mesmo pedi (T2, T3, R1, R5), sem tema do dono decidido nelas | — |

**Ressalva baixa, sem bloqueio.** O Auditor sugere mudar o `AGENTS.md` §8 (l. 127) para "uma tarefa (ou fatia), uma branch". A spec §7 diz que o §8 não muda, e a Assumption 16 já aplica a regra à fatia. **Recomendo não mexer no §8 neste PR**, e o Arquiteto anota a sugestão como proposta no plano §11.

**Estado das tarefas:** a T-02 (5b) está feita, mas a caixa segue aberta em `tasks.md` l. 28. Quem marca: o Arquiteto, na próxima passada das tarefas.

## O que falta antes do pedido de merge
1. **T-90 · revisão de texto** em `revisao-texto.md`:
   - o Analista de requisitos revisa as 3 skills;
   - o Documentador revisa o `gerente-projeto.md`.
   
   Hoje o arquivo só tem as minhas seções.
2. **T-91 · QA:** CI verde no commit final, `pnpm typecheck`, `pnpm lint`, `pnpm test` e a trava `decisao-com-prova.mjs` com saída 0, em `revisao-qa.md`. O QA também confere, com `git diff --stat`, que os commits de revisão só mexem em `revisao-*.md` (Assumption 18).
3. **T-92 · etapa 10:** o Analista confere item por item em `revisao-10.md`, numa instância que não fez a etapa 5.
4. Com as três sem "Bloqueia", o Gerente faz a **T-93 · pedido de merge**, citando o commit final.

## O que a mensagem ao dono leva (uma parada só, no molde "Pedido de merge")
Tudo vai numa mensagem só, com o detalhe no Painel. A mensagem tem só o resumo e os códigos.

**▶ PRECISA DE VOCÊ**
- **E83·1 · As 10 escolhas de processo que a equipe fez sem você** (Assumptions 9 a 18). Cada uma tem uma linha no Painel:
  - 9: botão de copiar a resposta;
  - 10: ordem de construção dentro da fatia;
  - 11: retrospectiva de 3 linhas;
  - 12: Documentador em lote;
  - 13: quais revisores entram na revisão conjunta;
  - 14: riscos e temas seus no Painel;
  - 15: sprint que segue na conversa nova;
  - 16: branch por fatia;
  - 17: o que conta como "uma rodada";
  - 18: QA confere os commits dos revisores.
  
  Recomendo aceitar todas. Dizer em uma linha o risco de recusar a 14: você pode aprovar sem ver um risco alto.
  - **Responda:** "E83·1 nenhuma" ou os números que recusa.
  - **Se recusar alguma:** o texto muda, e a revisão e o pedido de merge são refeitos (`AGENTS.md` §8).
- **E83·2 · Juntar o PR #11**, com o link do PR e o commit curto.
  - **Responda:** "E83·2 juntar". Só vale junto com "E83·1 nenhuma".
- **E83·3 · Ligar os alertas do Dependabot** (S2, risco médio).
  - O link vai direto a `https://github.com/alexandrergomes1/crm-citas/settings/security_analysis`.
  - Os nomes exatos dos botões, o Engenheiro de DevOps confere na documentação do GitHub antes de a mensagem sair (`AGENTS.md` §6, proibido adivinhar).
  - Recomendo ligar já.
- **E83·4 · Ordem do que vem depois** (pergunta 1 da minha auditoria, ainda aberta):
  - quando entra o PR das travas do Claude (E38·A1), em que você precisa estar presente para dar a permissão;
  - a ordem das partes 1 a 3 do Sprint 0, com a moldura da Agenda na parte 3;
  - se a regra "custo medido antes das opções" entra num PR de processo próximo. Ela não entrou neste.
  
  Recomendo a opção A da auditoria, já sem o item "PR de processo", que é este.
- **E83·5 · Limpeza no GitHub** (pergunta 2 da auditoria): fechar os PRs #5 e #6 sem juntar, apagar as branches já juntadas e deixar a `main` parada até a primeira publicação. Recomendo a A.

**Só para informar** (uma linha cada):
- **R1 do processo:** o texto deste PR foi escrito antes do portão. Nada foi juntado antes das revisões.
- **ADR 0027** (`AGENTS.md` §3 item 3): as fases ficam por cima das etapas de hoje, cada revisor grava o próprio relatório e os registros da outra branch vieram por cópia de commit.
- **R1 do risco:** revisores agora podem gravar arquivo. Até o PR das travas, quem garante o limite é a conferência do QA.
- O conflito esperado no `docs/STATUS.md` e no `docs/BACKLOG.md` é resolvido na `fix/`, depois deste merge.
- O que ficou "não verificado".

**Não vai nesta mensagem:**
- A pergunta 3 da auditoria (o toque no bloco do dia vazio da Agenda) é do item 5·0 e fica com a outra conversa. Assim se cumpre a sua ordem de "não interferir na outra conversa".

Depois do "juntar" vem a troca de conversa: o sinal está ligado e o F3 (o "Pendente: nada" do prompt) se corrige nesse fechamento.

## Não verificado
- Que a pasta está no `f41f712`, e os commits `1ab3d7e`, `fcfde6e` e `dac7561`: não tenho git, só li os arquivos.
- A CI do `f41f712`.
- Se o L8 e o L9 da etapa 5 já foram corrigidos.
- Os nomes exatos dos botões do GitHub para os alertas do Dependabot.
- O Painel do dono, que é a fonte das Assumptions 9 a 12.
- O `gerente-projeto.md`, cuja revisão é do Documentador.

O Documentador grava esta rodada em `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/revisao-7b.md` e marca a T-04 em `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/tasks.md`.
