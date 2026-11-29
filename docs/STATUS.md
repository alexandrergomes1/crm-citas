# Estado do projeto

> Aprovado pelo dono em 27/11/2026 (E18). Escrito por: Documentador · Revisado por: Gerente de projeto

## Onde estamos (29/11, conversa `session_018cV8b6MGJqnFC7sdYkFYAX`; o PR #10 foi juntado na conversa anterior, `session_018cV8b7dZ8LuQJTZX4sMo68`, e trocou-se de conversa pela regra de conversa grande, E73)
- **Item 5·0 (dia vazio sem "Bloquear horário"): construído e revisado** (design Libera; código Libera com
  ressalvas; QA Aprovado com ressalvas, 116/116 e2e, 931/931); falta a conferência do Analista, o PR e o pedido de
  merge pelo Painel. Branch `fix/agenda-vazio-sem-bloquear`: spec (`305f539`, `268a766`), plano (`0d359fd`,
  `14a7322`), `DESIGN.md` (`4b3795e`, `0a5822b`), código (`7ff9de8`, `18ca5c1`); **E83·C respondida** (dia vazio só
  com a grade); revisões T38, T39 e T40 em `specs/20261128-020000-agenda/revisao-*.md`.
- **Onde o dono lê:** o [Painel do dono](https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9), com o que lhe cabe e as
  opções de cada pergunta (E79·1·A, E79·3·A).
