# Guia das pastas · onde cada arquivo mora

> Escrito pelo Arquiteto de software. Norma: modelo C4 e ADR. Decisão técnica:
> [ADR 0022](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/adr/0022-regra-das-pastas-e-registros-entre-branches.md).
> Entrou com a spec do item 4b, aprovada pelo dono (E66, [decisões](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/decisoes/2026-11-27-fundacao.md)).
> Regras de fundo: [`AGENTS.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/AGENTS.md) §10 (Mapa).

## 1. O teste de uma pergunta
**O arquivo acaba com a tarefa?**
- **Sim** → mora na pasta da tarefa, `specs/<pasta>/`.
- **Não** (vale depois dela ou para mais de uma tarefa) → mora em `docs/`.

## 2. Lugares

| Lugar | Só isto | Quem grava |
|---|---|---|
| [`specs/<AAAAMMDD-HHMMSS-nome>/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs) | `spec.md`, `plan.md`, `tasks.md`; o que o Spec Kit gera ali (`research.md`, `data-model.md`, `contracts/`, `quickstart.md`, `checklists/`); `ficha-visual.md` e `ficha/` (imagens); as revisões gravadas da tarefa, uma por papel: `revisao-<papel>.md` (ex.: `revisao-design.md`, `revisao-5b.md`); nova rodada entra como seção nova no mesmo arquivo | o papel da etapa |
| [`docs/auditorias/AAAA-MM-DD-<assunto>.md`](https://github.com/alexandrergomes1/crm-citas/tree/previas/docs/auditorias) | auditoria de processo ou de coerência que vale para mais de uma tarefa | quem audita; o Documentador arquiva |
| [`docs/auditorias/conversas/AAAA-MM-DD-sessao-<id curto>.md`](https://github.com/alexandrergomes1/crm-citas/tree/previas/docs/auditorias/conversas) | revisão de conversa (o que foi dito × onde está registrado) | Documentador |
| [`docs/produto/avaliacao-crm-agenda/<módulo>-ideias.md`](https://github.com/alexandrergomes1/crm-citas/tree/previas/docs/produto/avaliacao-crm-agenda) | leitura do projeto antigo (só leitura, E43·A, E44) | Analista de requisitos |
| `docs/decisoes/` · `docs/adr/` · `docs/guias/` · `docs/moldes/` · `docs/design/` · `docs/produto/` · `docs/BACKLOG.md` · `docs/STATUS.md` | como no [`AGENTS.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/AGENTS.md) §10 | o dono do arquivo |

## 3. Exceção nomeada
- [`specs/20261128-005000-fundacao-tecnica/travas-claude-propostas/`](https://github.com/alexandrergomes1/crm-citas/tree/previas/specs/20261128-005000-fundacao-tecnica/travas-claude-propostas):
  a CI lê `specs/*/travas-claude-propostas/`. Sai dali no PR das travas do Claude (E38·A1); depois dele, esta exceção
  deixa de existir.

## 4. O que não cabe
- **Não cabe em nenhum lugar:** não se grava. O Documentador aponta o arquivo solto e o Arquiteto decide o lugar em
  ADR antes do commit.
- **Pasta nova em `docs/`:** só por ADR.
- **Nunca no repositório:** rascunho de sessão (pasta temporária), cópia de conversa inteira, dado pessoal de
  terceiros, segredo (senha, chave, token).
