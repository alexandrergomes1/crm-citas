-- Agenda · spec 20261128-020000-agenda · CA-03, CA-13, CA-14 · plan.md §2.1, §2.4 e §4.4 · ADR 0006 · D6, D7 ·
-- ADR 0021 · ADR 0007 · D5. Chave e alcance nas políticas de public.bloqueios: dona e recepção em qualquer coluna;
-- profissional só na própria, ao ler, criar, alterar (linha antiga e nova; mover para outra coluna e de volta) e
-- apagar. A política sozinha (sem o servidor) entrega à profissional só as linhas dela. Chave tirada da matriz → nada.
-- Molde oficial: https://supabase.com/docs/guides/local-development/testing/overview
-- Login simulado: set_config('request.jwt.claims') + set local role authenticated (é o que auth.uid() lê).
begin;
select plan(41);

-- Preparo (como postgres): pessoas e estúdios fictícios, escritos do zero (RG-07).
-- A = ...0a · B = ...0b · a1 dona A · a2 recepção A · a3 profissional A
-- f1 profissional em A (atual) e recepção em B · b1 dona B
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a2', 'a2@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'a3@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000f1', 'f1@exemplo.test');

insert into public.estudios (org_id, nome, moeda, idioma, fuso_horario) values
  ('00000000-0000-0000-0000-00000000000a', 'Estudio A', 'EUR', 'pt', 'Europe/Lisbon'),
  ('00000000-0000-0000-0000-00000000000b', 'Estudio B', 'EUR', 'es', 'Europe/Madrid');

insert into public.membros (org_id, user_id, papel, ativo, estudio_atual) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a1', 'dona', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a2', 'recepcao', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000f1', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000f1', 'recepcao', true, false),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1', 'dona', true, true);

select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.criar","x-pedido":"14000000-0000-0000-0000-000000000001"}', true);

-- Bloqueios de base: P3 na coluna a3, PF na coluna f1, PD na coluna da dona, PB na coluna b1 (estúdio B).
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
insert into public.bloqueios (id, profissional_id, inicio, fim) values
  ('14a00000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-0000000000a3',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00'),
  ('14a00000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-0000000000f1',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00'),
  ('14a00000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000a1',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000b1","role":"authenticated"}', true);
insert into public.bloqueios (id, profissional_id, inicio, fim) values
  ('14b00000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000b1',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00');

-- dona de A: tudo, em qualquer coluna (ADR 0020 · D4)
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select is((select count(*)::int from public.bloqueios), 3, 'dona lê as 3 colunas de A');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 14:00:00', '2026-12-01 15:00:00')$$,
  'dona cria na coluna de uma profissional');
select results_eq(
  $$with u as (update public.bloqueios set motivo = 'Curso' where id = '14a00000-0000-0000-0000-0000000000f1' returning 1)
    select count(*)::int from u$$,
  array[1], 'dona altera bloqueio de outra coluna');
select results_eq(
  $$with u as (delete from public.bloqueios
                where profissional_id = '00000000-0000-0000-0000-0000000000a3'
                  and inicio = '2026-12-01 14:00:00' returning 1)
    select count(*)::int from u$$,
  array[1], 'dona apaga bloqueio de outra coluna');
reset role;

-- recepção de A: agenda.* todos (E26·2·A)
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a2","role":"authenticated"}', true);
set local role authenticated;
select is((select count(*)::int from public.bloqueios), 3, 'recepção lê as 3 colunas de A');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 14:00:00', '2026-12-01 15:00:00')$$,
  'recepção cria em qualquer coluna');
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000f1',
                                         inicio = '2026-12-01 16:00:00', fim = '2026-12-01 17:00:00'
                where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'recepção move o bloqueio de a3 para a coluna de f1');
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a3',
                                         inicio = '2026-12-01 10:00:00', fim = '2026-12-01 11:00:00'
                where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'recepção move de volta para a coluna de a3');
