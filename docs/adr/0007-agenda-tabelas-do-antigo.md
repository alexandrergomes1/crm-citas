# ADR 0007 · Agenda: tabelas do antigo, nome de exibição, matriz e `public.bloqueios`

- **Status:** **Conferido na T25** (Engenheiro de dados que não escreveu: Libera com ressalvas; as três ressalvas
  corrigidas em 29/11/2026: comentário do `140_`, este cabeçalho e a seção "Alinhamento", e o caso `23503` no `140_`) ·
  decisões técnicas (`AGENTS.md` §5) · 28/11/2026, dentro da spec aprovada
  `specs/20261128-020000-agenda/spec.md` (§7, RN-03, RN-04, RN-07, RN-09, RF-09, RF-21; CA-02, CA-03, CA-10, CA-13,
  CA-14) e da resposta **E74** do dono (28/11/2026, https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68: "Se agendou
  as 01:00, vai continuar as 01:00. Nosso calendário não regride de horário de verão e é fixo.").
- **Autor:** Engenheiro de dados · **Norma:** boas práticas oficiais do Postgres (tipos de data e hora, `CHECK`,
  `EXCLUDE USING gist`, privilégio por coluna, RLS) e do Supabase (guias "Row Level Security", "Securing your API",
  "Testing"); OWASP ASVS 4.0.3 V4.1.3, V4.1.5, V5.1.3, V5.1.4; RGPD art. 5(1)(c).
- **Dentro de:** `plan.md` §4 e ADR 0006 (D2, D3, D7, D14, D15, D19), já reescrito pelo Arquiteto com a E74 (commits
  `b7d69a9` e `79ce0aa`), e ADR 0021. Ressalvas de `revisao-dados.md` (1ª e 2ª rodadas) e de `revisao-seguranca.md` (D19, ressalva
  1) aplicadas abaixo, item por item.
- **Conferência (E16·1):** T25 · Engenheiro de dados que não escreveu, item por item: **Libera com ressalvas**,
  corrigidas (acima); o relatório entra em `specs/20261128-020000-agenda/revisao-dados.md` pelo Documentador. A parte
  do Auditor de risco na T25 não foi informada a este papel.
- **Projeto antigo:** **nada copiado e nenhum arquivo aberto.** A spec §7 cita as tabelas do antigo pelo nome, não por
  migration; o repositório antigo não está nesta máquina. As decisões abaixo saem da descrição da spec §7.
- **Aviso ao dono:** em uma linha, pelo Gerente de projeto (`AGENTS.md` §3 regra 3).

## Migrations (nomes finais)
`20261128230716_agenda_nome_exibicao` (M1) · `20261128230718_agenda_permissoes` (M2) ·
`20261128230721_agenda_bloqueios` (M3). Criadas com `pnpm exec supabase migration new`, depois de `20261128035000`.

## Decisões

| # | Decisão | Motivo e norma |
|---|---|---|
| D1 | **Por tabela do antigo (spec §7, CA-10):** `time_blocks` **reescrita** como `public.bloqueios` (ficam estúdio, profissional, início, fim, motivo, autor; saem `resource_id`, `location_id`, `repeat_rule`, tipo e cor). `staff_members` **descartada** (as colunas vêm de `public.membros`, E26·3·A; e-mail, telefone, cor e comissão não são da Agenda). `staff_shifts`, `time_block_types`, `resources`, `agenda_waitlist` **adiadas** (fora da v1; `time_block_types` tem dinheiro, `is_paid`). `appointments` fica para a spec do Agendamento. Migration só para a reescrita | `AGENTS.md` §3 regra 4 (nada copiado); minimização (RGPD art. 5(1)(c)); spec §7 |
| D2 | **M1 · `public.membros.nome_exibicao`** `text null`, restrição `membros_nome_exibicao_forma`: `nome_exibicao = btrim(nome_exibicao) and char_length between 1 and 60 and nome_exibicao !~ '[[:cntrl:]]'`. **Sem `grant` novo** (o `update` por coluna segue só em `papel, ativo`); legível por todo membro do estúdio pelo `grant select` e `membros_ler` já existentes (exceção do ADR 0006 · D7). Nulo = "Sem nome" na tela (E71·3·A). Sem gatilho de registro (ninguém grava na v1) | ADR 0006 · D14 e D19·10; ressalva D14 da `revisao-dados.md` (igualdade com `btrim` e sem controle); conferido no banco local: `[[:cntrl:]]` pega também o controle C1 U+0085 (pgTAP 160) |
| D3 | **M2 · matriz:** as 4 chaves `agenda.ver/.criar/.editar/.remover` em `app.chaves_permissao`; as 8 linhas do `plan.md` §2.1 em `app.matriz_permissoes` (recepção `todos`, profissional `proprios`; a dona sem linha); as 3 ações que gravam em `app.acoes_que_gravam` (`agenda.bloqueio.criar`, `.alterar`, `.excluir`). Linha do `110_` entre os marcadores = `JSON.stringify(exportarMatriz())` das 8 linhas | ADR 0020 · D4, D7, D8; ADR 0021; molde `20261128035000_matriz_permissoes.sql`. Prova de divergência: tirar uma linha da M2 deixa o `110_` vermelho (feito e desfeito, T5) |
| D4 | **M3 · `public.bloqueios`**: `id uuid` (padrão `gen_random_uuid()`), `org_id uuid not null default app.estudio_da_sessao()`, `profissional_id uuid not null`, **`inicio` e `fim` `timestamp without time zone`** (hora de parede do estúdio, E74, D10), `motivo text null` (até 200), `criado_por uuid not null default auth.uid()`, `criado_em timestamptz not null default now()` | ADR 0006 · D19·1; porta 2 (`ARCHITECTURE.md` §4): estúdio e autor vêm da sessão |
| D5 | **Privilégio:** `revoke all` de `public`, `anon`, `authenticated` e **`service_role`**; `grant select, delete` a `authenticated`; `grant insert (profissional_id, inicio, fim, motivo)` e `grant update (profissional_id, inicio, fim, motivo)`. Ninguém com login grava `id`, `org_id`, `criado_por` ou `criado_em` (recusa `42501`). RLS ligada e forçada. **Políticas** `bloqueios_ler`, `_criar`, `_alterar`, `_apagar`, todas `to authenticated`, com `S` e `(select app.pode(chave, alcance))` (uma vez por consulta), e `proprios` = `profissional_id = (select auth.uid())`; ao alterar, a linha antiga (`using`) e a nova (`with check`) passam por `agenda.editar` | ADR 0006 · D6, D7, D19·2; ADR 0021; ressalvas D19 (2ª rodada de dados: `grant select, delete`) e D19·1 da `revisao-seguranca.md` (`revoke` de `service_role`, conferido: o Supabase local dá `arwdDxtm` a `anon`, `authenticated` e `service_role` por padrão em `public`) |
| D6 | **"É coluna" numa condição só**, dentro do `with check` de criar e de alterar: `exists` em `public.membros` (com `membros_ler` valendo) do mesmo `org_id`, `user_id = profissional_id`, `ativo` e papel `dona` ou `profissional`. Mudar papel ou `ativo` depois não reconfere bloqueios antigos. Ligação composta `(org_id, profissional_id) → membros (org_id, user_id)` **sem cascata**: apagar membro, conta ou estúdio com bloqueio dá `23503` (`erro_interno`; a dona apagando membro com bloqueio, provado no pgTAP 140) | ADR 0006 · D8, D19·3, D19·9; RN-07, CA-02, CA-14. Custo (RGPD art. 17) já nas Consequências do ADR 0006 |
| D7 | **Registro (porta 6):** gatilho `bloqueios_registro` `after insert or update or delete for each row execute function app.registrar_mudanca('id')`; nenhuma função de gatilho nova (nada a revogar). O motivo nunca vai ao registro; no `update`, só os nomes das colunas que mudaram | RF-09, RF-25, RF-27; ADR 0018 · D7; ADR 0019 · D5 |
| D8 | **Regras de tabela** (nomes das restrições): `bloqueios_fim_depois_do_inicio` (`fim > inicio`), `bloqueios_minimo_5_min`, **`bloqueios_maximo_24_h`** (`fim - inicio <= 24 h`), **`bloqueios_mesmo_dia`** (`fim <= date_trunc('day', inicio) + 1 dia`: termina até as 24:00 do dia em que começa), `bloqueios_passo_15_min` (`extract(epoch from inicio) % 900 = 0` e o mesmo para `fim`), `bloqueios_motivo_tamanho` (≤ 200), `bloqueios_sem_sobrepor` (`exclude using gist (org_id with =, profissional_id with =, tsrange(inicio, fim, '[)') with &&)`; encostar não é conflito). `btree_gist` com `create extension if not exists ... with schema extensions` (disponível no banco local, 1.7). Erros: `23514` → `erro_interno` (defesa atrás do servidor, que recusa antes com `entrada_invalida`), `23P01` → `conflito` | RN-03, RN-04, RN-09; ADR 0006 · D19·4, ·5, ·7 (com a E74, D10); ressalvas D3, D15 e "resto do banco" da `revisao-dados.md` |
| D9 | **Índices:** `bloqueios_coluna_inicio_idx (org_id, profissional_id, inicio)` (leitura do dia e a chave estrangeira) e o índice gist da exclusão (começa por `org_id`, como o `010_` exige). **Leitura do dia** (T14): `org_id`, `profissional_id in (...)`, `inicio >= dia 00:00 and inicio < dia seguinte 00:00`, `order by inicio, id`, `limit 501`. Com o "mesmo dia" (D8), todo bloqueio do dia começa nele, e o índice limita os dois lados sem piso extra | ADR 0006 · D3 (com a E74); ressalva D3 da `revisao-dados.md` |
| D10 | **Hora de parede (E74).** `inicio` e `fim` são data e hora local do estúdio, **sem fuso e sem conversão para UTC**. Todo dia tem 24 h (96 passos), também nos dias de troca de horário: 01:00 no dia em que o relógio volta existe uma vez só, e 01:00–01:15 no dia em que ele adianta existe. O fuso do estúdio só serve para saber "hoje" e "agora" (servidor e tela). Num `timestamp` sem fuso, o `epoch` é nominal e **não depende do `TimeZone` da conexão** (provado no pgTAP 130 com `TimeZone` `UTC` e `+00:07`). **O servidor manda o texto local sem deslocamento** (`AAAA-MM-DDTHH:MM`, ADR 0006 · D15): o Postgres **ignora calado** um deslocamento escrito no texto de um `timestamp` (`'10:00+05'` vira 10:00, conferido), e um valor do tipo `timestamptz` seria convertido pelo `TimeZone` da conexão; o esquema do servidor (porta 4, T15 e T16) tem de recusar texto com deslocamento ou `Z`. "Mesmo dia" mora **também** no banco (D8; ADR 0006 · D19·5 e ·6): com hora de parede, mudar o fuso do estúdio não muda o dia de nenhum bloqueio, que era o motivo de antes para deixá-lo só no domínio | Resposta E74 do dono; documentação do Postgres, "Date/Time Types" (`timestamp without time zone`, deslocamento ignorado na entrada) e `EXTRACT(epoch)` (nominal para `timestamp`); ASVS V5.1.3 (validar no servidor) |

## Alinhamento com o ADR 0006 (reescrito pela E74, `b7d69a9` e `79ce0aa`)
Os pontos que este ADR levantou ao Arquiteto estão resolvidos no ADR 0006; nenhum conflito aberto.
1. **D19·5:** teto de 24 h e `bloqueios_mesmo_dia`, com os nomes da D8 deste ADR.
2. **D19·6:** "mesmo dia" no domínio **e** no banco (`check`), sem gatilho.
3. **D19·0 e D19·7:** `inicio`/`fim` em `timestamp without time zone`; exclusão por `tsrange`.
4. **D3:** busca do dia em hora de parede, `inicio >= dia 00:00 and inicio < dia seguinte 00:00` (D9), sem o piso de
   25 h.
5. **D15:** 96 horários iguais em todo dia; o servidor recebe `AAAA-MM-DDTHH:MM` sem fuso e recusa deslocamento ou `Z`
   com `entrada_invalida` (o que a D10 pede, porque o Postgres ignora o deslocamento calado).
6. **RN-02:** nenhum bloqueio cruza a meia-noite; a regra continua para o Agendamento, que decide na spec dele.

## Consequências
- Um bloqueio no dia em que o relógio volta (ex.: 01:00–02:00 em Lisboa, 25/10/2026) dura 1 h na agenda e 2 h no
  relógio real; no dia em que adianta, 01:00–01:15 existe na agenda e não no relógio. Risco aceito pela E74. Lembretes
  e mensagens (spec futura) precisam converter a hora de parede para o instante real com o fuso do estúdio.
- Se a dona mudar o fuso do estúdio, os bloqueios ficam na mesma hora de parede (E74).
- `nome_exibicao`: o espaço sem quebra (U+00A0) nas pontas e o espaço de largura zero (U+200B) **passam** na regra da
  D19·10 (conferido no banco local). Fica para o módulo Equipe, que grava o campo, validar no domínio.
- Ligação sem cascata trava o "apagar os meus dados" (ADR 0006, Consequências; pendência da Equipe e da vida do
  estúdio).
- `membros_ler` continua entregando os nomes de todo o estúdio a todo membro (exceção do ADR 0006 · D7 e do ADR 0021).
- Para desfazer qualquer linha: ADR novo que a substitui, com o motivo; migration nova, nunca edição destas depois do
  merge (ADR 0019 · D9).

## Provas (`supabase/tests/database/`)
`110_` (linha da matriz), `120_agenda_bloqueios_isolamento_test.sql` (23), `130_agenda_bloqueios_regras_test.sql`
(55), `140_agenda_bloqueios_permissoes_test.sql` (41), `150_registro_bloqueios_test.sql` (11),
`160_agenda_nome_exibicao_test.sql` (24). O `010_` passou sem mudança (as funções do `btree_gist` ficam em
`extensions`, fora das listas).

## Não verificado
- O plano de consulta (`explain`) da leitura do dia: fica para a T14, com a consulta do PostgREST.
- O custo de `app.pode(...)` em cada política com muitas linhas.
- O comportamento de `[[:cntrl:]]` no banco online (só o local, `en_US.UTF-8`, foi visto).
- `pnpm db:test` inteiro: a primeira etapa (`supabase/matriz/matriz.test.ts`) depende da `matriz.ts` da T6, feita em
  outra pasta.
