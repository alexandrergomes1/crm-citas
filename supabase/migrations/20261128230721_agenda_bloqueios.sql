-- Agenda · spec 20261128-020000-agenda · RN-03, RN-04, RN-07, RN-09, RF-09, RF-10 · plan.md §4.2 (M3) e §4.3 ·
-- ADR 0006 · D3, D7, D19 · ADR 0021 · ADR 0007 · D1, D4 a D10 · resposta E74 do dono (28/11/2026).
-- Bloqueio de horário de uma coluna (reescrita de time_blocks do antigo; nada copiado, ADR 0007 · D1).
-- E74: a agenda trabalha na HORA DE PAREDE do estúdio, fixa; o horário de verão não move nada e todo dia tem 24 h.
-- Por isso inicio e fim são `timestamp without time zone` (data e hora local do estúdio), sem conversão para UTC.
-- O servidor manda a hora local SEM deslocamento: num `timestamp` sem fuso, o Postgres ignora calado um deslocamento
-- escrito no texto ('10:00+05' vira 10:00), e um valor do tipo timestamptz seria convertido pelo TimeZone da conexão.
-- S = org_id = (select app.estudio_da_sessao())  ·  pode(c, a) = (select app.pode(c, a))
-- eu = profissional_id = (select auth.uid())
-- coluna = existe em public.membros (com a trava dela valendo) a linha do mesmo estúdio, da mesma pessoa, ativa,
--          com papel dona ou profissional (RN-07, E26·3·A; D19·3). Mudar papel ou ativo depois não reconfere os
--          bloqueios que já existem.

-- D19·7: btree_gist fora de public (as funções dela quebrariam as listas do 010_base_estrutura_test.sql).
create extension if not exists btree_gist with schema extensions;

create table public.bloqueios (
  id              uuid        primary key default gen_random_uuid(),
  -- D19·1: o estúdio e o autor vêm da sessão, nunca do pedido (porta 2); ninguém grava as duas colunas.
  org_id          uuid        not null default app.estudio_da_sessao(),
  profissional_id uuid        not null,
  inicio          timestamp   not null,
  fim             timestamp   not null,
  motivo          text        null,
  criado_por      uuid        not null default auth.uid(),
  criado_em       timestamptz not null default now(),
  -- D19·9: ligação composta com o vínculo do mesmo estúdio, sem cascata (RN-07; plan.md §3.3).
  constraint bloqueios_profissional_fk foreign key (org_id, profissional_id)
    references public.membros (org_id, user_id),
  -- RN-03 (com a E74): fim depois do início, mínimo 5 min, teto de 24 h e no mesmo dia em hora local (fim até as
  -- 24:00 do dia do início). Com hora de parede fixa, mudar o fuso do estúdio não muda o dia de nenhum bloqueio, então
  -- a regra pode morar no banco também (ADR 0007 · D10). O "mesmo dia" dá o piso exato da leitura do dia.
  constraint bloqueios_fim_depois_do_inicio check (fim > inicio),
  constraint bloqueios_minimo_5_min check (fim - inicio >= interval '5 minutes'),
  constraint bloqueios_maximo_24_h check (fim - inicio <= interval '24 hours'),
  constraint bloqueios_mesmo_dia check (fim <= pg_catalog.date_trunc('day', inicio) + interval '1 day'),
  -- D19·4 e RN-09: passo de 15 min por epoch; num `timestamp` sem fuso o epoch é nominal e não depende do TimeZone
  -- da conexão; pega segundos e frações. Defesa atrás do servidor (23514 aqui vira erro_interno).
  constraint bloqueios_passo_15_min check (
    extract(epoch from inicio) % 900 = 0 and extract(epoch from fim) % 900 = 0),
  -- RN-03: motivo opcional, até 200 caracteres. Texto livre: nunca vai ao registro (RF-09).
  constraint bloqueios_motivo_tamanho check (pg_catalog.char_length(motivo) <= 200),
  -- D19·7 e RN-04: sem sobrepor outro bloqueio da mesma coluna; encostar não é conflito ('[)'). 23P01 → conflito.
  constraint bloqueios_sem_sobrepor exclude using gist (
    org_id with =, profissional_id with =, tsrange(inicio, fim, '[)') with &&)
);
comment on table public.bloqueios is
  'Bloqueio de horário de uma coluna da Agenda (RN-03, RN-04, RN-07). Estúdio e autor vêm da sessão. inicio e fim em hora de parede do estúdio, sem fuso (E74).';
