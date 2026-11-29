-- Agenda · spec 20261128-020000-agenda · RF-09, CA-09 · plan.md §4.4 · ADR 0018 · D7 · ADR 0019 · D5 · ADR 0007 · D7.
-- Gatilho de registro (porta 6) em public.bloqueios. Molde: supabase/moldes/registro_tabela_test.sql, adaptado:
-- ninguém com login grava o id (privilégio por coluna), então o id da linha criada é lido depois, como postgres.
-- Gravou → uma linha com evento, pessoa, estúdio, objeto e pedido; sem x-acao da lista ou sem x-pedido → recusa e
-- nada fica (RF-27); o motivo (texto livre, pode ter dado de saúde) nunca aparece no registro (RF-09, RF-25).
-- Molde oficial: https://supabase.com/docs/guides/local-development/testing/overview
begin;
select plan(11);

-- Preparo (como postgres): pessoas e estúdios fictícios, escritos do zero (RG-07).
-- A = ...0a · B = ...0b · a1 dona A · a3 profissional A · b1 dona B
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a1@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'a3@exemplo.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b1@exemplo.test');

insert into public.estudios (org_id, nome, moeda, idioma, fuso_horario) values
  ('00000000-0000-0000-0000-00000000000a', 'Estudio A', 'EUR', 'pt', 'Europe/Lisbon'),
  ('00000000-0000-0000-0000-00000000000b', 'Estudio B', 'EUR', 'es', 'Europe/Madrid');

insert into public.membros (org_id, user_id, papel, ativo, estudio_atual) values
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a1', 'dona', true, true),
  ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3', 'profissional', true, true),
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1', 'dona', true, true);

-- profissional a3 cria na própria coluna, com os cabeçalhos que o servidor manda
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a3","role":"authenticated"}', true);
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.criar","x-pedido":"15000000-0000-0000-0000-000000000001"}', true);
set local role authenticated;
insert into public.bloqueios (profissional_id, inicio, fim, motivo)
  values ('00000000-0000-0000-0000-0000000000a3', '2026-12-01 10:00:00', '2026-12-01 11:00:00',
          'Fisioterapia do joelho 150xyz');
reset role;
select set_config('teste.id', (select id::text from public.bloqueios where motivo like '%150xyz%'), true);

select results_eq(
  $$select evento, resultado, usuario_id, org_id, objetos, colunas from app.registro
     where pedido_id = '15000000-0000-0000-0000-000000000001'$$,
  $$values ('agenda.bloqueio.criar'::text, 'ok'::text, '00000000-0000-0000-0000-0000000000a3'::uuid,
            '00000000-0000-0000-0000-00000000000a'::uuid, array[current_setting('teste.id')::uuid], null::text[])$$,
  'criar bloqueio grava uma linha de registro (só identificadores)');

-- alterar o motivo: o registro guarda o NOME da coluna, nunca o valor
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.alterar","x-pedido":"15000000-0000-0000-0000-000000000002"}', true);
set local role authenticated;
update public.bloqueios set motivo = 'Consulta 150abc' where id = current_setting('teste.id')::uuid;
reset role;
select results_eq(
  $$select evento, objetos, colunas from app.registro where pedido_id = '15000000-0000-0000-0000-000000000002'$$,
  $$values ('agenda.bloqueio.alterar'::text, array[current_setting('teste.id')::uuid], array['motivo'])$$,
  'alterar grava o nome da coluna que mudou');
select is((select count(*)::int from app.registro r
            where pg_catalog.to_jsonb(r)::text like '%150xyz%' or pg_catalog.to_jsonb(r)::text like '%150abc%'
               or pg_catalog.to_jsonb(r)::text like '%Fisioterapia%' or pg_catalog.to_jsonb(r)::text like '%Consulta%'),
  0, 'o texto do motivo nunca vai ao registro (RF-09)');

-- update que não muda nada: passa, sem linha nova
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.alterar","x-pedido":"15000000-0000-0000-0000-000000000003"}', true);
set local role authenticated;
update public.bloqueios set motivo = motivo where id = current_setting('teste.id')::uuid;
reset role;
select is((select count(*)::int from app.registro where pedido_id = '15000000-0000-0000-0000-000000000003'),
  0, 'alterar sem mudar nada não grava linha');

-- sem x-acao
select set_config('request.headers', '{"x-pedido":"15000000-0000-0000-0000-000000000004"}', true);
set local role authenticated;
select throws_ok($$update public.bloqueios set motivo = 'Outro' where id = current_setting('teste.id')::uuid$$,
  'PGRST', '{"code": "erro_interno", "message": "erro_interno"}', 'sem x-acao: recusa e desfaz');
reset role;
-- x-acao fora da lista
select set_config('request.headers', '{"x-acao":"fora.da.lista","x-pedido":"15000000-0000-0000-0000-000000000005"}', true);
set local role authenticated;
select throws_ok($$delete from public.bloqueios where id = current_setting('teste.id')::uuid$$,
  'PGRST', '{"code": "erro_interno", "message": "erro_interno"}', 'x-acao fora da lista: recusa e desfaz');
reset role;
-- sem x-pedido
select set_config('request.headers', '{"x-acao":"agenda.bloqueio.excluir"}', true);
set local role authenticated;
select throws_ok($$delete from public.bloqueios where id = current_setting('teste.id')::uuid$$,
  'PGRST', '{"code": "erro_interno", "message": "erro_interno"}', 'sem x-pedido: recusa e desfaz');
reset role;
select results_eq(
  $$select motivo from public.bloqueios where id = current_setting('teste.id')::uuid$$,
  array['Consulta 150abc'], 'a linha continua lá, sem mudança (as gravações recusadas foram desfeitas)');

-- excluir
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.excluir","x-pedido":"15000000-0000-0000-0000-000000000006"}', true);
set local role authenticated;
delete from public.bloqueios where id = current_setting('teste.id')::uuid;
reset role;
select results_eq(
  $$select evento, usuario_id, org_id, objetos from app.registro where pedido_id = '15000000-0000-0000-0000-000000000006'$$,
  $$values ('agenda.bloqueio.excluir'::text, '00000000-0000-0000-0000-0000000000a3'::uuid,
            '00000000-0000-0000-0000-00000000000a'::uuid, array[current_setting('teste.id')::uuid])$$,
  'excluir grava uma linha de registro');

-- Nem o dono da tabela grava sem pessoa: o gatilho recusa mesmo como postgres sem login (org_id e criado_por
-- mandados à mão, para a recusa vir do gatilho e não do not null)
select set_config('request.jwt.claims', '', true);
select set_config('request.headers',
  '{"x-acao":"agenda.bloqueio.criar","x-pedido":"15000000-0000-0000-0000-000000000007"}', true);
select throws_ok(
  $$insert into public.bloqueios (org_id, criado_por, profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a3',
            '00000000-0000-0000-0000-0000000000a3',
            '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  'PGRST', '{"code": "erro_interno", "message": "erro_interno"}', 'sem pessoa, nem o dono da tabela grava');
-- Com pessoa de A gravando linha de B (só o dono da tabela conseguiria mandar org_id): o gatilho recusa
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}', true);
select throws_ok(
  $$insert into public.bloqueios (org_id, profissional_id, inicio, fim)
    values ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000b1',
            '2026-12-01 12:00:00', '2026-12-01 13:00:00')$$,
  'PGRST', '{"code": "erro_interno", "message": "erro_interno"}',
  'org_id diferente do estúdio da sessão: o gatilho recusa, sem depender da política');

select * from finish();
rollback;
