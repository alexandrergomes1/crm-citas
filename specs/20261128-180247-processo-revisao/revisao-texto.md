# Revisões de texto · Revisão do processo (item 4b da fila)

- **Gravado por:** Documentador (texto literal de quem revisou) · 28/11/2026 ·
  https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK
- Regra: `docs/guias/pastas.md` (plano §2.1). Nova rodada entra como seção nova neste arquivo.

## T-20 · Engenheiro de segurança · as 4 revisões de conversa

- **Norma:** OWASP ASVS 4.0.3, RGPD, LGPD · **O que conferiu:** dado de terceiro e segredo nas 4 tabelas, antes da
  cópia para `docs/auditorias/conversas/` (T-21).

> Nenhum segredo, e-mail, telefone ou nome de cliente real em nenhuma das quatro. sessao-7Rj.md: pode publicar
> (linha 75 traz um palavrão do próprio dono; publicar a fala é escolha dele). sessao-9ep.md: pode com corte da
> linha 48 (identificador [cortado] de um relatório privado: tirar o identificador). sessao-8F1.md: pode publicar.
> sessao-958.md: pode com corte da linha 7 (caminho interno da transcrição: trocar por 'transcrição local da
> sessão').

Nota do Documentador: o identificador citado no veredito foi trocado por "[cortado]" também aqui, porque é o mesmo
que o veredito manda tirar; o resto é literal.

| Arquivo | Veredito | Corte aplicado na cópia (T-21) |
|---|---|---|
| `sessao-7Rj.md` | pode publicar | nenhum |
| `sessao-9ep.md` | pode, com corte | linha 48: identificador do relatório privado tirado |
| `sessao-8F1.md` | pode publicar | nenhum |
| `sessao-958.md` | pode, com corte | linha 7: caminho interno trocado por "transcrição local da sessão" |

## E66·1 · Engenheiro de segurança · prazo legal de guarda

- **Norma:** RGPD, LGPD · **O que conferiu:** as fontes legais citadas na E66·1 (spec §5, commit `54ffad0`).

| Fonte | Veredito |
|---|---|
| Marco Civil da Internet, art. 15 e art. 5, VIII | conferidos na fonte |
| LGPD, art. 15 e 16 | conferidos |
| Espanha | sem prazo mínimo |
| Portugal | não verificado na fonte |
| RGPD | não verificado na fonte |

## Etapa 9 · Revisor de design · 2ª rodada

- **Norma:** WCAG 2.2, heurísticas de Nielsen · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo
  Gerente de projeto · https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> Tudo foi corrigido, e não restou 'Bloqueia'. designer-produto.md: Libera; revisor-design.md: Libera; pergunta.md
> (Ficha visual): Libera; DESIGN.md: Libera; gerente-projeto.md e guia 7b: Libera. Pergunta-chave: sim, desde que o
> fluxo seja seguido; o erro de 28/11 para em três pontos (o Designer não cria a peça; o Revisor bloqueia pelo item
> 9; a ficha não chega ao dono sem relatório). Riscos fora desta tarefa: sem trava automática (E38·A1); contradição
> 'Novo agendamento' × 'Adicionar' no DESIGN.md (ficha T7 da Agenda).

## Etapa 9 · Arquiteto de software · ADRs

- **Norma:** C4, ADR · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo Gerente de projeto ·
  https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> ADR 0023: Aceito. ADR 0024: muda a norma (V14.3 → V2.10.4 e V6.4.1); corrigido em 24d3a50 e Aceito em d012a6a.
> ADR 0025: Aceito.

## Etapa 9 · Gerente de projeto

- **Norma:** Scrum Guide, Kanban · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo Gerente de
  projeto · https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> 1 Bloqueia (falar-com-o-dono: 'Nada agora.' em vez de '▶ Nada para você'), 9 Libera com ressalvas, o resto
> Libera; detalhe por arquivo no relatório da conversa

Ressalvas por arquivo, uma linha cada (como o Gerente as passou ao Documentador):

| Arquivo | Ressalva |
|---|---|
| `falar-com-o-dono` | Bloqueia: "Nada agora." em vez de "▶ Nada para você" |
| `SECURITY.md` | itens 2, 4 e 6 técnicos; Marco Civil §2; E4·2b vira pergunta; Auditor de risco |
| `docs/decisoes/2026-11-27-fundacao.md` | E26·1·B: acrescentar "até o perfil" (item 6a liberar) |
| `processo-sdd`, `analista`, `planejar-tarefa` | E44 |
| `AGENTS.md` §7 | "logo depois do título" |
| `docs/moldes/pergunta.md` | "Só para informar" nos pedidos de merge e de publicação |
| `gerente-projeto` | etapa 9 |
| `designer-produto` | limite do RF-15 (já corrigido em `ff0738c`) |
| `CHANGELOG.md` | T8 |
| `trazer-do-antigo` | fonte |
