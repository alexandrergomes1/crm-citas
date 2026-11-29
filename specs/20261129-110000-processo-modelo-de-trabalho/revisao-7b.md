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

