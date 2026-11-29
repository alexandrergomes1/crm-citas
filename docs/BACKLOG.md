# Fila de tarefas

> Aprovado pelo dono em 27/11/2026 (E18). Escrito por: Documentador · Revisado por: Gerente de projeto

**Como usar:** o primeiro item livre é o que se faz (`AGENTS.md` §5). Só o Documentador muda este arquivo.
Cada item entra por spec própria (`docs/guias/processo-sdd.md`).

**Ordem aprovada pelo dono (E18 e E21·1).** A ordem dos itens 6 a 10 vem da E21·1, que substitui a da E4·3 e a da E18; a API pública entra por último, depois do marketplace, e só quando precisar (E21·1, E4·1). O item 4a entra logo
antes do núcleo (E36·A); o item 4b (revisão do processo) entrou antes da Agenda, por ordem do dono de 28/11 (feito, E69·A); a spec "Agenda · visões e horário de funcionamento" entra logo depois da Agenda (E57·B); leva "4a" para não mudar os números citados nas decisões E18 e E21·1. Fontes: pedidos anteriores ao E1, E3·2, E4·3, E8, E14·3, pedido de módulos de ajuda e IA
(`docs/decisoes/2026-11-27-fundacao.md`) e `ARCHITECTURE.md` §2.

