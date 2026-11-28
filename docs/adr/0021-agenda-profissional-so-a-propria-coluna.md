# ADR 0021 · Agenda: a profissional vê só a própria coluna (substitui uma linha do ADR 0020)

- **Status:** **Aceito** em 28/11/2026, pelas 2ªs rodadas da revisão E16·1 (`specs/20261128-020000-agenda/`):
  `revisao-codigo.md` (Revisor de código: Libera), `revisao-seguranca.md` (Engenheiro de segurança: nenhum Bloqueia),
  `revisao-dados.md` (Engenheiro de dados: Libera), `revisao-risco.md` (Auditor de risco: nenhum risco alto; R5
  corrigido) e `revisao-design.md` (Revisor de design: 2ª rodada da ficha v4, que desenha a regra de tela das Consequências) · decisão técnica que aplica respostas do dono
  (`AGENTS.md` §5) · 28/11/2026, com a spec `specs/20261128-020000-agenda/spec.md` (§3, RF-10, CA-13; histórico na §14
  "Mudanças", commits `217a715` e `a0159f6`)
- **Correções da revisão do portão 7b (28/11/2026):** pelos relatórios `revisao-codigo.md`, `revisao-seguranca.md`,
  `revisao-dados.md` e `revisao-risco.md` (R1, R2): cita a E64·A (a regra vale também no Agendamento, já respondida) no
  lugar de "não foi perguntado"; cita a E70·4·A no lugar da "Assumption 6, a confirmar"; cita a §14 da spec no lugar
  das antigas §16 e §17; escreve que a lista de colegas (`public.membros`) tem só a camada do servidor, com o gatilho de
  revisão; pede o caso explícito no `matriz.test.ts`.
- **Correções da 2ª rodada (28/11/2026):** pela revisão de risco (R5) e pela `revisao-5.md` (L2): "M = colunas que a
  pessoa pode ver" e o botão Equipe ausente também para a dona que é a única coluna, com o caso no e2e.
- **Autor:** Arquiteto de software · **Norma:** modelo C4 e ADR; OWASP ASVS 4.0.3 V4.1.3 (menor privilégio), V4.1.5
  (falha fechada), V4.2.1 (dado de outra pessoa); RGPD art. 5(1)(c) (minimização)
- **Revisão (E16·1):** feita (2ªs rodadas, acima) · Engenheiro de segurança e Auditor de risco (acesso) · Revisor de código (matriz)
- **Substitui:** a linha 45 do `docs/adr/0020-permissao-por-chave-modulo-acao.md`, na tabela "Matriz padrão inicial":
  `| agenda.ver | todos | próprios (as outras colunas só "ocupado") | E26·1·B |`. O resto do ADR 0020 continua valendo.
  O ADR 0020 não é editado: ele diz "para desfazer qualquer linha: ADR novo que a substitui".
- **Aviso ao dono:** em uma linha, no pedido de revisão do plano (`AGENTS.md` §3 regra 3).

## Contexto
A linha do ADR 0020 vinha da E26·1·B: a profissional via a própria coluna e as das colegas só como "ocupado". Em
28/11/2026 o dono deu duas respostas que a trocam (gravadas na spec §14, link
https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK):
- **Ordem de 28/11** (literal): "E cada profissional só vê o dela e não dos demais. Salvo se tiver no perfil liberar
  pra ver ou ver ocupação (exibe marcado mas info bloqueada/ocupado como o exemplo que deu)."
- **E58·A:** o padrão é só a própria coluna; "ver as outras" e "ver ocupação" entram com a tela de perfis (item 6a da
  fila); **sem "Ocupado" nesta spec**.

Depois, o dono respondeu a **E64·A** ("E64a, isso entra ajustes de perfil qdo chegar a tela de perfis tbm.";
`docs/decisoes/2026-11-27-fundacao.md`, linha E64·A): no Agendamento vale a mesma regra, e a E26·1·B deixa de valer lá
também.

## Decisão

