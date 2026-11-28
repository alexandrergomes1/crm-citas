# Revisão de banco · agenda

> Relatório literal do Engenheiro de dados (revisor, trabalho que não fez), gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## ADR 0006 e ADR 0021 · 1ª rodada · 28/11/2026

Papel: Engenheiro de dados · Norma: boas práticas oficiais do Postgres e do Supabase

**Veredito geral: Libera com ressalvas.** Nenhuma decisão bloqueia. As ressalvas voltam ao Arquiteto, que acerta o texto dos ADRs. A forma final das migrations fica com quem constrói o banco (T3, ADR 0007).

**O que o ADR diz que existe, conferido nas migrations**
- Existem: `app.pode(text,text)` em `20261128035000_matriz_permissoes.sql:43`, `app.estudio_da_sessao()` em `20261128002043_trava_por_estudio.sql:5`, `app.registrar_mudanca()` em `20261128013147_registro_funcoes.sql:38`, `app.acoes_que_gravam` em `20261128013147_registro_funcoes.sql:20`, `app.chaves_permissao` e `app.matriz_permissoes` em `20261128035000_matriz_permissoes.sql:9` e `:15`, o gatilho `estudios_conferir_fuso` em `20261128002040_estudios.sql:38` e `public.estudios.fuso_horario` em `20261128002040_estudios.sql:14`.
- A chave primária de `public.membros` é `(org_id, user_id)` (`20261128002042_membros.sql:12`), então a ligação composta da RN-07 é possível.
- O limite de 1000 linhas da API local existe: `supabase/config.jsonc:20` (`max_rows`). Não há `supabase/config.toml`.
- O código `23P01` já vira `conflito` em `src/data/erros.ts:30`.
- O ADR 0007, citado em `docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:17` e `:47`, ainda não existe em `docs/adr/`. É pendência da T3, não erro.

**D3 · tetos: Libera com ressalvas** (volta ao Arquiteto)
- `limit 501` cabe abaixo dos 1000. Correto.
- Ressalva 1: o índice `(org_id, profissional_id, inicio)` (`plan.md:225`) só limita um lado da busca do dia. A condição `fim > inicioDoDia` não tem piso em `inicio`, então a leitura varre todo o passado da coluna.
  - Opção A: ler pela sobreposição de intervalos (`tstzrange(inicio, fim, '[)') && tstzrange(dia)`), que usa o índice da exclusão.
  - Opção B: um `check (fim - inicio <= interval '25 hours')` e mais o filtro `inicio >= inicioDoDia - 25h`.
- Ressalva 2: o ADR deve exigir `order by inicio, id` junto com o `limit`, para o corte ser sempre o mesmo.

**D7 · política de leitura e gravação: Libera com ressalvas** (volta ao Arquiteto)
- A forma das políticas (`plan.md:226-232`) segue o padrão do Supabase: `(select ...)` faz a função rodar uma vez por consulta, e `app.pode(...,'proprios')` também vale para quem tem `todos`. Não precisa de função `security definer` nova.
- Ressalva 1: falta dizer como se grava ao criar. O ADR deve fixar:
  - `org_id default app.estudio_da_sessao()`;
  - `grant insert (profissional_id, inicio, fim, motivo)`, sem `id`, `org_id` nem `criado_por`.
  - Sem isso, ou o `org_id` vem do pedido (`ARCHITECTURE.md` §4, porta 2), ou a pessoa poderia gravar outro autor.
- Ressalva 2: a condição "é coluna" não está escrita. Deve ficar uma condição só, dentro do `with check`, que consulta `public.membros` com a trava valendo e exige `ativo` e papel `dona` ou `profissional`. Também deve ficar dito que mudar o papel depois não reconfere os bloqueios que já existem.

**D14 · `nome_exibicao`: Libera com ressalvas** (volta ao Arquiteto)
- Ressalva 1: o ADR diz "sem espaço nas pontas", mas a regra sugerida (`plan.md:192`, `char_length(btrim(...)) between 1 and 60`) só barra nome em branco. Falta `nome_exibicao = btrim(nome_exibicao)`; vale também barrar caracteres de controle.
- Ressalva 2: `authenticated` lê `membros` inteira (`20261128002045_politicas_base.sql:21`), então a coluna nova já nasce legível por todo membro do estúdio (`:24-26`). O ADR deve dizer isso de forma explícita; hoje só o `plan.md:499` diz.
- O privilégio de alterar continua só em `(papel, ativo)` (`20261128002045_politicas_base.sql:22`). Correto.

