-- Agenda · spec 20261128-020000-agenda · RF-21, CA-02 · plan.md §4.1 e §4.4 · ADR 0006 · D14, D19·10 · ADR 0007 · D2.
-- public.membros.nome_exibicao: isolado por estúdio (A não lê o de B); ninguém com login grava o campo, nem a dona;
-- anon nada; 1 a 60 caracteres, sem espaço nas pontas e sem caractere de controle.
-- Molde oficial: https://supabase.com/docs/guides/local-development/testing/overview
-- Login simulado: set_config('request.jwt.claims') + set local role authenticated (é o que auth.uid() lê).
begin;
select plan(24);

-- Preparo (como postgres): pessoas e estúdios fictícios, escritos do zero (RG-07). Nomes fictícios.
-- A = ...0a · B = ...0b · a1 dona A · a3 profissional A · b1 dona B · f1 profissional em A (atual) e recepção em B
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'a3@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000f1', 'f1@exemplo.test');

insert into public.estudios (org_id, nome, moeda, idioma, fuso_horario) values
  ('00000000-0000-0000-0000-00000000000a', 'Estudio A', 'EUR', 'pt', 'Europe/Lisbon'),
  ('00000000-0000-0000-0000-00000000000b', 'Estudio B', 'EUR', 'es', 'Europe/Madrid');

insert into public.membros (org_id, user_id, papel, ativo, estudio_atual, nome_exibicao) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a1', 'dona', true, true, 'Ana Teste'),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3', 'profissional', true, true, 'Inês Côrte-Real'),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1', 'dona', true, true, 'Bia Teste'),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000f1', 'profissional', true, true, null),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000f1', 'recepcao', true, false, 'Fê de B');

-- Estrutura e privilégio (D14: sem grant novo)
select col_is_null('public', 'membros', 'nome_exibicao', 'nome_exibicao aceita nulo (a tela mostra "Sem nome")');
select col_type_is('public', 'membros', 'nome_exibicao', 'text', 'nome_exibicao é text');
select is(
  (select count(*)::int from information_schema.role_column_grants
    where table_schema = 'public' and table_name = 'membros' and column_name = 'nome_exibicao'
      and grantee in ('authenticated', 'anon') and privilege_type in ('INSERT', 'UPDATE')),
  0, 'ninguém com login cria nem altera nome_exibicao');

-- dona de A: lê os nomes de A, nunca o de B
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select set_eq(
  $$select nome_exibicao from public.membros where nome_exibicao is not null$$,
  array['Ana Teste', 'Inês Côrte-Real'], 'dona de A lê só os nomes de A');
select is((select count(*)::int from public.membros where org_id = '00000000-0000-0000-0000-00000000000b'),
  0, 'dona de A não lê nome de B');
select throws_ok(
  $$update public.membros set nome_exibicao = 'Outro' where user_id = '00000000-0000-0000-0000-0000000000a3'$$,
  '42501', null, 'nem a dona grava o nome de exibição nesta spec');
select throws_ok(
  $$update public.membros set nome_exibicao = 'Outro' where user_id = '00000000-0000-0000-0000-0000000000a1'$$,
  '42501', null, 'a dona não grava o próprio nome de exibição');
reset role;

-- profissional a3
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
set local role authenticated;
select throws_ok(
  $$update public.membros set nome_exibicao = 'Outro' where user_id = '00000000-0000-0000-0000-0000000000a3'$$,
  '42501', null, 'a profissional não grava o próprio nome de exibição');
select is((select count(*)::int from public.membros where org_id = '00000000-0000-0000-0000-00000000000b'),
  0, 'profissional de A não lê nome de B');
reset role;

-- f1: escolheu A; lê o próprio vínculo de B (membros_ler), mas nunca o nome de b1
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000f1","role":"authenticated"}', true);
set local role authenticated;
select results_eq(
  $$select nome_exibicao from public.membros where org_id = '00000000-0000-0000-0000-00000000000b'$$,
  array['Fê de B'], 'f1 vê só o próprio vínculo em B, não o nome das pessoas de B');
reset role;

-- sem login
select set_config('request.jwt.claims', '', true);
set local role anon;
select throws_ok('select nome_exibicao from public.membros', '42501', null, 'sem login não lê nome de exibição');
reset role;

-- Forma do campo (D19·10), como postgres
select throws_ok($$update public.membros set nome_exibicao = '' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'vazio é recusado');
select throws_ok($$update public.membros set nome_exibicao = '   ' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'só espaços é recusado');
select throws_ok($$update public.membros set nome_exibicao = ' Fê' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'espaço no começo é recusado');
select throws_ok($$update public.membros set nome_exibicao = 'Fê ' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'espaço no fim é recusado');
select throws_ok($$update public.membros set nome_exibicao = E'F\tê' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'tabulação é recusada');
select throws_ok($$update public.membros set nome_exibicao = E'Fê\nX' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'quebra de linha é recusada');
select throws_ok($$update public.membros set nome_exibicao = 'F' || chr(127) where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'DEL (7F) é recusado');
select throws_ok($$update public.membros set nome_exibicao = 'F' || chr(133) || 'X' where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, 'controle C1 (U+0085) é recusado');
select throws_ok($$update public.membros set nome_exibicao = repeat('a', 61) where user_id = '00000000-0000-0000-0000-0000000000f1'
                    and org_id = '00000000-0000-0000-0000-00000000000a'$$, '23514', null, '61 caracteres é recusado');
select lives_ok($$update public.membros set nome_exibicao = repeat('é', 60) where user_id = '00000000-0000-0000-0000-0000000000f1'
                   and org_id = '00000000-0000-0000-0000-00000000000a'$$, '60 caracteres (com acento) é aceito');
select lives_ok($$update public.membros set nome_exibicao = 'F' where user_id = '00000000-0000-0000-0000-0000000000f1'
                   and org_id = '00000000-0000-0000-0000-00000000000a'$$, '1 caractere é aceito');
select lives_ok($$update public.membros set nome_exibicao = 'Fê da Silva' where user_id = '00000000-0000-0000-0000-0000000000f1'
                   and org_id = '00000000-0000-0000-0000-00000000000a'$$, 'espaço no meio é aceito');
select lives_ok($$update public.membros set nome_exibicao = null where user_id = '00000000-0000-0000-0000-0000000000f1'
                   and org_id = '00000000-0000-0000-0000-00000000000a'$$, 'nulo é aceito');

select * from finish();
rollback;