- **Agenda, primeira versão (item 5): juntada** à `previas` (PR #10, commit pedido `d6f60cb`, squash `a2c723a`,
  29/11; E81·1·A; "Aprovação do merge" na
  [spec](https://github.com/alexandrergomes1/crm-citas/blob/previas/specs/20261128-020000-agenda/spec.md), gravada
  pelo Engenheiro de DevOps). Revisões da construção sem bloqueio, gravadas palavra por palavra em
  `specs/20261128-020000-agenda/revisao-*.md`. Com o merge: **E81·2·A** (aceito nesta versão o vão de até 0,54 s na
  primeira pintura; a exceção vai para a spec e a correção, o servidor desenhar a moldura com as linhas cinza, está na
  fila, seção sem ordem) e **E81·3·A** (as duas regras do `DESIGN.md` §8 valem para o app todo). **Observação do
  dono na E81:** no dia vazio, a Agenda não sugere "Bloquear horário"; o foco é o novo agendamento. Esse ajuste, a
  exceção E81·2 na spec e a E81·3·A no `DESIGN.md` são o **item 5·0** da
  [fila](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/BACKLOG.md), branch
  `fix/agenda-vazio-sem-bloquear`.
- **E77·A, E79 e E80: decididas** (29/11), ainda não escritas no `AGENTS.md`: viram regra só pelo PR de processo,
  ainda por fazer (Analista de requisitos escreve a spec). O **Sprint 0 de base** (item 5a, E80·3·A) vem logo depois
  do item 5·0, antes de "Agenda · visões" e do Agendamento (entendimento apresentado no Painel, sem objeção).
- **Regra de conversa grande: juntada** à `previas` (PR #9, squash `c8fe9e3`, 29/11; E76, "E76 juntar", commit
  aprovado `c854855`). A `feat/agenda` trouxe a `previas` pelo caso A do ADR 0026 (`3f73bf1`): decisões do lado da
  `feat/agenda` (as 8 linhas copiadas, uma vez só) e o parágrafo "Regra" de §Como continuar da `previas`.
- **Revisão desta conversa:** [`docs/auditorias/conversas/2026-11-29-sessao-7dZ.md`](https://github.com/alexandrergomes1/crm-citas/blob/fix/agenda-vazio-sem-bloquear/docs/auditorias/conversas/2026-11-29-sessao-7dZ.md).
  1º fechamento (PR #9): 8 falas, 2 gravadas; conferido pelo Gerente de projeto (Bloqueia, depois Aprovado duas
  vezes). **2º fechamento (PR #10): 15 falas conferidas, 5 faltavam e foram gravadas, 0 pendências do dono.**
  Revisão do 2º fechamento pelo Gerente de projeto: **Aprovado** (29/11; relatório literal no arquivo da revisão).
- **E74 e E75·A respondidas** (28/11): E74 substitui a leitura da 1ª passagem registrada na E71·4·B (hora de parede
  fixa, todo dia com 24 h; ponto da Agenda abaixo); E75·A: o PR da regra de conversa grande entra antes da Agenda
  (ponto dessa regra abaixo). Falas em
  [`docs/decisoes/`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/decisoes/2026-11-27-fundacao.md).
- **E71 a E73 respondidas** (28/11): E71·1·B (canto 10 no horário vazio escolhido; muda `DESIGN.md` §4 e §7b·13),
  E71·2·A, E71·3·A, E71·4·B com o ajuste do dono (cada hora uma vez só; a leitura da 1ª passagem foi substituída
  pela E74), "sim" à ficha v4 com o texto do teto, E72·1·A, E72·2·A e E73·1·A a E73·3·A. Falas em
  [`docs/decisoes/`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/decisoes/2026-11-27-fundacao.md).
- **E70 respondida** (28/11): ficha visual T7 da Agenda com E70·1·A, E70·2·A, E70·3·A (ícone `users` no botão
  Equipe, exceção decidida pelo dono; responde à E63) e E70·4·A. Falas em
  [`docs/decisoes/`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/decisoes/2026-11-27-fundacao.md).
- **Pacote da madrugada 28→29/11: parado** (ordem do dono, 21:14, "Pare."): o dono mandou seguir ("ok, siga com
  o pacote") e logo mandou parar para trocar de conversa. Não houve construção da Agenda nem trabalho no
  Agendamento. Nada a relatar de manhã.
- **Portão 7b da Agenda: passou** (Gerente de projeto, passo f, 28/11/2026,
  [`revisao-7b.md`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-7b.md)),
  com o dia de 25 h que estava parado (T8, T10, T16, T19, T21, T22b; T0c) **destravado pela E74 (28/11): hora de
  parede fixa**. A agenda trabalha na hora do relógio do estúdio: o que foi marcado às 01:00 fica às 01:00, sempre,
  e a troca do horário de verão não move nada; todo dia tem 24 h (96 horários de 15 min), sem dia de 23 h ou 25 h,
  sem 1ª/2ª passagem; cada hora uma vez na lista e na grade; Fim = Início + 1 h (RN-10), D20 continua; "agora" = hora
  de parede atual no fuso do estúdio. Direção técnica (Arquiteto formaliza no ADR 0006 · D15): data e hora local
  sem fuso, sem conversão para UTC na regra da agenda. Spec, plano, tarefas, ADR 0006 e `DESIGN.md` (marca "a
  confirmar, E74") ainda por ajustar pelos papéis de cada área. **Construção: feita (29/11, ponto da Agenda acima).** A lista a–f foi leitura do Documentador e o Gerente a
  confirmou no passo (f). (a) etapa 5 **passou na 3ª rodada** (`2850aa3`,
  [`revisao-5.md`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-5.md));
  (b) etapa 5b **Libera com ressalvas, corrigidas** (`revisao-5b.md`; R1/R3 `cf6ce8a`, R4/R6 `c05580e`, R5/R7
  `920cff6`); (c) ADRs 0006 e 0021 **liberados na 2ª rodada** por código, segurança, dados e risco (os 3 Bloqueia da
  1ª rodada saíram; status passa a "Aceito" depois do "sim", pelo Arquiteto); o ADR 0006 · D15 (dia de 25 h) e D20
  (depois das 23:45), escritos depois do "sim", **liberados na 3ª rodada de código** (`revisao-codigo.md`; ressalvas
  aplicadas em `dc9e505`); (d) ficha v4 inteira **Libera com ressalvas, corrigidas** (2ª rodada, `revisao-design.md`);
  a gravação da resposta E71 no `DESIGN.md` **liberada na 4ª rodada de design** (os 2 Bloqueia da 3ª rodada, §7b·14
  e as imagens do dia de 25 h, saíram com a marca "a confirmar, E74", `c29726d`); (e) **feito:** E71·1·B a E71·4·B, "sim" à ficha v4,
  E72·1·A e E72·2·A (28/11); (f) **passou**, com o dia de 25 h parado (depois destravado pela E74); ressalvas do Gerente corrigidas pelo
  Arquiteto (`6adae28`) e pelo Analista
  ([fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md), item 5).
  - *Nota do Documentador (28/11/2026, 21:14; saiu de `docs/decisoes/` porque não é decisão do dono e a trava
    `decisao-com-prova` exige resposta literal ali):* naquela hora o portão 7b não passava. Faltava, nesta ordem:
    (a) etapa 5 pelo Analista de requisitos; (b) etapa 5b pelo Gerente de projeto; (c) revisão dos ADRs 0006 e 0021;
    (d) revisão da ficha v4 inteira pelo Revisor de design, com o canto 10 do horário vazio nas imagens; (e) "sim" do
    dono à ficha v4; (f) novo portão 7b. A lista foi leitura do Documentador, sem relatório do Gerente; o Gerente a
    confirmou no passo (f). Link: https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK
- **Regra nova pedida (28/11, 21:14):** conversa grande → o Gerente avisa e propõe conversa nova, com revisão do que
  foi gravado e prompt pronto. **Feita:** spec aprovada (E73·1·A a E73·3·A), juntada pelo PR #9 (ponto acima).
  Revisão da conversa anterior:
  [parte 2](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md).
- **Na `previas`:** PRs #1 a #4, o **PR #10 (Agenda, primeira versão), juntado** no commit `a2c723a` (squash; E81·1·A), o **PR #9 (regra de conversa grande), juntado** no commit `c8fe9e3` (squash; E76),
  o **PR #8 (revisão do processo, item 4b), juntado** no commit `bb0d07a` (squash;
  E69·A, "E69 juntar"), e o **PR #7 (Entrar e camada de serviço, item 4a), juntado** no commit `2dad348`
  (E49·A, "E49a juntar"). Os PRs #5 (trava por estúdio no banco) e #6 (design system no código) entraram dentro
  do #7 e **seguem abertos sem uso**; a "Aprovação do merge" dos itens 3 e 4 está gravada nas specs (`5cf0e08` na
  `feat/agenda`; na `previas`, pelo squash do PR #8, `bb0d07a`). A branch `chore/base-fundacao` **já foi apagada**: não
  aparece no GitHub (conferido pelo Documentador com `git ls-remote`, 28/11).
- **Revisão do processo (item 4b): feita** (PR #8, `bb0d07a`, E69·A): travas E65·1 a E65·8 (menos a T7, parada
  própria na Agenda, e a trava do `git stash` em `.claude/settings.json`, no PR do item 2), molde com o bloco
  "▶ PRECISA DE VOCÊ", registro de toda proposta futura (fila, seção sem ordem) e a regra das pastas
  ([`docs/guias/pastas.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/guias/pastas.md)).
- **Revisão das conversas anteriores: feita**, com as 4 conversas do projeto, em
  [`docs/auditorias/conversas/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/docs/auditorias/conversas).
- **Crítica do dono à ficha da Agenda (28/11, 17:23)** respondida pela
  [auditoria do processo](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/auditorias/2026-11-28-processo-agenda.md),
  que deu as travas E65 (registro em `docs/decisoes/`).
- **Agenda (item 5), retomada** na `feat/agenda` pelos passos 1 a 4 da lista antiga, **todos feitos**: (1) trazer a
  `previas`, commit `180376b`; (2) auditoria velha apagada e ideias movidas para
  `docs/produto/avaliacao-crm-agenda/agenda-ideias.md`, commits `a7a5a76` e `e148c29`; (3) ficha T7, respondida
  (E70); (4) spec reescrita limpa, commits `27d81dd` a `c14fabe`. **Portão 7b passou** (ponto acima); dia de 25 h
  destravado pela E74 (hora de parede fixa); construção feita (ponto da Agenda no topo).
  [Spec](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/spec.md) com
  "Status: Approved"; histórico na §14 "Mudanças".
- **Planos da Agenda e do Agendamento voltam à etapa 5b** (conferência do Gerente de projeto), porque a 5b deles foi
  feita antes da aprovação da spec do Entrar (revisão 9ep, B11).
- **Ordem da fila (E57·B):** a Agenda sai antes sem as visões, que aparecem "em desenvolvimento"; a spec
  "Agenda · visões e horário de funcionamento" vem logo depois ([fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md), item 5).
- **Propostas e itens a decidir:** na [fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md),
  seção sem ordem; só entram na ordem quando o dono escolher.
- **Avaliação do antigo** (só leitura, nada copiado; E43·A autorizou as ideias): `docs/produto/avaliacao-crm-agenda/`.
  As ideias entram em cada spec quando a branch dela for trabalhada (E44).
- **Matriz de permissões (ADR 0020, E42·A):** porta 3 por chave `modulo.acao`. Personalização: item 6a da fila.
- **Specs revisadas, sem código** (aprovadas): agendamento, clientes, formulários, catálogo, checkout, caixa. Cada uma
  recebe a linha "Aprovação do dono" e os ajustes (E29·1, E31·1, E31·2, E32·1, E39·2, E39·3) quando a branch dela
  for trabalhada.

## Esperando o dono
Tudo chega numa mensagem só, no molde, com o bloco "▶ PRECISA DE VOCÊ".

Desta conversa: nada. Respondidas nesta conversa: **E83·C** (dia vazio da Agenda só com a grade, item 5·0), **E77·A** (plano da conversa), **E78** ("continuar aqui"),
**E79·1·A a E79·3·A** (formato de trabalho), **E80·1·A a E80·3·A** (modelo de trabalho; Sprint 0, item 5a) e
**E81·1·A a E81·3·A** (merge da Agenda, vão de 0,54 s aceito, regras do `DESIGN.md` §8 para o app todo), mais a
observação da E81 (item 5·0). E77·A, E79 e E80 viram regra só pelo PR de processo, ainda por fazer.

Seguem abertos, de antes:
1. **Ordem da fila:** quando entram as 2 propostas novas de 28/11 que seguem sem ordem (custo medido antes das
   opções, autonomia do Designer; a regra de conversa grande já foi juntada, PR #9), [fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md), seção sem ordem.
2. **D2:** pedido ainda não feito ao dono sobre o que fazer com os PRs abertos do Dependabot e com a `main`
   (vem do estado de 27/11, sem linha nas decisões; irá com os cliques exatos).
3. Fechar ou não os PRs #5 e #6 (abertos sem uso). (`chore/base-fundacao`: já apagada.)

A E38·A1 (travas em `.claude/`) já foi respondida: é o item 2 da fila, sem esperar o dono.

**Respondidas em 28/11 e ainda por aplicar nas specs (Analista, quando cada branch for trabalhada):** E29·1 (PIN),
E29·3 (troca), E64·A (Agendamento: a profissional vê e abre só os dela; spec na branch `feat/agendamento`), E31·1 (caixa opcional), E32·1 (aviso de caixa aberto), E40·B, E45·A (Checkout e Caixa), E46·A
(Catálogo), E44 (ler a parte do antigo de cada módulo ao fazer a spec), ideias E43·A de cada módulo.

## Já aprovado

| Código | O quê |
|---|---|
| E1 | estrutura de pastas e nomes |
| E2, E2b | equipe de 15 papéis e lista de ferramentas (proposta) |
| E3 | idiomas, núcleo da primeira versão, nome provisório |
| E4 | camada única de serviço, painel admin, ordem de entrada |
| E5 | conferência AWS e ASVS, dados na UE, ficha de saúde cifrada, metas de recuperação |
| E6 | `ARCHITECTURE.md` (com as exceções E6·1 e E6·2) |
| E7 | `AGENTS.md` e nomes novos (E7·1) |
| E8 | ordem dos arquivos da base |
| E9 | molde de mensagem (`docs/moldes/pergunta.md`) |
| E10 | `DESIGN.md` e canvas em `docs/design/` |
| E11 | guia do processo (`docs/guias/processo-sdd.md`) |
| E12 | papéis do Claude, ajustes do molde, imagens do design |
| E13 | detalhes visuais (contador, pílula, funil) |
| E14 | `SECURITY.md`, `CONTRIBUTING.md`, gitleaks e Dependabot (pendência) |
| E15 | regras das 4 pastas de código; larguras 390 px e 1440 px |
| E16 | as 4 skills e as regras de cópia, bloqueio e gravação das aprovações |
| E17 | etapa 5b: o Gerente de projeto confere spec e plano antes do dono |
| E18 | ordem da fila (`docs/BACKLOG.md`, itens 1 a 10); este estado e o `README.md` seguem como referência aprovada |
| E19 | merge do PR #1 (base) na `previas` |
| E19·1 (troca) | apagar `chore/base-fundacao`; o repositório fica público |
| E20 | item 1: ler o projeto antigo só para listar os módulos; nada se copia |
| E21 | spec do item 1 e lista de módulos; nova ordem dos itens 6 a 10 (E21·1) |
| E21·2 | a ficha de saúde fica dentro de Formulários |
| E21·3 | cobrança à cliente e vale-presente entram depois do núcleo |
| E22·B | pacote da madrugada: specs e construção em PRs de rascunho, banco só local |
| E23·2·A, E23·3·A | prévia na Cloudflare depois, em spec própria; só gratuito, achou custo para e pergunta |
| E33 | merge do PR #2 (item 1), sem CI |
| E34 | spec da ordem E21·1 (PR #3) e merge |
| E35 | `previas` como branch padrão e ruleset `protecao` em `main` e `previas` |
| E36 | item novo da fila: Entrar e camada de serviço, antes do núcleo |
| E37·A | spec do item 2 (com o R15) e ordem de merge #4, #2, #3 |
| E38·A | ligar as travas do Claude em `.claude/` num PR próprio (pendente da permissão na hora) |
| E38·A1 | travas do Claude depois do merge do Entrar, conversa nova, PR próprio (troca o "pendente" da E38·A) |
| E47·1·A, E47·2·A, E47·3·A | ajustes das telas do Entrar; termo neutro no lugar de "estúdio": "empresa" (pt, es), "business" (en) |
| E48·A | a IA pode enviar à `feat/entrar-servico` (PR #7) |
| E49·A | merge do PR #7 (item 4a) na `previas`, commit `2dad348` |
| E24–E41 | respostas do relatório de 28/11 e aprovação das 10 specs (detalhe e falas em `docs/decisoes/`) |
| E54–E58 | ajustes da spec da Agenda; E57·B: visões da Agenda em spec própria, logo depois |
| E59·A, E60 | respostas sobre o plano e a ficha visual da Agenda (detalhe na §14 da spec) |
| E64·A | no Agendamento, a profissional vê e abre só os dela (ainda por aplicar na spec do Agendamento) |
| E65 | as 8 travas T1 a T8 da auditoria do processo da Agenda, a aplicar pelo fluxo (item 4b) |
| E66, E67·A, E68·A | spec do item 4b (revisão do processo), branch `chore/processo-revisao`, guarda do que a lei exige e estudo de retenção; E66·2 página de status no fim; E66·3 canvas fica, faxina no fim |
| E69·A | merge do PR #8 (item 4b) na `previas`, commit `bb0d07a` |
| E70·1·A a E70·4·A | ficha visual T7 da Agenda: vazio "Novo agendamento" e 4 acertos; botão do meio × "+ Adicionar"; `users` no Equipe (exceção, responde à E63); profissional sem o botão Equipe |
| E71·1·B a E71·4·B, "sim" (ficha v4) | ficha v4 da Agenda aprovada: canto 10 no horário vazio escolhido (exceção no `DESIGN.md` §4); excluir só com o título; "Sem nome" com ícone `user`; cada hora uma vez (a leitura da 1ª passagem foi substituída pela E74); texto do teto de 200 |
| E72·1·A, E72·2·A | spec da Agenda: os 4 comportamentos (setas e Esc, "Bloquear horário", Fim depois do Início, esmaecidos sem profissional; D20 vale); Agenda do celular sem "+ Adicionar" |
| E73·1·A a E73·3·A | spec da regra de conversa grande aprovada (sinal da ferramenta ou PR juntado; termina o passo atual com commit; uma parada só), branch `chore/processo-conversa-grande` |
| E74 | Agenda na hora de parede fixa do estúdio: o marcado não muda com o horário de verão; todo dia tem 24 h (96 horários), cada hora uma vez; Fim = Início + 1 h; substitui a leitura da 1ª passagem da E71·4·B |
| E75·A | o PR da regra de conversa grande entra antes da Agenda; o Documentador junta as linhas quando a `feat/agenda` trouxer a `previas` e o Gerente confere |
| E76 | merge do PR #9 (regra de conversa grande) na `previas`, commit aprovado `c854855`, squash `c8fe9e3` |
| E77·A | plano da conversa: o dono vê o que lhe cabe, as etapas, onde precisa dele e os entregáveis (regra por PR de processo, a fazer) |
| E78 | troca de conversa: "continuar aqui" |
| E79·1·A a E79·3·A | sprint por entrega com 4 momentos do dono; um sprint por conversa; quatro cortes no processo (regra por PR de processo, a fazer) |
| E80·1·A a E80·3·A | peças de tela na fase de desenho e revisão conjunta do plano antes do código; PRs em fatias de até 10 tarefas; Sprint 0 de base logo depois da Agenda, antes do item 6 (item 5a da fila) (regra por PR de processo, a fazer) |
| E81·1·A a E81·3·A | merge do PR #10 (Agenda, primeira versão) na `previas`, commit `d6f60cb`, squash `a2c723a`; vão de até 0,54 s na primeira pintura aceito nesta versão (correção na fila); as duas regras do `DESIGN.md` §8 valem para o app todo; observação: Agenda vazia sem "Bloquear horário" (item 5·0) |
| E83·C | Agenda, dia vazio sem mensagem nem botão, só a grade; cria-se pelo toque no horário, pelo "+ Adicionar ▾" e pelo botão do meio; muda o `DESIGN.md` §8 só para a Agenda; o carregando continua; leitura a confirmar: vale também depois do Agendamento (substitui o "Novo agendamento" da E70·1·A) |

E61 a E63 não têm linha própria nas decisões (a E63 foi respondida pela E70·3·A).

## Pendências técnicas para a próxima conversa
1. **Pendências que ficaram do Entrar (dívidas a–f)**, aceitas no merge do PR #7; o dono decide se viram item da fila
   (já estão na fila, seção sem ordem):
   (a) cópias de peças do design system em
   [`src/app/paginas/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/src/app/paginas),
   porque `src/app/ui` estava fora dos arquivos permitidos (plano §10); (b) seta para cima do menu;
   (c) barra provisória N1/N2; (d) o endereço `/escolher-estudio` ainda mostra "estudio";
   (e) **R-A: `cf-connecting-ip` a corrigir antes de qualquer publicação**; (f) relatório público do Playwright
   na CI. **Para o Arquiteto registrar em ADR** (decisões técnicas do Engenheiro de software): servidor do e2e sem
   a chave admin e `globalSetup` em processo filho; `reuseExistingServer: false`; `PLAYWRIGHT_CHROMIUM`; leitura
   dos dois formatos da saída de `supabase db query` (mudam com as variáveis `AI_AGENT`/`CLAUDECODE`).
2. Sem Docker aqui: o banco pode ser testado num Postgres 16 local com papéis e auth simulados (`/var/tmp/pgscratch`,
   porta 54329: stub de `anon`, `authenticated`, `service_role`, `auth.uid()`, `auth.jwt()`, `auth.users`, pgcrypto,
   btree_gist e pgtap no esquema `extensions`). Não substitui o `pnpm db:test`.
3. Achado do Engenheiro de dados: pessoa em dois estúdios pode ser marcada no mesmo horário nos dois (Analista;
   na fila, seção sem ordem, a decidir com o dono).
4. DevOps: nome da variável `SUPABASE_CHAVE_ADMIN_LOCAL` na CI; `prettier --check` acusa 17 arquivos.
5. Avisos já dados: R-13, R-3, R-17. Chave de servidor e de assinatura no banco online só com autorização de publicação.
6. Os commits `305f539` a `38bce33` da `fix/agenda-vazio-sem-bloquear` levam por engano o trailer da conversa
   anterior (`Claude-Session` …7dZ…). O histórico não é reescrito; o link certo é
   https://claude.ai/code/session_018cV8b6MGJqnFC7sdYkFYAX.

## Falta na base
- E-mail de segurança quando houver domínio (E14·1); travas do Claude Code em `.claude/` (E38·A1, depois do merge do Entrar).

## Como continuar numa conversa nova

**Onde estão as coisas**
- Repositório `alexandrergomes1/crm-citas`; a Agenda, primeira versão, está na `previas` (PR #10, `a2c723a`). O
  trabalho segue na branch `fix/agenda-vazio-sem-bloquear` (item 5·0 da fila), criada da `previas` (`a2c723a`).
- Onde o dono lê e decide: o [Painel do dono](https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9) (E79·1·A).
- Respostas do dono: `docs/decisoes/2026-11-27-fundacao.md`.
- Projeto antigo (`crm-agenda`): **só se lê com autorização do dono, item por item** (`AGENTS.md` §3 regra 4).

**Branch de início: `fix/agenda-vazio-sem-bloquear`**

Regra (`AGENTS.md` §7, "Conversa grande", E73): esta seção guarda sempre o prompt e a branch de início da próxima
conversa e é reescrita pelo Documentador a cada troca, antes de a mensagem ir ao dono; vale só o que está aqui (o
anterior fica no histórico do git). O prompt vai num bloco de copiar, com `Branch de início: <branch>` na primeira
linha, igual letra por letra ao da mensagem. A branch de início existe no GitHub com o commit da revisão e desta
seção; a `previas` só serve se nenhum registro do fechamento estiver esperando merge.

**Prompt pronto para o dono colar**

```text
Branch de início: fix/agenda-vazio-sem-bloquear
Repositório: alexandrergomes1/crm-citas

Leia antes de tudo: AGENTS.md, DESIGN.md, docs/STATUS.md, docs/decisoes/2026-11-27-fundacao.md, docs/BACKLOG.md e specs/20261128-020000-agenda/spec.md.
Valem as regras: AGENTS.md inteiro, com a regra de conversa grande (§7, E73); molde docs/moldes/pergunta.md, com o bloco "▶ PRECISA DE VOCÊ" logo depois do título; toda resposta minha e toda proposta futura gravadas no arquivo certo, no mesmo turno; travas E65; cada agente na sua própria pasta de trabalho (ADR 0023), com commit só dos seus arquivos; papéis de .claude/agents e skills de .claude/skills, e cada entrega diz qual papel fala e qual norma seguiu; as decisões E77·A, E79·1·A a E79·3·A e E80·1·A a E80·3·A, já decididas e ainda não escritas no AGENTS.md (viram regra pelo PR de processo); as paradas comigo vão pelo Painel do dono (https://claude.ai/artifact/M5qKdSNN2hFhP1CYQmgqu9).
Próximo passo: (1) item 5·0 da fila, ajuste da Agenda: o Analista de requisitos muda a spec da Agenda (mudança de tela, com a fala da observação da E81 e a exceção E81·2·A do vão de até 0,54 s na primeira pintura); o Designer de produto muda o DESIGN.md (estado vazio da Agenda sem o "Bloquear horário"; E81·3·A no lugar de "decisão do Designer" nas duas regras do §8); depois construção, revisão de design e de código, QA e pedido de merge pelo Painel, com captura; (2) o PR de processo com as regras da E77·A, E79 e E80 (o Analista de requisitos escreve a spec); (3) o Sprint 0 (item 5a), começando pela página de planejamento no Painel. Pendente: nada.

O que é meu vai numa mensagem só, no molde.
Nada se copia do projeto antigo sem a minha autorização item por item.
Nada se junta, nada se publica, banco só local.
```
