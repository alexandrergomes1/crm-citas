# Revisão de risco · agenda

> Relatório literal do Auditor de risco, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## ADR 0006 e ADR 0021 · 1ª rodada · 28/11/2026

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

### Revisão de risco do portão 7b da Agenda, passo (c): ADR 0021 e ADR 0006 (D6 a D11)

**Nenhum risco alto.** Nenhuma decisão fica bloqueada. Há 4 ressalvas que precisam ser fechadas antes do pedido de merge. Duas são só de texto (R1 e R2) e duas são regras que precisam de prova (R3 e R4).

Probabilidade e impacto seguem a ISO 31000: B = baixo, M = médio, A = alto.

#### ADR 0021 · a profissional vê só a própria coluna
**Veredito: Libera com ressalvas.**

| Risco | Prob. | Impacto | Mitigação prevista | Basta? |
|---|---|---|---|---|
| Servidor devolve outras colunas a quem tem "próprios" | B | A (dado das colegas, ASVS V4.2.1) | Duas camadas: o servidor pede e devolve só a coluna da pessoa, e a regra do banco sobre `bloqueios` filtra de novo. Testes CA-13 (servidor e telas) e pgTAP | Sim, se o CA-13 provar as duas camadas separadas, isto é, a regra do banco recusando mesmo que o servidor peça tudo |
| A regra do banco erra a combinação de permissão | B | A | `app.pode(c,'proprios')` dá verdadeiro para "todos" e "próprios"; a regra pede `pode(todos) or (pode(proprios) and eu)`. Li na migration `20261128035000`, está coerente | Sim, com o teste de divergência D8 e o CA-14 |
| Nomes das colegas legíveis no banco | B | B | `membros_ler` deixa todo membro ler `nome_exibicao` das colegas. Hoje a API direta está fechada pela chave do servidor (ADR 0018 · D16), e o servidor não envia esses nomes | Basta na v1. O plano já anota que é preciso rever no 6a ou na Equipe |
| Agendamento implementado com "ocupado" por inércia | M | M | Nenhuma no ADR. O ADR afirma que "não foi perguntado ao dono" | Não. Ver R1 |

- **R1 (texto):** o ADR 0021 diz em "Consequências" e em "Não verificado" que a regra do Agendamento não foi perguntada ao dono. Mas a E64·A já respondeu: lá também só os próprios, e a E26·1·B foi substituída. O Arquiteto precisa citar a E64·A, e a spec do Agendamento precisa substituir a linha `agendamento.ver` do ADR 0020, que ainda cita a E26·1·B.
- **R2 (texto):** o ADR 0021 ainda cita a "Assumption 6, a confirmar no pedido de merge" para o botão Equipe. Essa pergunta já foi respondida pela E70·4·A. Trocar a citação.

#### ADR 0006 · acesso por chave e alcance
| Decisão | Risco principal | Prob. | Impacto | Mitigação e se basta | Veredito |
|---|---|---|---|---|---|
| D6 (4 chaves, 8 linhas, "próprios" conferido na linha antiga e na nova) | Ao alterar, o bloqueio é movido para a coluna de uma colega | B | M | `podeGravarNa` confere as duas linhas, e o banco também (`using` + `with check`). O CA-14 testa ao criar e ao alterar. Basta | Libera |
| D7 (sem "Ocupado", duas camadas) | Mesmo risco do ADR 0021 | B | A | Tira uma função `security definer`, o que reduz o risco. Basta, com o CA-13 nas duas camadas | Libera |
| D8 (colunas pelo papel das colegas) | O papel vazar para a tela ou ser lido no trabalho | B | M | As 4 condições do plano §2.5. Basta, se o teste conferir que a resposta leva só `id` e nome | Libera |
| D9 (leitura por `POST`, URL só com `dia`) | Dado na URL | B | M | O molde já recusa `GET` no modo estúdio. Basta | Libera |

#### ADR 0006 · D10 e D11: mudanças em arquivos já juntados do Entrar
**D10 · `sessao.ler` passa a devolver `orgId`. Veredito: Libera com ressalvas.**

