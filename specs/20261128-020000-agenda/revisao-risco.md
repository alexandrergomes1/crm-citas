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
