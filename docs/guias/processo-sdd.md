# Guia do processo · Spec-Driven Development com o Spec Kit

> **Aprovado pelo dono em 27/11/2026 (E11); mudanças aprovadas em 29/11/2026 (E79 e E80).** Escrito pelo Gerente de
> projeto e pelo Analista de requisitos; as mudanças de 29/11, pelo Arquiteto de software. Normas: Scrum Guide (sprint), Kanban (fluxo), IEEE 29148 (requisitos) e o
> método oficial do GitHub Spec Kit.
> Regras de fundo: `AGENTS.md` §3 a §5, §8 e §9. Este guia diz o passo a passo.

## 1. O que é
Toda tarefa começa por uma **spec** (o que fazer e por quê), depois o **plano** (como) e as **tarefas** (os passos).
Só então se constrói. O Spec Kit é a ferramenta que gera e confere esses três arquivos. Cada tarefa tem a sua pasta
em `specs/AAAAMMDD-HHMMSS-nome/` com `spec.md`, `plan.md` e `tasks.md`.

Palavras usadas aqui: **branch** (cópia separada do projeto para uma tarefa) · **commit** (um pacote de mudança
salvo) · **PR** (pedido para juntar uma branch na outra) · **merge** (juntar) · **CI** (testes automáticos do GitHub
a cada envio) · **prévia** (endereço onde o dono vê a mudança antes de ir para o ar) · **sprint** (um item da fila ou
uma fatia dele, com meta e entregas, feito numa conversa) · **fatia** (parte do sprint com PR próprio) · **peça**
(componente de tela do `DESIGN.md`) · **Painel do dono** (página do Claude onde o dono lê e decide; molde
`docs/moldes/pergunta.md`, "Painel do dono").

## 2. As fases de um sprint
Um sprint passa por 6 fases, nesta ordem (`AGENTS.md` §4). A ordem que vale é a das fases; o número da etapa é só o
nome dela (por isso a etapa 6 vem antes da 5).

| Fase | O que acontece | Etapas | Momento do dono |
|---|---|---|---|
| 1 · Planejar | meta, entregas e fatias; spec, plano e tarefas | 1, 2, 3, 4 | M1 (etapa 1) |
| 2 · Desenhar (só tela) | lista de peças e telas em imagem | 6 | — |
| 3 · Revisar o plano | análise do Spec Kit e revisão conjunta antes do código | 5, 5b, 7, 7b | M2 (etapa 7) |
| 4 · Construir por fatias | dentro da fatia: peças, depois servidor e banco, depois tela | 8 | — |
| 5 · Entregar (cada fatia) | revisão da fatia, registros, merge | 9, 10, 11, 12, 13 | M3 (tela) e M4 (etapa 12) |
| 6 · Fechar | troca de conversa e retrospectiva (abaixo) | — | "Troca de conversa" |

