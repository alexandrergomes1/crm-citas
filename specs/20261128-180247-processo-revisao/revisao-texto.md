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

Revisor de design: as rodadas estão em [`revisao-design.md`](revisao-design.md) (plano §7).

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

## Etapa 9 · Gerente de projeto · 2ª rodada

- **Norma:** Scrum Guide, Kanban · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo Gerente de
  projeto · https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> Papel: Gerente de projeto · Norma: Scrum Guide e Kanban (reconferência da etapa 9; não escrevi nenhum destes arquivos). O bloqueio caiu: todos os arquivos que tinham achado agora liberam. falar-com-o-dono: Libera ('▶ Nada para você' logo depois do título; 'como voltar atrás'; link do Claude). processo-sdd etapa 3, analista-requisitos, planejar-tarefa: Libera (leitura autorizada pela E44; copiar, só item por item). AGENTS.md §7: Libera. pergunta.md: Libera. gerente-projeto.md: Libera (etapa 9). designer-produto.md: Libera (limite da RF-15). trazer-do-antigo: Libera. SECURITY.md: Libera com ressalva (revisão do Auditor de risco antes do merge; plano linha 15 com o Auditor). decisoes: Libera (E58·A linha 164; complemento E26·1·B linha 165). CHANGELOG.md: Libera. Não verificado: fala 'E58-A' na origem; trava da CI; resto do CHANGELOG.

Nota do Documentador: a ressalva do `SECURITY.md` foi fechada pela revisão do Auditor de risco (seção abaixo, gravada
em `89f128e`) e pelo `a92a7b9` (plano linha 15: Auditor de risco revisa o `SECURITY.md`). Os commits `c18fecd`,
`8b194ec` e `a6fb4f3` vieram depois desta reconferência e vão à revisão final do QA.

## Auditor de risco (etapa 9)

- **Norma:** OWASP ASVS 4.0.3 e ISO 31000 · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo
  Gerente de projeto · https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> Papel: Auditor de risco · Norma: OWASP ASVS 4.0.3 e ISO 31000. 1ª rodada: Libera com ressalvas. Sem risco alto; nada aplica no banco remoto ou em produção; nenhum dado pessoal ou de saúde vai a registro, URL ou notificação. Ressalvas: (1) SECURITY.md: gatilho 'quando houver empresa no Brasil' restringia o pedido do dono; usar 'cada uso' e levar gatilho e alcance como pergunta ao dono; (2) ADR 0024: gitleaks com --redact para o segredo não cair no chat; (3) fonte dos 7 itens; (4) troca de chave em produção pede autorização do dono e mantém a E40·B; (5) o painel do Supabase é feito pelo dono, com link e cliques; (6) prazo de guarda sem limite até o estudo de retenção: fechar antes do primeiro estúdio real; (7) R2 na região da UE e arquivo de ficha de saúde é dado de saúde; (8) cabeçalho do SECURITY.md. Reconferência: Libera com ressalvas — 1, 2, 3, 4, 5, 7 e 8 corrigidas (5f4d7e3, acbae86, 219a413, 8b194ec); fica aberta a 6, que já está na fila antes do primeiro estúdio real. Não verificado: texto literal dos 7 itens na conversa; Marco Civil art. 11 e 15 §2, RGPD e Portugal na fonte; --redact no gitleaks 8.30.1.

Nota de alinhamento do Documentador (ressalva 2 do QA): os 7 itens foram lidos na conversa original por um agente de
leitura em 28/11 (texto literal no `SECURITY.md` §7); o Auditor não tinha a conversa e por isso os marcou não
verificado; a spec §10 segue o que foi lido.

## Analista de qualidade (QA) · veredito T-91

- **Norma:** pirâmide de testes e ISTQB · **Gravado por:** Documentador, 28/11/2026, texto literal passado pelo
  Gerente de projeto · https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK

> Papel: Analista de qualidade (QA) · Norma: pirâmide de testes e ISTQB. Veredito T-91 do item 4b: Libera com ressalvas. Todos os testes passaram, a CI está verde no commit 782f436 (telas, travas, verificar, banco, segredos) e nenhum relatório termina em 'Bloqueia'. Testes: decisao-com-prova.mjs origin/previas saída 0 (7 specs); pre-push 18/18; decisao-com-prova.test 27/27; guarda.test 98/98; inicio-de-sessao.test 9/9; settings.json válido; pnpm install, typecheck, lint, test com saída 0; nenhum arquivo fora de .md mudou. Links para previas: 21 só abrem depois do merge; todos os destinos existem; aceitável. docs/auditorias: sem dado pessoal de terceiros nem segredo; os 2 cortes aplicados. Ressalvas: (1) tabela da etapa 10 conferida em a6fb4f3, desatualizada no CA-08; (2) os 7 itens de segurança: spec §10 diz conferidos, relatório do Auditor diz não verificado — alinhar; (3) RF-01, RF-04 e CA-01 com redação diferente do Anexo A, mesmo sentido — dizer no pedido de merge; (4) ressalva 6 do Auditor segue aberta, já na fila. Não verificado: fala 'E58-A' na origem; texto literal dos 7 itens; Marco Civil art. 11 e 15 §2, RGPD e Portugal; resto do CHANGELOG; --redact no gitleaks 8.30.1; trava automática do Revisor de design (E38·A1); a prova vale só para 782f436.
