# Etapa 5b · revisão de fluxo e escopo · agenda

> Relatório literal do Gerente de projeto, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## 1ª rodada · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

# Etapa 5b · Agenda · revisão de fluxo e escopo (portão 7b, passo b) · 28/11/2026

**O que li:** `spec.md`, `plan.md`, `tasks.md`, `ficha-visual.md`, os `revisao-*.md`, `DESIGN.md` (cabeçalho e §5), os ADRs 0006 e 0021 (cabeçalhos) e `docs/decisoes/2026-11-27-fundacao.md`. Os requisitos ficaram de fora (etapa 5, que passou na 3ª rodada). Segui a ordem do coordenador: as 2ªs rodadas de código, segurança, dados e risco estão liberadas com as ressalvas aplicadas em `1e758f3`, e a 2ª rodada de design da v4 deu "Libera com ressalvas", corrigidas em `e51b11d`.

## Veredito: Libera com ressalvas

O fluxo e o escopo estão certos:
- O que espera o dono está marcado "(a aprovar, E72)" ou "E71" e não se constrói (T0b, T21, T22b, CA-17).
- A lista de arquivos do plano (§10) está fechada e não traz nada de RF-16 a RF-20 nem de "Ocupado".
- A ficha não é fonte de construção.

Mas a mensagem única ao dono **não pode sair** antes das ressalvas R1 e R2.

## Achados

| # | Achado (arquivo:linha) | Volta a |
|---|---|---|
| R1 | **A E72·2 é pergunta visual sem imagem.** Ela pergunta se a Agenda do celular tem "+ Adicionar" no topo (spec.md:284-288). A ficha não tem imagem da opção B (com "+ Adicionar" de contorno no topo da Agenda 390), e o molde proíbe pergunta visual sem imagem de antes e depois (pergunta.md:77). O "antes" (opção A) pode ser `agenda-dia-dona-390`. A opção B da E72·1 (campo Profissional já preenchido) também muda a tela e não tem imagem. | Designer de produto |
| R2 | **O relatório da 2ª rodada de design da v4 não está gravado.** A ficha diz "2ª rodada: Libera com ressalvas" e manda ao relatório (ficha-visual.md:12-14 e :126). Mas `revisao-design.md` só tem a Parte 1 (Bloqueia, :17-19) e a Parte 2 (ADR). A regra E65·4 pede o relatório gravado antes de a ficha ir ao dono (processo-sdd.md:28). | Documentador |
| R3 | **O `DESIGN.md` contradiz a E72·2.** O `DESIGN.md`:69 grava "na Agenda não há [+ Adicionar]" como decisão do Designer, sem marca de "a aprovar". A ficha-visual.md:265 e a :399 dizem o mesmo como já decidido. O `DESIGN.md` é fonte de construção, então precisa da marca "(a aprovar, E72·2)" ou de um ponteiro para a spec. | Designer de produto |
| R4 | **No plano, a §3.1 e a T0b esperam pelo dono um ponto que não vai a ele.** O item 4, "texto curto do bloqueio e bloqueio sem motivo" (plan.md:185; tasks.md:39), foi resolvido pela ficha como decisão simples, para gravar no `DESIGN.md` §7b·4 (ficha-visual.md:75). Do jeito que está, a T0b nunca fecha. Os itens 1 e 8 se repetem (plan.md:182 e :192). Os itens 3, 5 e 9 não citam o código: E71·1, E71·2 e o texto do teto que entra com o "sim" (plan.md:184, :186, :193; tasks.md:38-40). | Arquiteto (plano e tarefas); Designer (§7b·4) |
| R5 | **A E72·1(b) pergunta de novo o que já tem resposta.** Ela inclui "1 h de duração" (spec.md:278), que já foi aprovado na E54·4 (RN-10). Na mensagem, deve aparecer como "já aprovado, E54·4", fora das opções. É regra: resposta registrada não volta como pergunta (`AGENTS.md` §5). | Analista de requisitos |
| R6 | **Textos que ficaram para trás.** A T2 diz que faltam "os três Bloqueia da v4" (tasks.md:49), e o plano diz "v4 inteira com Bloqueia" (plan.md:478). Hoje falta só o "sim" à E71. O plano diz que o ADR 0006 vai de "D1 a D19" (plan.md:38), mas a D20 existe (plan.md:21 e :335). | Arquiteto |
| R7 | **Faltam os commits na tabela "Mudanças" da spec.** As linhas trazem "commit seguinte ao `9e5722a`" e "commit seguinte ao `f624ec8`" no lugar do hash (spec.md:338-339). O plano cita a spec em `58404c2` (plan.md:14). | Analista de requisitos |

