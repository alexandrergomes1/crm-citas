# ADR 0027 · Modelo de trabalho: fases sobre as etapas de hoje, relatório de cada revisor, Painel e registros trazidos da outra branch

- **Status:** Aceito (29/11/2026), com a etapa 5b sem "Bloqueia" na 2ª rodada (spec
  `specs/20261129-110000-processo-modelo-de-trabalho/` aprovada pelo dono, E77·A, E79·1·A a E79·3·A e E80·1·A a
  E80·3·A, 29/11/2026)
- **Autor:** Arquiteto de software · **Norma:** ADR (Nygard), modelo C4 (nível de documentação), Scrum Guide (sprint,
  retrospectiva), Kanban (fluxo), trunk-based development (integração)
- **Revisão:** etapa 5b, Gerente de projeto (`specs/20261129-110000-processo-modelo-de-trabalho/revisao-5b.md`):
  1ª rodada Bloqueia (B1, B2), **2ª rodada Libera com ressalvas** (commit revisado `358282b`) · Auditor de risco
  (`revisao-risco.md`): 1ª rodada e **2ª rodada Libera com ressalvas** (`358282b`) · etapa 5, Analista de requisitos
  (`revisao-5.md`): 1ª rodada Não passa (C1, corrigido no plano §2); 2ª rodada em andamento
- **Aviso ao dono:** uma linha no pedido de merge (`AGENTS.md` §3 item 3)
- **Complementa:** ADR 0001 (etapa 5b), ADR 0022 (registros entre branches), ADR 0026 (conversa grande e sinal da
  ferramenta)

## Contexto
1. A spec pede 6 fases (RF-20) e que cada etapa numerada de hoje tenha a sua fase, sem sumir conferência sem
   registro (RF-21). As etapas são citadas por número em arquivos fora deste PR (`CONTRIBUTING.md`, ADRs 0001, 0006,
   0021, 0022, 0026, `.claude/agents/engenheiro-software.md`, `engenheiro-integracoes.md`, `engenheiro-devops.md`,
   `analista-requisitos.md`) e nos nomes dos relatórios (`revisao-5.md`, `revisao-5b.md`, `revisao-7b.md`).
2. Hoje os revisores e o Gerente de projeto só leem (ferramentas Read, Grep, Glob e, alguns, Bash) e o Documentador
   grava o relatório literal deles. A E79·3·A (corte 3) manda cada revisor gravar o próprio (RF-16).
3. A spec deixa ao Arquiteto o lugar da retrospectiva (Assumption 4).
4. O Painel do dono é um artefato do Claude; o conteúdo não fica no repositório (spec §8).
5. **Registros que estavam em outra branch (spec §8).** Conferido com git nesta sessão: as linhas E77·A, E79·1·A a
   E79·3·A e E80·1·A a E80·3·A **já estão** na `previas` (`a2c723a`, 7 linhas); as linhas E81·1·A a E81·3·A, a
   observação da E81, o "Entendimento (Sprint 0…)" e a "Pergunta do dono (linha de corte…)", a fila com o item 5·0 e
   a moldura (E81·2·A), o `docs/STATUS.md` e a revisão da conversa 7dZ estavam só na
   `fix/agenda-vazio-sem-bloquear`. Foram trazidos para esta branch por cherry-pick, com o mesmo texto: `3edb058`,
   `5d6832a`, `2a90a02`, `7bfc0f6`, `017b829` e `4818e6e` (da `61cc663`, `fc38350`, `71f8d5e`, `6826e4b`, `6a57501` e
   `4b2132c` daquela branch).
6. Sinal do resumo automático: lido na documentação oficial do Claude Code em 28/11 (ADR 0026, Contexto 5): a
   ferramenta compacta a conversa sozinha ("auto") e há ganchos `PreCompact`, `PostCompact` e `SessionStart`
   (origem `compact`); a documentação não diz que a IA recebe, sem gancho, um aviso fixo.

## Decisão
1. **Fases por cima das etapas, sem renumerar.** A tabela do `processo-sdd.md` §2 guarda os números de hoje e ganha
   uma tabela de fases que diz a fase de cada etapa; a ordem que vale é a das fases (a etapa 6 vem antes da 5).
   Fase 1: 1, 2, 3, 4 · Fase 2: 6 · Fase 3: 5, 5b, 7, 7b · Fase 4: 8 · Fase 5: 9 a 13, por fatia · Fase 6: sem
   número (troca de conversa e retrospectiva; a regra de hoje diz que a troca não é etapa da tabela, E73·3·A).