comment on column public.bloqueios.motivo is 'Texto livre opcional (até 200). Nunca em URL, registro ou notificação (RNF-04).';

-- Leitura do dia: com "mesmo dia", basta inicio >= dia and inicio < dia + 1 (o índice limita os dois lados).
-- Também cobre a chave estrangeira (org_id, profissional_id) ao apagar membro.
create index bloqueios_coluna_inicio_idx on public.bloqueios (org_id, profissional_id, inicio);

-- RLS ligada e forçada; privilégio mínimo (D19·2; padrão do ADR 0019 · D1). service_role sem nada: a Agenda não tem
-- tarefa interna (ARCHITECTURE.md §4, porta 5). Ninguém grava id, org_id, criado_por nem criado_em.
alter table public.bloqueios enable row level security;
alter table public.bloqueios force row level security;
revoke all on table public.bloqueios from public, anon, authenticated, service_role;
grant select, delete on table public.bloqueios to authenticated;
grant insert (profissional_id, inicio, fim, motivo) on table public.bloqueios to authenticated;
grant update (profissional_id, inicio, fim, motivo) on table public.bloqueios to authenticated;

-- ler: todos, ou próprios e a linha é da própria pessoa (ADR 0006 · D7; ADR 0021; a política é defesa).
create policy bloqueios_ler on public.bloqueios
  for select to authenticated
  using (
    org_id = (select app.estudio_da_sessao())
    and ((select app.pode('agenda.ver', 'todos'))
         or ((select app.pode('agenda.ver', 'proprios')) and profissional_id = (select auth.uid())))
  );

-- criar: S, coluna e a chave agenda.criar (todos, ou próprios na própria coluna).
create policy bloqueios_criar on public.bloqueios
  for insert to authenticated
  with check (
    org_id = (select app.estudio_da_sessao())
    and exists (select 1 from public.membros m
                 where m.org_id = bloqueios.org_id and m.user_id = bloqueios.profissional_id
                   and m.ativo and m.papel in ('dona', 'profissional'))
    and ((select app.pode('agenda.criar', 'todos'))
         or ((select app.pode('agenda.criar', 'proprios')) and profissional_id = (select auth.uid())))
  );

-- alterar: a linha antiga (using) e a nova (with check) passam por agenda.editar; coluna só na nova.
create policy bloqueios_alterar on public.bloqueios
  for update to authenticated
  using (
    org_id = (select app.estudio_da_sessao())
    and ((select app.pode('agenda.editar', 'todos'))
         or ((select app.pode('agenda.editar', 'proprios')) and profissional_id = (select auth.uid())))
  )
  with check (
    org_id = (select app.estudio_da_sessao())
    and exists (select 1 from public.membros m
                 where m.org_id = bloqueios.org_id and m.user_id = bloqueios.profissional_id
                   and m.ativo and m.papel in ('dona', 'profissional'))
    and ((select app.pode('agenda.editar', 'todos'))
         or ((select app.pode('agenda.editar', 'proprios')) and profissional_id = (select auth.uid())))
  );

-- apagar: S e agenda.remover (todos, ou próprios na própria coluna).
create policy bloqueios_apagar on public.bloqueios
  for delete to authenticated
  using (
    org_id = (select app.estudio_da_sessao())
    and ((select app.pode('agenda.remover', 'todos'))
         or ((select app.pode('agenda.remover', 'proprios')) and profissional_id = (select auth.uid())))
  );

-- Porta 6: registro na mesma transação, só o id (o motivo nunca vai; RF-09, RF-25). Sem função de gatilho nova.
create trigger bloqueios_registro
  after insert or update or delete on public.bloqueios
  for each row execute function app.registrar_mudanca('id');