| Risco | Prob. | Impacto | Mitigação e se basta |
|---|---|---|---|
| A tela adulterar `estudioDaTela` | B | B | É só conferência. O estúdio vem da sessão, e o banco recusa com `estudio_trocado` (migration `…013152`, linha 157). Basta |
| `orgId` velho depois de trocar de estúdio em outra aba | M | B | Falha fechada (`estudio_trocado`) e a tela recarrega (plano §2.7). Basta, desde que haja teste de que não entra em laço de recarga |
| `orgId` com `null` (pessoa com sessão, mas sem estúdio) | B | B | O envelope exige UUID, então a resposta é `entrada_invalida`. Basta |
| Regressão no contrato do Entrar | B | M | Mudam `acoes.test.ts`, `tests/integracao/entrar.test.ts` e `SEM_SESSAO`. Basta, com CI verde e revisor que não construiu o Entrar |

- **R3:** o contexto da rota vai serializado no HTML da página. O `Cache-Control: no-store` é posto só nas respostas de ação (`src/server/portas/acao.ts:60`), não na página. O `orgId` não é dado pessoal, então o impacto é baixo. Mesmo assim, é preciso confirmar o cabeçalho da página, ou registrar a dívida.

**D11 · `ctx.alcances`. Veredito: Libera com ressalvas.**

| Risco | Prob. | Impacto | Mitigação e se basta |
|---|---|---|---|
| Uma ação que grava decidir pelo `ctx.alcances[outra chave]` em vez do `ctx.alcance` da própria chave (por exemplo, editar usando o alcance de `criar`) | M | M | Hoje nenhuma. A porta 3 e o banco ainda conferem a chave da ação, o que reduz o impacto. Não basta, ver R4 |
| A fonte lança erro para uma chave e o valor vira "pode" | B | A | Falha fechada por chave, mesma fonte da porta 3 (`alcanceDaSessao`). Basta, se o teste cobrir fonte que lança erro e chave ausente igual a não pode na tela |
| Expor à tela as próprias permissões | B | B | Já previsto no ADR 0020 · D9, e limitado ao módulo da ação. Basta |
| No 6a a fonte passar a consultar o banco, uma vez por chave e por pedido | M | B | Nada previsto. Basta para a v1. Anotar no ADR do 6a |

- **R4:** escrever no ADR 0006 · D11 e em `tipos.ts` que `alcances` serve **só para devolver à tela**, e que trabalho e regra de domínio decidem só por `ctx.alcance`. Prova: teste no `bloqueios.test.ts` com `alcances` divergente do `alcance`, em que a gravação segue o `alcance`.

#### Para o dono
Nada para decidir. O acesso segue as falas E58·A, E64·A e E70·4·A. As ressalvas R1 a R4 ficam com o Arquiteto antes do pedido de merge.

À parte, fora do acesso: o plano §2.6 esconde o botão Equipe "quando a pessoa vê uma coluna só". Isso inclui a dona num estúdio com uma coluna só, o que é mais largo que a E70·4·A. Cabe ao Revisor de design.

Arquivos lidos:
- /home/user/crm-citas/docs/adr/0021-agenda-profissional-so-a-propria-coluna.md
- /home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md
- /home/user/crm-citas/docs/adr/0020-permissao-por-chave-modulo-acao.md
- /home/user/crm-citas/specs/20261128-020000-agenda/spec.md
- /home/user/crm-citas/specs/20261128-020000-agenda/plan.md (§2.3 a §2.7, §4)
- /home/user/crm-citas/src/server/portas/executar.ts
- /home/user/crm-citas/src/server/portas/tipos.ts
- /home/user/crm-citas/src/server/sessao/acoes.ts
- /home/user/crm-citas/supabase/migrations/20261128035000_matriz_permissoes.sql
- /home/user/crm-citas/supabase/migrations/20261128002045_politicas_base.sql

Não verificado:
- Nenhum código da Agenda, migration M2 ou teste existe ainda, e nenhum teste foi rodado. Os vereditos valem para o que os documentos dizem, não para uma implementação.
- Não li `ARCHITECTURE.md`, `SECURITY.md` nem `docs/guias/processo-sdd.md` nesta rodada, embora o pedido mandasse. Li só os ADRs, a spec, o plano, o código e as migrations listados acima.
- Que a chave do servidor feche mesmo a API direta (ADR 0018 · D16) só foi lido no plano, não conferido no ambiente.
- O cabeçalho de cache da página renderizada no servidor (R3).
- Que os revisores de D10/D11 não tenham construído o Entrar: o histórico do git não mostra o papel de quem fez cada commit.
- O comportamento da tela ao receber `estudio_trocado` (laço de recarga).

## ADR 0006 e ADR 0021 · 2ª rodada · 28/11/2026

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

