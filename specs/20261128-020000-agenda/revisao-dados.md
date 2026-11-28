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

## ADR 0006 e ADR 0021 · 2ª rodada · 28/11/2026

Papel: Engenheiro de dados · Norma: boas práticas oficiais do Postgres e do Supabase

**2ª rodada: Libera com ressalvas.** Revisei como revisor, sem editar nada (commit `484a2e2`, juntado em `02c9f05`). Seis das sete ressalvas da 1ª rodada estão resolvidas. Ficam duas falhas novas, as duas pequenas e só de texto. Nada bloqueia. As duas voltam ao Arquiteto.

**D3 · tetos, leitura por sobreposição e lista "escondidas": Libera com ressalvas** (volta ao Arquiteto)
- A ressalva da 1ª rodada está resolvida.
  - A busca do dia é `inicio < fimDoDia and fim > inicioDoDia` com o piso `inicio >= inicioDoDia - 25 h` (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:50`; `plan.md:278-280`).
  - O piso está garantido pelo teto de 25 h da D19·5 (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:84`). Assim o índice `(org_id, profissional_id, inicio)` limita os dois lados da busca.
  - O `order by inicio, id` junto com o `limit 501` está escrito.
  - A busca continua certa mesmo se a dona mudar o fuso do estúdio: um bloqueio nunca passa de 25 h.
- A lista "escondidas" está boa: só `uuid`, no máximo 200, sem repetir, e o servidor ignora quem não é coluna visível. Ela não vai ao banco e não gera tabela.
- Ressalva nova: a leitura das colunas (as M pessoas) não tem `limit`.
  - Por isso a lista de colunas à vista que o servidor manda ao banco também não tem tamanho máximo. Ela vai no endereço do pedido, e cada `uuid` ocupa 37 caracteres.
  - Isso contraria "listas sempre paginadas" (`ARCHITECTURE.md` §5).
  - Recomendo fixar um teto para as colunas (por exemplo 200, o mesmo das escondidas), lidas com `limit` teto + 1 e com aviso quando passar. Hoje `plan.md:339` e `:348` não dizem isso.

**D7 · bloqueios das outras colunas em duas camadas: Libera**
- A exceção de `membros`, que só tem a camada do servidor, está escrita com o gatilho de revisão (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:54`).

**D14 · `nome_exibicao`: Libera**
- A regra agora exige igualdade com `btrim`, de 1 a 60 caracteres, e barra caracteres de controle (D19·10).
- O ADR diz que a coluna nasce legível por todo membro do estúdio (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:61`).
- Não há novo `grant`, como confere com `20261128002045_politicas_base.sql:21-22`.

**D15 · passo de 15 min: Libera**
- A regra do banco usa `extract(epoch …) % 900` e proíbe `extract(minute …)` (D19·4).
- O ADR registra que quebrar a regra dá `23514`, que vira `erro_interno`, como defesa atrás do servidor (bate com `src/data/erros.ts:39-46`).
- A janela de datas 2000–2099 e o teste dos fusos fecham a premissa do passo.
- O pgTAP 130 testa em duas configurações de fuso da conexão (`plan.md:296`).

**D4 · "Desfazer" por recriação: Libera**
- Os custos estão escritos em `docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:51`:
  - outro `id`, e duas linhas sem ligação no registro;
  - `criado_por` e `criado_em` passam a ser de quem desfez;
  - a recriação passa por todas as travas de novo.

**D19 e o resto do banco: Libera com ressalvas** (volta ao Arquiteto)
- Itens corretos:
  - `org_id default app.estudio_da_sessao()`: `authenticated` executa a função (`20261128002043_trava_por_estudio.sql:70`).
  - "É coluna" numa condição só, que lê `membros` com a trava valendo (o `membros_ler` entrega o próprio estúdio).
  - `btree_gist` no esquema `extensions`: o `010_` só confere `public` e `app` (`010_base_estrutura_test.sql:93-125`).
  - Toda função de gatilho nova com `revoke all`.
  - Nenhum gatilho de "mesmo dia" no banco.
  - O custo da ligação sem cascata (o apagar travado com `23503`, inclusive o pedido de apagar dados do RGPD) está nas Consequências (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:99-103`).
- Ressalva nova: a D19·2 começa com `revoke all` e só concede `insert` e `update` por coluna. Faltam `grant select` e `grant delete` em `public.bloqueios` (`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:84`; `plan.md:261-262` e `:287`).
  - As políticas de ler e de apagar existem, mas sem esses privilégios ler e apagar dão `42501`.
  - O `update` também precisa de `select` nas colunas que o filtro usa (`id`, `profissional_id`).
  - Basta acrescentar à D19·2: `grant select, delete on public.bloqueios to authenticated`.

**ADR 0021 · filtro da própria coluna: Libera**
- Os bloqueios das colegas são filtrados nas duas camadas, provadas separadamente: o pgTAP 140 mostra a política recusando mesmo quando a consulta pede todas as colunas (`docs/adr/0021-agenda-profissional-so-a-propria-coluna.md:39-42`).
- A lista de colegas é filtrada só no servidor, com o risco aceito e o gatilho de revisão escritos (`docs/adr/0021-agenda-profissional-so-a-propria-coluna.md:43-47`).

Não verificado:
- Não rodei nenhuma migration, nem `pnpm db:test`, nem o banco local.
- Não vi o plano de consulta (`explain`) da busca com o piso de 25 h.
- Não confirmei que o `btree_gist` está disponível na imagem local.
- Não confirmei como `[[:cntrl:]]` se comporta no idioma e codificação do banco do Supabase.
- Não medi o tamanho máximo que o endereço do pedido ao banco aceita com a lista de colunas.
- Conferi os fusos com o tzdata do sistema (2026–2030), não com o do Postgres da imagem do Supabase.
- Não comparei o resto do `plan.md` e o `tasks.md` com a D19, linha a linha, além das linhas citadas.
