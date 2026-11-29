<!-- CHANGELOG.md: o que entrou em cada versão. Conteúdo a escrever, com aprovação do dono. -->
# Versões

## Ainda não lançado

### Em revisão (branch `chore/processo-modelo-de-trabalho`) · modelo de trabalho
Spec [`specs/20261129-110000-processo-modelo-de-trabalho/`](https://github.com/alexandrergomes1/crm-citas/tree/chore/processo-modelo-de-trabalho/specs/20261129-110000-processo-modelo-de-trabalho)
aprovada pelo dono (E77·A, E79, E80); o merge ainda espera a autorização dele. Só muda texto e regra; nada de tela,
código ou banco.
- O trabalho anda por sprint, com 4 momentos do dono: aprovar meta, entregas e fatias; aprovar a spec e as telas em
  imagem; ver as telas prontas; autorizar o merge de cada fatia.
- Um Painel do dono por sprint é a única coisa que o dono precisa ler; opções e respostas continuam gravadas no
  repositório.
- Uma conversa por sprint: fecha quando o PR da última fatia é juntado ou no primeiro resumo automático.
- Antes do código, os revisores leem juntos o plano e a lista de peças; os PRs vão em fatias de até 10 tarefas; cada
  revisor grava o próprio relatório, e o Documentador atualiza fila e estado numa passada só por fatia.

### Juntado (PR #10, E81·1·A, commit `a2c723a`) · item 5 da fila, Agenda (primeira versão)
Spec [`specs/20261128-020000-agenda/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs/20261128-020000-agenda)
aprovada pelo dono (E54 a E60, E70 a E72, E74, "sim à ficha"); revisões sem bloqueio, QA Aprovado com ressalvas;
merge autorizado pela E81·1·A (commit pedido `d6f60cb`) e juntado na `previas` por squash no commit `a2c723a`. Banco
só local. O vão de até 0,54 s na primeira pintura foi aceito nesta versão (E81·2·A); o ajuste do dia vazio sem
"Bloquear horário" é o item 5·0 da fila.
- A Agenda do dia abre no lugar da tela inicial: uma coluna por pessoa da equipe, a linha do agora e a grade das
  08:00 às 20:00, que se alarga quando há item fora dela.
- Bloquear horário: criar, alterar e excluir um bloqueio no mesmo dia, de 15 em 15 minutos, com atalhos de motivo
  (Almoço, Folga, Reunião, Curso, Pessoal) e sem sobrepor outro bloqueio.
- Hora fixa do relógio do estúdio: o que foi marcado às 01:00 fica às 01:00, também na troca do horário de verão;
  todo dia tem 96 horários (E74).
- A profissional vê e grava só na própria coluna; a recepção e a dona veem a equipe e escolhem quem aparece no
  botão Equipe, que some para quem vê uma coluna só.
- Botão do meio só com o ícone, em todo o app, e "+ Adicionar" com Novo agendamento (em desenvolvimento) e Bloquear
  horário; filtros, estados de carregando, vazio e erro, em português, espanhol e inglês.

### Juntado (PR #9, E76, commit `c8fe9e3`) · regra de conversa grande
Spec [`specs/20261128-213456-processo-conversa-grande/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs/20261128-213456-processo-conversa-grande)
aprovada pelo dono (E73); merge autorizado pela E76 ("E76 juntar", commit aprovado `c854855`) e juntado na `previas`
por squash no commit `c8fe9e3`. Só muda texto e regra; nada de tela, código ou banco.
- Quando a conversa fica grande, o Gerente de projeto avisa e propõe conversa nova; antes, a conversa é revista e o
  fechamento é conferido por outro papel.
- O prompt da conversa nova vai num bloco de copiar, com a branch de início na primeira linha, e fica gravado em
  `docs/STATUS.md`.

### Juntado (PR #8, E69·A, commit `bb0d07a`) · item 4b da fila, revisão do processo
Spec [`specs/20261128-180247-processo-revisao/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs/20261128-180247-processo-revisao)
aprovada pelo dono (E66); merge autorizado pela E69·A ("E69 juntar") e juntado na `previas` por squash no commit
`bb0d07a`. Só muda texto e regra; nada de tela, código ou banco.
- Toda mensagem ao dono começa com o bloco "▶ PRECISA DE VOCÊ" e diz o que é e o que muda antes das opções, com
  link clicável em todo arquivo para ler.
- Sete das oito travas aprovadas (E65) nas regras e nos papéis: revisão de design item por item, ficha que não cria
  regra, resposta do dono gravada no mesmo turno, portão antes de construir, spec reescrita limpa, um agente por
  arquivo, e o Analista confere a palavra do dono no `DESIGN.md` antes de gravar (T8). A que fica de fora (T7, ficha
  de tela da Agenda) é uma parada própria quando a Agenda voltar.
- Toda ideia para o futuro fica registrada na fila, numa seção sem ordem; a ordem continua do dono.
- Regra do que fica em cada pasta (`docs/guias/pastas.md`); auditorias e revisões de conversa em `docs/auditorias/`.
- O que as 4 conversas anteriores deixaram sem registro foi levado ao arquivo certo (fila, estado, decisões,
  segurança, planta e produto).

### Juntado (PR #7, E49·A, commit `2dad348`) · item 4a da fila, Entrar e camada de serviço
Spec [`specs/20261128-030000-entrar-servico/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs/20261128-030000-entrar-servico)
aprovada pelo dono; merge autorizado pela E49·A ("E49a juntar") e juntado na `previas` no commit `2dad348`.
Os itens 3 (ligar o banco, PR #5) e 4 (design system no código, PR #6) entraram dentro dele.
- Telas Entrar, Escolher empresa e Sua conta, em português, espanhol e inglês; tela inicial só com a barra do topo.
- Sessão e camada única de serviço: as portas por onde o app fala com o banco, com a matriz de permissões
  (ADR 0020) e registro de auditoria.
- Proteção do Entrar: limite de tentativas e recusa de pedido forjado vindo de outro site.
- Banco local: migrations novas com testes de isolamento por estúdio; nada aplicado em banco remoto.
- Testes de integração e de telas (390 e 1440 px) rodando contra o banco local por `scripts/banco-local.mjs`.

### Juntado dentro do PR #7 (PR #5 segue aberto sem uso) · item 3 da fila, ligar o banco
Spec `specs/20261128-010000-banco-ligacao/`; entrou na `previas` dentro do PR #7 (commit `2dad348`). A "Aprovação do
merge" dos itens 3 e 4 está gravada nas specs (na `previas` pelo squash do PR #8, `bb0d07a`).
- Fase A: migrations de estúdios, membros, trava por estúdio e políticas base (ADR 0005), com 77 testes de banco.
- Nada aplicado em banco remoto. Fase B (aplicar no banco de desenvolvimento pela CI): E24·1·A e E24·2·A já
  respondidas; não faz parte deste merge.

### Juntado (PR #4, E37·A) · item 2 da fila, fundação técnica
Spec `specs/20261128-005000-fundacao-tecnica/` aprovada pelo dono com o R15 (E37·A, que também deu a ordem de merge #4, #2, #3); juntado na `previas`.
- App vazio (TanStack Start) com as quatro camadas, lint de camadas, Vitest e Playwright (390 e 1440 px).
- Banco local do Supabase com migration vazia e teste pgTAP; nada liga a banco remoto.
- CI no GitHub Actions (`verificar`, `telas`, `banco`, `segredos`, `travas`), gitleaks e Dependabot.
- Travas do projeto antigo (ADR 0003): gancho de envio em `.githooks/`; as do Claude Code só propostas, não ligadas.
- Comandos no `AGENTS.md` §1 e no `docs/guias/processo-sdd.md` §5 (R15), aprovados na E37·A.
