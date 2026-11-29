# Revisão de qualidade e conferência do pedido · agenda

> Relatórios literais do Analista de qualidade (T28) e do Analista de requisitos (T29), gravados pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## Analista de qualidade (QA) · T28 · 1ª rodada · 29/11/2026 · commit `915c3bd` (CI em `296f8e5`)

Papel: Analista de qualidade (QA) · Norma: pirâmide de testes e ISTQB

## Veredito: Aprovado com ressalvas

Todas as provas rodadas aqui passaram no commit 915c3bd: código, banco e tela, sem nenhuma falha. Juntando os revisores, nenhum bloqueia. Ficam três ressalvas.

1. **O PR #10 andou depois do 915c3bd.** A cabeça agora é o 296f8e5, cinco commits à frente. Esses commits mudam só texto e um comentário em `src/app/estilos/tokens.css`. A CI desse commit ([run 46251758702](https://github.com/alexandrergomes1/crm-citas/actions/runs/46251758702)) ainda roda: os jobs verificar, travas e segredos passaram; banco e telas estavam em andamento.
2. **Não é verdade que depois do 12334d1 veio só texto.** O 1450845 mexe em `src/app/paginas/agenda/agenda.tsx` e no `agenda.test.tsx`; o e03320b mexe em `e2e/entrar.spec.ts`. A CI verde do 12334d1 não cobre essas mudanças. Elas só estão provadas pela minha rodada local. O pedido de merge precisa citar a CI verde do commit que vai ser juntado.
3. **O CA-12 ainda não fecha.** Faltam os relatórios gravados (é a T30) e a conferência do dono na prévia.

## Saída resumida dos comandos (commit 915c3bd)

| Comando | Resultado |
|---|---|
| `pnpm typecheck` | sai com 0, sem erro |
| `pnpm lint` | sai com 0, nenhum aviso |
| `pnpm test` | 26 arquivos, 931 testes passaram, 0 falhas |
| `pnpm db:start` | sai com 0 (Docker já estava de pé) |
| `pnpm db:test` | matriz: 2 de 2; pgTAP: 17 arquivos, 432 testes, PASS (do 010 ao 160 e fundacao) |
| `pnpm test:integracao` | 5 arquivos, 64 testes passaram |
| `pnpm test:e2e --trace off` | 116 passaram em 3,2 min nos projetos celular (390) e computador (1440), na primeira rodada, sem o limite de entradas |
| `pnpm db:stop` | parado |

## Tabela dos CA

