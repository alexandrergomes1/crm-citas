-- Agenda · spec 20261128-020000-agenda · CA-14 (RN-03, RN-04, RN-07, RN-09) · plan.md §4.4 · ADR 0006 · D19 ·
-- ADR 0007 · D4 a D8. Cada regra do bloqueio no banco, ao criar E ao alterar. Quem grava é a dona (alcance todos),
-- para a recusa vir da regra e não da permissão (a permissão é o 140_).
-- 23514 = check · 23P01 = exclusão (sobrepor) · 42501 = RLS ou privilégio por coluna.
-- Molde oficial: https://supabase.com/docs/guides/local-development/testing/overview
-- Login simulado: set_config('request.jwt.claims') + set local role authenticated (é o que auth.uid() lê).
begin;
select plan(55);

-- Preparo (como postgres): pessoas e estúdios fictícios, escritos do zero (RG-07).
-- A = ...0a · B = ...0b · a1 dona A · a2 recepção A · a3 e f1 profissionais A · g1 profissional INATIVA em A
-- b1 dona B · c1 sem papel
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a2', 'a2@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'a3@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000f1', 'f1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a9', 'g1@exemplo.test');

insert into public.estudios (org_id, nome, moeda, idioma, fuso_horario) values
  ('00000000-0000-0000-0000-00000000000a', 'Estudio A', 'EUR', 'pt', 'Europe/Lisbon'),
  ('00000000-0000-0000-0000-00000000000b', 'Estudio B', 'EUR', 'es', 'Europe/Madrid');

insert into public.membros (org_id, user_id, papel, ativo, estudio_atual) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a1', 'dona', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a2', 'recepcao', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000f1', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a9', 'profissional', false, true),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1', 'dona', true, true);

-- Cabeçalhos do servidor (o gatilho de registro exige x-acao da lista e x-pedido).
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.criar","x-pedido":"13000000-0000-0000-0000-000000000001"}', true);

-- Dois bloqueios de base na coluna a3: X 10:00–11:00 e Y 12:00–13:00 (UTC).
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
insert into public.bloqueios (id, profissional_id, inicio, fim) values
  ('13a00000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000a3',
   '2026-12-01 10:00:00', '2026-12-01 11:00:00'),
  ('13a00000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000a3',
   '2026-12-01 12:00:00', '2026-12-01 13:00:00');

set local role authenticated;

-- Valores que a sessão põe (D19·1)
select results_eq(
  $$select org_id, criado_por from public.bloqueios where id = '13a00000-0000-0000-0000-000000000001'$$,
  $$values ('00000000-0000-0000-0000-00000000000a'::uuid, '00000000-0000-0000-0000-0000000000a1'::uuid)$$,
  'org_id e criado_por vêm da sessão');
select throws_ok(
  $$insert into public.bloqueios (id, profissional_id, inicio, fim)
    values ('13a00000-0000-0000-0000-0000000000ff', '00000000-0000-0000-0000-0000000000f1',
            '2026-12-01 08:00:00', '2026-12-01 09:00:00')$$,
  '42501', null, 'criar: id enviado é recusado (privilégio por coluna)');
select throws_ok(
  $$insert into public.bloqueios (org_id, profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000f1',
            '2026-12-01 08:00:00', '2026-12-01 09:00:00')$$,
  '42501', null, 'criar: org_id enviado é recusado, mesmo o do próprio estúdio');
select throws_ok(
  $$insert into public.bloqueios (criado_por, profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a2', '00000000-0000-0000-0000-0000000000f1',
            '2026-12-01 08:00:00', '2026-12-01 09:00:00')$$,
  '42501', null, 'criar: criado_por enviado é recusado (ninguém grava outro autor)');
select throws_ok(
  $$insert into public.bloqueios (criado_em, profissional_id, inicio, fim)
    values (now(), '00000000-0000-0000-0000-0000000000f1', '2026-12-01 08:00:00', '2026-12-01 09:00:00')$$,
  '42501', null, 'criar: criado_em enviado é recusado');
select throws_ok(
  $$update public.bloqueios set criado_por = '00000000-0000-0000-0000-0000000000a2'
     where id = '13a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'alterar: criado_por não se muda');
select throws_ok(
  $$update public.bloqueios set criado_em = now() where id = '13a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'alterar: criado_em não se muda');

-- RN-03 (com a E74) · fim depois do início, mínimo 5 min, até 24 h no mesmo dia em hora local, motivo até 200
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 09:00:00', '2026-12-01 09:00:00')$$,
  '23514', null, 'criar: fim igual ao início é recusado');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 09:00:00', '2026-12-01 08:00:00')$$,
  '23514', null, 'criar: fim antes do início é recusado');