select results_eq(
  $$with u as (delete from public.bloqueios
                where profissional_id = '00000000-0000-0000-0000-0000000000f1'
                  and inicio = '2026-12-01 14:00:00' returning 1)
    select count(*)::int from u$$,
  array[1], 'recepção apaga em qualquer coluna');
reset role;

-- profissional a3: agenda.* proprios (ordem de 28/11, E58·A, E26·2·A; ADR 0021)
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
set local role authenticated;
select results_eq('select id from public.bloqueios',
  array['14a00000-0000-0000-0000-000000000003'::uuid],
  'profissional que pede todas as linhas recebe só as dela (a política sozinha, CA-13)');
select is((select count(*)::int from public.bloqueios
            where profissional_id in ('00000000-0000-0000-0000-0000000000f1', '00000000-0000-0000-0000-0000000000a1')),
  0, 'profissional não lê as colunas das colegas nem pedindo por elas');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 14:00:00', '2026-12-01 15:00:00')$$,
  'profissional cria na própria coluna');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 18:00:00', '2026-12-01 19:00:00')$$,
  '42501', null, 'profissional não cria na coluna de outra pessoa');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a1', '2026-12-01 18:00:00', '2026-12-01 19:00:00')$$,
  '42501', null, 'profissional não cria na coluna da dona');
select results_eq(
  $$with u as (update public.bloqueios set motivo = 'Pessoal' where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'profissional altera o próprio bloqueio');
select results_eq(
  $$with u as (update public.bloqueios set motivo = 'Invadido' where id = '14a00000-0000-0000-0000-0000000000f1' returning 1)
    select count(*)::int from u$$,
  array[0], 'profissional não altera bloqueio de outra coluna (0 linhas)');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000f1',
                                inicio = '2026-12-01 18:00:00', fim = '2026-12-01 19:00:00'
     where id = '14a00000-0000-0000-0000-000000000003'$$,
  '42501', null, 'profissional não move o próprio bloqueio para a coluna de outra pessoa (linha nova)');
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a3',
                                         inicio = '2026-12-01 18:00:00', fim = '2026-12-01 19:00:00'
                where id = '14a00000-0000-0000-0000-0000000000f1' returning 1)
    select count(*)::int from u$$,
  array[0], 'profissional não puxa para si o bloqueio de outra coluna (linha antiga, 0 linhas)');
select results_eq(
  $$with u as (delete from public.bloqueios where id = '14a00000-0000-0000-0000-0000000000f1' returning 1)
    select count(*)::int from u$$,
  array[0], 'profissional não apaga bloqueio de outra coluna (0 linhas)');
reset role;

-- A dona move o bloqueio de a3 para f1; a3 deixa de vê-lo e não o traz de volta; a dona traz.
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000f1',
                                         inicio = '2026-12-01 20:00:00', fim = '2026-12-01 21:00:00'
                where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'dona move o bloqueio de a3 para f1');
reset role;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
set local role authenticated;
select is((select count(*)::int from public.bloqueios where id = '14a00000-0000-0000-0000-000000000003'),
  0, 'depois de movido, a3 já não lê o bloqueio');
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a3'
                where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[0], 'a3 não traz de volta o bloqueio que já é de f1 (0 linhas)');
reset role;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select results_eq(
  $$with u as (update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a3',
                                         inicio = '2026-12-01 10:00:00', fim = '2026-12-01 11:00:00'
                where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'dona traz de volta para a3');
reset role;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
set local role authenticated;
select results_eq(
  $$with u as (delete from public.bloqueios where id = '14a00000-0000-0000-0000-000000000003' returning 1)
    select count(*)::int from u$$,
  array[1], 'profissional apaga o próprio bloqueio');
reset role;

-- f1: profissional em A (escolhido) e recepção em B: o alcance é o do papel no estúdio da sessão
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000f1","role":"authenticated"}', true);
set local role authenticated;
select results_eq(
  $$select distinct profissional_id from public.bloqueios$$,
  array['00000000-0000-0000-0000-0000000000f1'::uuid], 'f1 em A (profissional) lê só a própria coluna');
select ok(app.escolher_estudio('00000000-0000-0000-0000-00000000000b'), 'f1 escolhe B');
select results_eq('select id from public.bloqueios',
  array['14b00000-0000-0000-0000-0000000000b1'::uuid], 'f1 em B (recepção) lê a coluna de B e nada de A');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  '42501', null, 'f1 em B não é coluna (é recepção lá)');