| CA | O que prova | Resultado |
|---|---|---|
| CA-01 | `src/domain/agenda/`: `dia.test.ts` (48), `grade.test.ts` (33), `horarios.test.ts` (23), `bloqueio.test.ts` (14), `acesso.test.ts` (15), `sem-data-local.test.ts` (41) | Passou |
| CA-02 | pgTAP 120 (isolamento), 130 e 160 | Passou; Banco T25: Libera |
| CA-03 | pgTAP 110, 120 e 140; `supabase/matriz/matriz.test.ts`; `src/domain/acesso/matriz.test.ts`; `src/server/agenda/ler-dia.test.ts` e `bloqueios.test.ts`; `tests/integracao/agenda.test.ts`: "CA-03: sem login…", "CA-03: vínculo desligado…", "CA-03: recepção grava em qualquer coluna; profissional só na própria" | Passou; Segurança T26: Libera |
| CA-04 | `tests/integracao/agenda.test.ts`: "CA-04: estudioDaTela de outro estúdio → estudio_trocado…" e "CA-04: campo de estúdio dentro de dados…"; e2e `agenda.spec.ts:337` "estudio_trocado: a tela recarrega uma vez" | Passou; Código T24: Libera |
| CA-05 | `e2e/agenda.spec.ts` linhas 68, 90, 114, 145, 168, 191, 230 e 294; `e2e/inicio.spec.ts:12`; `e2e/vitrine.spec.ts:163` (botão do meio só com ícone e com nome para leitor de tela); Enter no horário vazio em `agenda-e72.spec.ts:41`. Tudo nos 2 projetos | Passou |
| CA-06 | `e2e/agenda-estados.spec.ts` linhas 34, 60, 80, 100, 122 e 132, nos 2 projetos | Passou |
| CA-07 | prova do Revisor de design | Design T27: Libera, com a ressalva R8 (branco de até 0,54 s medido em produção) |
| CA-08 | `e2e/agenda-acessibilidade.spec.ts` linhas 26 e 80, nos 2 projetos | Passou |
| CA-09 | `bloqueios.test.ts` ("CA-09: o motivo nunca vai em endereço" e "…o motivo não vai no erro"); pgTAP 150; integração "CA-09: o motivo nunca vai ao registro"; e2e `agenda.spec.ts:68` e `:230` | Passou; Segurança: Libera |
| CA-10 | prova do Auditor de risco; `docs/adr/0007-agenda-tabelas-do-antigo.md` existe | Risco: Libera com ressalvas |
| CA-11 | prova do Auditor de risco; nenhum `supabase link`, `db push`, `--remote` ou `--linked` no diff nem na CI (só o comentário que proíbe) | Conferido; Risco: Libera com ressalvas |
| CA-12 | prova do Gerente de projeto | Aberto: faltam os relatórios gravados (T30) e a conferência do dono na prévia; este é o veredito do QA |
| CA-13 | `ler-dia.test.ts`; pgTAP 140; integração "CA-13: a profissional recebe só a própria coluna…"; e2e `agenda.spec.ts:114` (a resposta do servidor não traz Ana nem Caio) | Passou |
| CA-14 | pgTAP 130 e 140 | Passou; Banco T25: Libera |
| CA-15 | `horarios.test.ts`; `bloqueio.test.ts`; `bloqueios.test.ts`; integração "CA-15: hora fora do passo…"; `agenda.test.tsx` "nenhum campo de digitar hora…" (nenhum `type="time"`) | Passou |
| CA-16 | e2e `agenda.spec.ts:318`; o diff contra a `previas` não tem arquivo de RF-16 a RF-20 (nem lista, mês, busca, funcionamento ou "Ocupado") | Passou |
| CA-17 | `e2e/agenda-e72.spec.ts` linhas 41, 73, 94, 116, 143, 157, 169, 206 e 230, nos 2 projetos; `horarios.test.ts` e `bloqueios.test.ts` no dia de troca de horário | Passou; prova também do Revisor de design (Libera) |

## Vereditos dos revisores

Nenhum bloqueia.
- Banco T25: Libera.
- Segurança T26: Libera.
- Risco: Libera com ressalvas, pedindo CI verde.
- Código T24, parte 1: Libera.
- Código T24, parte 2: Libera, com a última conferência de texto ainda em curso.
- Design T27: Libera com a R8.

## Riscos para o pedido de merge

**O botão Equipe some para quem tem uma coluna só.** O e2e `agenda.spec.ts:114` prova, nas duas larguras, que a profissional e a dona que é a única coluna não veem o botão. Não há teste para uma recepção num estúdio com uma coluna só: não verificado. Quem conhecia o botão e o perde também não vê outra forma de achar a equipe. Isso é tela, então quem decide é o dono, se ainda não está registrado.

**A tradução es/en não foi revista por outro papel.** A única prova é um teste de unidade (`agenda.test.tsx`, "nenhum texto em português na tela em espanhol e em inglês"). Ele procura só seis palavras e não diz nada da qualidade do texto. Os e2e da Agenda rodam só em português. A prova de texto (revisão de outro papel) falta: não verificado.

**O limite de 30 entradas por IP em 15 minutos no e2e.** Aqui não caiu. Mas a suíte inteira faz muitas entradas e na CI pode cair, o que pareceria falha da Agenda sem ser. Se o job telas falhar, primeiro ver se o motivo é o limite, e só então rodar de novo uma vez.

## Não verificado

