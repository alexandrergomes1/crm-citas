-- Agenda · spec 20261128-020000-agenda · RF-21 · plan.md §4.1 e §4.2 (M1) · ADR 0006 · D14, D19·10 · ADR 0007 · D2.
-- Nome de exibição da coluna, por vínculo pessoa × estúdio (não em auth.users, não em tabela nova).
-- Sem grant novo: a coluna nasce legível por todo membro do estúdio pelo `grant select` e pela política
-- membros_ler que já existem (exceção escrita no ADR 0006 · D7 e no ADR 0021); ninguém com login grava o campo
-- nesta spec (o privilégio de alterar segue só em papel e ativo). O módulo Equipe acrescenta a gravação.
-- Nunca o e-mail no lugar (RF-21); as iniciais são calculadas na tela, nunca guardadas.

alter table public.membros
  add column nome_exibicao text null
  constraint membros_nome_exibicao_forma check (
    nome_exibicao = pg_catalog.btrim(nome_exibicao)
    and pg_catalog.char_length(nome_exibicao) between 1 and 60
    and nome_exibicao !~ '[[:cntrl:]]'
  );

comment on column public.membros.nome_exibicao is
  'Nome que a Agenda mostra no topo da coluna (RF-21). 1 a 60 caracteres, sem espaço nas pontas e sem caractere de controle. Nulo = a tela mostra "Sem nome". Nunca o e-mail.';
