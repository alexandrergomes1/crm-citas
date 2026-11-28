-- Agenda · spec 20261128-020000-agenda · CA-02 e CA-03 · plan.md §4.4 · ADR 0007 · D4 e D5.
-- Isolamento de public.bloqueios: A não lê, não cria, não altera e não apaga de B; sem papel, sem login e
-- service_role, nada. Molde: supabase/moldes/isolamento_tabela_test.sql, adaptado: org_id não se grava (vem da
-- sessão, privilégio por coluna), então "criar em B" é provado de dois jeitos (org_id enviado e profissional de B).
-- Molde oficial: https://supabase.com/docs/guides/local-development/testing/overview
-- Login simulado: set_config('request.jwt.claims') + set local role authenticated (é o que auth.uid() lê).
-- Cabeçalhos do servidor em request.headers (x-acao, x-pedido): o gatilho de registro exige os dois.
begin;
select plan(23);

-- Preparo (como postgres): pessoas e estúdios fictícios, escritos do zero (RG-07); igual ao 020_.
-- A = ...0a · B = ...0b · a1 dona A · a2 recepção A · a3 profissional A · b1 dona B
-- c1 e e1 sem papel · d1 vínculo inativo em A · f1 profissional em A (atual) e recepção em B
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a2', 'a2@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'a3@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000d1', 'd1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000e1', 'e1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000f1', 'f1@exemplo.test');

insert into public.estudios (org_id, nome, moeda, idioma, fuso_horario) values
  ('00000000-0000-0000-0000-00000000000a', 'Estudio A', 'EUR', 'pt', 'Europe/Lisbon'),
  ('00000000-0000-0000-0000-00000000000b', 'Estudio B', 'EUR', 'es', 'Europe/Madrid');

insert into public.membros (org_id, user_id, papel, ativo, estudio_atual) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a1', 'dona', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a2', 'recepcao', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1', 'dona', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000d1', 'recepcao', false, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000f1', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000f1', 'recepcao', true, false);

-- Um bloqueio em A (coluna a3) e um em B (coluna b1). O estúdio vem da sessão de quem grava.
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.criar","x-pedido":"12000000-0000-0000-0000-000000000001"}', true);
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
insert into public.bloqueios (id, profissional_id, inicio, fim, motivo) values
  ('12a00000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a3',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00', 'Almoço');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000b1","role":"authenticated"}', true);
insert into public.bloqueios (id, profissional_id, inicio, fim, motivo) values
  ('12b00000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000b1',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00', 'Reunião');

-- Estrutura e privilégio (D19·2)
select is((select org_id from public.bloqueios where id = '12a00000-0000-0000-0000-000000000001'),
  '00000000-0000-0000-0000-00000000000a'::uuid, 'org_id vem da sessão (dona de A grava em A)');
select table_privs_are('public', 'bloqueios', 'authenticated', array['SELECT', 'DELETE'],
  'authenticated lê e apaga bloqueios (criar e alterar só por coluna)');
select table_privs_are('public', 'bloqueios', 'anon', array[]::text[], 'anon sem privilégio em bloqueios');
select table_privs_are('public', 'bloqueios', 'service_role', array[]::text[],
  'service_role sem privilégio em bloqueios (a Agenda não tem tarefa interna)');
select is(
  (select array_agg(privilege_type || ' ' || column_name order by privilege_type, column_name)
     from information_schema.role_column_grants
    where grantee = 'authenticated' and table_schema = 'public' and table_name = 'bloqueios'
      and privilege_type in ('INSERT', 'UPDATE')),
  array['INSERT fim', 'INSERT inicio', 'INSERT motivo', 'INSERT profissional_id',
        'UPDATE fim', 'UPDATE inicio', 'UPDATE motivo', 'UPDATE profissional_id'],
  'authenticated cria e altera só profissional_id, inicio, fim e motivo');
select is(
  (select count(*)::int from information_schema.role_column_grants
    where grantee in ('anon', 'service_role') and table_schema = 'public' and table_name = 'bloqueios'),
  0, 'anon e service_role sem privilégio em coluna de bloqueios');

-- dona de A
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select results_eq('select id from public.bloqueios',
  array['12a00000-0000-0000-0000-000000000001'::uuid], 'dona de A lê só o bloqueio de A');
select is((select count(*)::int from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000b'),
  0, 'A não lê bloqueios de B, nem pedindo B');
select throws_ok(
  $$insert into public.bloqueios (org_id, profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1',
            '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  '42501', null, 'A não cria em B mandando org_id (o estúdio não vem do pedido)');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000b1', '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  '42501', null, 'A não cria bloqueio para profissional de B (RN-07, CA-02)');
select results_eq(
  $$with u as (update public.bloqueios set motivo = 'Invadido'
                where org_id = '00000000-0000-0000-0000-00000000000b' returning 1)
    select count(*)::int from u$$,
  array[0], 'A não altera bloqueio de B (0 linhas)');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000b1'
     where id = '12a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'A não passa o próprio bloqueio para profissional de B (RN-07)');
select throws_ok(
  $$update public.bloqueios set org_id = '00000000-0000-0000-0000-00000000000b'
     where id = '12a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'ninguém muda o org_id (privilégio por coluna)');
select results_eq(
  $$with u as (delete from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000b' returning 1)
    select count(*)::int from u$$,
  array[0], 'A não apaga bloqueio de B (0 linhas)');
reset role;
select is((select count(*)::int from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000b'),
  1, 'B continua com o seu bloqueio');

-- f1: profissional em A (escolhido) e recepção em B (não escolhido): a sessão vale só para A
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000f1","role":"authenticated"}', true);
set local role authenticated;
select is((select count(*)::int from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000b'),
  0, 'quem tem papel em B mas escolheu A não lê B');
reset role;

-- pessoa sem papel
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000c1","role":"authenticated"}', true);
set local role authenticated;
select is_empty('select 1 from public.bloqueios', 'sem papel não lê bloqueios');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  '42501', null, 'sem papel não cria bloqueio');
reset role;

-- vínculo inativo
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000d1","role":"authenticated"}', true);
set local role authenticated;
select is_empty('select 1 from public.bloqueios', 'vínculo inativo não lê bloqueios');
reset role;

-- sem login
select set_config('request.jwt.claims', '', true);
set local role anon;
select throws_ok('select 1 from public.bloqueios', '42501', null, 'sem login não lê bloqueios');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  '42501', null, 'sem login não cria bloqueio');
select throws_ok($$delete from public.bloqueios$$, '42501', null, 'sem login não apaga bloqueios');
reset role;

-- service_role (passa por cima da RLS, por isso fica sem privilégio nenhum)
set local role service_role;
select throws_ok('select 1 from public.bloqueios', '42501', null, 'service_role não lê bloqueios');
reset role;

select * from finish();
rollback;