reset role;

-- Chave tirada da matriz → nada (falha fechada, ASVS V4.1.5). Só nesta transação.
delete from app.matriz_permissoes where papel = 'recepcao' and chave like 'agenda.%';
delete from app.matriz_permissoes where papel = 'profissional' and chave = 'agenda.ver';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a2","role":"authenticated"}', true);
set local role authenticated;
select is_empty('select 1 from public.bloqueios', 'recepção sem agenda.ver não lê');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-02 10:00:00', '2026-12-02 11:00:00')$$,
  '42501', null, 'recepção sem agenda.criar não cria');
select results_eq(
  $$with u as (update public.bloqueios set motivo = 'x' where id = '14a00000-0000-0000-0000-0000000000a1' returning 1)
    select count(*)::int from u$$,
  array[0], 'recepção sem agenda.editar não altera');
select results_eq(
  $$with u as (delete from public.bloqueios where id = '14a00000-0000-0000-0000-0000000000a1' returning 1)
    select count(*)::int from u$$,
  array[0], 'recepção sem agenda.remover não apaga');
reset role;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
set local role authenticated;
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-02 10:00:00', '2026-12-02 11:00:00')$$,
  'profissional sem agenda.ver ainda cria na própria coluna (cada chave vale sozinha)');
select is_empty('select 1 from public.bloqueios', 'profissional sem agenda.ver não lê nem o próprio');
reset role;
-- Chave fora do catálogo: nem a dona (ADR 0020 · D2). Sem cascata da matriz para o catálogo: as linhas da
-- matriz com a chave saem antes, senão apagar a chave daria 23503.
delete from app.matriz_permissoes where chave = 'agenda.ver';
delete from app.chaves_permissao where chave = 'agenda.ver';
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select is_empty('select 1 from public.bloqueios', 'sem agenda.ver no catálogo, nem a dona lê');
reset role;

-- Ligação sem cascata (ADR 0007 · D6; ADR 0006 · D19·9): a dona apaga um membro que tem bloqueio → 23503
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
set local role authenticated;
select throws_ok(
  $$delete from public.membros
     where org_id = '00000000-0000-0000-0000-00000000000a' and user_id = '00000000-0000-0000-0000-0000000000f1'$$,
  '23503', null, 'a dona não apaga membro que tem bloqueio (sem cascata; vira erro_interno no servidor)');
reset role;
select is((select count(*)::int from public.membros
            where org_id = '00000000-0000-0000-0000-00000000000a' and user_id = '00000000-0000-0000-0000-0000000000f1'),
  1, 'o membro continua lá');

-- Conferência: o servidor não precisa estar certo para a política valer (as linhas continuam lá)
select is((select count(*)::int from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000a'),
  4, 'as linhas de A continuam lá (nada foi apagado pelas recusas)');
select is((select count(*)::int from public.bloqueios where org_id = '00000000-0000-0000-0000-00000000000b'),
  1, 'a linha de B continua lá');
select is((select count(*)::int from app.matriz_permissoes where chave like 'agenda.%'), 3,
  'só ficaram as 3 linhas da profissional nesta transação');
select is((select count(*)::int from app.chaves_permissao where chave like 'agenda.%'), 3,
  'só ficaram 3 chaves agenda.* nesta transação');

select * from finish();
rollback;
