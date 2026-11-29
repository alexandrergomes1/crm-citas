---
name: falar-com-o-dono
description: "Montar a mensagem ao dono do crm-citas em toda parada (pergunta, ficha visual, aprovação da spec, pedido de merge ou de publicação, troca de conversa), pelo molde docs/moldes/pergunta.md. Use sempre que for parar esperando o dono."
---
> Aprovado pelo dono em 27/11/2026 (E16); mudanças aprovadas em 29/11/2026 (E79 e E80). Escrito por: Arquiteto de software · Revisado por: Gerente de projeto (texto de 27/11); mudanças de 29/11: Analista de requisitos (`specs/20261129-110000-processo-modelo-de-trabalho/revisao-texto.md`, "Analista de requisitos · skills", rodada 1: Libera com ressalvas, K1 a K8 corrigidos)

Receita: só aponta. A regra vale onde está escrita: `AGENTS.md` §5 e §7 e `docs/moldes/pergunta.md`.

1. **Pode perguntar?** Só sobre tela, dinheiro, dado de cliente ou de saúde, acesso, produção e ordem da fila. Decisão técnica não se pergunta: decida pela norma, registre e avise em uma linha (`AGENTS.md` §5).
2. **Já respondido?** Procure em `docs/decisoes/` e na spec. Resposta registrada não volta como pergunta (`AGENTS.md` §5).
3. **Escolha o molde** da parada em `docs/moldes/pergunta.md`: pergunta, ficha visual, aprovação da spec, pedido de merge ou de publicação, ou troca de conversa. Nos momentos do sprint (`AGENTS.md` §4): M1 = "Pergunta ou aprovação de arquivo", com o Painel ("No M1"); M2 = "Aprovação da spec" (em tela, com as decisões da ficha); M3 e M4 = "Pedido de merge". **Antes, confira o sinal de conversa grande** (`AGENTS.md` §7, "Conversa grande"): o PR da última fatia do sprint foi juntado ou a ferramenta fez o primeiro resumo automático (E79·2·A); com ele, a parada é a "Troca de conversa", que só sai com a revisão do Documentador, o "Aprovado" do Gerente de projeto e o prompt já gravado em `docs/STATUS.md` (E73).
3b. **Painel do dono:** o `gerente-projeto` monta o conteúdo do Painel do sprint (molde, seção "Painel do dono") e a conversa principal, que tem a ferramenta de artefato, cria e atualiza a página e a mensagem traz o link dele; nenhuma parada pede ao dono que leia um arquivo do repositório para decidir (`AGENTS.md` §7).
4. **Comece toda mensagem** logo depois do título, pelo bloco "▶ PRECISA DE VOCÊ" (ou "▶ Nada para você"), e só depois "Só para informar" (molde; pedido do dono de 28/11). Cada pergunta diz primeiro o que é, em português simples, antes das opções; nunca mande só o código. **Abra cada pergunta com** o código, o assunto e qual papel fala e qual norma seguiu (`AGENTS.md` §3 item 5; molde, "Regras de toda mensagem").
5. **Escreva curto**, legível no celular: o que é, como está, opções com código, o que acontece em cada uma, como voltar atrás, recomendação (`AGENTS.md` §7) e quem revisou (molde, campo "Revisado por").
6. **Nada de lista ou documento longo:** o detalhe fica no arquivo, com o link (`AGENTS.md` §7). No máximo 3 dúvidas por spec, juntas (`AGENTS.md` §4).
7. **Uma mensagem por parada**, que se entende sozinha (molde, "Regras de toda mensagem").
8. **Avise no celular** em uma linha, sem dado pessoal, pelo meio de aviso da ferramenta em uso; sem ele, diga ao dono em uma linha que não pôde avisar (`AGENTS.md` §7).
9. Pare até a resposta. Depois, no mesmo turno, cada papel grava no seu arquivo: Analista na spec (corpo e linha em 'Mudanças'), Designer no `DESIGN.md` (só tela), Arquiteto no plano, nas tarefas e no ADR, Documentador em `decisoes/` (com o texto das opções, também as do Painel). O resto da fila, `STATUS` e `CHANGELOG`: o Documentador, numa passada só no fim da fatia, ou no fechamento, se a conversa fecha antes (`AGENTS.md` §5). Cada arquivo leva no topo 'Em dia com: <último código>'. (E65·3)

- Termo técnico com uma linha de explicação na primeira vez (`AGENTS.md` §7).
- Pedido para o dono fazer algo: link, cliques e nomes exatos (`AGENTS.md` §7).
- Todo arquivo que o dono precisa ler vai com link clicável do GitHub (ou do Claude, quando houver) (`https://github.com/alexandrergomes1/crm-citas/blob/<branch>/<caminho>`), nunca só o caminho (pedido do dono, "links clicáveis").
- Toda proposta ou recomendação para o futuro dita na mensagem vai, no mesmo turno, para a fila (seção sem ordem) ou o arquivo da área; a que ficou no arquivo da área, o `documentador` leva à fila no fim da fatia (pedido do dono de 28/11; `AGENTS.md` §5).
- Proibido o que está em "Proibido" do molde.