| # | Etapa | Papel | O que sai | Dono? |
|---|---|---|---|---|
| 1 | Pegar o sprint | Gerente de projeto | o primeiro item livre de `docs/BACKLOG.md` ou o pedido literal do dono; meta, entregas e fatias, cortado para caber numa conversa (número de fatias e de tarefas), no Painel do dono. Mudar as fatias depois volta ao dono como mudança do M1 | **sim (M1)** |
| 2 | Abrir a branch | Engenheiro de DevOps | `tipo/area-assunto`, a partir da `previas`; uma branch por fatia (a da fatia seguinte sai da `previas` depois do merge da anterior) | não |
| 3 | Escrever a spec | Analista de requisitos | `spec.md`: o que muda, critérios de aceite, até 3 dúvidas, "Assumptions". Spec de módulo: o Analista e o papel da área leem antes a parte do antigo daquele módulo (regras de negócio do código e testes de tela); leitura do antigo autorizada pela E44; cada ideia volta ao dono, item por item, na aprovação | — |
| 4 | Planejar | Arquiteto de software | `plan.md` (como e quais arquivos podem mudar) e `tasks.md`, com as tarefas divididas em fatias de até 10 | — |
| 6 | Desenhar (só tela) | Designer de produto + Arquiteto de software | **lista de peças** no plano: cada peça de tela do sprint com o nome no `DESIGN.md` e se **existe** (com o arquivo em `src/`) ou é **nova**. `ficha-visual.md`: só imagens de antes e depois e até 4 decisões. Peça ou nome novo vai como proposta ao dono no M2; entra no `DESIGN.md` só depois do 'sim' do dono. Comportamento vai à spec. A ficha não é fonte para construir | não (vai no M2) |
| 5 | Conferir os três | Analista de requisitos | a análise do Spec Kit (`/speckit-analyze`) sem problema crítico | — |
| 5b | Revisão conjunta do plano | Gerente de projeto (fluxo e escopo, ADR 0001, E17) e os revisores do tipo (§3: design, código, banco, segurança e risco); com lista de peças, o Revisor de código entra sempre (E79·3·A, corte 2) | cada um lê junto spec, plano, tarefas, lista de peças e ficha, e grava o próprio relatório (§3). Pode usar `/speckit-analyze`. Só se constrói sem nenhum "Bloqueia" | não |
| 7 | Aprovação | Dono; o Analista de requisitos grava | spec com "Status: Approved" e a linha "Aprovação do dono" (fala literal, data, link), gravada pelo Analista de requisitos (E16·3). Tela: a spec e as telas em imagem vão juntas, no Painel | **sim (M2)** |
| 7b | Portão | Gerente de projeto | spec, plano, tarefas, ficha e `DESIGN.md` com o mesmo 'Em dia com'; relatórios da 5, da 5b e ADRs sem 'pendente' e sem 'Bloqueia', gravados antes do M2; ficha com 'Sim do dono'. Falhou: não constrói | não |
| 8 | Construir | Engenheiro de software | uma fatia por vez, na ordem: peças, depois servidor e banco, depois tela; só os arquivos do plano; testes junto | não |
| 9 | Revisar a fatia | os revisores do tipo (§3) e o QA | uma rodada por fatia (mais as conferências depois de "Bloqueia"); cada um grava o próprio relatório e o veredito; nada com "Bloqueia" | não |
| 10 | Conferir o pedido | Analista de requisitos | o que a fatia devia entregar foi cumprido, item por item; na última fatia, o sprint inteiro | não |
| 11 | Fechar a fatia | Documentador | fila, `docs/STATUS.md` e `CHANGELOG.md` numa passada só, no PR da fatia (`AGENTS.md` §5) | não |
| 12 | Pedir o merge | Gerente de projeto | mensagem no molde, com o commit e a CI verde; em tela, o link da prévia (M3) | **sim (M4)** |
| 13 | Juntar | Engenheiro de DevOps | grava "Aprovação do merge" na spec (fala, data, link, commit) e junta só esse commit | não |

- **Fatia:** até 10 tarefas do `tasks.md`, contando as do Documentador; funciona e se testa sozinha, é revisada numa
  rodada (mais as conferências depois de "Bloqueia") e tem a própria branch, o próprio PR à `previas`, com os 5
  checks da CI, e o próprio pedido de merge (`AGENTS.md` §9). A etapa 2 e as etapas 8 a 13 se repetem a cada fatia.
- **Fase 6 · Fechar** (`AGENTS.md` §7, "Conversa grande"): quando o PR da última fatia é juntado ou no primeiro
  resumo automático; se a IA não vê o resumo, vale só o PR. O Documentador revê a conversa e grava o prompt; o
  Gerente de projeto confere o fechamento uma vez (de novo só com "Bloqueia") e grava, no mesmo relatório, a
  **retrospectiva de 3 linhas** (o que funcionou, o que atrapalhou, o que muda no próximo sprint), em cada
  fechamento. Se a conversa fecha antes do fim do sprint, o sprint segue na conversa nova, com o mesmo Painel, da
  fase e da fatia onde parou.
