# QA · processo-conversa-grande

> Relatório literal do Analista de qualidade (QA), gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## T-91 · 28/11/2026

Papel: Analista de qualidade (QA) · Norma: pirâmide de testes e ISTQB

**Veredito: Aprovado.** A T-91 do PR #9 (`chore/processo-conversa-grande` para `previas`, head `5335c74`) tem toda a prova do tipo "texto e regras" pedida no `AGENTS.md` §9. Os testes rodaram na pasta `wt-processo`. Não editei nada e não fiz commit.

**Provas conferidas**

| Prova | Resultado |
|---|---|
| CI do head | Run 46221345259 conferido com `gh`: headSha `5335c74b1f42…`, concluído com success. Os cinco jobs passaram: verificar, telas, travas, banco e segredos. |
| Trava de aprovações (`decisao-com-prova.mjs origin/previas`) | Saída 0: "1 arquivo(s) de decisão mudado(s) e 8 spec(s) conferidas". |
| `pnpm lint` | Saída 0, sem nenhum aviso. |
| `pnpm test` | Saída 0: 19 arquivos e 554 testes passaram. Antes rodei `pnpm install --frozen-lockfile --offline`, porque faltava `node_modules`. A árvore continuou limpa. |
| Escopo (`git diff --name-only origin/previas...HEAD`) | São 17 arquivos, todos na lista fechada do `plan.md` §2 (linhas 1 a 13). A linha 14, `docs/BACKLOG.md`, só entra no caso B e não foi mexida, o que bate com o caso A. Nada mudou em `src/`, `supabase/`, `e2e/`, `.github/`, `CLAUDE.md` nem `.claude/settings.json` ou `.claude/hooks/`. |
| Revisões de outro papel | Nenhuma rodada final tem "Bloqueia". `revisao-texto.md`: o Documentador liberou o `gerente-projeto.md`, o Analista liberou o `SKILL.md` e o Gerente liberou o resto, com ressalvas 1 a 4. `revisao-5.md`: "Passa". `revisao-5b.md`: o bloqueio da 1ª rodada foi resolvido na 2ª, e a 3ª liberou com ressalvas. `revisao-7b.md`: "Não passa" na 1ª rodada, "Passa" na 2ª. |
| Ressalvas 1 a 4 do Gerente na T-90 | Aplicadas no commit `ad22b6e`, que só mexe no `spec.md`. RF-16 e CA-09 agora falam em 8 linhas, com a E75·A como 8ª. O §8 diz que o conflito é esperado e aponta para o `plan.md` §4. O §9 está em dia. A tabela Mudanças cita `b2838b2`. |
| "Aprovação do merge" | Continua "(pendente; …)", como deve ficar antes da etapa 13. |

**Recomendação:** seguir para a etapa 10 (T-92, conferência final do Analista de requisitos) e depois para o pedido de merge citando o `5335c74`. No pedido de merge vale levar duas coisas:
- O desvio de fluxo da 5b (achado 2 da 3ª rodada): o dono aprovou a spec antes de existir o plano.
- As observações do Gerente, que ficaram fora deste PR: a entrada do 4b no `CHANGELOG.md` está desatualizada, e falta a troca de conversa na descrição do `documentador.md`. Elas precisam ser registradas na fila.

Arquivos de referência:
- `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo/specs/20261128-213456-processo-conversa-grande/plan.md`
- `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo/specs/20261128-213456-processo-conversa-grande/revisao-texto.md`
- `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-processo/specs/20261128-213456-processo-conversa-grande/spec.md`

**Não verificado:**
- Se cada texto construído é igual, letra por letra, ao `plan.md` §3. Isso é trabalho dos revisores de texto, e eu não refiz essa comparação.
- Se as correções do `ad22b6e` no `spec.md` passaram por nova leitura de outro papel. O Gerente revisou o `82d77af`, antes delas. Eu só vi que as quatro ressalvas foram aplicadas, sem revisar a redação.
- Se as 8 linhas copiadas para `docs/decisoes/` são iguais às da `origin/feat/agenda` remota (`ba799aa`). Não comparei com o remoto.
- Se o relatório literal de cada revisor gravado pelo Documentador é igual ao que o revisor entregou.
- `pnpm typecheck`, `pnpm test:e2e` e `pnpm db:test` não rodei localmente, porque não foram pedidos e o PR não mexe em tela nem em banco. A CI cobre telas e banco.
- A conferência do dono, que a prova do tipo texto não exige.