**D15 · passo de 15 min: Libera com ressalvas** (volta ao Arquiteto)
- Ressalva 1: se a regra do passo entrar no banco, não pode usar `extract(minute ...)` nem `extract(second ...)` sobre `timestamptz`. O resultado depende do fuso da conexão, e o Postgres espera que regra de tabela não mude de resultado. Usar `extract(epoch from inicio) % 900 = 0` (e o mesmo para `fim`), que também pega frações de segundo.
- Ressalva 2: quebrar essa regra no banco dá o código `23514`, que hoje vira `erro_interno` (`src/data/erros.ts:39-46`), não `entrada_invalida`. Isso só serve se a regra for defesa atrás do servidor, e o ADR deve dizer isso.
- Conferi com o tzdata do sistema que nenhum dos 498 fusos tem deslocamento fora de múltiplo de 15 min entre 2026 e 2030. Datas históricas não fecham o passo.

**D4 · "Desfazer" por recriação: Libera com ressalvas** (volta ao Arquiteto)
- O registro vai ter duas linhas sem ligação entre si (excluir com um `id`, criar com outro), e `criado_por` e `criado_em` passam a ser de quem desfez. As Consequências do ADR devem dizer isso.
- A recriação passa por todas as travas de novo: RLS, exclusão de sobreposição e "é coluna". Pode dar `conflito`, ou ser recusada se a pessoa deixou de ser coluna nesse meio tempo.

**Resto do banco: Libera com ressalvas** (volta ao Arquiteto)
- Regra da tabela de estúdio: `org_id not null`, RLS ligada e forçada e índice que começa por `org_id` já são cobrados por `010_base_estrutura_test.sql:39-67`. O plano cumpre.
- Ressalva 1: o `btree_gist` deve ser criado com `with schema extensions`. No esquema `public`, as funções dele quebram as listas de `010_base_estrutura_test.sql:93-125`.
  - Pelo mesmo motivo, toda função de gatilho nova precisa de `revoke all ... from public, anon, authenticated, service_role`.
- Ressalva 2: a ligação sem apagar em cascata faz falhar com `23503`, que vira `erro_interno`:
  - quando a dona apaga um membro que tem bloqueio (`20261128002045_politicas_base.sql:33`);
  - quando se apaga a conta em `auth.users` (`20261128002042_membros.sql:7`);
  - quando se apaga o estúdio (`20261128002042_membros.sql:6`).
  - Isso trava o "apagar meus dados" do RGPD. Deve ir às Consequências do ADR como pendência da Equipe e da vida do estúdio.
- Ressalva 3: a dona pode mudar o fuso do estúdio (`20261128002045_politicas_base.sql:7`), e aí bloqueios antigos podem passar a cruzar a meia-noite. Por isso não recomendo o gatilho de "mesmo dia" no banco, que dependeria de um valor que muda. O ADR deve registrar que essa regra fica só no `src/domain`.

**ADR 0021 · filtro da própria coluna: Libera com ressalvas** (volta ao Arquiteto)
- Os bloqueios são filtrados nos dois lugares, no banco (política) e no servidor (`docs/adr/0021-agenda-profissional-so-a-propria-coluna.md:29-31`). Correto.
- Ressalva: a lista de colegas (`membros` com `nome_exibicao`) é filtrada só no servidor, porque a regra `membros_ler` entrega todo o estúdio (`20261128002045_politicas_base.sql:24-26`). O ADR 0021 deve dizer isso e apontar para o risco já anotado em `plan.md:499`.

Não verificado:
- Não rodei nenhuma migration, nem `pnpm db:test`, nem o banco local.
- Não confirmei que o `btree_gist` está disponível e aceita `uuid` na imagem local.
- Conferi os fusos com o tzdata do sistema, não com o do Postgres da imagem do Supabase.
- Não medi o custo de `app.pode` em cada política.
- Não li os moldes `supabase/moldes/isolamento_tabela_test.sql` e `registro_tabela_test.sql` para confirmar que servem à tabela `bloqueios`.