- A CI verde da cabeça do PR (296f8e5) e do 915c3bd: o run do 915c3bd foi cancelado e o do 296f8e5 estava em andamento.
- Que o `tokens.test.ts` passe com o comentário novo do `tokens.css` no 296f8e5. Não rodei aqui; isso depende do job verificar, que passou nesse commit.
- A conferência do dono na prévia (CA-07 e CA-12) e os relatórios gravados em `revisao-*.md` (T30).
- O branco da primeira pintura: o e2e não mede, e vale só a medição do Designer em produção (0,32 a 0,54 s).
- Os itens do `plan.md` §12: o desempenho de `app.pode(...)`, o plano de consulta da leitura do dia e se quem usa entende o botão do meio sem nome escrito.
- A tradução es/en e a recepção com uma coluna só, como dito acima.

Os registros das rodadas estão em /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/qa/ (`e2e.log`, `dbtest.log`, `integ.log`, `unit.json`).

## Analista de requisitos · T29 (etapa 10) · 1ª rodada · 29/11/2026 · commit `296f8e5`

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

# T29 · Conferência do pedido (etapa 10) · Agenda, primeira versão

**Veredito: Cumprido com ressalvas.** Tudo o que o dono pediu está construído e tem prova: os testes, o veredito do QA (T28) e as revisões sem bloqueio. Ficam três coisas antes do pedido de merge:
- o CA-12 está aberto, porque os relatórios das revisões ainda não foram gravados e falta a conferência do dono na prévia;
- o vão de até 0,54 s na primeira pintura contraria uma regra aprovada e precisa da decisão do dono;
- as duas regras novas do `DESIGN.md` §8 valem para todo o app, e o dono só viu isso na Agenda.

Base: spec com o §14, `plan.md`, `tasks.md`, `git diff origin/previas...HEAD` (226 arquivos) e uma conferência por amostra no código: rota `/`, migration de `bloqueios`, `horarios.ts`, `pt.ts`, `barra.tsx`, `DESIGN.md` e a imagem `agenda-adicionar-aberto-1440.png` da ficha.

## 1. Item por item

