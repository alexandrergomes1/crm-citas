# Spec · Agenda (primeira versão)

- **Em dia com:** E81 (29/11/2026)
- **Status:** Approved
- **Aprovação do dono:** "Aprovo as specs: Entrar e camada de serviço, Trava por estúdio no banco, Design system no código, Agenda, Agendamento, Clientes, Formulários, Catálogo, Checkout, Caixa." com as respostas "E26·1·B", "E26·2·A" e "E26·3·A" · 28/11/2026 · https://claude.ai/code/session_018cV8b8F1poNHjA4eEd3VyN (`docs/decisoes/2026-11-27-fundacao.md`, linha "Aprovação das specs") · gravado pelo Analista de requisitos (E16·3)
- **Aprovações seguintes:** ver §14 "Mudanças"; cada mudança de tela, acesso, dado, dinheiro ou produção tem ali a sua linha com fala literal, data, link e commit (`AGENTS.md` §4). A linha "Aprovação do dono" acima é única e fica como a primeira aprovação, porque a trava `decisao-com-prova` lê só a primeira linha do campo.
- **Aprovação do merge:** "E81·1·A, E81·2·A, E81·3·A / Observação: Na tela da agenda notei que no corpo qdo nada agendado fica induzindo a bloquear horário mas a agenda o foco é novo agendamento que vais desenvolver então não vejo motivos pra esse insentivo de bloqueio. Não precisa disso. Só um ajuste. E continue." (a barra marca a quebra de linha da fala; E81·1·A: juntar o PR #10 no commit pedido) · 29/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 · commit `d6f60cb` (PR #10) · E81·2·A, E81·3·A e o ajuste da observação vão no PR seguinte · gravado pelo Engenheiro de DevOps.
- **Pasta:** `specs/20261128-020000-agenda/` · **Branch:** `feat/agenda`, a partir da `previas`, que já tem a trava por
  estúdio, o design system e o Entrar (PR #7, com os PRs #5 e #6); construção em PR de rascunho, nada é juntado sem o
  dono (E22·B). Ajuste da observação da E81: branch `fix/agenda-vazio-sem-bloquear`, a partir da `previas`
- **Item da fila:** 5 de `docs/BACKLOG.md` (núcleo, um módulo por spec; primeiro da lista: Agenda, E3·2); o ajuste da
  observação da E81 e da E81·2·A é o item 5·0
- **Tipo:** Tela e Banco (`docs/guias/processo-sdd.md` §3 e §4): ficha visual, aprovação da spec, pedido de merge com
  o link da prévia · **Revisores:** Revisor de design; Engenheiro de dados (quem não fez) e Auditor de risco (banco e
  acesso); Engenheiro de segurança (acesso); QA
- **Escrito por:** Analista de requisitos · **Norma:** IEEE 29148 e BABOK · **Revisa:** Gerente de projeto (etapa 5b)
- **Fontes lidas:** `AGENTS.md`; `ARCHITECTURE.md` §2 a §7 e §11; `DESIGN.md` (inteiro, inclusive §5 busca);
  `docs/guias/processo-sdd.md`; `src/*/AGENTS.md`; `docs/produto/agenda.md`, `agendamento.md`, `ajustes.md`, `equipe.md`
  e `README.md` (E21); `docs/decisoes/2026-11-27-fundacao.md`; `specs/20261128-010000-banco-ligacao/spec.md` (§5 e
  anexo A); `supabase/migrations/` (todas, 28/11); `src/app/ui/campos.tsx` (`BuscaGeral`);
  `docs/adr/0020-permissao-por-chave-modulo-acao.md` (D1 a D10); `docs/produto/avaliacao-crm-agenda/` (inclusive
  `agenda-ideias.md`); `ficha-visual.md` (lida para achar comportamento que faltava aqui; não é fonte, etapa 6); as
  revisões da pasta (`revisao-5.md`, `revisao-seguranca.md`). Do antigo (E22·B e E44, só leitura, nada copiado): `crm-agenda/supabase/migrations/`
  20260601000004, 20260611_001, 20260619165814 e 20261030240000, e a parte da Agenda do `crm-agenda`. Os quadros de
  Agenda do canvas (`docs/design/canvas/H6`…`N8`) são histórico e não valem como regra.

## 1. Pedido do dono (literal)
> "A" — E3·2: "Primeira versão com o núcleo (Agenda, Agendamento, Clientes, Formulários, Catálogo, Checkout, Caixa)".

> "O banco de dados atual é tudo de desenvolvimento, todos os dados são fictícios. O que se tem são as tabelas e regras
> dele. Então use se precisar. E22b Bom trabalho e obrigado." — E22·B, 28/11/2026,
> https://claude.ai/code/session_018cV8b9epaQJNqguG5c5Aqb

O módulo, pela E21 (`docs/produto/agenda.md`): "Mostra os horários do estúdio e de cada profissional, para ver o dia
e organizar os atendimentos." Para: dona, recepção, profissional.

As demais falas do dono que formam esta spec estão na tabela "Mudanças" (§14).

## 2. O que é a primeira versão
A tela **Agenda** mostra **um dia** do estúdio em grade de horas, com uma coluna por profissional, os agendamentos
(com o status no cartão) e os bloqueios de horário. Permite trocar de dia, voltar a **Hoje**, escolher quais
profissionais ver (**Equipe N de M**), filtrar e criar, alterar e excluir um **bloqueio de horário único**.
Marcar, abrir e mudar um agendamento é do módulo Agendamento (spec própria); a Agenda só mostra e leva até ele.

**Fica para a spec seguinte "Agenda · visões e horário de funcionamento" (E57·B):** formatos de visão em cards, resumo
da coluna, dias marcados no calendário, grade no horário de funcionamento e lupa no celular. Nesta, onde houver botão
deles, aparece "em desenvolvimento".

### 2.1 Recursos da lista candidata (`docs/produto/agenda.md`)
| Recurso | Primeira versão | Motivo |
|---|---|---|
| visões dia, 3 dias, semana e mês | **só Dia**; os outros formatos ficam "em desenvolvimento" no "Dia ▾" | E57·B: formatos em cards e modo "Lista" (E54·6/7/8) vão para a spec seguinte |
| status no cartão | **sim** | sem ele a grade não diz o que está acontecendo |
| bloqueio de horário | **só único** | repetido depois |
| conflito de horário | **sim, para bloqueio** | o conflito ao marcar agendamento é da spec do Agendamento |
| filtros | **sim: status e bloqueio** | profissional vai pelo "Equipe N de M"; serviço e etiqueta dependem de Catálogo e Clientes |
| altura das horas | depois | ajuste de conforto |
| lista de espera | depois | botão aparece como "em desenvolvimento" (`DESIGN.md` §7 e §8) |
| arrastar para remarcar | depois | remarcar é do Agendamento |
| resumo do dia | depois | o resumo por coluna (E54·6) vai para a spec seguinte (E57·B); o do dia inteiro pode envolver valores (dinheiro) |
| exportar e imprimir | depois | "Opções" aparece como "em desenvolvimento" |
| aviso no sininho | depois | depende de notificações e da fila de envios |
| ligação com Google Agenda | depois | integração externa, spec própria |

## 3. Quem usa e o que cada papel vê
| Papel | Vê | Pode |
|---|---|---|
| Dona | a agenda inteira do seu estúdio | criar, alterar e excluir bloqueio de qualquer coluna (tem tudo, ADR 0020 · D4) |
| Recepção | a agenda inteira do seu estúdio | criar, alterar e excluir bloqueio de qualquer coluna (E26·2·A) |
| Profissional | **só a própria coluna**; as outras não aparecem, nem como "Ocupado" (ordem do dono de 28/11 e E58·A, no lugar da E26·1·B) | criar, alterar e excluir só os bloqueios da própria coluna (E26·2·A) |
| Sem papel no estúdio ou sem login | nada | nada |

Nenhum papel vê dado de outro estúdio (`ARCHITECTURE.md` §5). O cartão nunca mostra dado de saúde. A mesma regra da
profissional vale no Agendamento (E64·A), na spec dele.

**Chaves de permissão (E42·A, ADR 0020).** Cada ação da Agenda declara uma chave; o módulo nunca decide pelo papel,
recebe só o alcance (`todos` ou `proprios`). A dona tem tudo, por regra fixa. Durante o desenvolvimento só o dono usa,
como dona (E42·A); a personalização vem no item 6a sem mudar a Agenda.

| Chave | Recepção | Profissional | Resposta |
|---|---|---|---|
| `agenda.ver` | todos | próprios | ordem do dono de 28/11 e E58·A (no lugar da E26·1·B) |
| `agenda.criar`, `agenda.editar`, `agenda.remover` (bloqueio) | todos | próprios | E26·2·A |

Na Agenda, **"próprios"** quer dizer a coluna da própria pessoa: ver tudo dela; gravar só bloqueio com ela como
profissional. Com `agenda.ver` "próprios", as colunas das outras **não aparecem** nem saem do servidor. **Sem
"Ocupado" nesta spec** (E58·A): nenhuma chave de ocupação, nenhum cartão "Ocupado".

**"Ver as outras" e "ver ocupação" entram com a tela de perfis (item 6a, E58·A).** Até lá não há tela para ajustar
perfil e a profissional fica só com a própria coluna (E42·A). A forma de "ver ocupação" (chave nova; ADR 0020 · D2
fecha o catálogo em `ver`, `criar`, `editar`, `remover` e as sensíveis) é decidida no item 6a, não aqui.

## 4. Telas e estados
Só peças, nomes e medidas do `DESIGN.md`. Peça que faltar para no caminho e entra no `DESIGN.md` com o dono primeiro.
Em todo texto de tela, aviso e mensagem, o negócio de quem usa se chama **"empresa"** (pt, es) e **"business"** (en),
nunca "estúdio" nem "clínica" (E47·1·A, `DESIGN.md` §6). Nesta spec, "estúdio" é o nome técnico (`estudio`, `org_id`).

**Tela Agenda** (título "Agenda", `DESIGN.md` §6; módulo sem seções, §7).
- **Computador (1440):** barra do topo: título e subtítulo (data do dia) · busca geral · **Opções** (abre Exportar e
  Imprimir, os dois "em desenvolvimento", `DESIGN.md` §7b) · **+ Adicionar ▾** (preto, única ação principal; abre as
  opções "Novo agendamento" e "Bloquear horário", E60·1·A e E60·5; nome do `DESIGN.md` §6, "Novo" não é nome de botão)
  · ajuda · Notificações · Sua conta. Barra da grade: Hoje · seta de dia anterior e seguinte · data em pílula com
  calendário · **Dia ▾** · **Equipe N de M** (RF-03) · **Filtros ▾** · **Lista de espera** ("em desenvolvimento").
- **Celular (390):** cabeçalho com ☰ (abre as visões da Agenda), data, **lupa** ("em desenvolvimento"; a busca vai
  para a spec seguinte, E57·B), funil, sininho e Sua conta (nível 1); faixa da grade com ‹ Hoje › · Equipe N de M · ⋮
  (E55·3·A: Hoje fica na faixa, não no cabeçalho); Filtros em folha de baixo; duas colunas à vista e as outras rolando
  para o lado (E55·3·A). Barra de baixo com a Agenda atual em azul e o **botão do meio** como o `DESIGN.md` §5 e §8b
  mandam: círculo preto, só o ícone `calendar-plus`, sem nome escrito, nome "Adicionar" no leitor de tela (E60·2).
  **Essa regra vale para a barra de todo o app**, não só da Agenda: a pergunta da E60·2 mostrou "vale para a barra de
  todo o app" e o dono respondeu "E60-2: imagem anexo. sem nome, apenas icone". Em todo o app, **o botão do meio cria
  na agenda** (abre "Novo agendamento · Bloquear horário") e **o "+ Adicionar" do topo cria o item da tela**, com
  contorno e com nome (`DESIGN.md` §5 "Adicionar no celular"; E70·2·A).
  A Agenda no celular **não tem "+ Adicionar" no topo**: quem cria nela é só o botão do meio da barra (E72·2·A, RF-25).
- **Topo de cada coluna:** o **nome de exibição** da pessoa e as iniciais (E55·1·A); sem nome de exibição, RF-21.
- **Grade:** faixa de **08:00 a 20:00** que se alarga quando há item fora dela e, no dia de hoje, até a hora atual
  (E59·A, RN-11; ADR 0006 · D17), com rolagem (Assumption 1). Grade no horário de funcionamento: spec seguinte
  (E57·B).
- **Cartão do agendamento:** hora de início e fim, nome da cliente, serviço, ícone de status (no cartão pequeno só o
  ícone, com o nome no leitor de tela; ícones Lucide do `DESIGN.md` §5). Tocar abre o agendamento (spec do
  Agendamento).
- **Bloqueio na grade:** ícone `lock` e a palavra "Bloqueio", com o motivo se houver.
- **Bloqueio · criar e alterar:** campos profissional*, data*, início*, fim*, motivo, com os atalhos **Almoço · Folga ·
  Reunião · Curso · Pessoal** que preenchem o motivo (E54·3, RF-22); Salvar · Cancelar. **Início e fim só por seletor
  de horários predefinidos, nunca digitados** (E54·5 trocada, RN-09). Novo bloqueio nasce com 1 h (E54·4, RN-10).
  Excluir no ⋮, em vermelho, com janelinha de confirmação e aviso depois. Entradas: "+ Adicionar ▾" › "Bloquear
  horário" e o toque num horário vazio (E54·1, RF-13); sem botão próprio de bloqueio (E60·1·A). Com alcance
  "próprios", o campo profissional fica só com a própria pessoa. Valores iniciais sem hora tocada e lista do Fim:
  RF-23 e RF-15 (E72·1·A).

**Estados (`DESIGN.md` §8):** carregando (linhas cinza só depois de 0,3 s, anunciado ao leitor de tela; **exceção
desta versão, E81·2·A:** na primeira pintura é aceito um vão de até 0,54 s com o fundo vazio antes da tela, sem o
carregando entre 0,3 e 0,54 s, medido com rede "Slow 4G" e CPU 4 vezes mais lenta, `plan.md` §12; a correção, o
servidor desenhar a moldura com as linhas cinza, está na seção sem ordem de `docs/BACKLOG.md`) · vazio na v1 (sem o
Agendamento construído; dia sem agendamento nem bloqueio): **(a aprovar, E83)** grade à vista, ícone, "Ainda não há
agendamentos neste dia" e "Os agendamentos do dia aparecem aqui.", **sem botão**; o bloqueio continua no "+ Adicionar
▾", no botão do meio e no toque no horário vazio (RF-08, RF-13); sem "Bloquear horário" no vazio (observação da E81) ·
vazio com o Agendamento (dia sem agendamento nem bloqueio: grade à vista, "Ainda não há agendamentos neste dia" e "Novo
agendamento" com contorno, o mesmo nome do menu, E70·1·A) · sem resultado (filtro esconde tudo: o que foi filtrado e
"Limpar filtros") · sem profissional (estúdio sem ninguém que seja coluna pela E26·3·A, o que só acontece sem dona
ativa: frase e caminho para a Equipe, "em desenvolvimento" até o módulo existir; os controles da grade, RF-24,
E72·1·A) · erro (o que houve e "Tentar de novo") · sucesso (aviso depois de salvar ou excluir bloqueio,
com "Desfazer" no excluir).

## 5. Requisitos funcionais
| ID | Requisito | Fonte |
|---|---|---|
| RF-01 | A Agenda abre no dia de hoje, no fuso do estúdio. | `ARCHITECTURE.md` §11 |
| RF-02 | A pessoa troca de dia (anterior, seguinte, calendário) e volta com **Hoje**. | `DESIGN.md` §6 e §7 |
| RF-03 | Há uma coluna para cada pessoa ativa com papel profissional e para a dona; a recepção não é coluna (E26·3·A). **Equipe N de M** escolhe quais aparecem; N é o número à vista e M o total **das colunas que a pessoa pode ver** (§3: a profissional tem só a dela). O botão usa o ícone `users` (E60·4, E70·3·A) e **só aparece para quem pode ver mais de uma coluna** (`DESIGN.md` §6, aprovado na E70): a profissional não o vê (E70·4·A), nem a dona numa empresa em que ela é a única coluna. | `DESIGN.md` §6 e §7; E26·3·A; ordem de 28/11; E60·4; E70·3·A; E70·4·A |
| RF-04 | A grade mostra os agendamentos e os bloqueios do dia de cada coluna à vista. | `docs/produto/agenda.md` |
| RF-05 | O cartão mostra o status com o ícone do `DESIGN.md` §5 e o nome acessível. | `DESIGN.md` §5 e §9 |
| RF-06 | **Filtros** por status e por bloqueio (mostrar ou esconder), com a pílula de contador de filtros ligados e "Limpar filtros". | `DESIGN.md` §5 e §7 |
| RF-07 | Criar, alterar e excluir bloqueio único de uma profissional, com início e fim no mesmo dia. | `docs/produto/agenda.md` |
| RF-08 | **+ Adicionar ▾** (peça preta; E60·5) abre as opções: "Novo agendamento" (leva ao fluxo do Agendamento) e "Bloquear horário" (abre o bloqueio); nenhuma outra opção sem pedido do dono. Tocar num cartão abre o agendamento. Sem a spec do Agendamento construída, "Novo agendamento" e o toque no cartão aparecem como "em desenvolvimento". O bloqueio não tem botão próprio (E60·1·A). | `DESIGN.md` §5 e §8; E55·4 trocada; E60·1·A e E60·5 |
| RF-09 | Toda ação passa pelas 6 portas e declara a chave da §3 (`agenda.ver`, `.criar`, `.editar`, `.remover`); a porta 3 confere a chave e entrega o alcance; criar, alterar e excluir bloqueio fica no registro (porta 6), sem dado pessoal nem o texto do motivo. | `ARCHITECTURE.md` §4; E42·A, ADR 0020 |
| RF-10 | Com `agenda.ver` "próprios", a pessoa vê só a própria coluna; as outras não aparecem nem saem do servidor, nem como "Ocupado" (§3). Com alcance "próprios" de gravar, grava só bloqueio da própria coluna. | ordem de 28/11 (no lugar da E26·1·B); E58·A; E26·2·A |
| RF-11 | A tela recebe as chaves que a pessoa tem só para esconder o que ela não pode usar (ex.: o ⋮ e a entrada de bloqueio nas colunas das outras); quem decide é a porta 3 e o banco. | ADR 0020 · D9; E43·A (`permissoes-e-pin.md` #11) |
| RF-12 | Entrar no sistema (endereço `/`) abre a Agenda. | E55·2·A |
| RF-13 | Tocar ou dar Enter num horário vazio de uma coluna abre um menu com "Novo agendamento" e "Bloquear horário", já com a hora e a pessoa da coluna; quem não pode gravar naquela coluna não vê o menu. **Teclado (E72·1·A):** cada coluna tem um ponto de Tab "horário vazio"; ↑ e ↓ andam de 15 em 15 min pelos horários livres da coluna; Enter abre o menu; Esc fecha o menu e devolve o foco ao horário de onde ele abriu. | E54·1; E26·2·A; E72·1·A; WCAG 2.1.1 e 2.4.3 |
| RF-14 | Na coluna de hoje, uma linha marca a hora atual, no fuso do estúdio, com a hora na coluna das horas, em **azul ardósia `--id`** (`DESIGN.md` §3 e §7b·12; E60·3·A). Se a hora atual está fora de 08:00–20:00, a grade se alarga até ela (RN-11). | E54·2; E60·3·A e E59·A; ADR 0006 · D17 |
| RF-15 | No bloqueio, início e fim se escolhem só num seletor de horários predefinidos (RN-09); novo bloqueio nasce com 1 h e o fim anda junto quando o início passa dele (RN-10). A lista do Fim mostra só horários depois do Início (E72·1·A). | E54·4, E54·5 trocada; E72·1·A |
| RF-16 a RF-20 | **Não são desta spec** (formatos de visão em cards e modo "Lista", resumo da coluna, dias marcados no calendário, grade no horário de funcionamento, lupa no celular): vão para a spec seguinte **"Agenda · visões e horário de funcionamento"**. Aqui, o "Dia ▾" (outros formatos) e a lupa do celular aparecem "em desenvolvimento" (`DESIGN.md` §7 e §8). Os IDs ficam reservados. | E57·B |
| RF-21 | O topo de cada coluna mostra o **nome de exibição** da pessoa, campo novo só para isto; sem tela de edição na v1 (módulo Equipe); em desenvolvimento, nomes fictícios. **Nunca o e-mail**, nem parte dele (nem nas iniciais). **Pessoa sem nome de exibição:** em todo lugar onde o nome aparece (topo da coluna, topo do menu do horário vazio, campo Profissional, lista do Equipe e nome lido pelo leitor de tela), a tela mostra **"Sem nome"**, igual para todas as pessoas sem nome, com o ícone `user` na bolinha no lugar das iniciais; nunca o e-mail (E71·3·A; `DESIGN.md` §7b). | E55·1·A; E71·3·A; ADR 0006 · D14 (revisão de segurança, ressalva 1) |
| RF-22 | No bloqueio, os atalhos **Almoço · Folga · Reunião · Curso · Pessoal** preenchem o motivo com um toque; o texto continua editável (RN-03). Nenhum atalho de saúde (sem "Médico"). Textos dos atalhos nos três idiomas (RNF-05). | E54·3 |
| RF-23 | "+ Adicionar ▾" › "Bloquear horário", aberto sem hora tocada: Data = o dia à vista; Início = o próximo quarto de hora depois de agora, se o dia à vista é hoje, até no máximo 23:45 (depois das 23:45, Início 23:45 e Fim 24:00, na mesma Data; ADR 0006 · D20, decisão técnica do Arquiteto), ou 08:00 (início da faixa da E59·A), em outro dia; Fim = Início + 1 h, já aprovado (E54·4, RN-10); Profissional **vazio e obrigatório** para quem tem alcance "todos" (dona e recepção), para não bloquear a pessoa errada; com "próprios", a própria pessoa (§4). | E54·4; E60·1·A; E59·A; E72·1·A |
| RF-24 | No estado "sem profissional", Hoje, Dia ▾, Filtros e o funil aparecem esmaecidos e sem efeito (`DESIGN.md` §8, "desativado esmaecido"), porque não há coluna em que agir. O botão Equipe não aparece, porque ninguém vê mais de uma coluna (`DESIGN.md` §6, E70·4·A). | `DESIGN.md` §8; E72·1·A |
| RF-25 | A Agenda no celular não tem "+ Adicionar" no topo; quem cria nela é o botão do meio da barra (§4). | E60·2; E70·2·A; E72·2·A |

## 6. Regras de negócio (verificáveis)
| ID | Regra |
|---|---|
| RN-01 | A agenda trabalha na **hora de parede** do estúdio (a hora que se lê no relógio), **fixa** (E74). **Todo dia tem 24 h**, de 00:00 a 24:00, também nos dias de troca de horário de verão: não há dia de 23 h nem de 25 h, nem hora que falta ou que se repete. O que foi marcado às 01:00 fica às 01:00, sempre: a troca do horário de verão não move nada que já está marcado, nem o que foi marcado antes da troca para uma data depois dela. O fuso do estúdio só serve para saber o dia de hoje e a hora de agora (RF-01, RF-14, RF-23). |
| RN-02 | Agendamento ou bloqueio que cruza a meia-noite aparece nos dois dias, cortado na borda. |
| RN-03 | Bloqueio: fim depois do início; mínimo 5 min; início e fim no mesmo dia do estúdio; motivo opcional, até 200 caracteres. |
| RN-04 | Bloqueio não pode sobrepor outro bloqueio nem agendamento ativo (que não seja Cancelado nem Ausência) da mesma profissional; a tela diz o conflito e não salva. Encostar (fim de um = início do outro) não é conflito. |
| RN-05 | Itens sobrepostos na mesma coluna aparecem lado a lado, sem esconder nenhum. |
| RN-06 | Cancelados não aparecem por padrão; o filtro de status os mostra. |
| RN-07 | O estúdio de toda leitura e gravação vem da sessão, nunca do pedido; a profissional do bloqueio tem de ser do mesmo estúdio e ser coluna (E26·3·A). |
| RN-08 | A consulta de um dia traz só o dia e as colunas à vista, com dois tetos: **500 itens** por dia e **200 colunas** que a pessoa pode ver (`plan.md` §3.1 item 9 e §6; ADR 0006 · D3). Passou de um deles, a tela avisa numa linha acima da grade em vez de cortar calado. As duas frases do aviso estão no `DESIGN.md` §7b (a das 200 colunas aprovada com o "sim à ficha", E71). |
| RN-09 | O seletor de hora oferece só horários em passos fixos (15 min, Assumption 1) dentro do dia do estúdio; o servidor recusa hora fora do passo. Não há campo de digitar hora. **Todo dia tem 96 horários** (00:00 a 23:45 de 15 em 15 min, mais 24:00 como fim), cada hora uma vez só na lista e na grade, também nos dias de troca de horário de verão (E74; o "exibir uma única vez" da E71·4·B; sem rótulo "(2ª vez)"). |
| RN-10 | Novo bloqueio: fim = início + 1 h. Se o início passa do fim, o fim vira início + 1 h. O fim nunca passa do fim do dia do estúdio (RN-03): se passaria, para no fim do dia, e a pessoa vê o fim mudado no seletor (depois das 23:45, 23:45 a 24:00; ADR 0006 · D20). O "+ 1 h" é em hora de parede, sem exceção, também nos dias de troca de horário de verão (E74). |
| RN-11 | A grade mostra de 08:00 a 20:00. Item que começa antes ou termina depois alarga a faixa até a hora cheia antes do primeiro ou depois do último; no dia de hoje, a hora atual fora da faixa também a alarga, até a hora cheia anterior ou seguinte. Nenhum item fica fora da tela, e a faixa nunca passa do dia do estúdio (RN-01). Em outro dia, a hora atual não conta. |

## 7. Tabelas
Base da trava (estúdio, membros, papéis, função de checagem) vem do item 3. Cada linha abaixo é **sugestão** do
Analista; quem decide é o Engenheiro de dados no plano, com ADR e revisão de outro papel (E16·1; RG-02 do item 3).

| Tabela (antigo) | Para quê aqui | Sugestão | Motivo |
|---|---|---|---|
| `time_blocks` | bloqueio de horário | **reescrever** | ficam `org_id`, profissional, início, fim, motivo, autor; saem `resource_id`, `location_id`, `repeat_rule` (fora da v1); chave estrangeira com o mesmo estúdio; trava pela função do item 3 (RG-04) |
| `staff_members` | quem aparece como coluna | **descartar** (E26·3·A: usa membros do item 3) | no antigo leva e-mail, telefone, cor fora do `DESIGN.md` e comissão (dinheiro), que não são da Agenda |
| `staff_shifts` | expediente por dia da semana | **adiada** (módulo Equipe) | sem tela de cadastro na v1 |
| `time_block_types` | tipos de bloqueio | **adiada** | tem `is_paid` (dinheiro) e cor própria; fora da v1 |
| `resources` | salas e equipamentos | **adiada** | fora da v1 |
| `agenda_waitlist` | lista de espera | **adiada** | fora da v1 |
| `appointments` e status | o que a grade mostra | **na spec do Agendamento** | a Agenda só lê |

**Ideias do projeto antigo (E44):** lista em
[`agenda-ideias.md`](../../docs/produto/avaliacao-crm-agenda/agenda-ideias.md), com o risco de vício de cada uma. Só
entram com a autorização do dono, item por item (`AGENTS.md` §3 regra 4). Valem: E54·1, ·2, ·3 e ·4 aprovadas e E54·5
trocada (seletor, não digitação), já nos requisitos acima (RF-13, RF-14, RF-15, RF-22, RN-09, RN-10); E54·6, ·7 e ·8
vão para a spec seguinte (E57·B). Cada aprovada é **reescrita** do nosso jeito, com ADR e revisão de outro papel
(E16·1); nada se copia do antigo.

## 8. Requisitos não funcionais
| ID | Requisito | Fonte |
|---|---|---|
| RNF-01 | Toda tabela nova tem `org_id` obrigatório, RLS, índice por `org_id` e período, e teste de isolamento. | `ARCHITECTURE.md` §5 |
| RNF-02 | A tela de um dia faz um número fixo de idas ao banco, que não cresce com o número de itens (teto no plano). | `ARCHITECTURE.md` §5 e §11 |
| RNF-03 | WCAG 2.2 AA: contraste, toque 44/40, foco visível, status nunca só por cor, grade navegável por teclado. | `DESIGN.md` §9 |
| RNF-04 | Nome de cliente, motivo do bloqueio ou dado de saúde nunca em URL, registro de erro ou notificação; a URL só leva a data. | `ARCHITECTURE.md` §7 |
| RNF-05 | Todos os textos da Agenda em português, espanhol e inglês, por arquivo de idioma; data e hora no formato do idioma e no fuso do estúdio. | E3·1; `ARCHITECTURE.md` §11 |

## 9. Critérios de aceite
| ID | Critério | Prova |
|---|---|---|
| CA-01 | RN-01 a RN-06 e RN-08 a RN-11 têm teste em `src/domain`, inclusive os dias de troca de horário de verão com 24 h e 96 horários e nada movido (E74), meia-noite, sobreposição encostada e a faixa 08:00–20:00 alargada por item antes, item depois e hora atual fora dela (só no dia de hoje). | unidade, CI verde |
| CA-02 | O estúdio A não lê, cria, altera nem apaga bloqueio do estúdio B; bloqueio com profissional de outro estúdio é recusado. | isolamento, CI verde |
| CA-03 | Sem login e sem papel no estúdio: nada é lido nem gravado; cada papel lê e grava só o que a §3 permite (ordem de 28/11 e E58·A no lugar da E26·1·B, E26·2·A, E26·3·A), pela chave e pelo alcance, iguais no servidor e no banco (ADR 0020 · D7 e D8). | teste de banco e do servidor, CI verde |
| CA-04 | Pedido que traz estúdio é recusado (`estudio_trocado`, contrato da camada de serviço, spec Entrar RF-15/CA-05), sem ler nem gravar nada. | teste do servidor |
| CA-05 | Em 390 e 1440: `/` abre a Agenda em hoje; troca de dia e Hoje; Equipe N de M com o ícone `users`, só para quem vê mais de uma coluna (a profissional e a dona como única coluna sem esse botão; `DESIGN.md` §6, E70·4·A); vazio da v1 sem "Bloquear horário" (observação da E81; o resto do vazio, a aprovar, E83, §4); filtros e "Limpar filtros"; "+ Adicionar ▾" com as duas opções e nenhum botão com o nome "Novo"; botão do meio da barra do celular só com ícone e nome acessível; grade de 08:00 a 20:00 e alargada (RN-11); linha da hora atual em `--id`; menu do horário vazio por toque e por Enter; criar (só por seletor, nascendo com 1 h, atalho de motivo), alterar, conflito recusado e excluir bloqueio com "Desfazer"; nome de exibição no topo das colunas. | e2e, CI verde |
| CA-06 | Em 390 e 1440: estados carregando, vazio, sem resultado, sem profissional e erro aparecem como na §4 (o vazio da v1 sem botão "Bloquear horário"). O vão da primeira pintura aceito na E81·2·A não é medido no e2e (`plan.md` §12). | e2e |
| CA-07 | Uma só peça preta de ação por tela; nenhuma peça, cor ou nome fora do `DESIGN.md`. | checklist §10 do `DESIGN.md`, Revisor de design |
| CA-08 | Checagem automática de acessibilidade sem falha nas duas larguras e status com nome acessível. | e2e |
| CA-09 | Nenhuma URL, registro ou erro contém nome de cliente ou motivo de bloqueio. | teste e revisão do Engenheiro de segurança |
| CA-10 | Cada tabela da §7 tem ADR com saída, motivo, norma e quem conferiu; migration só para as copiadas ou reescritas. | `docs/adr/` × PR |
| CA-11 | Nada aplicado no banco remoto; banco só local até a "Aprovação do merge". | histórico da CI |
| CA-12 | Revisores sem "Bloqueia", veredito do QA e conferência do dono na prévia. | relatórios no PR |
| CA-13 | Como profissional: a resposta do servidor não traz as colunas das outras (nem como "Ocupado"), e a tela mostra só a coluna dela. | teste do servidor e e2e, CI verde |
| CA-14 | Cada regra do bloqueio no banco (RN-03, RN-04, RN-07, chave e alcance) é testada ao criar **e** ao alterar. | teste de banco, CI verde (E43·A, `regras-do-banco.md` #54) |
| CA-15 | Hora fora do passo, ou digitada, é recusada pelo servidor; a tela não tem campo de digitar hora. | unidade e teste do servidor |
| CA-16 | Nada de RF-16 a RF-20 é construído nesta spec; em 390 e 1440, os outros formatos do "Dia ▾" e a lupa do celular aparecem "em desenvolvimento". | spec × PR; e2e |
| CA-17 | Em 390 e 1440 (E72·1·A, E72·2·A, E71·3·A): horário vazio por teclado (Tab, ↑ e ↓ de 15 em 15 min, Enter, Esc devolve o foco; RF-13); "Bloquear horário" sem hora tocada com Data, Início, Fim e Profissional da RF-23, e Salvar recusado com Profissional vazio; lista do Fim só depois do Início (RF-15); estado "sem profissional" com os controles da RF-24 esmaecidos; Agenda do celular sem "+ Adicionar" no topo (RF-25); pessoa sem nome de exibição com "Sem nome" e o ícone `user` em todos os lugares da RF-21, e nenhum e-mail na tela nem no nome do leitor (RF-21); num dia de troca de horário de verão, a lista com 96 horários e cada hora uma vez só (RN-09, E74). | e2e, CI verde |

## 10. Dependências
- **Item 2** (fundação técnica): app, pnpm, Vitest, Playwright, CI, banco local, Spec Kit.
- **Item 3** (banco): estúdio com fuso, membros, papéis, função de checagem, molde do teste de isolamento (na
  `previas`, PR #7).
- **Item 4** (design system no código): componentes do `DESIGN.md` (na `previas`, PR #7).
- **Spec "Entrar e camada de serviço"** (E36·A do dono, 28/11/2026: "E36a"; juntada na `previas` pelo PR #7): login e
  as 6 portas que toda ação da Agenda usa, com a porta 3 por chave e alcance (ADR 0020).
- **Spec do Agendamento:** tabela e status dos agendamentos, fluxo de marcar e painel. Sem ela, a grade mostra só
  bloqueios e os botões ficam "em desenvolvimento" (RF-08).
- **E22·B:** construção em PR de rascunho; banco só local; nada juntado sem o dono.
- **Ficha T7 (E65·7, Designer):** respondida pelo dono (E70·1·A a E70·4·A) e já gravada no `DESIGN.md`. A ficha não é fonte para construir (`docs/guias/processo-sdd.md`, etapa 6): o comportamento está nesta spec e
  a aparência no `DESIGN.md`.
- **Respostas do dono à E71 e à E72 (28/11/2026, §14):** E72·1·A e E72·2·A nesta spec; E71·3·A ("Sem nome", RF-21),
  E71·4·B (cada hora uma vez só, sem rótulo) e a frase do teto de 200 colunas (RN-08, "sim à ficha") entram no
  `DESIGN.md` §7b pelo Designer antes da construção das telas (CA-07).
- **Resposta do dono à E74 (28/11/2026, §14):** hora de parede fixa, todo dia com 24 h e 96 horários (RN-01, RN-09,
  RN-10). O Arquiteto põe no ADR 0006 como isso se guarda e se compara (decisão técnica, `AGENTS.md` §5).

## 11. Fora de escopo
Os recursos "depois" da §2.1; marcar, remarcar, mudar status e cancelar agendamento (Agendamento); cadastro de
profissional e expediente (Equipe); tela de editar o nome de exibição (Equipe); tela de ajustar perfil, "ver as
outras" e "ver ocupação" (item 6a, E58·A); unidades (`locations`); portal público; banco de produção e publicação.
Formatos de visão em cards, resumo da coluna, dias marcados, grade no horário de funcionamento e busca pela lupa no
celular: spec seguinte "Agenda · visões e horário de funcionamento" (E57·B).

## 12. Dúvidas ao dono (máx. 3)
**Respondidas** (`docs/decisoes/2026-11-27-fundacao.md`, https://claude.ai/code/session_018cV8b8F1poNHjA4eEd3VyN), e
valem também para o Agendamento:
- **E26·1 · O que a profissional vê:** hoje vale a ordem do dono de 28/11 com a E58·A: só a própria coluna, sem
  "Ocupado"; "ver as outras" e "ver ocupação" só com a tela de perfis (item 6a). A E26·1·B não vale mais na Agenda nem
  no Agendamento (E64·A).
- **E26·2 · Quem cria, altera e exclui bloqueios e agendamentos:** "E26·2·A": dona e recepção em todos; a profissional
  só nos próprios.
- **E26·3 · Quem aparece como coluna:** "E26·3·A": quem tem papel profissional, mais a dona; a recepção não.

**Respondida na ficha T7 (E65·7), junto com a E63 (E70·3·A: ícone `users`):**
- **E70·4 · A profissional vê o botão "Equipe N de M"?** "E70·4·A": não vê (RF-03, CA-05). Ela só tem a própria
  coluna (E58·A, RF-10), e um botão sem escolha confunde.

**Respondidas na ficha v4 e na E72 (28/11/2026; fala literal na §14):**
- **E72·1 · Quatro comportamentos do bloqueio e da grade:** "E72·1·A": teclado no horário vazio (RF-13), lista do
  Fim só depois do Início (RF-15), valores de "Bloquear horário" sem hora tocada, com o Profissional vazio e
  obrigatório para dona e recepção (RF-23; depois das 23:45, 23:45 a 24:00, ADR 0006 · D20), e controles esmaecidos
  sem profissional (RF-24).
- **E72·2 · "+ Adicionar" no topo da Agenda do celular:** "E72·2·A": não há (RF-25).
- **E71·3 · Coluna sem nome:** "E71·3·A": "Sem nome", com o ícone `user` na bolinha (RF-21).
- **E71·4 · Hora na lista:** "E71·4·B" com o ajuste "deve exibir uma única vez" (RN-09), sem rótulo "(2ª vez)". O que a
  E71·4 dizia do horário de verão foi substituído pela E74.
- **E74 · Troca de horário de verão:** hora de parede fixa; todo dia com 24 h; nada já marcado muda (RN-01, RN-09,
  RN-10; fala literal na §14).

**Aberta (observação da E81, 29/11/2026; item 5·0 da fila):**
- **E83 · O que o dia vazio mostra na v1, sem o "Bloquear horário"?** O dono pediu que o vazio não induza a bloquear,
  porque o foco da Agenda é o novo agendamento. O bloqueio continua no "+ Adicionar ▾", no botão do meio e no toque no
  horário vazio (RF-08, RF-13). Vale só até o Agendamento existir; depois, o vazio com "Novo agendamento" já aprovado
  (E70·1·A).
  - **E83·A (recomendada):** ícone, "Ainda não há agendamentos neste dia" e "Os agendamentos do dia aparecem aqui.",
    sem botão; o botão "Novo agendamento" com contorno aparece quando o Agendamento existir (E70·1·A). Motivo: o foco é
    o novo agendamento (fala do dono) e não se põe na tela um botão que ainda não funciona; a frase diz o que vai
    aparecer, porque na v1 não há o que fazer no vazio (`DESIGN.md` §6, no estilo de "Cada pessoa da equipe que atende
    aparece aqui como uma coluna."). Voltar atrás: trocar a frase ou pôr o botão depois, sem mexer no banco.
  - **E83·B:** o mesmo, com o botão "Novo agendamento" com contorno, esmaecido e a nota "em desenvolvimento"
    (`DESIGN.md` §8, botões especiais). Mostra o caminho, mas é um botão que não faz nada.
  - **E83·C:** sem mensagem: só a grade vazia. Mais limpo, mas quem abre não sabe se a tela carregou ou se o dia está
    vazio (`DESIGN.md` §8 pede estado vazio em toda tela).
  - **Como vai ao dono:** é pergunta de tela, então vai com imagens de antes (o vazio com "Bloquear horário") e das três
    opções, em 390 e 1440, feitas pelo Designer de produto e conferidas pelo Revisor de design, no molde
    `docs/moldes/pergunta.md` ("Ficha visual"; pergunta visual sem imagem de antes e depois é proibida).

**Pendência para a spec da Equipe (não é dúvida da Agenda):** quando uma pessoa deixar de ser coluna (perder o papel
profissional ou ser desativada) e ainda tiver bloqueios ou agendamentos marcados, eles não podem sumir da Agenda sem
aviso. Na v1 isso não acontece pelo produto: não há tela nem ação do servidor que mude papel ou `ativo` (só o módulo
Equipe, fora de escopo, §11), e durante o desenvolvimento só o dono usa (E42·A). O banco já deixa a dona mudar
`papel` e `ativo` (`supabase/migrations/20261128002045_politicas_base.sql`, política `membros_alterar`), mas nenhum
caminho do app usa isso. A pergunta vai ao dono na spec da Equipe; a Agenda não para.

**Para a spec seguinte (E57·B):** as dúvidas E56·1 (de onde vem o horário de funcionamento) e E56·2 (o que a lupa
acha) voltam lá, com o texto e as recomendações gravados no commit `a0159f6` (§12 daquela versão). O dono disse que
não entendeu "grade só no horário de funcionamento"; o Gerente de projeto explica antes. A E56·3 foi respondida pela
E54·3 (RF-22) e não volta.

## 13. Assumptions (técnicas e de formato, à vista na aprovação)
1. Grade de 08:00 a 20:00 que se alarga por item fora dela e, no dia de hoje, até a hora atual (E59·A, RN-11; ADR 0006
   · D17), com rolagem até a hora atual (ou ao primeiro item do dia); passos de 15 min no seletor de hora (RN-09). A
   grade do horário de funcionamento vem na spec seguinte (E57·B).
2. A escolha do "Equipe N de M" fica guardada no aparelho da pessoa, só com identificadores, sem dado pessoal.
3. Formulário de bloqueio em painel à direita (480 px) no computador e folha de baixo no celular (`DESIGN.md` §8).
4. Ferramenta de acessibilidade automática, teto de itens por dia e teto de idas ao banco: fixados pelo Arquiteto no
   `plan.md` §6 (500 itens por dia; leitura do dia em até 2 idas ao banco) e §7 (`AxeBuilder`, WCAG 2.2 AA).
5. ADRs na numeração de `docs/adr/`; uma migration por tabela.
6. (Saiu: virou a pergunta E70·4 da ficha T7, respondida "E70·4·A", §12. O número fica reservado.)
7. O botão do meio da barra do celular tem nome para o leitor de tela (WCAG 2.2, 4.1.2), embora sem nome à vista
   (E60·2).

## 14. Mudanças
Histórico da spec depois da aprovação (`AGENTS.md` §4, E65·5), em ordem de data e de commit. O corpo acima diz só o que vale hoje. Até a E74, as falas
são de 28/11/2026; links: aprovação e E26 em https://claude.ai/code/session_018cV8b8F1poNHjA4eEd3VyN, as demais em
https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK (`docs/decisoes/2026-11-27-fundacao.md`).

| Data | Código | Fala literal do dono | O que mudou | Commit |
|---|---|---|---|---|
| 28/11/2026 | Aprovação; E26·1·B, E26·2·A, E26·3·A; E42·A; E43·A; E47·1·A | "Aprovo as specs: Entrar e camada de serviço, Trava por estúdio no banco, Design system no código, Agenda, Agendamento, Clientes, Formulários, Catálogo, Checkout, Caixa." · "E26·1·B" · "E26·2·A" · "E26·3·A" · "E42·A (durante o desenvolvimento nao aplicaremos esses perfis, só eu usarei, entao acesso full, [...])" · "E43·A. veja se tem mais regras e coisas.. [...]" · "e471a (recomendo trocar por outro nome e não estúdio ou clínica [...])" | "Approved"; §3 chaves `agenda.ver/.criar/.editar/.remover` e alcance; "empresa"/"business" na tela; RF-03 (E26·3·A), RF-09 a RF-11; RN-07; `staff_members` descartada; CA-03, CA-13, CA-14; branch a partir da `previas` (PR #7) | `4e5b364` |
| 28/11/2026 | E44 | "E44 avalie. Qdo vc for desenvolver o módulo em questão e criar a spec ai vc vê o que complementa/agrega pra já não iniciar com vícios ." | lista de ideias do antigo (E54·1 a E54·8), fora dos requisitos até o "sim" do dono | `4e5b364` |
| 28/11/2026 | — (revisão 5b do Gerente de projeto) | — | pendência para a spec da Equipe (pessoa que deixa de ser coluna); códigos E54 nas ideias | `509b3b7` |
| 28/11/2026 | E54·1, ·2, ·4, ·5, ·6, ·7, ·8; E55·1·A, ·2·A, ·3·A, ·4; ordem da profissional | "E54-1, e54-2, e54-4, e54-5: tem de ser um seletor com horários predefinidos e não para preencher. [...] E55-4: Retirar o novo agendamento fixo e tem de ser um botão +novo com opções de agendamento, bloqueio de horário etc... [...] Nas colunas dos profissionais mostrar o nome de exibição da profissional. E cada profissional só vê o dela e não dos demais. Salvo se tiver no perfil liberar pra ver ou ver ocupação [...] E55-2a, e55-3a" | RF-12 a RF-15 e RF-21; RN-09, RN-10; CA-15; botão de criar com opções; profissional só com a própria coluna (no lugar da E26·1·B); formatos de visão, grade no horário de funcionamento e lupa no celular entraram como ampliação (RF-16 a RF-20) | `217a715` |
| 28/11/2026 | E54·3, E57·B, E58·A | "E54·3: OK / E57: NAO entendi sobre "grade so no horario de funcionamento" / E57-B / E56-3: nao entendi como ficara isso / E58-A / segue os exemplos fresha para ajudar a enriquecer o nosso." | RF-22 (atalhos de motivo, sem "Médico"); RF-16 a RF-20 e E56·1/E56·2 para a spec seguinte; CA-16; sem "Ocupado" nem chave de ocupação | `a0159f6` |
| 28/11/2026 | E59·A, E60·1·A, E60·2, E60·3·A, E60·4, E60·5 | "E59-A, E60-A, E60-2: imagem anexo. sem nome, apenas icone. E60-3A, E60-4: icone deve ser dos bonequinhos, E60-5: pode ser adicionar ao inves de novo. [...]" | grade 08:00–20:00 que se alarga (RN-11); bloqueio só dentro do "+ Adicionar ▾" e no horário vazio; botão do meio só com ícone, na barra de todo o app (a pergunta mostrou "vale para a barra de todo o app", `ficha-visual.md`; o que ele faz nas outras telas é a E70·2, esperando o dono); linha da hora em azul; ícone de pessoas no Equipe; nome "+ Adicionar ▾" | `de894bf` |
| 28/11/2026 | — (auditoria do Gerente de projeto) | — | vazio da v1 com "Bloquear horário"; Agenda do celular sem "+ Adicionar" no topo; ícone do Equipe espera a E63 | `daf9bd2` |
| 28/11/2026 | ADR 0022 (E66) | — | ideias do antigo movidas para `docs/produto/avaliacao-crm-agenda/agenda-ideias.md` | `a7a5a76` |
| 28/11/2026 | E64·A | "E64a, isso entra ajustes de perfil qdo chegar a tela de perfis tbm." | só cita na §3 e na §12 que a regra da profissional vale também no Agendamento; nenhum requisito da Agenda muda | `27d81dd` |
| 28/11/2026 | E65·5, E65·7 | "E65 sim" | spec reescrita limpa: §14 a §19 viram esta tabela, sem mudar requisito; "Aprovação do dono" numa linha só (trava); "Em dia com" no topo; Assumption 6 vira pergunta da ficha T7 (§12), e RF-03 e CA-05 esperam a resposta | `27d81dd` |
| 28/11/2026 | — (revisão do Gerente de projeto, com ressalvas) | — | recomendação na pergunta do botão Equipe (§12); "Em dia com: E65·7"; linha "Aprovações seguintes" apontando para esta tabela; esta tabela em ordem de data e commit | `555af9d` |
| 28/11/2026 | — (achado do Arquiteto) | — | §4 e esta tabela dizem que o botão do meio só com ícone (E60·2) vale para a barra de todo o app, com a E70·2 da ficha T7 em aberto; §12 cita a E70·4 | `982703b` |
| 28/11/2026 | E70·1·A, E70·2·A, E70·3·A, E70·4·A (ficha T7) | "E70-1a, e70-2a, e70-3 a, e70-4a" (https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK) | vazio da Agenda com "Novo agendamento", o nome do menu (§4); em todo o app, o botão do meio cria na agenda e o "+ Adicionar" do topo cria o item da tela (§4); ícone `users` no Equipe, E63 respondida (§4, RF-03, CA-05); a profissional não vê o botão Equipe (RF-03, CA-05, §12) | `c14fabe` |
| 28/11/2026 | — (etapa 5, 1ª rodada, `revisao-5.md`; revisão de segurança D14, ressalva 1) · E72 proposta | — · **Aprovação do dono: pendente (E72)** | **Alinha a regra já aprovada, sem pergunta:** RF-03 e CA-05, o botão Equipe só para quem vê mais de uma coluna (`DESIGN.md` §6, aprovado na E70; I2); §4, a regra do botão do meio e do "+ Adicionar" do topo do celular pelo `DESIGN.md` §5 e §8b (E60·2, E70·2·A; S1), Opções com Exportar e Imprimir "em desenvolvimento" (`DESIGN.md` §7b; S8), uma menção só do ícone `users` e da regra do botão do meio (A1), o vazio da v1 com "Bloquear horário" citando a E70·1·A, a fala que o aprovou (I5), e a ficha fora das fontes (etapa 6, E65·5 e E66); RF-14 com `--id` (`DESIGN.md` §3 e §7b·12, E60·3·A; S2); §10, a ficha T7 já gravada no `DESIGN.md` (S3); Assumption 4 com os valores do `plan.md` §6 e §7 (S4). **Proposta de tela, a aprovar (E72):** RF-13 teclado no horário vazio, RF-15 lista do Fim depois do Início, RF-23 valores iniciais de "Bloquear horário" sem hora tocada, RF-24 controles esmaecidos sem profissional (E72·1; U1); RF-25 e §4, Agenda do celular sem "+ Adicionar" no topo, que estava como "decisão do Designer", sem fala do dono, e na linha `daf9bd2` (E72·2; I5); RF-21, texto neutro para quem não tem nome de exibição, nunca o e-mail, palavras do Designer na E71 (E72·3; U2); CA-17; §10 e §12 | `9e5722a` |
| 28/11/2026 | — (etapa 5, 2ª rodada, `revisao-5.md` L1 e L3) | — · **Aprovação do dono: pendente (E72)** | E72·3 (§12) e §10 citam o rótulo da hora repetida no dia de 25 h (ADR 0006 · D15), com as palavras na E71 do Designer; o commit da linha anterior gravado | `f624ec8` |
| 28/11/2026 | — (etapa 5, 3ª rodada, `revisao-5.md` N1, N2 e L4; 2ª rodada do Revisor de design) | — · **Aprovação do dono: pendente (E72·1, E72·2 e E71·3)** | sai a E72·3: a coluna sem nome é uma pergunta só, a E71·3 da ficha, e a RF-21 diz "texto neutro, igual para todas as pessoas sem nome, nunca o e-mail; as palavras são a E71·3"; a hora repetida no dia de 25 h deixa de "levar rótulo" por certo: rótulo ou não é a E71·4 (§10, §12); RN-08 com o teto de 200 colunas e aviso na tela, frase na E71 (`plan.md` §3.1 item 9; ADR 0006 · D3); "Equipe" sai dos controles esmaecidos no estado sem profissional (RF-24, E72·1(d)), pelo `DESIGN.md` §6 (E70·4·A); CA-17 | `8bfac31` |
| 28/11/2026 | — (etapa 5b do Gerente de projeto, R5 e R7) | — · **Aprovação do dono: pendente (E72·1)** | E72·1(b) sem a duração de 1 h, que já foi aprovada (E54·4, RN-10) e não volta como pergunta; RF-23 e E72·1(b) com o caso de depois das 23:45 (Início 23:45, Fim 24:00, mesma Data; ADR 0006 · D20); SHAs `f624ec8` e `8bfac31` gravados nas duas linhas acima | `920cff6` |
| 28/11/2026 | E71·3·A, E71·4·B (com ajuste), "sim à ficha", E72·1·A, E72·2·A | **Aprovação do dono:** "E71·1·B, E71·2·A, E71·3·A, E71·4·B, sim à ficha, E72·1·A, E72·2·A, E73·1·A, E73·2·A, E73·3·A. E71-4: deve exibir uma única vez e o horário marcado já deve ser considerando o horário de verão." · 28/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 | saem as marcas "(a aprovar, E72)": RF-13, RF-15, RF-23, RF-24 e RF-25 valem (E72·1·A, E72·2·A); RF-21 com "Sem nome" e o ícone `user` (E71·3·A); RN-09 e §10, cada hora uma vez só na lista no dia de 25 h, valendo o horário de verão (E71·4·B com o ajuste; leitura da primeira passagem a confirmar com o dono); RN-08 com a frase do teto de 200 colunas aprovada no "sim à ficha"; CA-17 vale; §12 com as respostas; "Em dia com: E72". E71·1·B e E71·2·A são só de aparência (`DESIGN.md`, Designer) | `bd3cc22` |
| 28/11/2026 | — (portão 7b do Gerente de projeto, ressalvas 4 e 5) | — | RN-09 e RN-10 marcam que o dia de 25 h espera a E74 (leitura da 1ª passagem, Fim de bloqueio entre 01:00 e 01:45, grade); SHA `bd3cc22` gravado na linha das respostas E71 e E72 | `61d76ca` |
| 28/11/2026 | E74 | **Aprovação do dono:** "E74: cada tá errado sua análise. Se agendou as 01:00, vai continuar as 01:00. Nosso calendário não regride de horário de verão e é fixo. Se o usuário marcou antes do horário de verão pra uma data após começo do horário de verão vai continuar no mesmo tempo, não terá alteração. E75a" · 28/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 | mudança de tela e de dado: RN-01 com a hora de parede fixa e todo dia com 24 h (sem dia de 23 h nem de 25 h; nada marcado muda com o horário de verão; o fuso só para hoje e agora); RN-09 com 96 horários, cada hora uma vez na lista e na grade; RN-10 com o "+ 1 h" em hora de parede, sem exceção; saem a "leitura da 1ª passagem" e as esperas da E74; CA-01, §10 e §12; "Em dia com: E74". O "E75a" da mesma fala é da spec da regra de conversa grande | `98de424` |
| 29/11/2026 | E81·2·A; observação da E81; E83 proposta | Exceção: "E81·1·A, E81·2·A, E81·3·A" · vazio: "Observação: Na tela da agenda notei que no corpo qdo nada agendado fica induzindo a bloquear horário mas a agenda o foco é novo agendamento que vais desenvolver então não vejo motivos pra esse insentivo de bloqueio. Não precisa disso. Só um ajuste. E continue." · 29/11/2026 · https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68 · **Aprovação do dono: pendente (E83)** para a parte do vazio | item 5·0 da fila: §4 "Estados", carregando com a exceção da E81·2·A (vão de até 0,54 s na primeira pintura, sem o carregando entre 0,3 e 0,54 s; correção na seção sem ordem de `docs/BACKLOG.md`); vazio da v1 sem "Bloquear horário" nem "Bloqueie um horário quando alguém não puder atender.", com a E83·A escrita e marcada "(a aprovar, E83)"; CA-05 e CA-06; §12 com a pergunta E83 (vai ao dono com imagens de antes e das três opções em 390 e 1440, pelo molde, revisão 5b P3); branch `fix/agenda-vazio-sem-bloquear` e item 5·0 no topo (revisão 5b P5); "Em dia com: E81". RF-08, RF-13, RF-23 e as regras do bloqueio não mudam | `305f539` |
