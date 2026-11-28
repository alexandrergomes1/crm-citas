# Estado do projeto

> Aprovado pelo dono em 27/11/2026 (E18). Escrito por: Documentador · Revisado por: Gerente de projeto

## Onde estamos (28/11, conversa nova `session_018cV8b7dZ8LuQJTZX4sMo68`; a anterior foi fechada pelo dono depois das 21:14)
- **E70 respondida** (28/11): ficha visual T7 da Agenda com E70·1·A, E70·2·A, E70·3·A (ícone `users` no botão
  Equipe, exceção decidida pelo dono; responde à E63) e E70·4·A. Falas em
  [`docs/decisoes/`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/decisoes/2026-11-27-fundacao.md).
- **Pacote da madrugada 28→29/11: parado** (ordem do dono, 21:14, "Pare."): o dono mandou seguir ("ok, siga com
  o pacote") e logo mandou parar para trocar de conversa. Não houve construção da Agenda nem trabalho no
  Agendamento. Nada a relatar de manhã.
- **Portão 7b da Agenda: a–d feitos; esperando o dono (e)** (lista a–f: leitura do Documentador; o Gerente de
  projeto confirma no passo f). (a) etapa 5 **passou na 3ª rodada** (`2850aa3`,
  [`revisao-5.md`](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-5.md));
  (b) etapa 5b **Libera com ressalvas, corrigidas** (`revisao-5b.md`; R1/R3 `cf6ce8a`, R4/R6 `c05580e`, R5/R7
  `920cff6`); (c) ADRs 0006 e 0021 **liberados na 2ª rodada** por código, segurança, dados e risco (os 3 Bloqueia da
  1ª rodada saíram; status passa a "Aceito" depois do "sim", pelo Arquiteto); (d) ficha v4 inteira **Libera com
  ressalvas, corrigidas** (2ª rodada, `revisao-design.md`); (e) **esperando o dono:** E71·1 a E71·4 e o "sim" à
  ficha v4, mais as dúvidas E72·1 e E72·2 da spec; (f) novo portão 7b depois. Até lá, não se constrói
  ([fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md), item 5).
- **Regra nova pedida (28/11, 21:14):** conversa grande → o Gerente avisa e propõe conversa nova, com revisão do que
  foi gravado e prompt pronto. A aplicar por PR de processo: spec em rascunho na branch
  `chore/processo-conversa-grande` (E73), liberada pelo Gerente de projeto na 2ª rodada (`ae1db50`). Revisão da conversa anterior, com a revisão de texto do Gerente de projeto:
  [parte 2](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/auditorias/conversas/2026-11-28-sessao-958-parte2.md).
- **Na `previas`:** PRs #1 a #4, o **PR #8 (revisão do processo, item 4b), juntado** no commit `bb0d07a` (squash;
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
  (E70); (4) spec reescrita limpa, commits `27d81dd` a `c14fabe`. **Portão 7b não passou**: faltam os passos a–f
  (ponto acima).
  [Spec](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/spec.md) com
  "Status: Approved", Em dia com E70; histórico na §14 "Mudanças". Sem código ainda.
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
0. **E71 · "Sim" à ficha v4 da Agenda:** E71·1 a E71·4 e o texto do aviso de 200 colunas, já revistos pelo Revisor
   de design (2ª rodada) e pelo Gerente (5b).
1. **E72 · mudanças de tela na spec da Agenda:** E72·1 e E72·2 (a E72·3 saiu; a coluna sem nome é a E71·3).
2. **E73 · spec da regra de conversa grande** (PR de processo), branch `chore/processo-conversa-grande`, `ae1db50`,
   liberada pelo Gerente de projeto (2ª rodada).
3. **Ordem da fila:** quando entram as 3 propostas novas de 28/11 (regra de conversa grande, custo medido antes das
   opções, autonomia do Designer), [fila](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/docs/BACKLOG.md), seção sem ordem.
4. **D2:** pedido ainda não feito ao dono sobre o que fazer com os PRs abertos do Dependabot e com a `main`
   (vem do estado de 27/11, sem linha nas decisões; irá com os cliques exatos).
5. Fechar ou não os PRs #5 e #6 (abertos sem uso). (`chore/base-fundacao`: já apagada.)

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

## Falta na base
- E-mail de segurança quando houver domínio (E14·1); travas do Claude Code em `.claude/` (E38·A1, depois do merge do Entrar).

## Como continuar numa conversa nova

**Onde estão as coisas**
- Repositório `alexandrergomes1/crm-citas`; trabalho em curso na branch `feat/agenda` (Agenda, item 5), pelos
  passos do item 5 da fila (o item 4b já está na `previas`, E69·A).
- Respostas do dono: `docs/decisoes/2026-11-27-fundacao.md`.
- Projeto antigo (`crm-agenda`): **só se lê com autorização do dono, item por item** (`AGENTS.md` §3 regra 4).

**Branch de início: `feat/agenda`**

Regra (ordens do dono de 28/11): toda troca de conversa registra aqui o prompt e a branch de início; o prompt vai
sempre num bloco de copiar, com a branch na primeira linha.

**Prompt pronto para o dono colar**

```text
Branch de início: feat/agenda
Repositório: alexandrergomes1/crm-citas

Leia antes de tudo: AGENTS.md, docs/STATUS.md, docs/decisoes/2026-11-27-fundacao.md e docs/BACKLOG.md.
Use os papéis de .claude/agents e as skills de .claude/skills em tudo; cada entrega diz qual papel fala e qual norma seguiu.

Valem as regras do item 4b (revisão do processo, já na previas):
- molde docs/moldes/pergunta.md, com o bloco "▶ PRECISA DE VOCÊ" logo depois do título;
- toda resposta minha e toda proposta futura gravadas no arquivo certo, no mesmo turno;
- travas E65;
- cada agente na sua própria pasta de trabalho (ADR 0023), com commit só dos seus arquivos.

Próximo passo: o portão 7b da Agenda (item 5 da fila):
a) etapa 5 pelo Analista de requisitos;
b) etapa 5b pelo Gerente de projeto;
c) revisão dos ADRs 0006 e 0021;
d) revisão da ficha v4 inteira pelo Revisor de design, incluindo o canto 10 do horário vazio nas imagens;
e) meu "sim" à ficha v4;
f) novo portão.
Depois, a construção da Agenda, com revisões e QA, até o pedido de merge.

O que é meu vai numa mensagem só, no molde.
Nada se copia do projeto antigo sem a minha autorização item por item.
Nada se junta, nada se publica, banco só local.
```
