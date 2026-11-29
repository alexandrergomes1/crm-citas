-- Agenda · spec 20261128-020000-agenda · RF-09 · plan.md §2.1, §2.2 e §4.2 (M2) · ADR 0020 (D2, D3, D7, D8) ·
-- ADR 0021 · ADR 0007 · D3. Molde: 20261128035000_matriz_permissoes.sql.
-- Cópia das chaves e das 8 linhas que a Agenda acrescenta à matriz do código (src/domain/acesso/chaves.ts e
-- matriz.ts). A fonte é o código; 110_matriz_permissoes_test.sql e supabase/matriz/matriz.test.ts ficam vermelhos
-- se divergirem (ADR 0020 · D8). A dona tem tudo por regra fixa e não tem linha (ADR 0020 · D4).
-- Linha nova ou mudada depois do merge é migration nova, nunca edição desta (ADR 0019 · D9).

insert into app.chaves_permissao (chave) values
  ('agenda.criar'),
  ('agenda.editar'),
  ('agenda.remover'),
  ('agenda.ver');

insert into app.matriz_permissoes (papel, chave, alcance) values
  -- agenda.ver: ordem do dono de 28/11 e E58·A (só a própria coluna, sem "ocupado"); ADR 0021.
  ('recepcao', 'agenda.ver', 'todos'),
  ('profissional', 'agenda.ver', 'proprios'),
  -- agenda.criar, .editar, .remover: E26·2·A.
  ('recepcao', 'agenda.criar', 'todos'),
  ('profissional', 'agenda.criar', 'proprios'),
  ('recepcao', 'agenda.editar', 'todos'),
  ('profissional', 'agenda.editar', 'proprios'),
  ('recepcao', 'agenda.remover', 'todos'),
  ('profissional', 'agenda.remover', 'proprios');

-- As três ações que gravam (x-acao do gatilho de registro; ADR 0018 · D6; plan.md §2.2).
insert into app.acoes_que_gravam (acao) values
  ('agenda.bloqueio.criar'),
  ('agenda.bloqueio.alterar'),
  ('agenda.bloqueio.excluir');