select throws_ok(
  $$update public.bloqueios set fim = inicio where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23514', null, 'alterar: fim igual ao início é recusado');
select throws_ok(
  $$update public.bloqueios set fim = '2026-12-01 09:45:00' where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23514', null, 'alterar: fim antes do início é recusado');
select is(
  (select pg_catalog.pg_get_constraintdef(c.oid) from pg_catalog.pg_constraint c
    where c.conrelid = 'public.bloqueios'::regclass and c.conname = 'bloqueios_minimo_5_min'),
  $$CHECK (((fim - inicio) >= '00:05:00'::interval))$$,
  'mínimo de 5 min existe (com o passo de 15 min, o menor bloqueio aceito é de 15 min)');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 09:00:00', '2026-12-01 09:15:00')$$,
  'criar: 15 min (um passo) é aceito');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-02 00:00:00', '2026-12-03 00:00:00')$$,
  'criar: o dia inteiro, 00:00 a 24:00 (24 h), é aceito');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-04 23:45:00', '2026-12-05 00:00:00')$$,
  'criar: 23:45 a 24:00 é aceito (fim na borda do dia; ADR 0006 · D20)');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-05 00:00:00', '2026-12-06 00:15:00')$$,
  '23514', null, 'criar: mais de 24 h é recusado');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-10 23:00:00', '2026-12-11 01:00:00')$$,
  '23514', null, 'criar: cruzar a meia-noite (2 h, abaixo de 24 h) é recusado: mesmo dia em hora local');
select throws_ok(
  $$update public.bloqueios set fim = '2026-12-02 00:15:00' where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23514', null, 'alterar: passar da meia-noite é recusado');
select throws_ok(
  $$update public.bloqueios set inicio = '2026-11-30 23:45:00' where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23514', null, 'alterar: começar no dia anterior é recusado');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim, motivo)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 14:00:00', '2026-12-01 15:00:00',
            repeat('m', 200))$$,
  'criar: motivo de 200 caracteres é aceito');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim, motivo)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 16:00:00', '2026-12-01 17:00:00',
            repeat('m', 201))$$,
  '23514', null, 'criar: motivo de 201 caracteres é recusado');
select throws_ok(
  $$update public.bloqueios set motivo = repeat('m', 201) where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23514', null, 'alterar: motivo de 201 caracteres é recusado');
-- E74: hora de parede fixa. Num dia de troca de horário (Lisboa, 25/10/2026 e 29/03/2026) o dia tem 24 h:
-- 01:00 a 02:00 existe uma vez só e 01:00 a 01:15 do dia em que o relógio adianta também existe.
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-10-25 01:00:00', '2026-10-25 02:00:00')$$,
  'dia em que o relógio volta: 01:00–02:00 é um bloqueio de 1 h, como outro qualquer');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-10-25 01:00:00', '2026-10-25 01:15:00')$$,
  '23P01', null, 'dia em que o relógio volta: a hora 01:00 não existe duas vezes (sobrepõe)');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-03-29 01:00:00', '2026-03-29 01:15:00')$$,
  'dia em que o relógio adianta: 01:00–01:15 existe (todo dia tem 24 h)');
select is((select fim - inicio from public.bloqueios
            where profissional_id = '00000000-0000-0000-0000-0000000000f1' and inicio = '2026-10-25 01:00:00'),
  interval '1 hour', 'a duração é em hora de parede (1 h), sem conversão para UTC');

-- RN-04 · sem sobrepor outro bloqueio da mesma coluna; encostar não é conflito
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 10:30:00', '2026-12-01 11:30:00')$$,
  '23P01', null, 'criar: sobrepor outro bloqueio da mesma coluna é recusado');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 09:00:00', '2026-12-01 14:00:00')$$,
  '23P01', null, 'criar: cobrir outro bloqueio inteiro é recusado');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 11:00:00', '2026-12-01 12:00:00')$$,
  'criar: encostar dos dois lados (fim de um = início do outro) é aceito');
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  'criar: o mesmo horário em outra coluna é aceito');
select throws_ok(
  $$update public.bloqueios set fim = '2026-12-01 12:15:00' where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23P01', null, 'alterar: esticar até sobrepor é recusado');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000f1'
     where id = '13a00000-0000-0000-0000-000000000001'$$,
  '23P01', null, 'alterar: mudar para uma coluna onde sobrepõe é recusado');