# 2ª rodada de risco do portão 7b da Agenda: ADRs 0006 e 0021 corrigidos

**Nenhum risco alto.** Nada fica bloqueado. As 4 ressalvas da 1ª rodada estão fechadas no texto. Achei 2 riscos novos, ambos médios, e o ponto do botão Equipe precisa de uma linha no pedido de merge.

Probabilidade e impacto seguem a ISO 31000: B = baixo, M = médio, A = alto. Conferido no commit `484a2e2`, juntado em `02c9f05`.

## Ressalvas da 1ª rodada
| # | O que pedi | Situação |
|---|---|---|
| R1 | Citar a E64·A no ADR 0021 | **Fechada.** O ADR 0021 cita a E64·A no Contexto e nas Consequências, e manda substituir `agendamento.ver` no ADR da spec do Agendamento |
| R2 | Trocar a "Assumption 6" pela E70·4·A | **Fechada.** O ADR 0021 já cita a E70·4·A |
| R3 | Página sem cache | **Fechada.** `src/app/start.ts:7` liga `semCache`, e `src/server/http/middleware.ts:2` diz que vale para "toda resposta de página e de ação". O cabeçalho foi lido no código, não medido numa resposta |
| R4 | `alcances` só para a tela | **Fechada no texto.** O ADR 0006 · D11 e o plano §2.6 dizem que só `ctx.alcance` autoriza. A tela recebe só `pode: { criar, editar, remover }` por coluna, nunca o alcance cru. As provas estão previstas em `executar.test.ts` e `bloqueios.test.ts` |

O ADR 0021 também deixou escrito que a lista de colegas (`membros_ler`) tem só uma camada de proteção, a do servidor, com gatilho de revisão. Isso responde ao ponto da `membros_ler` da 1ª rodada.

## Botão Equipe: plano §2.6 contra a E70·4·A
O plano §2.6 e a linha `barra.tsx` do §5.6 escondem o botão "quando a pessoa vê uma coluna só". A E70·4·A diz "a profissional não vê".

- **Na profissional, o resultado é o mesmo.** Ela tem só uma coluna, então o botão some. A regra também não lê o papel, o que respeita o ADR 0020 · D5.
- **É mais largo que a fala do dono.** A dona ou a recepção num estúdio com uma coluna só também ficam sem o botão. É regra de tela, não de acesso, mas o dono precisa saber disso.
- **R5 (prob. M, impacto M):** "vê uma coluna só" pode ser lido como as colunas que a pessoa pode ver (M) ou as que estão à vista (N). Se a construção usar N, a dona que esconde todas menos uma perde o botão e não consegue mostrar as outras de volta. **Mitigação:** escrever "M = colunas que a pessoa pode ver" no §2.6 e no §5.6, e pôr esse caso no e2e. Hoje não basta.
- **Veredito: Libera com ressalvas.** O pedido de merge deve dizer ao dono, em uma linha, que o botão some para quem tem uma coluna só, seja quem for. O Revisor de design confere.

## Novidades
**D5 · rota `/agenda` com `ssr: false`. Veredito: Libera.**

`ssr: false` quer dizer que o servidor não desenha a tela da Agenda; ela é montada só no navegador.

| Risco | Prob. | Impacto | Mitigação e se basta |
|---|---|---|---|
| Alguma decisão de acesso ir parar no `beforeLoad` ou no `loader`, que agora rodam no navegador | B | M | O dado só vem pela ação `POST` com as 6 portas e a proteção contra pedido forjado (`protecaoCsrf`). A camada `_app` continua desenhada no servidor, com a sessão e os redirecionamentos. Basta, desde que o código não ponha regra de acesso nessa rota |
| Tela sem dado antes do `loader` | B | B | `pendingComponent` com `Carregando`. É assunto de tela, provado no e2e. Basta |

**D3 · entrada `{ dia?, escondidas }`. Veredito: Libera com ressalvas.**

