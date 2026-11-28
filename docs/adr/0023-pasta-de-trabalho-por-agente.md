# ADR 0023 · Uma pasta de trabalho (git worktree) por agente que escreve em paralelo

- **Status:** Proposto (vira Aceito com a revisão do Arquiteto de software e o merge do item 4b)
- **Autor:** Engenheiro de DevOps · **Norma:** trunk-based development e DORA (mudança pequena, sem perda de trabalho)
- **Spec:** [`specs/20261128-180247-processo-revisao/spec.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/specs/20261128-180247-processo-revisao/spec.md) RF-06 (trava E65·6, aprovada pelo dono: "E65 sim")
- **Aviso ao dono:** uma linha no pedido de merge do item 4b

## Contexto
Em 28/11, dois agentes editaram arquivos na mesma pasta de trabalho ao mesmo tempo; um usou `git stash` e uma edição
da spec da Agenda se perdeu e foi refeita ([auditoria](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/auditorias/2026-11-28-processo-agenda.md) §4, falha "e").
O `AGENTS.md` §6 (E65·6) passa a dizer: um arquivo, um agente por vez, e proíbe `git stash`, `git reset --hard` e
`git checkout -- <arquivo>`.

## Decisão
1. Quando dois ou mais agentes **escrevem** ao mesmo tempo, cada um trabalha numa pasta própria criada com
   `git worktree add <pasta> <branch>` (uma branch por pasta), e não na pasta principal.
2. Na mesma branch e na mesma pasta, só roda em paralelo quem mexe em arquivos que não se cruzam; cada um faz
   `git add` só dos seus arquivos e commit antes de devolver.
3. Antes do envio: `git pull --no-rebase --no-edit origin <branch>` (junta sem reescrever e sem guardar o trabalho
   alheio). Nunca `git stash`.
4. Quem orquestra (a conversa principal) diz a cada agente, no pedido, os arquivos de cada um.

## Consequências
- Nenhum trabalho de outro agente é guardado, apagado ou sobrescrito por engano.
- Custo: uma pasta a mais no disco por agente em paralelo; apagar com `git worktree remove` no fim.
- A trava automática que nega `git stash` e `git reset --hard` entra no PR das travas do Claude (E38·A1).