2. **O que se juntou ou mudou de lugar (RF-21), nenhuma conferência some:**
   - **5b** passa a ser a revisão conjunta do plano: o Gerente (fluxo e escopo, como na ADR 0001) e os revisores do
     tipo (design, código, banco, segurança e risco), cada um com o próprio relatório (E80·1·A). É a "5b ou 7b na
     revisão do plano" do RF-21: a 5b se amplia; nada dela sai.
   - A conferência da ficha pelo Revisor de design sai da etapa 6 e vai para a 5b (mesmo revisor, mesmo §10 do
     `DESIGN.md`, mesmo "antes de a ficha ir ao dono").
   - A etapa 6 deixa de ser parada própria do dono: a ficha vai no M2, junto da aprovação da spec (etapa 7), como a
     E79·1·A manda (M2 = spec e telas). Era 1 parada; o M2 continua 1 parada.
   - A **7b** fica igual (portão), e passa a conferir todos os relatórios da 5b.
   - A etapa 1 passa a ser o M1 (meta, entregas, fatias) e a 12 é o M4, por fatia, com o M3 em tela.
   - As etapas 8 a 13 se repetem a cada fatia; a 11 é a passada única do Documentador (RF-24).
   Norma: Kanban (o fluxo muda sem perder o controle de cada passo); ADR 0001 continua valendo para a 5b.
3. **Relatório de cada revisor (RF-16).** Cada revisor grava o próprio relatório em `specs/<pasta>/revisao-<área>.md`
   (nomes de hoje; o Gerente: `revisao-5b.md`, `revisao-7b.md`, `revisao-texto.md` e o novo
   `revisao-fechamento.md`), com papel, rodada, data e commit revisado, e faz commit só dele. Para isso, os agentes
   `revisor-codigo`, `revisor-design`, `engenheiro-seguranca`, `auditor-risco`, `analista-qa` e `gerente-projeto`
   ganham Write e Edit (e Bash, os que não tinham), com a linha "Ferramentas" restrita: edita só o próprio
   relatório, nunca o que revisa, nunca envia. Como a regra é só texto até a trava do E38·A existir, o QA confere em
   cada fatia, com `git diff --stat`, que os commits dos revisores mexem só em `revisao-*.md` (R1 do Auditor de
   risco). O `engenheiro-dados` já tinha as ferramentas. Norma: ISO 31000 e
   guia de revisão do Google (o revisor não muda o que revisa); `AGENTS.md` §6 (cada agente faz commit do que é seu).
4. **Retrospectiva (Assumption 4):** o Gerente grava as 3 linhas em `specs/<pasta do sprint>/revisao-fechamento.md`,
   no mesmo relatório da conferência do fechamento. Motivo: é texto do próprio Gerente (não cabe no `docs/STATUS.md`,
   que é do Documentador e guarda só o que vale agora) e fica junto do sprint. Norma: Scrum Guide (Sprint
   Retrospective).
5. **Painel do dono.** O Gerente de projeto monta o conteúdo (texto, imagens, opções com código) e o mantém a cada
   parada; a página é criada e atualizada por quem tem a ferramenta de artefato na conversa (a conversa principal).
   O Painel não é registro (RF-09): o Documentador grava em `docs/decisoes/` cada resposta, com o texto das opções.
6. **Gatilho da troca de conversa (RF-11):** o texto diz "o PR da última fatia foi juntado ou o primeiro resumo
   automático; se a IA não vê o resumo, vale só o PR". Não se cria gancho neste PR (a proposta do gancho
   `SessionStart` com origem `compact` segue no ADR 0026, para o PR das travas, E38·A1).
7. **A ordem é do dono; os registros vêm por cherry-pick.** Este PR é a parte (4) do item 5a (Sprint 0 de base,
   E80·3·A, "as regras novas (E77, E79, E80)"), feito agora, em paralelo ao item 5·0, por ordem do dono de
   29/11/2026: "Então arrume isso de uma vê kct. … organize já vc aqui sem interferir na outra conversa … e depois
   começa pela ordem adequada". Este ADR não decide a ordem: só registra como o PR fica independente do PR do 5·0
   (a fala está em `docs/decisoes/2026-11-27-fundacao.md`, linha "Ordem do dono (organizar o processo agora)", `a919485`). Os registros do Contexto 5 já estão aqui, com o mesmo texto
   da `fix/agenda-vazio-sem-bloquear`. A outra conversa segue naquela branch e, depois deste merge, traz a `previas`.
   **O conflito é esperado.** O `git merge-tree` desta branch (`4b5a7d3`) com a `fix/` (`c9522f6`) mostra conflito
   no `docs/STATUS.md` (4 trechos: as duas branches reescreveram o estado) e no `docs/BACKLOG.md` (1 trecho: a
   faxina da fila desta branch). `docs/decisoes/` e a revisão da conversa 7dZ juntam sem conflito. Quem resolve: o
   Documentador da `fix/`, ao trazer a `previas` depois deste merge, como no caso A do ADR 0026, e o Gerente de
   projeto confere. No `docs/BACKLOG.md` fica a versão da `previas` (a `fix/` não tem mudança própria na fila); no
   `docs/STATUS.md`, as duas mudanças, com o item 5·0 da `fix/` e o modelo de trabalho já juntado. Nenhuma linha de
   decisão se edita, e a trava `decisao-com-prova` sai 0.
