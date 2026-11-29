# Auditoria do que está aberto · 29/11/2026

> Escrita por: Gerente de projeto (Scrum Guide e Kanban), só leitura, na `fix/agenda-vazio-sem-bloquear` no commit
> `4b2132c`, conversa `session_018cV8b7dZ8LuQJTZX4sMo68`. Gravada palavra por palavra pelo Documentador (Diátaxis),
> porque o Gerente só lê. Os números de linha citados abaixo são os daquele commit. Quem aplica cada item é o papel do
> destino; o que o Documentador aplicou está nos commits desta branch que citam este arquivo.

---

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

# Auditoria do que está aberto (só leitura, commit 4b2132c)

Li `/home/user/crm-citas`, que está no mesmo commit, porque esta sessão não tem linha de comando. Não editei nada. Quem grava esta lista nos arquivos é o Documentador.

Legenda do destino:
- **PR-proc**: entra no PR de processo.
- **S0 (n)**: entra no Sprint 0, parte n do item 5a.
- **Papel**: um papel decide (diz qual).
- **Dono Qn**: vai ao dono, na pergunta n do fim.
- **5·0**: trabalho de um papel dentro do item 5·0, que já está na fila e é o primeiro livre.

## (a) Decisões do dono gravadas e ainda não feitas

| # | Decisão | O que falta | Destino |
|---|---|---|---|
| a1 | E77·A, E79·1·A a ·3·A, E80·1·A e ·2·A | Escrever as regras no `AGENTS.md`, no molde e nos agentes. Hoje estão só em decisões | PR-proc (o Analista escreve a spec) |
| a2 | E80·3·A (Sprint 0) | O item 5a inteiro | S0 |
| a3 | Observação da E81 (dia vazio sem "Bloquear horário"), E81·2·A (exceção na spec) e E81·3·A (`DESIGN.md` §8) | Spec da Agenda e `DESIGN.md` | 5·0 (Analista e Designer) |
| a4 | E81·2·A, parte "correção": o servidor desenha a moldura | Decidida, mas sem lugar na fila | Dono Q1 (recomendo S0 (3)) |
| a5 | **E38·A1** (travas do Claude em `.claude/`), mais a E65·6 (negar `git stash` e `git reset --hard`) e a trava "revisor só lê" | É a decisão mais antiga sem fazer. Era para "depois do merge do Entrar", e o Entrar já entrou (PR #7) faz três PRs. O item 2 da fila diz "feito, menos…" sem dizer quando | Dono Q1 (precisa do dono presente para dar a permissão, E38·A) |
| a6 | E47·1 ("estúdio" sai do que se vê na tela) | O endereço `/escolher-estudio` ainda aparece com "estudio" (dívida d) | S0 (1), Q1 |
| a7 | Respostas E27, E28, E29·1 (PIN), E29·3 (troca), E30, E31·1, E31·2, E32·1, E40·B, E45·A, E46·A e E64·A, mais a linha "Aprovação do dono" das 6 specs de módulo | Nada aplicado. As specs nas branches `feat/agendamento`, `feat/clientes`, `feat/formularios` etc. ainda dizem "(pendente)" | S0 (1), Analista. O mapa das peças precisa delas em dia |
| a8 | E44 e E43·A (ideias do antigo por módulo) | Entram quando cada spec é trabalhada | S0 (1), Analista |
| a9 | E23·2·A (prévia na Cloudflare) | Não feita | S0 (2) |
| a10 | E24·2·A, fase B (a CI limpa e aplica o banco de desenvolvimento) | Não feita. A spec do banco diz que pede pedido e autorização próprios | Dono, na hora, dentro do S0 (2). Não é pergunta agora |
| a11 | E74, direção técnica no ADR 0006 | O ADR foi reescrito, mas o cabeçalho ainda diz "revisão pendente do Revisor de código e do Engenheiro de dados" para D2, D3, D15, D17, D19 e D20 | Papel: Arquiteto confere e atualiza (PR-proc, faxina) |
| a12 | E14·3 (gitleaks e Dependabot) | Funcionam desde o PR #4, mas o `SECURITY.md` §7 ainda tem a caixa desmarcada. "Ver limites" sem registro | Papel: Engenheiro de segurança (PR-proc, faxina) |
| a13 | E14·1 (e-mail de segurança) | Espera haver domínio | Fica no `SECURITY.md` §7, sem ação |
| a14 | E66·2, E66·3, E68·A | Têm gatilho escrito (fim do projeto, ou antes do 1º estúdio real) | Ficam na seção sem ordem |

## (b) Pendências que esperam o dono

| # | Pendência | Pergunta que falta | Destino |
|---|---|---|---|
| b1 | Antiga 1: ordem das 2 propostas | Uma (custo medido) entra ou não no PR de processo? A outra (autonomia do Designer) já está feita no `designer-produto.md` pelo 4b (RF-15) | Dono Q1 |
| b2 | Antiga 2: D2 (PRs do Dependabot e a `main`) | Nunca foi feita. Fechar ou aproveitar os PRs do Dependabot? A `main` fica parada até a 1ª publicação? | Dono Q2 |
| b3 | Antiga 3: PRs #5 e #6, abertos sem uso | Fechar sem juntar? | Dono Q2 |
| b4 | Agenda vazia: o bloco do estado vazio cobre das 09:00 às 13:00 e engole o toque (linha 64 da seção sem ordem) | O toque passa pelo bloco e abre o menu do horário? | Dono Q3 (fecha junto com o 5·0) |
| b5 | Ordem dentro do Sprint 0 (ressalva 1 da minha revisão anterior, nunca levada) | Em que ordem vão PR de processo, travas do Claude, dívidas do Entrar e moldura? | Dono Q1 |
| b6 | `SECURITY.md` §7, itens 1 (prazo para responder a quem avisa de uma falha) e 7 (encarregado de dados, DPO) | Marcados "a decidir com o dono", mas **não estão na fila nem em "Esperando o dono"** | O Documentador põe na seção sem ordem, junto de "Termos de uso". O gatilho é antes do 1º estúdio real. Não vai agora |
| b7 | Pessoa em dois estúdios marcada no mesmo horário | Pergunta de acesso | Fica para a spec do Agendamento |
| b8 | Fase B do banco (a10) e custo da prévia (E23·3·A) | Pedido de aplicação | Dono, na hora, no S0 (2) |

## (c) Seção sem ordem da fila (34 linhas), linha por linha

**Já feitas ou já decididas: saem da seção** (o Documentador tira)

| Linha | Proposta | Por quê | Destino |
|---|---|---|---|
| 47 | Prévia na Cloudflare | Decidida (E23·2·A e E80·3·A) | S0 (2) |
| 55 | Travas do Claude | Repete o item 2 | Sai (Q1) |
| 61 | Autonomia do Designer | Já está em `.claude/agents/designer-produto.md` | Sai |
| 62 | Acertar o CHANGELOG do 4b | Já feito | Sai |
| 63 | `documentador.md` cita a troca de conversa | Já cita (linha 11) | Sai |
| 65, 66, 67 | Plano da conversa, formato e modelo de trabalho | Respondidas (E77·A, E79, E80) | PR-proc |
| 73 | Moldura no servidor | Decidida (E81·2·A) | Q1 (recomendo S0 (3)) |

**Decisão técnica: um papel decide e põe na fila**

| Linha | Proposta | Papel | Destino |
|---|---|---|---|
| 46 | R-A (`cf-connecting-ip`) | Engenheiro de segurança e Engenheiro de software | S0 (2), antes da prévia |
| 53 | Dívidas do Entrar: (a) cópias de peças, (e) R-A e (f) relatório do Playwright são técnicas; (d) já está decidida pela E47·1; (b) e (c) o Designer decide dentro do `DESIGN.md` | Vários | S0 (1) e S0 (3), confirmado na Q1 |
| 54 | D24, tirar as cópias de peças | Arquiteto | S0 (1) |
| 59 | Espaço e cotas por estúdio | Arquiteto (ADR) | S0 (2) |
| 68 | Trocar `networkidle` | Arquiteto | S0 (3) |
| 69 | Medir a 1ª pintura num e2e de produção | Arquiteto e QA | S0 (3) |
| 70 | RN-04 no banco, no Agendamento | Analista e Engenheiro de dados | S0 (1), spec do Agendamento |
| 71 | Revisão da tradução es/en | Outro papel (texto) | S0 (3) |
| 72 | Teste da recepção numa agenda de uma coluna só | QA | S0 (3). A nota "o dono decide" está errada: a regra já foi aprovada (`DESIGN.md` §6, E70) |

**Precisam do dono, mas não agora: ficam, com o gatilho**

| Linha | Proposta | Gatilho |
|---|---|---|
| 40, 41 | IP por 6 meses; estudo de retenção | Antes do 1º estúdio real |
| 44 | Convite de equipe | Antes de abrir a empresas reais |
| 45 | Termos de uso (mais b6) | Antes do 1º estúdio real |
| 48 | Dupla verificação e link mágico | Em produção |
| 49, 50 | Cadastro sozinho; recuperação paga | Dinheiro, quando chegar a vez |
| 51 | Captcha | Antes da produção |
| 52 | Dois estúdios | Spec do Agendamento |
| 56, 57, 58 | Nome do produto, avisos, botão preto | Ideias, sem data |
| 42, 43 | Página de status; faxina do canvas | Fim do projeto |

**Precisam do dono agora**
- **Linha 60** (custo medido antes das opções): Q1, entra no PR-proc.
- **Linha 64** (toque no bloco do vazio): Q3.

## (d) Arquivos de controle velhos ou que se contradizem

| # | Arquivo | Problema | Destino |
|---|---|---|---|
| d1 | `CHANGELOG.md` linhas 6 a 9 | A Agenda ainda está "Em revisão (PR #10, `feat/agenda`)… o merge ainda espera", mas já foi juntada (`a2c723a`) | Documentador, no PR do 5·0 |
| d2 | `CHANGELOG.md` linha 58 e fila, itens 3 e 4 | Citam `5cf0e08` "na `feat/agenda`" | PR-proc (faxina) |
| d3 | `docs/STATUS.md` linhas 32, 36, 39, 44, 53, 63, 73, 95, 100, 101 e 120 | Links para a `feat/agenda` (ressalva 3 da minha revisão, não aplicada) | PR-proc (faxina) |
| d4 | `docs/STATUS.md` linhas 45 a 51 | Diz "spec, plano, tarefas, ADR 0006 e `DESIGN.md` (marca 'a confirmar, E74') ainda por ajustar". Spec, tarefas e `DESIGN.md` já estão em E74 e a marca não existe mais | PR-proc (faxina) |
| d5 | `docs/STATUS.md` linhas 97 e 98 | "Planos da Agenda e do Agendamento voltam à 5b": a Agenda já entrou; vale só para o Agendamento | PR-proc (faxina) |
| d6 | `docs/STATUS.md` linhas 99 e 100 | A E57·B "vem logo depois", mas pela fila (linha 9) as visões vêm depois do Sprint 0 | PR-proc (faxina) |
| d7 | `docs/STATUS.md` linhas 125 e 213, fila item 2 | A E38·A1 aparece como "sem esperar o dono" e "depois do merge do Entrar", sem data e sem fazer | Q1 |
| d8 | Prompt de `docs/STATUS.md` | Diz "Pendente: nada", mas há 3 abertas e esta lista (ressalva 2 da minha revisão, não aplicada) | Documentador, antes da próxima troca |
| d9 | `specs/20261128-020000-agenda/plan.md` linha 3 | "Em dia com: E72", enquanto spec, tarefas, ficha e `DESIGN.md` dizem E74. Depois do 5·0, todos vão a E81 | 5·0 (Arquiteto) |
| d10 | Spec da Agenda | "Em dia com: E74", mas a E81 já foi respondida | 5·0 (Analista) |
| d11 | 6 specs de módulo nas branches | "Aprovação do dono: (pendente)", mas o dono aprovou (decisões, linha "Aprovação das specs"). O `docs/STATUS.md` diz "aprovadas" | S0 (1), Analista |
| d12 | ADRs 0002, 0003, 0004, 0005, 0018 e 0019 | "Status: Proposto, revisão pendente", com as specs aprovadas e juntadas | Papel: Arquiteto (PR-proc, faxina) |
| d13 | `SECURITY.md` §7 | Caixas desmarcadas que já estão feitas (gitleaks e Dependabot) | Engenheiro de segurança (PR-proc) |
| d14 | Fila, item 5 | Nota sobre o material Fresha ("freshamobile") "ainda sem dono de passo" | 5·0 (Analista; mexe na mesma spec) |
| d15 | Decisões, linhas 137, 167, 168, 172 a 187 | Links para branches já juntadas | Ficam como estão: o arquivo só cresce, nada se reescreve. Documentador anota uma nota só |

## (e) PRs abertos e branches soltas

| # | O quê | Destino |
|---|---|---|
| e1 | PRs #5 e #6, abertos sem uso | Dono Q2 |
| e2 | PRs do Dependabot (números não vistos) | Dono Q2 |
| e3 | `main` atrás da `previas` | Dono Q2 |
| e4 | Branches já juntadas que podem ainda existir: `feat/agenda` (#10), `chore/processo-conversa-grande` (#9), `chore/processo-revisao` (#8), `feat/entrar-servico` (#7), `feat/banco-ligacao` e `feat/design-system-codigo` (#5 e #6), `chore/fundacao-tecnica` (#4), `docs/produto-modulos` (#2), `docs/ordem-e21` (#3), `claude/affectionate-albattani-bgzhey` | Dono Q2 (o Engenheiro de DevOps confere com `git ls-remote`) |
| e5 | `feat/agendamento`, `feat/clientes`, `feat/formularios` (e as de Catálogo, Checkout e Caixa, se existirem) | Ficam: são a fonte do S0 (1) |
| e6 | `fix/agenda-vazio-sem-bloquear` | Branch de trabalho do 5·0, ainda sem PR |

## Mensagem ao dono (uma parada só, no molde)

**▶ PRECISA DE VOCÊ**

**E82·1 · Ordem do que vem depois do ajuste da Agenda (5·0).** Hoje há coisas decididas e sem data: as travas do Claude, as dívidas do Entrar e a moldura da Agenda.
- **A (recomendada):**
  1. PR de processo: as regras E77, E79 e E80, mais "custo medido antes das opções", e a faxina dos arquivos de controle.
  2. PR das travas do Claude (E38·A1), com você presente para dar a permissão.
  3. Sprint 0: (1) specs dos 6 módulos em dia, mapa das peças e dívidas do Entrar; (2) correção R-A e prévia; (3) ajustes de teste e a moldura da E81·2.
  4. O resto da lista de propostas fica com o gatilho escrito.
- **B:** igual à A, mas as travas e as dívidas ficam na lista de propostas.
- **C:** você dá a ordem no Painel.
- Como voltar atrás: a ordem da fila muda com uma resposta sua.

**E82·2 · Limpeza no GitHub.**
- **A (recomendada):** o Engenheiro de DevOps fecha os PRs #5 e #6 sem juntar, porque o conteúdo já está na `previas`. Apaga as branches já juntadas. Revê os PRs do Dependabot: fecha os inúteis e põe os úteis no Sprint 0 parte 3, com CI. A `main` fica parada até o 1º pedido de publicação.
- **B:** só fecha os PRs #5 e #6.
- **C:** nada agora.
- Como voltar atrás: PR fechado se reabre; branch apagada volta pelo botão "Restore branch" do PR.

**E82·3 · Agenda vazia.** Sem o "Bloquear horário", o bloco do vazio ainda cobre das 09:00 às 13:00 e o toque ali não abre o menu do horário.
- **A (recomendada):** o toque passa pelo bloco, menos no botão e no texto.
- **B:** fica como está.
- Entra no ajuste 5·0.

**Só para informar:** a fase B do banco e a prévia pedem a sua autorização na hora, dentro do Sprint 0. O prazo de resposta a quem avisa de uma falha e o encarregado de dados vão para a lista, para antes do 1º estúdio real.

## Sinal de conversa grande (AGENTS.md §7)

Está ligado: os PRs #9 e #10 foram juntados nesta conversa (`session_018cV8b7dZ8LuQJTZX4sMo68`). Recomendo terminar este passo, pôr esta lista nos arquivos (Documentador), corrigir o "Pendente: nada" do prompt (d8) e propor conversa nova pelo molde "Troca de conversa". O PR de processo começa já na conversa nova. Não troquei nada sozinho.

Arquivos principais:
- `/home/user/crm-citas/docs/STATUS.md`
- `/home/user/crm-citas/docs/BACKLOG.md`
- `/home/user/crm-citas/docs/decisoes/2026-11-27-fundacao.md`
- `/home/user/crm-citas/CHANGELOG.md`
- `/home/user/crm-citas/SECURITY.md`
- `/home/user/crm-citas/specs/20261128-020000-agenda/spec.md`
- `/home/user/crm-citas/specs/20261128-020000-agenda/plan.md`
- `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md`
- `/home/user/crm-citas/docs/auditorias/conversas/2026-11-29-sessao-7dZ.md`

## Não verificado
- Não rodei `git show` nem `git ls-remote`: li a pasta de trabalho, que dizem estar no `4b2132c`.
- Que branches e PRs existem de fato no GitHub, e os números dos PRs do Dependabot.
- O conteúdo das specs nas branches dos módulos. Usei o que dizem as auditorias 8F1 e 958.
- Se a 4ª rodada do Revisor de código já conferiu as mudanças da E74 no ADR 0006 (`revisao-codigo.md` cita a E74 na linha 367; o cabeçalho do ADR diz "pendente").
- A CI do `a2c723a`.
- Se a E43·A (segunda leitura do banco antigo e sugestões de outras partes) e a E12·3 (refazer as 4 imagens) foram cumpridas.
- O Painel do dono.
- Mensagens do dono fora dos arquivos.
