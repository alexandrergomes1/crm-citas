# ADR 0025 · As "skills" que pacotes do TanStack pedem ao pnpm ficam sem aprovação

- **Status:** Proposto (vira Aceito com a revisão do Arquiteto de software e o merge do item 4b)
- **Autor:** Engenheiro de DevOps · **Norma:** menor privilégio (OWASP ASVS 4.0.3 V1.4) e cadeia de dependências (V14.2)
- **Spec:** [`specs/20261128-180247-processo-revisao/spec.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/specs/20261128-180247-processo-revisao/spec.md) §3 linha 38
- **Aviso ao dono:** uma linha no pedido de merge do item 4b

## Contexto
Conferido em 28/11 com pnpm 12.23.0: `pnpm install` lista "Packages awaiting approval: `@tanstack/react-router` skills,
`@tanstack/react-start` skills" e manda rodar `pnpm approve`. Pela ajuda do próprio pnpm (`pnpm approve --help`),
aprovar dá ao pacote o que ele pede, inclusive "skills". Na madrugada de 28/11 a recomendação foi manter sem aprovar,
mas ela não foi registrada ([revisão da conversa](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/auditorias/conversas/2026-11-28-sessao-9ep.md), item B5).

## Decisão
1. Não rodar `pnpm approve` para essas skills: o projeto não recebe instruções de IA vindas de dependências.
   As skills do projeto são só as de `.claude/skills/`, aprovadas pelo dono.
2. O aviso do `pnpm install` é esperado e não é erro; a CI segue com `pnpm install --frozen-lockfile`.
3. Rever se um pacote novo pedir outra permissão: decisão nova em ADR.

## Consequências
- Nenhuma regra entra no projeto por fora do fluxo (spec, aprovação, revisão).
- Custo: o aviso aparece a cada instalação.