| Risco | Prob. | Impacto | Mitigação e se basta |
|---|---|---|---|
| Usar `escondidas` para ler mais do que pode | B | A | `escondidas` só reduz a leitura. O servidor ignora identificador que não é coluna visível. Lista com no máximo 200 itens, sem repetir, todos `uuid` (ASVS V5.1.4). A regra do banco continua por trás. Basta |
| `dia` fora da janela | B | B | Só de 2000-01-01 a 2099-12-31; fora disso, `entrada_invalida`. Basta |
| **R6.** Aparelho compartilhado: a escolha fica guardada por estúdio, não por pessoa | M | M | Hoje nenhuma. Se a dona esconde a coluna de uma profissional no tablet da recepção e depois essa profissional entra no mesmo aparelho, o `loader` manda a coluna dela em `escondidas`. Ela vê zero colunas e não tem o botão Equipe para desfazer. Fica sem a própria agenda até alguém limpar o navegador. Só passam identificadores, sem dado pessoal, então não é vazamento: é a pessoa perder o acesso à própria agenda. **Mitigação:** guardar por estúdio e pessoa (`orgId` + `usuarioId`), ou ignorar `escondidas` quando M ≤ 1. Precisa de caso no e2e. Não basta |

## Veredito por decisão
| Decisão | Veredito |
|---|---|
| ADR 0021 | Libera |
| ADR 0006 · D6, D7, D8, D9 | Libera |
| ADR 0006 · D10 | Libera |
| ADR 0006 · D11 | Libera. As provas previstas são condição para o merge |
| ADR 0006 · D5 (`ssr: false`) | Libera |
| ADR 0006 · D3 (`escondidas`) | Libera com ressalvas (R6) |
| Botão Equipe (plano §2.6 e §5.6) | Libera com ressalvas (R5 e a linha ao dono) |

## Para o dono
Nada para decidir agora. R5 e R6 ficam com o Arquiteto, antes da construção. No pedido de merge vai uma linha avisando que o botão Equipe some para quem tem uma coluna só.

Arquivos lidos nesta rodada:
- /home/user/crm-citas/docs/adr/0021-agenda-profissional-so-a-propria-coluna.md
- /home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md
- /home/user/crm-citas/specs/20261128-020000-agenda/plan.md (§2.6, §5.5, §5.6)
- /home/user/crm-citas/src/app/start.ts
- /home/user/crm-citas/src/server/http/middleware.ts

Não verificado:
- Ainda não existe código, migration ou teste da Agenda, e nenhum teste foi rodado. As provas de D3, D5, D6, D8 e D11 existem só como plano.
- O cabeçalho `no-store` foi lido no código, não medido numa resposta real.
- O que o servidor desenha para a rota com `ssr: false` antes do `loader` não foi rodado.
- Que a chave do servidor feche mesmo a API direta (ADR 0018 · D16) não foi conferido no ambiente.
- Não li o `tasks.md` corrigido nem os outros relatórios de revisão citados no commit.
- Que os revisores de D10 e D11 não tenham construído o Entrar: o histórico do git não mostra o papel de quem fez cada commit.

## Auditor de risco · T25/T26 · 1ª rodada · 29/11/2026 · commit `92d5c06`

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

# T25/T26 · construção

**Veredito: Libera com ressalvas.** Nenhum risco alto. O que falta é rodar as provas do banco: os testes do banco (pgTAP) e a integração existem, mas não rodaram nem aqui nem na CI, porque a CI não tem nenhuma execução da `92d5c06`. Sem isso não há merge (`AGENTS.md` §9).

Probabilidade e impacto seguem a ISO 31000: B = baixo, M = médio, A = alto. Na coluna "Prova", "existe, não rodou" quer dizer que o teste está escrito mas não foi executado.

Rodei aqui, na `92d5c06`: `pnpm test` com 822 testes verdes (378 deles da Agenda, das portas, do acesso e da sessão), `pnpm typecheck` verde e `pnpm lint` verde. A pasta ficou sem mudança.

## Banco: migrations `20261128230716`, `…230718` e `…230721`, e ADR 0007
| Risco | Prob. | Impacto | Mitigação | Prova |
|---|---|---|---|---|
| Um estúdio lê ou grava bloqueio de outro | B | A | `org_id` vem da sessão pelo `default`; ninguém tem `grant` na coluna; as 4 regras de acesso pedem que o bloqueio seja do estúdio da sessão; ligação composta com `membros` | pgTAP 120 (23 casos): existe, não rodou |
| Gravar o autor ou o estúdio de outra pessoa | B | A | `grant insert/update` só em `profissional_id, inicio, fim, motivo`; `service_role` sem acesso | pgTAP 120 e 140: existe, não rodou |
| Bloqueio na coluna de quem não é coluna (RN-07) | B | M | O `exists` em `membros` (ativo, dona ou profissional) entra no criar e no alterar | pgTAP 130 e 140: existe, não rodou |
| Dois bloqueios sobrepostos por corrida entre pedidos | B | M | O banco proíbe sobreposição por regra própria; o código `23P01` vira `conflito` | pgTAP 130 e unidade: o teste do banco não rodou, a unidade rodou |
| O motivo ir para o registro | B | M | O gatilho do registro grava só o `id` | pgTAP 150 e integração CA-09: existe, não rodou |
| Hora com fuso gravada calada (E74) | B | M | O esquema recusa fuso; a regra do passo de 15 min usa a hora sem conversão; o banco confere "mesmo dia" e o teto de 24 h | Unidade rodou; pgTAP 130 não rodou |

