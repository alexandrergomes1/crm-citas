---
name: construir-tarefa
description: "Construir, entregar e fechar um sprint do crm-citas, nas fases 4 a 6 do docs/guias/processo-sdd.md: por fatia, construir, revisar, registrar e pedir o merge (M3 e M4); no fim, fechar a conversa com a retrospectiva. Use só quando a spec da tarefa tem Status: Approved e a linha Aprovação do dono."
disable-model-invocation: true
---
> Aprovado pelo dono em 27/11/2026 (E16); mudanças aprovadas em 29/11/2026 (E79 e E80). Escrito por: Arquiteto de software · Revisado por: Gerente de projeto (texto de 27/11); mudanças de 29/11: Analista de requisitos (`specs/20261129-110000-processo-modelo-de-trabalho/revisao-texto.md`, "Analista de requisitos · skills", rodada 1: Libera com ressalvas, K1 a K8 corrigidos)

Receita: só aponta. A regra vale onde está escrita: `AGENTS.md` §3 a §9, `docs/guias/processo-sdd.md` §2 a §4.

0. **Confira a spec:** sem "Status: Approved" e "Aprovação do dono", pare e use `planejar-tarefa` (`AGENTS.md` §3 item 1) (dedução); e o portão 7b do `gerente-projeto` passou (E65·4).

**Fase 4 · Construir, uma fatia por vez** (até 10 tarefas; `AGENTS.md` §9)
2. **Branch da fatia (etapa 2, cada fatia):** a 1ª fatia usa a branch do passo 2 do `planejar-tarefa`; da 2ª em diante, `engenheiro-devops` abre a branch da fatia a partir da `previas`, depois do merge da anterior (`processo-sdd.md` §2, etapa 2). O PR de cada fatia vai à `previas`, com os 5 checks da CI.
8. **Construir:** só os arquivos do plano, com testes (`AGENTS.md` §6), na ordem: peças, depois servidor e banco, depois tela (`processo-sdd.md` §2, etapa 8). Tela e o resto: `engenheiro-software`. Banco: `engenheiro-dados`. Integração: `engenheiro-integracoes`. Antes de enviar: checagem de tipos, lint e testes (`AGENTS.md` §1).

**Fase 5 · Entregar a fatia**
9. **Revisar:** uma rodada por fatia (mais as conferências depois de "Bloqueia"), com os revisores do tipo (`processo-sdd.md` §3), nunca quem construiu (`AGENTS.md` §3 item 2); cada um grava o próprio relatório em `specs/<pasta>/revisao-<área>.md`:
   - Código: `revisor-codigo` · Banco: `engenheiro-dados` (outra instância, que não fez) e `auditor-risco` · Tela: `revisor-design` · Texto e regras: outro papel que não escreveu (`processo-sdd.md` §3).
   - Segurança, dinheiro, login, ficha de saúde, integração: `auditor-risco` e `engenheiro-seguranca`.
   - Por último, `analista-qa` junta os relatórios, confere com `git diff --stat` que os commits dos revisores mexem só em `revisao-*.md` (até a trava do E38·A existir) e dá o veredito com a prova do tipo (`AGENTS.md` §9). Algo com "Bloqueia": volta a quem construiu e o mesmo revisor confere de novo; dois bloqueios no mesmo ponto, pare e avise o dono (E16·2; `processo-sdd.md` §2).
10. **Conferir o pedido:** `analista-requisitos`, item por item; na última fatia, o sprint inteiro.
11. **Fechar a fatia:** `documentador` atualiza fila, `docs/STATUS.md` e `CHANGELOG.md` numa passada só, no PR da fatia (`AGENTS.md` §5).
12. **Pedir o merge (M4):** `engenheiro-devops` informa a CI; `gerente-projeto` manda o "Pedido de merge" (`docs/moldes/pergunta.md`) com o commit, a CI verde e, em tela, o link da prévia (M3). **Pare** e avise no celular (`AGENTS.md` §7).
13. **Juntar:** `engenheiro-devops` grava "Aprovação do merge" na spec (fala, data, link, commit) e junta só esse commit (`processo-sdd.md` §2, etapa 13; molde "Pedido de merge"). Há outra fatia: volte ao passo 2.

**Fase 6 · Fechar** (PR da última fatia juntado, ou primeiro resumo automático, que pode vir em qualquer passo acima; `AGENTS.md` §7, "Conversa grande")
- Se a conversa fecha antes do fim da fatia, o `documentador` faz a passada do passo 11 no fechamento, antes do prompt (`AGENTS.md` §5); se fecha antes do fim do sprint, o sprint segue na conversa nova, com o mesmo Painel, da fase e da fatia onde parou (`AGENTS.md` §7).
- `documentador` revê a conversa e grava o prompt; `gerente-projeto` confere o fechamento uma vez (de novo só com "Bloqueia"), grava a retrospectiva de 3 linhas no próprio relatório e manda a "Troca de conversa" pela receita `falar-com-o-dono`.

- Depois do pedido, só entra o commit da "Aprovação do merge"; outra mudança pede revisão e pedido novos (`processo-sdd.md` §2).
- A construção achou algo que a spec não cobre: pare e pergunte ao dono (`AGENTS.md` §4). Mesmo erro duas vezes: pare e relate (`AGENTS.md` §6).
- Produção (`previas` → `main`): só com "Pedido de publicação" e autorização clara do dono (`AGENTS.md` §8). A IA nunca publica nem aplica mudança no banco remoto (`AGENTS.md` §1).