| Item | Pedido | O que foi construído | Situação |
|---|---|---|---|
| RF-01 | abre hoje, no fuso da empresa | `hojeNoFuso`; o fuso vem na resposta de `agenda.dia.ler` | Cumprido (CA-05) |
| RF-02 | trocar de dia, calendário, Hoje | `barra.tsx`, `seletor-data` | Cumprido (CA-05) |
| RF-03 | colunas: profissionais e a dona; Equipe N de M com `users`, só para quem vê mais de uma coluna | `equipe.tsx`, `equipe-guardada.ts`, `ehColuna` | Cumprido (CA-05) |
| RF-04, RF-05 | agendamentos e bloqueios; status com ícone e nome acessível | `grade-agenda`, `grade.ts` | Cumprido na parte de bloqueio. O cartão de agendamento só tem teste no domínio e na vitrine, porque a tabela é do Agendamento |
| RF-06 | filtros de status e bloqueio, contador, "Limpar filtros" | `filtros.tsx` | Cumprido (CA-05) |
| RF-07 | criar, alterar e excluir bloqueio único, no mesmo dia | ações do servidor, migration M3, painel | Cumprido (CA-05, CA-14) |
| RF-08 | "+ Adicionar ▾" com só as duas opções; "Novo agendamento" em desenvolvimento | `paginas/agenda/adicionar.tsx`, `MenuAcoes` | Cumprido (CA-05) |
| RF-09 a RF-11 | 6 portas, chaves e alcance, registro sem motivo, booleanos `pode` | `bloqueios.ts`, `ler-dia.ts`, matriz, M2 | Cumprido (CA-03, CA-09, CA-13) |
| RF-12 | `/` abre a Agenda | `routes/_app/index.tsx`, com `redirect` para `/agenda` | Cumprido |
| RF-13 (E54·1, E72·1·A) | menu do horário vazio por toque e por teclado | `grade.tsx`; `quartoLivre`, `proximoLivre` e `primeiroLivre` no domínio | Cumprido (CA-17) |
| RF-14 (E54·2, E60·3·A) | linha do agora em `--id` | `posicaoDoAgora`, pílula do agora | Cumprido (CA-05) |
| RF-15 (E54·4, E54·5, E72·1·A) | horário só por seletor; 1 h; o Fim só depois do Início | `horarios.ts`, `CampoHorario` | Cumprido (CA-15, CA-17) |
| RF-16 a RF-20 (E57·B) | não construir; aparecem "em desenvolvimento" | Dia ▾ e lupa em desenvolvimento | Cumprido (CA-16) |
| RF-21 (E55·1·A, E71·3·A) | nome de exibição; "Sem nome" com `user`; nunca o e-mail | M1 `nome_exibicao`; `semNome` em pt, es e en | Cumprido (CA-17) |
| RF-22 (E54·3) | atalhos Almoço, Folga, Reunião, Curso e Pessoal; nada de saúde | `pt.ts:114`; nenhum "Médico" no código | Cumprido |
| RF-23 (E72·1·A) | valores sem hora tocada; Profissional vazio e obrigatório com alcance "todos" | `inicioPadrao`, `criarSoNaPropria` | Cumprido (CA-17) |
| RF-24 (E72·1·A) | controles esmaecidos sem profissional, sem o Equipe | estado "sem profissional" | Cumprido (CA-06, CA-17) |
| RF-25 (E72·2·A) | celular sem "+ Adicionar" no topo | `barra.tsx:95` | Cumprido (CA-17) |
| RN-01 (E74) | hora de parede fixa; todo dia com 24 h; nada se move | `timestamp without time zone`, `tsrange`; fuso só para hoje e agora | Cumprido (CA-01; ida e volta de 25/10 01:00) |
| RN-02 | item que cruza a meia-noite aparece nos dois dias | só se aplica a agendamento; bloqueio fica no mesmo dia | Cumprido no domínio. Sem caso real até o Agendamento |
| RN-03 | fim depois do início, mínimo de 5 min, mesmo dia, motivo de até 200 | `check` no banco, no domínio e no servidor | Cumprido (CA-14) |
| RN-04 | sem sobrepor bloqueio nem agendamento ativo; encostar não é conflito | exclusão `tsrange` com `[)`; `23P01` vira `conflito` | Cumprido para bloqueio. **Contra agendamento: só no domínio**, porque a tabela ainda não existe. Fica para a spec do Agendamento |
| RN-05, RN-06 | lado a lado, no máximo 3 e "+N"; cancelados escondidos | `grade.ts` | Cumprido no domínio (CA-01) |
| RN-07 | estúdio da sessão; profissional do mesmo estúdio e que seja coluna | `with check`, `estudio_trocado` | Cumprido (CA-02, CA-04) |
| RN-08 ("sim à ficha") | tetos de 500 e de 200, com aviso | `limit 501` e `limit 201`; frases em `pt.ts:138-139` iguais às do `DESIGN.md` §7b | Cumprido |
| RN-09 (E71·4·B, E74) | 96 horários, cada hora uma vez só, sem "(2ª vez)" | `horarios.ts`; passo `% 900` no banco | Cumprido (CA-15, CA-17) |
| RN-10 (E54·4, E74) | +1 h em hora de parede, parando às 24:00 | `fimSugerido` | Cumprido (CA-01) |
| RN-11 (E59·A) | 08:00 a 20:00, alargando por item e pela hora atual | `faixaVisivel` | Cumprido (CA-01, CA-05) |
| E26·2·A, E26·3·A | quem grava; quem é coluna | matriz com 8 linhas; `ehColuna` igual no app e no banco | Cumprido |
| E26·1·B | trocada pela ordem de 28/11 e pela E58·A | só a própria coluna; nenhum "Ocupado" no código | Cumprido (CA-13) |
| E54 (E44) | ideias aprovadas reescritas, nada copiado | ADR 0007; `agenda-ideias.md` | Cumprido (CA-10) |
| E60·1 a E60·5 | bloqueio só no menu; botão do meio só com ícone, em todo o app; azul; `users`; "Adicionar" | `BotaoAdicionar`, folha com opções fixas | Cumprido |
| E65 (E65·5, E65·7) | spec limpa, com a tabela de mudanças; ficha T7 | spec reescrita; ficha respondida (E70) | Cumprido |
| E70·1·A a E70·4·A | vazio com o nome do menu; o botão do meio cria na agenda; `users`; a profissional não vê o Equipe | conforme o `DESIGN.md` §5, §6 e §8 | Cumprido |
| E71·1·B | horário vazio com canto 10 | `DESIGN.md` §4 e §7b·13 | Cumprido (revisão de design) |
| E71·2·A | janelinha só com o título | "Excluir este bloqueio?" | Cumprido |
| E71·3·A | "Sem nome" com `user` | ver RF-21 | Cumprido |
| E71·4·B, com a fala "deve exibir uma única vez e o horário marcado já deve ser considerando o horário de verão" | uma vez só; horário de verão | a 1ª parte em RN-09; a 2ª foi substituída pela E74, por fala do dono | Cumprido |
| E72·1·A, E72·2·A | ver RF-13, RF-15, RF-23, RF-24 e RF-25 | — | Cumprido |
| E74 (horário fixo) | nada se move; 24 h e 96 horários | ver RN-01, RN-09 e RN-10 | Cumprido |
| "sim à ficha" | ficha v4 | capturas comparadas pelo Revisor de design (T27) | Cumprido, com a R8 abaixo |
| CA-01 a CA-11, CA-13 a CA-17 | — | veredito do QA | Passaram |
| **CA-12** | revisores, QA e o dono na prévia | relatórios da construção ainda não gravados; falta a prévia | **Aberto** (T30 e T31) |

