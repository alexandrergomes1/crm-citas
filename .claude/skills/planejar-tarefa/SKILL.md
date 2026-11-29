---
name: planejar-tarefa
description: "Planejar um sprint do crm-citas, nas fases 1 a 3 do docs/guias/processo-sdd.md (planejar, desenhar, revisar o plano): pegar o sprint (M1), abrir a branch, spec, plano em fatias, lista de peças e ficha visual (só tela), análise e revisão conjunta do plano, e parada na aprovação do dono (M2). Use quando a tarefa ainda não tem spec aprovada."
---
> Aprovado pelo dono em 27/11/2026 (E16); mudanças aprovadas em 29/11/2026 (E79 e E80). Escrito por: Arquiteto de software · Revisado por: Gerente de projeto (texto de 27/11); mudanças de 29/11: Analista de requisitos (`specs/20261129-110000-processo-modelo-de-trabalho/revisao-texto.md`, "Analista de requisitos · skills", rodada 1: Libera com ressalvas, K1 a K8 corrigidos)

Receita: só aponta. A regra vale onde está escrita: `AGENTS.md` §3 a §5 e §7, `docs/guias/processo-sdd.md` §2 a §4.
O número de cada passo é o da etapa no guia; a ordem é a das fases (por isso a 6 vem antes da 5).

**Fase 1 · Planejar**
1. **Sprint:** chame `gerente-projeto`. Só o primeiro item livre de `docs/BACKLOG.md` ou o pedido literal do dono (`AGENTS.md` §5). Meta, entregas e fatias, cortado para caber numa conversa, no Painel do dono. **M1: pare** e avise no celular pela receita `falar-com-o-dono` (`AGENTS.md` §4 e §7).
2. **Branch:** chame `engenheiro-devops`: `tipo/area-assunto`, a partir da `previas` (`AGENTS.md` §8).
3. **Spec:** chame `analista-requisitos`: `spec.md` com critérios de aceite, até 3 dúvidas com recomendação e "Assumptions" (`AGENTS.md` §4). Em módulo, antes lê a parte do antigo daquele módulo (leitura autorizada pela E44; copiar, só item por item), e cada ideia volta ao dono na aprovação, item por item (E44).
4. **Plano:** chame `arquiteto-software`: `plan.md` (como e quais arquivos podem mudar), `tasks.md` em fatias de até 10 tarefas e ADR em `docs/adr/` se houver decisão técnica, avisada ao dono em uma linha (`AGENTS.md` §3 item 3 e §9).

**Fase 2 · Desenhar (só tela)**
6. **Lista de peças e ficha visual:** `designer-produto` e `arquiteto-software` listam no plano cada peça (nome no `DESIGN.md`, existe com o arquivo em `src/`, ou nova); `designer-produto` faz as imagens de antes e depois nas larguras do `DESIGN.md` (`processo-sdd.md` §2, etapa 6). Não para aqui: a ficha vai ao dono no M2.

**Fase 3 · Revisar o plano**
5. **Conferir os três:** chame `analista-requisitos` para a análise do Spec Kit, sem problema crítico (`processo-sdd.md` §2, etapa 5).
5b. **Revisão conjunta do plano:** chame `gerente-projeto` (fluxo e escopo; ADR 0001, E17) e só os revisores do tipo de trabalho (`processo-sdd.md` §3 e etapa 5b: `revisor-design`, `revisor-codigo`, `engenheiro-dados` que não fez, `engenheiro-seguranca`, `auditor-risco`, conforme o tipo); com lista de peças, o `revisor-codigo` entra sempre. Cada um com o próprio relatório; pode usar `/speckit-analyze`. Com "Bloqueia", volta a quem escreveu.
7. **Aprovação (M2):** `analista-requisitos` monta a mensagem "Aprovação da spec" (`docs/moldes/pergunta.md`), com o link do Painel; em tela, as decisões da ficha vão dentro dessa mesma mensagem, escritas pelo Designer de produto (molde "Ficha visual"). **Pare aqui** e avise no celular (`AGENTS.md` §7).
7b. **Portão:** depois do "sim", chame `gerente-projeto` para o portão (`processo-sdd.md` §2, etapa 7b). Falhou: não se constrói. Passou: siga pela receita `construir-tarefa`.

- Aprovada = "Status: Approved" e a linha "Aprovação do dono" (fala literal, data, link) (`AGENTS.md` §3 item 1).
- Depois de cada resposta do dono, `documentador` registra na hora em `docs/decisoes/`, com o texto das opções (`.claude/agents/documentador.md`). A linha "Aprovação do dono" na spec, o `analista-requisitos` grava (E16·3).
- Quem escreveu um arquivo não o revisa (`AGENTS.md` §3 item 2). Construir só pela receita `construir-tarefa`, depois do portão 7b.
- Acesso, dado de cliente ou de saúde, dinheiro e produção nunca em "Assumptions" (`AGENTS.md` §4).