| # | Tarefa | Fonte | Situação |
|---|---|---|---|
| 1 | Terminar a base: um arquivo por módulo em `docs/produto/`, com autorização do dono para ler o projeto antigo | E8 (item 8), pedido (b) anterior ao E1, E20, E21, E33 | feito (PR #2) |
| 2 | Fundação técnica: ferramentas, app vazio, Spec Kit instalado, travas automáticas (gitleaks e Dependabot, E14·3) e CI; travas automáticas: trazer as do projeto antigo pela skill trazer-do-antigo, com autorização do dono item por item (pedido da mensagem 41) | `AGENTS.md` §1, E14·3, Pedido (travas) | feito (PR #4), menos as travas do Claude em `.claude/`: pendentes, entram numa conversa nova, num PR só para elas (E38·A1). Esse PR leva também: negar `git stash*` e `git reset --hard*` em `.claude/settings.json` (E65·6, T6) e a trava automática "revisor só lê e roda testes" (spec do 4b, §3 linha 29) |
| 3 | Ligar o banco existente, tabela por tabela, com autorização do dono item por item | pedido (a) anterior ao E1, `AGENTS.md` §3 regra 4 | feito: na `previas` dentro do PR #7 (E49·A); aprovação do merge gravada na spec (commit `5cf0e08` na `feat/agenda`, `f56c4dc` na `chore/processo-revisao`). O PR #5 segue aberto sem uso |
| 4 | Design system no código | `DESIGN.md` | feito: na `previas` dentro do PR #7 (E49·A); aprovação do merge gravada na spec (commit `5cf0e08` na `feat/agenda`, `f56c4dc` na `chore/processo-revisao`). O PR #6 segue aberto sem uso |
| 4a | Entrar e camada de serviço (login, sessão, 6 portas, auditoria, base de idiomas) | E36·A, E4·1, E3·1 | feito (PR #7) |
| 4b | Revisão do processo (pedido do dono de 28/11): travas E65, molde de mensagem com o bloco do que precisa do dono, registro de toda proposta futura, revisão das conversas anteriores, organização da pasta specs | E65 (sim), E66 (sim), ordens do dono de 28/11 (`docs/decisoes/2026-11-27-fundacao.md`); spec `specs/20261128-180247-processo-revisao/` | feito (PR #8, commit `bb0d07a`, E69·A) |
| 5 | Núcleo, um módulo por spec: Agenda, Agenda · visões e horário de funcionamento (formatos em cards, grade no horário de funcionamento ou da profissional, lupa no celular, resumo da coluna, dias marcados), Agendamento, Clientes, Formulários, Catálogo, Checkout, Caixa | E3·2, `ARCHITECTURE.md` §2, E57·B | **Agenda: portão 7b ainda não passou (28/11); (f) em curso; não se constrói antes do passo (f)** (lista a–f: leitura do Documentador; o Gerente de projeto confirma no passo f). Estado: (a) etapa 5 passou na 3ª rodada (`2850aa3`); (b) etapa 5b Libera com ressalvas, corrigidas; (c) ADRs 0006 e 0021 liberados na 2ª rodada (código, segurança, dados, risco); (d) ficha v4 Libera com ressalvas, corrigidas; (e) feito (28/11): E71·1·B a E71·4·B (a leitura da E71·4·B foi substituída pela E74), "sim" à ficha v4, E72·1·A e E72·2·A; (f) em curso: novo portão 7b pelo Gerente; depois, a construção até o pedido de merge. **Dia de 25 h: deixa de estar parado (E74, 28/11):** hora de parede fixa, todo dia com 24 h (96 horários), cada hora uma vez na lista e na grade, Fim = Início + 1 h; spec, plano, tarefas, ADR 0006 · D15 e `DESIGN.md` a ajustar pelos papéis de cada área. **Feito antes:** passos (1) a (4) da lista antiga: (1) trazer a `previas`, `180376b`; (2) auditoria velha apagada e ideias movidas para `docs/produto/avaliacao-crm-agenda/agenda-ideias.md`, `a7a5a76` e `e148c29`; (3) ficha T7, respondida (E70); (4) spec reescrita limpa, `27d81dd` a `c14fabe`. **Pendências escritas, ainda sem dono de passo:** (5) nota da spec da Agenda sobre o material Fresha ("freshamobile"), que a conversa principal diz ter visto (spec do 4b, §3 linha 20): a fazer pelo Analista de requisitos junto do passo (a); na spec "Agenda · visões": grade pelo horário de cada profissional, "ou do colaborador" (§3 linha 51), e a explicação ao dono do que é "grade só no horário de funcionamento", como pergunta aberta (§3 linha 52): pendências daquela spec. Agendamento: a E64·A ainda está fora da spec (`feat/agendamento`). |
| 6 | Os outros módulos, um por vez, incluindo a central de ajuda e o assistente de IA | E3·2, pedido do dono (módulos), E21·1 | livre |
| 6a | Perfis e permissões ajustáveis (por módulo e ação, por pessoa, papéis padrão personalizáveis); inclui liberar, por perfil, ver as colunas das colegas ou só a ocupação, na Agenda e no Agendamento (E58·A, E64·A); até lá só o dono usa, com acesso total | E42·A (ajustada), E58·A, E64·A | livre |
| 7 | Painel admin básico | E4·2, E4·3, E21·1 | livre |
| 8 | Cadastro de estúdio e cobrança da assinatura | E4·3, E21·1 | livre |
| 9 | Portal público do estúdio (reserva online) | E4·3, E21·1 | livre |
| 10 | Marketplace | E4·3, E21·1 | livre |

## Propostas e itens a decidir (sem ordem)

**A ordem é do dono** (`AGENTS.md` §5). Nada desta seção é tarefa livre: um item só entra na tabela de cima, com
número, quando o dono escolher. Aqui fica toda proposta para o futuro, dita pelo dono ou recomendada por um papel,
no mesmo turno em que foi dita (`AGENTS.md` §5). "A decidir com o dono" diz por quê (acesso, dado, dinheiro ou
produção) e nunca vira "Assumption". Fonte "§3 l. N" = linha N da tabela §3 da
[spec do 4b](https://github.com/alexandrergomes1/crm-citas/blob/previas/specs/20261128-180247-processo-revisao/spec.md).

| Proposta | Quando ou situação | Fonte |
|---|---|---|
| Guardar data, hora e endereço de internet (IP) de cada entrada por 6 meses, quando houver empresa no Brasil (Marco Civil, art. 15). É mudança de banco: spec própria | dado de cliente; spec própria, junto do estudo abaixo | E68·A; §3 l. 57; `SECURITY.md` §7 |
| Estudo de retenção de registros: padrão de mercado, consumo de espaço estimado de cada registro (obrigatório e opcional) e proposta de prazo ao dono. O registro do que cada pessoa fez e os demais registros não têm prazo até lá | dado de cliente; junto da spec do IP; fechar antes do primeiro estúdio real (ressalva 6 do Auditor de risco) | E68·A; §3 l. 39 e 58; `specs/20261128-180247-processo-revisao/revisao-texto.md` §Auditor de risco |
| Página de status (página pública que diz se o sistema está no ar): o sistema terá; avaliar se é construída ou se usa um serviço de uptime (serviço que vigia se o site está no ar) | no fim do projeto | E66·2; §3 l. 25 |
| Faxina das páginas antigas do canvas (`docs/design/canvas/`, com nomes de teste do sistema antigo), decidida com o dono naquela hora | no fim do projeto | E66·3 (confirmada, "E66-3: certo"); §3 l. 33 |
| Cadastro e convite de equipe, com "Esqueci a senha" (E39·1·B) e senha até 72 bytes (limite do serviço de login). É trava: sem ele não se abre a empresas reais | antes de abrir a empresas reais; spec própria | E39·1·B; spec do Entrar; §3 l. 40; `docs/produto/equipe.md` |
| Termos de uso e política de privacidade (RGPD e LGPD) | antes do primeiro estúdio real | §3 l. 24; `SECURITY.md` §7 |
| R-A: corrigir o uso do `cf-connecting-ip` (endereço de quem acessa, dado pela Cloudflare) | antes de qualquer publicação | dívida (e) do Entrar; `docs/STATUS.md` |
| Prévia online na Cloudflare, em spec própria, quando houver tela | item próprio; a ordem é do dono | E23·2·A; §3 l. 34 |
| Avaliar a dupla verificação no entrar e o link mágico (entrar por link no e-mail), para não ficar burocrático | em produção | E39·2·A; §3 l. 47 |
| Cadastro sozinho e período de teste do estúdio novo | a decidir com o dono (dinheiro) | 7Rj E4; §3 l. 23; `docs/produto/cadastro-de-estudio-e-assinatura.md` |
| Recuperação do banco a qualquer momento (paga), quando houver muitos estúdios | a decidir com o dono (dinheiro) | 7Rj E5·3; §3 l. 27; `ARCHITECTURE.md` §9 |
| Captcha anti-robô no Entrar (R-13: o serviço de login só tem o limite por IP) | a decidir com o dono (acesso) | 9ep B2; §3 l. 36 |
| Pessoa que trabalha em dois estúdios pode ser marcada no mesmo horário nos dois (achado do Engenheiro de dados) | a decidir com o dono (acesso); pergunta da spec do Agendamento | §3 l. 46; `docs/STATUS.md` |
| Dívidas do Entrar, aceitas no merge do PR #7: (a) cópias de peças do design system em `src/app/paginas/`; (b) seta para cima do menu; (c) barra provisória N1/N2; (d) endereço `/escolher-estudio` ainda com "estudio"; (e) R-A (linha acima); (f) relatório público do Playwright na CI | a decidir com o dono se viram item (ordem da fila) | E49·A; `docs/STATUS.md` |
| Tarefa D24: spec pequena "peças do design system: ajustes do Entrar", que tira as cópias da dívida (a) | a decidir com o dono (ordem da fila) | ADR 0018 · D24 |
| Travas do Claude em `.claude/` | já é o item 2 (pendente, E38·A1) | E38·A1; §3 l. 29 |
| Pesquisa do nome do produto (domínio e marca), sem pressa | ideia | E3·3; 7Rj; §3 l. 21 |
| Avisos ao usuário dentro do sistema e por e-mail | ideia | 7Rj E4; §3 l. 26 |
| Botão branco × preto em cada tela e "Agendar" de outra cor, sem competir | ideia para debater (tela); `DESIGN.md` já cita | 7Rj 27/11 20:33; §3 l. 28 |
| Análise de espaço e cotas por estúdio (Supabase e Cloudflare) | ADR nova do Arquiteto | E40·B; 8F1 #6; §3 l. 43 |
| Regra de conversa grande: aviso e troca de conversa com revisão e prompt pronto (pedido de 28/11, aplicar em `AGENTS.md` §7, `falar-com-o-dono`, `gerente-projeto`); registrar sempre o prompt e a branch de início no `docs/STATUS.md`; prompt num bloco de copiar, com a branch na primeira linha | spec aprovada (E73), segue para plano e construção na branch `chore/processo-conversa-grande`; entra antes da Agenda (E75·A); mudança de regra: PR de processo, com aprovação do dono | "Ordem (parar o pacote e trocar de conversa)" e "Ordem (prompt e branch de início registrados)" e "Ordem (prompt num bloco de copiar)", 28/11 |
| Pergunta sobre dado, lei ou prazo traz o custo medido antes das opções (`docs/moldes/pergunta.md`) | mudança de regra: PR de processo, com aprovação do dono | E68·A, "É uma decisão que não é tão simples como você está me apresentando."; revisão 958 parte 2, fala 8 |
| Decisões simples de design (dentro do `DESIGN.md`) o Designer de produto toma e registra, como regra geral; conferir no agente `designer-produto` | mudança de regra: PR de processo, com aprovação do dono | pedido de 28/11 ("Pedido (pacote da madrugada 28→29/11)", item c); revisão 958 parte 2, fala 15 |
| Acertar a entrada do 4b no `CHANGELOG.md`, que ainda diz que o merge espera a autorização (já juntado, E69·A) | processo; a ordem é do dono | T-90 do PR #9 (Gerente), 28/11 |
| Avaliar se a descrição do papel `documentador.md` cita a troca de conversa (o plano da regra de conversa grande §3.6 não pede) | processo; a ordem é do dono | T-90 do PR #9 (Gerente), 28/11 |
| Agenda: com o dia vazio, o bloco do estado vazio ocupa as faixas das 09:00 às 13:00 da grade, e o toque nesses horários cai no texto do estado e não abre o menu do horário (RF-13). Proposta para o Analista de requisitos e o Designer de produto: o toque passa pelo bloco, menos no botão e no texto. Até lá, o teclado e o "+ Adicionar" continuam criando | proposta de um papel, ainda sem decisão do dono; a decidir com o dono (tela) | Revisor de design, revisão T27, 2ª rodada, 29/11; `specs/20261128-020000-agenda/` |