- **Respostas e propostas:** a resposta do dono vai na hora para `docs/decisoes/`; a proposta, no mesmo turno, para
  a fila (seção sem ordem) ou o arquivo da área; a que ficou no arquivo da área, o Documentador leva à fila na etapa
  11 (`AGENTS.md` §5).
- Toda etapa marcada "sim" sai com o aviso no celular (`AGENTS.md` §7).
- Depois do pedido de merge, só entra na branch o commit que grava a "Aprovação do merge". Qualquer outra mudança
  pede revisão e pedido novos.
- Revisor bloqueia: o trabalho volta a quem construiu, o mesmo revisor confere de novo; dois bloqueios no mesmo
  ponto, o trabalho para e o dono é avisado (E16·2).

## 3. Quem revisa cada tipo de trabalho
O QA dá o veredito em todos os tipos. Os mesmos revisores do tipo fazem a revisão conjunta do plano (etapa 5b), antes
do código, e a revisão da fatia (etapa 9).

| Tipo | Revisores | Prova (`AGENTS.md` §9) |
|---|---|---|
| Código | Revisor de código | testes de unidade e CI verde |
| Banco | Engenheiro de dados (quem não fez) e Auditor de risco | teste de isolamento por estúdio e CI verde |
| Tela | Revisor de design | teste de ponta a ponta e conferência do dono na prévia (junto do pedido de merge) |
| Segurança, dinheiro, login, ficha de saúde, integração | Auditor de risco e Engenheiro de segurança | o da área, mais a revisão de risco |
| Texto e regras | outro papel que não escreveu | revisão |

- **Relatório:** cada revisor grava o próprio em `specs/<pasta>/revisao-<área>.md` (`revisao-design.md`,
  `revisao-codigo.md`, `revisao-dados.md`, `revisao-seguranca.md`, `revisao-risco.md`, `revisao-qa.md`; o Analista,
  `revisao-5.md` e `revisao-10.md`; o Gerente, `revisao-5b.md`, `revisao-7b.md` e `revisao-fechamento.md`; texto,
  `revisao-texto.md`), com papel, rodada, data e commit revisado. Rodada nova acrescenta, sem apagar a anterior. O
  revisor não edita o que revisa: grava só o próprio relatório, com commit só dele. Até a trava do E38·A existir, o
  QA confere em cada fatia, com `git diff --stat`, que os commits dos revisores mexem só em `revisao-*.md`.

## 4. Paradas do dono por sprint
- **Todo sprint:** M1 (meta, entregas e fatias) · M2 (aprovação da spec; em tela, com as telas em imagem) · M4
  (pedido de merge, uma vez por fatia).
- **Tela:** mais o M3 (ver as telas prontas na prévia), junto do M4 da fatia que tem tela.
- **Troca de conversa:** 1 parada, no molde "Troca de conversa" (`AGENTS.md` §7, E73·3·A); não conta por sprint e
  não é etapa da tabela §2. A publicação também é parada própria (`AGENTS.md` §8).
- Outra parada só se a norma não decide e é tema do dono (`AGENTS.md` §5), ou se a construção achar algo que a spec
  não cobre.

## 5. O Spec Kit
- Ordem oficial: criar a spec → esclarecer dúvidas → planejar → gerar tarefas → analisar → implementar → convergir
  (implementar e convergir se repetem até a ferramenta dizer que convergiu).
- Na instalação (Spec Kit 1.4.5): pastas com data e hora (`feature_numbering: timestamp`). O Spec Kit não cria a
  branch: o modelo de branch dele não gera `tipo/area-assunto`, por isso a branch é aberta pelo Engenheiro de DevOps
  na etapa 2, nesse padrão.
- Comandos, no chat do Claude Code: `/speckit-specify` e `/speckit-clarify` (etapa 3) · `/speckit-plan`,
  `/speckit-checklist` e `/speckit-tasks` (etapa 4) · `/speckit-analyze` (etapas 5 e 5b) · `/speckit-implement` e
  `/speckit-converge` (etapa 8, repetidos até "Converged") · `/speckit-constitution` só aponta para o `AGENTS.md`.
- A constituição do Spec Kit só aponta para o `AGENTS.md`.