**F2 (B/B):** o ADR 0007 · D9 diz que a leitura do dia filtra por `org_id`. O `lerBloqueiosDoDia` não filtra e confia na regra do banco. Não vaza nada, porque a regra põe esse filtro sozinha. Mas o texto e o código divergem, e o uso do índice não foi visto.

## Acesso: matriz, `alcances` e só a própria coluna
| Risco | Prob. | Impacto | Mitigação | Prova |
|---|---|---|---|---|
| Matriz do código diferente da cópia no banco | B | A | As 8 linhas são iguais à mão nos dois lados | `matriz.test.ts` rodou; pgTAP 110 e `supabase/matriz` não rodaram |
| A profissional receber outras colunas (CA-13) | B | A | Duas camadas: o servidor pede só a dela e ainda filtra o que o banco devolver; a regra do banco filtra sozinha | Unidade rodou (`ler-dia.test.ts:209`). pgTAP 140:100 mostra a regra sozinha, mesmo pedindo tudo: não rodou. Integração :140: não rodou |
| `alcances` usado para autorizar (R4) | B | M | `bloqueios.ts` usa só `ctx.alcance`; `alcances` só vira os sinais `pode` de cada coluna | Rodou (`bloqueios.test.ts:274` e `:353`) |
| Fonte de permissão que falha numa chave libera essa chave | B | A | `alcancesDoModulo` usa a mesma rotina protegida da porta 3; a chave que falha fica de fora | Rodou (`executar.test.ts`) |
| Mover bloqueio para a coluna de outra pessoa, ou puxar o dela | B | M | Servidor confere a linha antiga e a nova e recusa com `sem_permissao`, sem ir ao banco; a regra do banco confere de novo | Unidade rodou; pgTAP 140 não rodou |
| Nomes das colegas legíveis direto no banco (`membros_ler`) | B | B | Risco aceito e escrito no ADR 0021 e na D7; o servidor não envia esses nomes | Não se aplica (decisão registrada) |

## Servidor da Agenda
Pontos conferidos sem achado:
- Os quatro esquemas recusam campo a mais.
- A lista de colunas vai ao banco montada pelo servidor, nunca a lista que vem do navegador.
- O filtro `.or()` só recebe identificadores conferidos e horas na forma fixa, então não há injeção.
- A resposta não leva `criado_por` nem o papel das colegas.
- O erro do banco sai só como código.

**F1 (M/B):** quando a dona ou a recepção criam bloqueio para quem deixou de ser coluna entre a leitura e a gravação, ou para um identificador que não é membro, o banco recusa com `42501` ou `23503`. Isso chega à tela como `erro_interno`, a mensagem genérica, e não como recusa clara. A falha é fechada, nada é gravado, mas a mensagem confunde. **Recomendação:** traduzir para `sem_permissao` ou `conflito` antes do merge, ou registrar como dívida.

## R5 e R6
- **R6: fechada no servidor.** Com M ≤ 1, `escondidas` é ignorada inteira (`ler-dia.ts`), e a prova rodou (`ler-dia.test.ts:251`). Com M > 1 no mesmo aparelho, quem herda a escolha de outra pessoa vê o botão Equipe e pode desfazer. Basta para a v1.
- **R5: o servidor fez a parte dele.** A resposta traz as M colunas em `colunas`, e as escondidas em separado. Usar M, e não N, para mostrar o botão é assunto da tela, que fica para a revisão das telas. A linha ao dono no pedido de merge continua valendo: o botão some para quem tem uma coluna só, seja quem for.

## Condições para o merge
1. Rodar `pnpm db:test` e `pnpm test:integracao` no banco local e ter CI verde na branch, com os pgTAP 110 a 160 e o `tests/integracao/agenda.test.ts`.
2. Decidir sobre F1: traduzir o código ou registrar como dívida.
3. Corrigir F2: alinhar o texto do ADR 0007 · D9 ao código, ou o código ao texto.

