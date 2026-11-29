# QA · veredito · processo-modelo-de-trabalho

## Rodada 1 · 29/11/2026

Papel: Analista de qualidade (QA) · Norma: pirâmide de testes e ISTQB · rodada 1 · 29/11/2026 · commit `e9669b2`.
Só leitura (T-91).

**Veredito: Aprovado com ressalvas**, sob condição: a CI de `e9669b2` fica verde. Se algum check falhar, o veredito
passa a Reprovado. Pronto (`AGENTS.md` §9, tipo texto): prova = revisão de outro papel, mais CI verde.

### Comandos (pasta da branch, HEAD `e9669b2`)
| Comando | Resultado | Saída |
|---|---|---|
| `pnpm typecheck` | sem erro | 0 |
| `pnpm lint` | `--max-warnings 0`, sem aviso | 0 |
| `pnpm test` | 26 arquivos, 931 testes passaram | 0 |
| `node specs/20261128-005000-fundacao-tecnica/travas-claude-propostas/decisao-com-prova.mjs origin/previas` | "1 arquivo(s) de decisão mudado(s) e 10 spec(s) conferidas" | 0 |

CI: `f41f712` com os 5 checks em success; `e9669b2` ainda rodando na conferência. De `f41f712` a `e9669b2` mudaram
só 12 arquivos de texto (`.claude/`, ADR 0027, arquivos da spec).

### Assumption 18 (R1): commits dos revisores só em `revisao-*.md`
- Só em `revisao-*.md`: `5a7fe4e`, `dac7561`, `95edede`, `c9b062c`, `d89d61e`, `8583259`, `6609ec2`, `2955fdf`,
  `d992f1d`; os merges `e9669b2` (traz o `d992f1d`) e `ca65ebf` (o `spec.md` dele vem do `5137c4c`, commit de autor
  à parte).
- **Q1 (ressalva, não bloqueia):** `2c83326` e `1ab3d7e` (etapa 5) gravam `revisao-5.md` e, no mesmo commit, mudam
  `spec.md` e `tasks.md`. O Analista é autor da spec (plano §2, linha 13) e a T-01 manda atualizar a §8. Mas foge da
  letra da Assumption 18: o mesmo commit muda a spec e dá "Passa", e `tasks.md` é do Arquiteto (linha 14).
  Recomendação: relatório num commit e correção de autor em outro. O Gerente cita isso numa linha no pedido de merge.

### Escopo (CA-11)
`git diff --stat origin/previas...HEAD`: 41 arquivos, todos no plano §2, linhas 1 a 20. Nada em `src/`, `supabase/`,
`e2e/`, `.github/`, `CLAUDE.md`, `DESIGN.md`, `ARCHITECTURE.md`.

### Vereditos juntados
| Revisão | Veredito | Onde |
|---|---|---|
| Etapa 5 | Passa (2ª rodada) | `revisao-5.md` l. 132 |
| Etapa 5b | Libera com ressalvas (2ª) | `revisao-5b.md` l. 76 |
| Etapa 7b | Passa (3ª, `f41f712`) | `revisao-7b.md` l. 67 |
| Risco | Libera com ressalvas (2ª); S2 e R1 abertos | `revisao-risco.md` l. 71 |
| Texto · Gerente | Libera com ressalvas (X1 corrigido: spec l. 78 e 158) | `revisao-texto.md` l. 91 |
| Texto · Documentador | Libera (rodada 2) | `revisao-texto.md` l. 229 |
| Texto · Analista | Libera (rodada 2) | `revisao-texto.md` l. 255 |
| Etapa 10 | Cumprido (rodada 2); P1 com o dono | `revisao-10.md` l. 84 |

Ressalvas que o pedido de merge (T-93) leva ao dono: P1, S2, R1, R2, Q1 e as Assumptions 9 a 18.

### Não verificado
- CI verde em `e9669b2` (rodando na conferência).
- Se os relatórios gravados pelo Documentador são iguais, palavra por palavra, ao que cada revisor devolveu.
- Commits que não tocam `revisao-*.md`.
- CA-12, o Painel do dono e o estado dos alertas de vulnerabilidade no GitHub.
- Os testes de unidade não exercitam texto de processo; valem só como prova de que nada quebrou.