## 2. O que falta
1. **CA-12.** Os relatórios das revisões da construção não estão gravados na pasta. Por exemplo, o `revisao-design.md` ainda não tem o 0,54 s. Faltam também a gravação do Documentador (T30) e a conferência do dono na prévia.
2. **Documentos de controle velhos:**
   - em `tasks.md`, as tarefas de T1 a T27 continuam desmarcadas e o "Em dia com" diz E72, quando já vale a E74;
   - a spec e as tarefas citam a branch `feat/agenda`, mas a branch real é `claude/affectionate-albattani-bgzhey`;
   - o `DESIGN.md` §11 ainda diz "Tela inicial (até a Agenda existir)", e essa tela saiu.

   Tudo isso é do Documentador, na T30.
3. **RN-04 contra agendamento e o cartão de agendamento** só estão provados no domínio. Isso está certo pela spec, porque a tabela é do Agendamento, mas a spec do Agendamento precisa fechar a trava no banco.

## 3. O que foi além do pedido
- As imagens da ficha do **Entrar** (`specs/20261128-030000-entrar-servico/ficha/*`) foram refeitas com "empresa", e a ficha dele mudou. É documento de outra spec, vindo de uma auditoria do Gerente. Não muda o que o sistema faz, mas está fora do escopo da Agenda. O revisor de texto deve confirmar.
- `e2e/entrar.spec.ts` e `e2e/preparo-global.ts` mudaram. É decisão técnica do Arquiteto, por causa da R8, e não precisa do dono.
- Peças novas do design system (`CampoHorario`, `acoes` em `Painel` e `Folha`, `Erro` sem frase) e 9 medidas novas em `tokens.css` são decisões técnicas com ADR 0006 · D12. Não mudam o que aparece além da ficha aprovada.

## 4. O que mudou sem fala do dono e os dois pontos dos revisores