## Conferências pedidas

**(1) A E71 e a E72 não se repetem nem se contradizem.**
- A E71·1 a E71·4 e o texto do teto de 200 colunas não coincidem com a E72·1 e a E72·2. A coluna sem nome ficou só na E71·3 (spec.md:289-290; ficha-visual.md:56).
- Nada repete o `fundacao.md`:
  - A E71·3 traz o ícone `user` num lugar novo e não reabre a E47·2·A.
  - A E71·1 trata do horário vazio e não reabre o canto 10 do cartão (E70·1·A).
  - A E72·2 não estava coberta pela E70·2·A, que fala do botão do meio fora da Agenda.
- A única repetição é a R5.
- A mensagem única somaria 6 escolhas (E71·1 a E71·4, E72·1, E72·2), o "sim" à ficha e o texto do teto. Cada pacote está dentro do seu limite (4 decisões na ficha, 2 dúvidas na spec). A mensagem deve ter um "Responda" único com os 6 códigos; o exemplo da ficha-visual.md:129 não traz a E72.

**(2) O que espera o dono está parado.** O plano §3.1 (plan.md:181-195) e a T0b (tasks.md:35-41) seguram tudo, com a T21 e a T22b presas à resposta. As ressalvas são só as da R4.

**(3) "Em dia com".** Está "E70" em spec.md:3, plan.md:3, tasks.md:3, ficha-visual.md:3 e `DESIGN.md`:3. Hoje está igual. Depois do "sim", os cinco arquivos têm de passar juntos ao novo código.

**(4) O que ainda impede o portão 7b depois do "sim" do dono.**

Documentador:
1. Gravar as 2ªs rodadas dos ADRs em `revisao-codigo.md`, `revisao-seguranca.md`, `revisao-dados.md` e `revisao-risco.md`. Hoje só há a 1ª rodada; a de código teve Bloqueia na D3.
2. Gravar a 2ª rodada da v4 em `revisao-design.md` (é a R2).
3. Gravar este relatório como `revisao-5b.md`.

Arquiteto:
4. ADR 0006:3 e :28 e ADR 0021:3 e :15 ainda dizem "Proposto" e "Revisão: pendente". Passam a "Aceito", citando os revisores.
5. plan.md:23-24 e tasks.md:9-10 ainda dizem "Revisão: pendente". Atualizar com a etapa 5 (3ª rodada) e esta 5b.

Analista de requisitos e Designer de produto:
6. Gravar a fala do dono na spec §14, numa linha "Aprovação do dono" com a fala literal, data, link e commit, e tirar as marcas "(a aprovar, E72)".
7. Gravar as escolhas da E71, o texto do teto e o §7b·4 no `DESIGN.md`, e acertar o §5:69 se a resposta for E72·2·B.
8. Preencher a linha "Sim do dono" da ficha (ficha-visual.md:94).

Revisor de design:
9. As correções da 2ª rodada não foram reconferidas por ele (ficha-visual.md:429-430). Fica como ressalva no portão; não é Bloqueia.

## Não verificado
- O conteúdo das 2ªs rodadas dos ADRs e da v4: tomei como liberadas pela ordem do coordenador, sem ler texto gravado.
- Os commits `1e758f3` e `e51b11d`, e se o `58404c2` é o "commit seguinte ao `9e5722a`": não abri o git.
- As imagens da ficha: não as abri.
- Os ADRs 0006 e 0021 além dos cabeçalhos.
- O `DESIGN.md` além do cabeçalho e do §5:69.
- O `docs/BACKLOG.md`, para ver se a Agenda continua o primeiro item livre.

## Depois desta revisão

Nota do Documentador (não é texto do Gerente): o que corrigiu cada ressalva.

| Ressalva | Corrigida em |
|---|---|
| R1 · imagens das dúvidas E72 | `cf6ce8a` (Designer de produto) |
| R2 · 2ª rodada de design gravada | o commit deste registro (Documentador) |
| R3 · marca "(a aprovar, E72·2)" no `DESIGN.md` e na ficha | `cf6ce8a` (Designer de produto) |
| R4 · §3.1 e T0b | `c05580e` (Arquiteto de software) |
| R5 · "1 h" fora das opções da E72·1 | `920cff6` (Analista de requisitos) |
| R6 · textos velhos do plano e das tarefas | `c05580e` (Arquiteto de software) |
| R7 · commits na §14 da spec | `920cff6` (Analista de requisitos) |
