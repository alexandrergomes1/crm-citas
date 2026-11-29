# Revisão de texto (etapa 9) · processo-conversa-grande

Uma seção por arquivo e por revisor, pela coluna "Revisa" do [plano](plan.md) §2.

## Documentador · gerente-projeto.md · 28/11/2026

Papel: Documentador · Norma: Diátaxis

- **Arquivo:** `.claude/agents/gerente-projeto.md`, commit `9c1a152` (T-C). Linha 6 do §2 do plano: escreve o
  Arquiteto, revisa o Documentador (Assumption 7).
- **Descrição (§3.5 a):** a troca está igual ao plano, letra por letra: "Use nas etapas 1, 5b, 7b e 12 do
  docs/guias/processo-sdd.md e a cada parada (conversa grande)." O resto da descrição está igual ao da `previas`.
- **"Quando" (§3.5 b):** a linha é idêntica ao bloco do plano (conferida como linha inteira).
- **"Faz" (§3.5 c):** o trecho novo é idêntico ao bloco do plano e fica logo antes de "Seu relatório, o Documentador
  grava.", como o plano manda. O texto anterior do "Faz" não mudou.
- **Resto do arquivo:** `git diff origin/previas` mostra só essas 3 linhas trocadas (3 a mais, 3 a menos); `tools`,
  título, "Nunca" e "Toda entrega começa com" não mudaram.
- **Referências citadas no texto novo:** existem `AGENTS.md` §7 "Conversa grande (E73)", E73·1·A e E16·2 em
  `docs/decisoes/2026-11-27-fundacao.md` e o molde "Troca de conversa" em `docs/moldes/pergunta.md`.
- **Observação (não bloqueia):** a `description` do cabeçalho só ganhou "a cada parada (conversa grande)" e não cita a
  revisão do fechamento; é o que o plano manda ("o resto da descrição fica igual").

**Veredito: Libera.**

Não verificado: se a ferramenta usa a `description` nova para chamar o Gerente a cada parada (comportamento em uso
real); revisão dos outros arquivos do plano (não são deste relatório).