**a) As duas regras novas do `DESIGN.md` §8: só a parte que vale para todo o app precisa do dono.**
- Para a Agenda, não precisam de aprovação nova. A ficha v4, que o dono aprovou com o "sim à ficha", já mostra "Sábado, 28 de novembro", "Sáb, 28 nov" e "Novo agendamento" com "em desenvolvimento" na linha de baixo. Conferi na imagem `agenda-adicionar-aberto-1440.png`.
- O problema é onde foram gravadas: no §8, que vale para **todas as telas**, em 29/11, depois do "sim". O dono aprovou isso só na Agenda.
- **Recomendo** confirmar com o dono, com código próprio, dentro do pedido de merge, que já é uma parada dele. Assim não se cria parada nova. Se ele não confirmar, as duas regras ficam escritas "na Agenda".

**b) O vão de até 0,54 s precisa da decisão do dono.**
- A spec §4 e o `DESIGN.md` §8 dizem: "carregando (linhas cinza só depois de 0,3 s)". Pela medida, entre 0,3 e 0,54 s não aparece o carregando. Aparece o fundo vazio, sem a barra do topo (título e "+ Adicionar ▾") no 1440 e sem o cabeçalho no 390.
- O "limite de 1 s" usado para aceitar o vão não está na spec, no `DESIGN.md` nem no `ARCHITECTURE.md`. É uma referência do revisor.
- Isso é o que aparece na tela e foge da regra aprovada, então pela `AGENTS.md` §4 e §5 vai ao dono.
- **Recomendo** levar ao dono no pedido de merge, com duas opções:
  - aceitar o vão nesta versão, gravando a exceção na spec com a fala dele;
  - corrigir antes do merge, com o servidor desenhando a moldura com as linhas cinza (ressalva 2 do design).

  A recomendação é aceitar agora, porque a correção já está proposta na fila e a medida foi feita com rede e processador lentos de propósito.

**c) Mudou sem fala do dono, mas a regra permite.** As "decisões do Designer" já marcadas no `DESIGN.md` §5, §7b·4 e §8 (o "+" redondo preto proibido no topo, o texto do cartão curto de bloqueio, o botão claro "Ver equipe") estavam na tabela da ficha que o dono aprovou com o "sim à ficha". O Revisor de design as liberou pelo §10 item 9.

## Não verificado
- Não rodei nenhum comando de teste, nem a CI. Usei o veredito do QA como foi passado.
- Não vi a prévia nem as capturas da construção, a não ser uma imagem da ficha.
- Não li o relatório do QA nem os relatórios da construção como arquivo, porque ainda não estão gravados.
- Não conferi as 226 mudanças uma a uma; fiz a conferência por amostra nos arquivos citados.
- Não vi a mensagem da E74 nem a da E71 como foram enviadas ao dono.
- Não conferi es e en além da existência das chaves.

Arquivos citados:
- /home/user/crm-citas/specs/20261128-020000-agenda/spec.md
- /home/user/crm-citas/specs/20261128-020000-agenda/tasks.md
- /home/user/crm-citas/specs/20261128-020000-agenda/plan.md (§12, linhas 754-792)
- /home/user/crm-citas/DESIGN.md (§8, linhas 195-200; §11, linha 247)
- /home/user/crm-citas/specs/20261128-020000-agenda/ficha/agenda-adicionar-aberto-1440.png
- /home/user/crm-citas/specs/20261128-030000-entrar-servico/ficha-visual.md

# Item 5·0 (29/11/2026)