-- RN-07 · a profissional tem de ser coluna do mesmo estúdio: ativa, papel dona ou profissional
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a1', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  'criar: a dona é coluna');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a2', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  '42501', null, 'criar: recepção não é coluna');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000a9', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  '42501', null, 'criar: profissional inativa não é coluna');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000c1', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  '42501', null, 'criar: pessoa sem vínculo não é coluna');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000b1', '2026-12-01 10:00:00', '2026-12-01 11:00:00')$$,
  '42501', null, 'criar: pessoa de outro estúdio não é coluna');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a2'
     where id = '13a00000-0000-0000-0000-000000000002'$$,
  '42501', null, 'alterar: passar para a recepção é recusado');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000a9'
     where id = '13a00000-0000-0000-0000-000000000002'$$,
  '42501', null, 'alterar: passar para profissional inativa é recusado');
select throws_ok(
  $$update public.bloqueios set profissional_id = '00000000-0000-0000-0000-0000000000b1'
     where id = '13a00000-0000-0000-0000-000000000002'$$,
  '42501', null, 'alterar: passar para pessoa de outro estúdio é recusado');

-- RN-09 · passo de 15 min (epoch de `timestamp` sem fuso), em duas configurações de TimeZone da conexão (D19·4)
set local timezone = 'UTC';
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 18:07:00', '2026-12-01 19:00:00')$$,
  '23514', null, 'UTC · criar: minuto :07 é recusado');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 18:00:30', '2026-12-01 19:00:00')$$,
  '23514', null, 'UTC · criar: segundos são recusados');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 18:00:00', '2026-12-01 19:00:00.5')$$,
  '23514', null, 'UTC · criar: fração de segundo no fim é recusada');
select throws_ok(
  $$update public.bloqueios set inicio = '2026-12-01 12:07:00' where id = '13a00000-0000-0000-0000-000000000002'$$,
  '23514', null, 'UTC · alterar: minuto :07 é recusado');
select throws_ok(
  $$update public.bloqueios set fim = '2026-12-01 13:00:00.001' where id = '13a00000-0000-0000-0000-000000000002'$$,
  '23514', null, 'UTC · alterar: fração de segundo é recusada');
-- Fuso da conexão a +00:07 (deslocamento fora do passo): a hora de parede gravada continua mandando, sem conversão.
set local time zone interval '+00:07' hour to minute;
select lives_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 20:00:00', '2026-12-01 21:00:00')$$,
  '+00:07 · criar: 20:00 é aceito (o fuso da conexão não entra)');
select throws_ok(
  $$insert into public.bloqueios (profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-0000000000f1', '2026-12-01 22:07:00', '2026-12-01 23:00:00')$$,
  '23514', null, '+00:07 · criar: 22:07 é recusado (o fuso da conexão não "acerta" o passo)');
select throws_ok(
  $$update public.bloqueios set inicio = '2026-12-01 12:07:00' where id = '13a00000-0000-0000-0000-000000000002'$$,
  '23514', null, '+00:07 · alterar: 12:07 é recusado');
select lives_ok(
  $$update public.bloqueios set inicio = '2026-12-01 12:15:00' where id = '13a00000-0000-0000-0000-000000000002'$$,
  '+00:07 · alterar: 12:15 é aceito');
select is((select inicio from public.bloqueios where id = '13a00000-0000-0000-0000-000000000002'),
  '2026-12-01 12:15:00'::timestamp, '+00:07 · lido de volta, é a mesma hora de parede (nada convertido)');
reset timezone;

-- O que ficou gravado
select results_eq(
  $$select inicio, fim from public.bloqueios where id = '13a00000-0000-0000-0000-000000000002'$$,
  $$values ('2026-12-01 12:15:00'::timestamp, '2026-12-01 13:00:00'::timestamp)$$,
  'a alteração aceita gravou as horas de parede certas');
select is(
  (select format_type(a.atttypid, a.atttypmod) from pg_catalog.pg_attribute a
    where a.attrelid = 'public.bloqueios'::regclass and a.attname = 'inicio'),
  'timestamp without time zone', 'inicio e fim são hora local do estúdio, sem fuso (E74)');
select is((select count(*)::int from public.bloqueios where profissional_id = '00000000-0000-0000-0000-0000000000a3'),
  3, 'na coluna a3 ficaram só os 3 bloqueios aceitos');
reset role;

-- Privilégio por coluna sobre id e org_id ao alterar (como dona)
set local role authenticated;
select throws_ok(
  $$update public.bloqueios set id = gen_random_uuid() where id = '13a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'alterar: id não se muda');
select throws_ok(
  $$update public.bloqueios set org_id = '00000000-0000-0000-0000-00000000000a'
     where id = '13a00000-0000-0000-0000-000000000001'$$,
  '42501', null, 'alterar: org_id não se muda, nem para o mesmo valor');
reset role;

select * from finish();
rollback;