| Chave | Recepção | Profissional | Resposta |
|---|---|---|---|
| `agenda.ver` | todos | **próprios: só a própria coluna; as outras não aparecem nem saem do servidor, nem como "ocupado"** | ordem do dono de 28/11 e E58·A (no lugar da E26·1·B) |

- "Próprios" em `agenda.ver` quer dizer **a própria coluna e nada mais**. Não existe alcance nem chave de ocupação.
- **Bloqueios das colegas, em duas camadas**, como no ADR 0006 · D7: a política de leitura de `public.bloqueios` só
  entrega a linha a quem tem `todos`, ou `proprios` e a linha é da própria pessoa; com `proprios`, o servidor só pede e
  só devolve a coluna da pessoa (CA-13). O CA-13 prova as duas camadas **separadas**: o pgTAP 140 mostra a política
  recusando mesmo quando a consulta pede todas as colunas.
- **Lista de colegas (nome de exibição em `public.membros`), uma camada só, a do servidor.** A política `membros_ler`
  (`supabase/migrations/20261128002045_politicas_base.sql`) deixa todo membro ler todos os membros do estúdio, então o
  banco não esconde os nomes das colegas; quem não os manda à tela é o servidor (ADR 0006 · D7 e D14; `plan.md` §12).
  Risco aceito na v1: a API direta está fechada pela chave do servidor (ADR 0018 · D16). **Gatilho de revisão:** o
  módulo Equipe, o item 6a ou qualquer acesso direto ao banco pelo navegador.
- As outras linhas da Agenda no ADR 0020 (`agenda.criar`, `.editar`, `.remover`: recepção `todos`, profissional
  `proprios`, E26·2·A) não mudam.
- "Ver as outras" e "ver ocupação" voltam só no item 6a, com ADR próprio (chave ou alcance novo, ADR 0020 · D2 e D10).

## Motivo e norma
- É a resposta do dono sobre acesso (`AGENTS.md` §5: acesso é decisão dele); o ADR só a registra na matriz.
- Menor privilégio (ASVS V4.1.3) e minimização (RGPD art. 5(1)(c)): a profissional não precisa saber quando as colegas
  estão ocupadas para fazer o próprio trabalho na v1.
- Tirar o "ocupado" tira uma leitura privilegiada (função `security definer` de "ocupados") e uma ida ao banco por tela
  (ADR 0006 · D3 e D7).
- Escrever a exceção de `membros` evita dizer "duas camadas" onde há uma só (ASVS V4.2.1; revisões de segurança e de
  dados).

## Consequências
- `src/domain/acesso/matriz.ts` ganha a linha `agenda.ver` com `proprios` para a profissional, citando esta resposta
  (`plan.md` §2.1); `matriz.test.ts` tem o caso explícito `profissional × agenda.ver → proprios`, citando a ordem de
  28/11 e a E58·A. A cópia no banco (migration M2) e o teste de divergência (ADR 0020 · D8) ficam iguais a ela.
- A tela da profissional tem uma coluna só e não mostra o botão "Equipe N de M" (E70·4·A, spec §12; `DESIGN.md` §6).
  No "Equipe N de M", **M = colunas que a pessoa pode ver** (para a profissional, 1), nunca o total do estúdio. O botão
  some para quem vê uma coluna só, inclusive a dona que é a única coluna da empresa (CA-05; e2e em
  `e2e/agenda.spec.ts`). Isso é regra de tela, não de acesso.
- **Agendamento:** a E64·A já respondeu que a mesma regra vale lá. Este ADR **não** muda a linha `agendamento.*` do ADR
  0020; a linha `agendamento.ver` é substituída no ADR da spec do Agendamento, citando a E64·A.
- Para desfazer: ADR novo que substitui este, com o motivo.

## Não verificado
- Nenhum código, migration ou teste foi escrito ou rodado por este ADR.
- Que a chave do servidor feche mesmo a API direta (ADR 0018 · D16) foi lido nos documentos, não conferido no ambiente.