8. **Texto escrito antes das etapas 5 e 5b.** Por ordem da conversa principal, o texto foi escrito direto nos
   arquivos (commits `436aa9f` a `cc494fe`) junto do plano, em vez de ficar copiado no plano §3 (como no PR #9). O
   texto exato que se revisa é o dos arquivos nesses commits; achado da 5 ou da 5b muda o arquivo, com nota no
   plano. Nada se junta sem a 5b sem "Bloqueia" e o portão 7b.
9. **`docs/STATUS.md` e `CHANGELOG.md` são do Documentador** (spec §6 item 8; `AGENTS.md` §2): o plano traz o texto
   exato (plano §3.6 e §3.7) e o Documentador grava.
10. **Skills do mercado: nenhuma nova neste PR.** A ordem do dono de 29/11 (`docs/decisoes/2026-11-27-fundacao.md`,
    linha "Ordem do dono (organizar o processo agora)") pede "Se precisar skill do mercado avalie". A avaliação foi
    feita pela conversa principal, em 29/11/2026, e a conclusão é esta:
    - o projeto já tem o Spec Kit 1.4.5, que é solução de mercado (`processo-sdd.md` §5; ADR 0002 · D9);
    - a skill `speckit-analyze` entra na revisão conjunta do plano (etapa 5b), além da etapa 5;
    - as skills disponíveis na sessão (`superpowers`, `ui-design-review`, `design-skills`) não foram instaladas no
      repositório, porque o que faltava era regra escrita e ordem, não ferramenta;
    - skill nova só entra por decisão técnica com ADR, quando um papel mostrar a falta.
    Norma: `AGENTS.md` §3 item 6 (reusar antes de criar) e §3 item 3 (decisão técnica escrita).

## Motivo e norma
- C4/Diátaxis: a regra mora num lugar (`AGENTS.md` §4, §5, §7, §9), o guia diz o passo a passo, molde e papéis só
  apontam.
- Renumerar as etapas quebraria referências em arquivos fora do escopo (CA-11) e os nomes dos relatórios
  (Assumption 5); a tabela de fases dá a ordem sem esse custo.
- Trunk-based development: trazer os registros por cherry-pick, com o mesmo texto, tira a dependência entre os dois
  PRs e deixa o merge previsível.

## Consequências
- Os 6 agentes de revisão (e o Gerente) passam a escrever arquivo: o risco é um revisor editar o que revisa. Trava:
  a linha "Ferramentas" de cada um e a revisão do PR (o diff de um revisor só pode ter o próprio relatório).
- Cada sprint tem M1, M2 e M4 por fatia (mais o M3 em tela) e as paradas próprias de troca de conversa e
  publicação.
- O Documentador deixa de copiar relatórios e de atualizar fila e estado a cada resposta; a resposta do dono continua
  gravada na hora em `docs/decisoes/`.
- Para desfazer: um ADR novo que substitui este; as linhas das decisões ficam (só se acrescenta).

## Mudanças
| Data | O que mudou | Motivo |
|---|---|---|
| 29/11/2026 | Decisão 10 nova: avaliação das skills do mercado, pedida pelo dono | etapa 10 (`revisao-10.md`, P2) |
| 29/11/2026 | Status "Aceito", com a 5b sem "Bloqueia" na 2ª rodada; Decisão 7 aponta a linha da fala em `docs/decisoes/` | `revisao-5b.md` e `revisao-risco.md`, 2ª rodada no `358282b`; `a919485` |
| 29/11/2026 | Decisão 7: a ordem deste PR é a do dono (fala de 29/11), e o ADR não a decide; Decisão 3: conferência do QA nos commits dos revisores | revisão 5b do Gerente (B1) e Auditor de risco (R1), no `bf8228e` |
| 29/11/2026 | Decisão 7: o merge com a `fix/agenda-vazio-sem-bloquear` tem conflito esperado no `docs/STATUS.md` e no `docs/BACKLOG.md`, resolvido pelo Documentador da `fix/` como no caso A do ADR 0026 (antes dizia que juntava sem conflito) | `git merge-tree` no `4b5a7d3`, depois da faxina da fila (`f63a0e9`) e do estado (`11d7e4a`) |

## Não verificado
- A avaliação das skills da sessão (Decisão 10): foi feita pela conversa principal; o Arquiteto registrou a conclusão
  e não a refez.
- Se um subagente tem a ferramenta de artefato do Claude para criar ou atualizar o Painel (Decisão 5).
- Se a IA vê, sem gancho, o primeiro resumo automático (Decisão 6; ADR 0026).
- A resolução do conflito com a `fix/agenda-vazio-sem-bloquear` (Decisão 7): o `git merge-tree` mostra onde está;
  a resolução só se confere na `fix/`, depois deste merge.
- Se os agentes de `.claude/agents/` carregados numa pasta de trabalho são os da branch ou os da pasta principal.