## Para o dono
Nada para decidir agora. Só a linha sobre o botão Equipe (R5), que vai no pedido de merge.

Arquivos revistos:
- /home/user/crm-citas/supabase/migrations/20261128230716_agenda_nome_exibicao.sql
- /home/user/crm-citas/supabase/migrations/20261128230718_agenda_permissoes.sql
- /home/user/crm-citas/supabase/migrations/20261128230721_agenda_bloqueios.sql
- /home/user/crm-citas/supabase/tests/database/140_agenda_bloqueios_permissoes_test.sql
- /home/user/crm-citas/src/server/agenda/ler-dia.ts
- /home/user/crm-citas/src/server/agenda/bloqueios.ts
- /home/user/crm-citas/src/server/agenda/esquemas.ts
- /home/user/crm-citas/src/data/agenda/bloqueios.ts
- /home/user/crm-citas/src/data/agenda/colunas.ts
- /home/user/crm-citas/src/domain/agenda/acesso.ts
- /home/user/crm-citas/src/server/portas/executar.ts
- /home/user/crm-citas/docs/adr/0007-agenda-tabelas-do-antigo.md

Não verificado:
- pgTAP 110 a 160, `supabase/matriz` e `tests/integracao/agenda.test.ts` não rodaram. Não subi o banco local, porque `pnpm db:start` escreve `supabase/signing_keys.json` e eu só leio. A CI não tem execução da `92d5c06`.
- Que as migrations aplicam limpas, inclusive a extensão `btree_gist` e a exigência de chave única `(org_id, user_id)` em `membros`.
- O plano de consulta da leitura do dia sem o filtro explícito por `org_id` (F2).
- Li só a tabela de decisões do ADR 0007, não o texto inteiro; também não li o `tasks.md` nem os pgTAP 120, 130, 150 e 160 linha a linha, só as asserções.
- As telas: o que mostram para quem tem uma coluna só (R5) e os textos de erro.
- Se a spec já foi ajustada à E74 (RN-01 ainda fala em dias de 23 e 25 h). Isso é do Analista de requisitos.

## Auditor de risco · T25/T26 · releitura de F1 e F2 · 29/11/2026 · commit `1b28ce8`

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

# T25/T26 · releitura de F1 e F2

**Veredito: Libera com ressalvas.** F1 e F2 estão fechadas. A única ressalva é a condição 1: a CI verde no PR da Agenda continua exigida antes do pedido de merge. Nenhum risco alto.

Conferido no HEAD `1b28ce8`, que junta `a85c84f` e `ad5fee8`. Rodei aqui `pnpm test`, com 855 testes verdes em 26 arquivos, e `pnpm typecheck`, verde. A pasta ficou sem mudança.

| Condição | Situação |
|---|---|
| **F1** · recusas do banco viravam erro genérico | **Fechada.** Em `src/data/agenda/bloqueios.ts`, `codigoDaGravacao` traduz só nas gravações de bloqueio: `42501` vira `sem_permissao` e `23503` vira `conflito`. O resto segue a lista comum, que ficou intacta (`src/data/erros.ts`). Há testes de unidade para criar e alterar, que conferem também que o motivo não sai no erro, e o caso D8 da integração espera `sem_permissao` exato. Risco que sobra (B/B): uma falta de privilégio por erro de programação também sairia como `sem_permissao`. Continua fechado, só pior para achar o erro. Aceitável |
| **F2** · leituras sem filtro por estúdio | **Fechada.** `lerBloqueiosDoDia`, `lerParaAlterar` e `lerBloqueio` filtram `org_id = ctx.orgId`, o estúdio da sessão, nunca um valor do pedido. Os testes conferem o filtro no endereço do pedido. O ADR 0007 · D9 diz o mesmo. A regra do banco continua por trás |
| **Condição 1** · provas do banco e CI | **Parcial.** O construtor informa a integração com 64 de 64 e o pgTAP com 432, numa instância temporária. Eu não vi essas execuções. Não há execução da CI para esta branch |

## Para o dono
Nada para decidir.

Não verificado:
- A integração (64) e o pgTAP (432): só pela palavra do construtor. Não os rodei, porque subir o banco local escreve arquivo, e não vi a saída.
- A CI do PR da Agenda, que ainda não existe.
- O plano de consulta com o filtro `org_id` (uso do índice).
- `pnpm lint` não foi rodado nesta releitura.