Papel: Analista de qualidade (QA) · Norma: pirâmide de testes e ISTQB · T40, item 5·0, branch fix/agenda-vazio-sem-bloquear, HEAD 18ca5c1 (código 7ff9de8, 18ca5c1) · 29/11/2026
Veredito: Aprovado com ressalvas (as ressalvas são a R1/R2 do Revisor de código, duplicação no e2e: a função bloquearSemHora está repetida em agenda-estados, agenda.spec e agenda-acessibilidade; não bloqueiam e vão para a fila). Revisor de design: Libera (T39). Revisor de código: Libera com ressalvas (T38).
pnpm typecheck: sem erro · pnpm lint: 0 erros, 0 avisos (--max-warnings 0) · pnpm test: 26 arquivos, 931/931 passaram.
pnpm test:e2e (completo, todas as suítes, --trace off): 116/116 passaram em 3,3 min (58 em 390 px "celular" e 58 em 1440 px "computador"); 0 pulados, 0 instáveis, sem queda pelo limite de 15 min. O ECONNRESET do servidor no registro é um pedido abortado ao trocar de página, sem teste falho.
pnpm db:test: não rodado, porque não houve mudança em supabase/ (diff 70e684d..18ca5c1: só e2e/, src/app/i18n e src/app/paginas/agenda).
CA-05: coberto nas duas larguras por agenda.spec.ts (abre em hoje, dia e Hoje, Equipe N de M, filtros, "+ Adicionar ▾" sem "Novo", botão do meio, 08:00–20:00, linha do agora, criar/alterar/conflito/excluir com Desfazer, nomes nas colunas) e pelo Enter no horário (agenda-acessibilidade, agenda-e72). O dia vazio é provado por agenda-estados.spec.ts:92: zero .ds-grade__estado e .ds-estado, nenhum texto de estado, nenhum botão com texto na grade, e o toque às 10:00 abre o menu do horário com "Novo agendamento" e "Bloquear horário".
CA-06: carregando, vazio, sem resultado, sem profissional e erro passam em 390 e 1440 (agenda-estados.spec.ts). O teste de unidade agenda.test.tsx confirma que não sobra ds-estado nem contorno na grade. O vão da primeira pintura (E81·2·A) não é medido, como a spec manda.
Não verificado: a CI do PR (ainda não existe); a conferência do dono na prévia (ainda não existe; é a prova obrigatória de tela, AGENTS.md §9); a leitura de que o vazio da E70·1·A sai também depois do Agendamento (a confirmar com o dono no pedido de merge, pela tabela Mudanças da spec).

## T41 · Etapa 10 · Item 5·0 (observação da E81, E81·2·A, E81·3·A, E83·C) · Analista de requisitos · IEEE 29148, BABOK · 29/11/2026
Veredito: **Cumprido com ressalvas.**
1. Observação da E81 (dia vazio sem incentivo a "Bloquear horário"; criar fica no menu): cumprido. Saem o bloco, a frase e o botão (git diff 70e684d..18ca5c1: agenda.tsx:353, 4 chaves vazio* fora de pt/es/en.ts); "Novo agendamento" segue no "+ Adicionar ▾" e no menu do horário (spec.md:154, :159). A E83·C (decisoes:208) troca o foco por "só a grade".
2. E81·2·A: cumprido. Exceção do vão de até 0,54 s em spec.md:130-133 e CA-06 (:222); correção na seção sem ordem em docs/BACKLOG.md:73.
3. E81·3·A: cumprido. As duas regras citam a E81·3·A em DESIGN.md:195 e :196, sem "decisão do Designer".
4. E83·C: cumprido. spec.md:133-137, CA-05 (:221), CA-06 (:222), §12 (:287-290), §14 (:344) com a fala e a "Aprovação do dono"; DESIGN.md:104, :105, :183, :198, :248, :264; teste de unidade agenda.test.tsx:101-104; e2e agenda-estados.spec.ts:92-118 (toque às 10:00 abre o menu, RF-13).
5. Revisões: código T38 Libera com ressalvas (R1 e R2 não bloqueiam); design T39 Libera; QA T40 Aprovado com ressalvas, e2e 116/116, unidade 931/931.
6. Ressalvas: (a) a leitura "vale também depois do Agendamento; sai o 'Novo agendamento' do vazio da E70·1·A" (spec.md:135-137, DESIGN.md:105/:198/:248) vai ao dono no pedido de merge, para confirmar ou corrigir; (b) docs/BACKLOG.md:21 ainda diz "livre" no item 5·0 e vai ao Documentador; (c) a conferência do dono na prévia ainda falta (AGENTS.md §9, Tela).
Não verificado: CI do PR; prévia; o que o leitor de tela anuncia no dia vazio; e2e e unidade não repetidos por mim (números da T40).
