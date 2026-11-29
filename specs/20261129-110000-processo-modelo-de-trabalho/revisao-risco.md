# Revisão de risco · processo-modelo-de-trabalho

## 1ª rodada · 29/11/2026

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000 · rodada 1 · 29/11/2026 · commit `bf8228e`. Gravado palavra por palavra pelo Documentador (o Auditor só leu nesta chamada; plano §5).

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

## Veredito: Libera com ressalvas

Nenhum achado bloqueia o merge. Antes do merge, o dono precisa ser avisado dos achados R1 e R2: os dois são riscos médios que ele aceitou nas decisões E79·3·A e E14·3, e ele deve saber que aceitou.

## (1) SECURITY.md §7 (commit 131e00b)

**O que está certo, com prova conferida:**
- **gitleaks.** O job `segredos` está em `.github/workflows/ci.yml`, linhas 108 a 126. A imagem v8.30.1 é fixada pelo digest (linha 125) e roda com `--redact --log-opts=HEAD` (linha 126).
- **5 checks exigidos.** Conferi pela API: o ruleset `protecao`, em `main` e `previas`, exige `verificar`, `telas`, `banco`, `segredos` e `travas`.
- **Dependabot.** `.github/dependabot.yml` cobre npm e github-actions, semanal, para a `previas`, com espera de 3 dias.
- **Origem.** Os dois arquivos entraram no commit `dccaa5b` (PR #4), conferido com `git log --diff-filter=A`.
- **Limites grátis.** Estão em `specs/20261128-005000-fundacao-tecnica/plan.md`, §9, linhas 206 a 219.
- **Item 4 segue "Em parte", e está certo.** A API confirma `dependabot_security_updates: disabled`. O pedido de ligar está na fila (`docs/BACKLOG.md:71`) e no estado (`docs/STATUS.md:125`).

**Achados:**
- **S1 (baixo, texto).** `SECURITY.md:116` diz "versão maior em PR separado" como regra geral, e não é. Só o npm separa (`dependabot.yml`, linhas 16 a 18, `update-types: [minor, patch]`). No github-actions, o grupo `acoes` usa `patterns: ['*']` sem `update-types`, e por isso a versão maior vem junto com as outras. A citação "ADR 0002 · D8 e D4" também não sustenta esse ponto: o D8 não fala de grupos e o D4 trata de fixar versões. **Corrige:** o Engenheiro de segurança escreve o texto e o Documentador aplica. Ou se diz "no npm", ou se põe `update-types` também no github-actions (decisão técnica do DevOps).
- **S2 (médio, aceito pelo dono e precisa ser dito a ele).** O item está marcado [x] com os alertas de vulnerabilidade desligados. Hoje uma falha conhecida numa dependência só aparece no PR semanal (ASVS 4.0.3 V14.2.1). O texto é transparente ("Segue aberto o item 4"), por isso não bloqueia. Recomendo ligar os alertas agora. **Corrige:** o Gerente de projeto leva o pedido ao dono, com link e cliques.
- **S3 (informativo).** `plan.md:218-219` da fundação ainda chama a E23·3 de "pendente", mas ela foi respondida em `docs/decisoes/`, linha 83. Não muda o §7. **Corrige:** o Arquiteto, numa próxima mudança desse plano.

## (2) Regras novas de processo

- **R1 (médio). Revisores agora podem escrever, e o limite é só texto.** Seis papéis ganharam `Write` e `Edit` (linha 4): auditor-risco, engenheiro-seguranca, revisor-codigo, revisor-design, analista-qa e gerente-projeto. O revisor-design e o gerente-projeto ganharam também `Bash`. A regra "edita só o próprio relatório" está escrita nas linhas 13 e 14 desses arquivos, mas nada a impõe: não existe `.claude/settings.json` nem `.claude/hooks/` (E38·A pendente). Antes, o limite era a própria lista de ferramentas; agora depende da obediência do agente. A separação de quem constrói e quem revisa perde força como controle (ISO 31000, eficácia do controle). Há ainda um conflito: a trava prevista em `docs/BACKLOG.md:15`, "revisor só lê e roda testes", contradiz a regra nova.
  - **Corrige:** o Documentador reescreve a linha 15 da fila como "revisor só escreve `specs/<pasta>/revisao-<área>.md`". O Engenheiro de segurança e o DevOps implementam essa trava no PR da E38·A.
  - **Enquanto a trava não existe:** o QA confere em cada fatia, com `git diff --stat`, que os commits dos revisores mexem só em `revisao-*.md`. Isso também mostra que entre o "commit revisado" e o commit do pedido de merge só entraram relatórios.
- **R2 (médio). O Painel do dono resume, e quem aprova lê o resumo.** `AGENTS.md:110-111` e `docs/moldes/pergunta.md:34` dizem que o Painel é a única coisa que o dono lê. Mas a lista do que ele mostra (`pergunta.md:28-30`) não inclui os riscos altos nem as ressalvas de Segurança e Risco, nem os pontos de acesso, saúde, dinheiro e produção da spec. Com isso, o "Nunca libera com risco alto sem dizer ao dono" pode não chegar a ele. Os registros das próprias E79 e E80 têm as opções só no Painel; a linha 207 de `docs/decisoes/` diz que o Documentador não leu o Painel. A regra nova corrige isso daqui para a frente.
  - **Corrige:** o Gerente de projeto acrescenta ao molde um item (f): os riscos altos e as ressalvas dos revisores de risco e segurança, com as palavras deles, e, no M2, os pontos de acesso, dado de saúde, dinheiro e produção da spec.
  - **Dado pessoal:** o Painel proíbe segredo e dado pessoal ou de saúde (`AGENTS.md:114-115`, `gerente-projeto.md:13`). Nisso não há achado.
- **R3 (baixo). Perguntas ao dono.** `AGENTS.md:58` diz "só se pergunta o que a norma não decide e é tema do dono". Dá para ler que um papel pode decidir um tema de acesso "pela norma". O §5 e a regra das "Assumptions" do §4 continuam valendo, e por isso não bloqueia. **Corrige:** o Arquiteto. Sugiro: "acesso, dado de cliente ou de saúde, dinheiro e produção vão sempre ao dono".
- **R4 (baixo). A fatia e a CI.** `AGENTS.md:137` diz que cada fatia tem PR próprio, mas não diz para qual branch. A CI só roda em PR para `previas` ou `main` (`ci.yml`, linhas 7 a 11), e o §8 (`AGENTS.md:127`) ainda fala em "uma tarefa, uma branch". Se o PR de uma fatia for para uma branch do sprint, ele passa sem CI. **Corrige:** o Arquiteto, com uma linha: "o PR da fatia vai à `previas`, com os 5 checks".
- **R5 (baixo). "Uma rodada por fatia".** O texto de `processo-sdd.md:45` pode ser lido como "sem nova revisão depois de um Bloqueia". A linha 62 mantém a nova revisão. **Corrige:** o Arquiteto, com "(mais as conferências depois de Bloqueia)".

**O que está bem:**
- **Merge.** O §8 não mudou, a "Aprovação do merge" continua gravada na spec (`construir-tarefa`, passo 13), e o M4 vale por fatia.
- **Revisão de risco mais cedo.** A etapa 5b põe as revisões de Segurança e Risco antes do código.
- **Aprovação deste PR.** A spec tem "Status: Approved" e a linha "Aprovação do dono" (`spec.md`, linhas 8 e 9).

## Não verificado
- Se os alertas de vulnerabilidade estão desligados: a API respondeu 403 ao meu token. Só a parte das atualizações de segurança ("disabled") eu vi.
- Se o link do Painel (artefato do Claude) é privado.
- O último CI verde deste PR #11 e do commit `bf8228e`. Não consultei.
- As páginas oficiais de cobrança do GitHub. Usei a leitura de 27/11.
- Os demais arquivos do PR: BACKLOG, STATUS, ADRs, auditorias, plan e tasks. Li só as linhas citadas.
- Não gravei relatório. Pela regra que eu tinha nesta chamada, só leio. Pela regra nova, o Auditor grava o próprio relatório em `specs/20261129-110000-processo-modelo-de-trabalho/revisao-risco.md`, e isso fica para quem me chamou decidir.

Arquivos citados:
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/SECURITY.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/.github/workflows/ci.yml
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/.github/dependabot.yml
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/AGENTS.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/guias/processo-sdd.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/moldes/pergunta.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/docs/BACKLOG.md
- /tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/.claude/agents/

---

## 2ª rodada · 29/11/2026

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000 · rodada 2 · 29/11/2026 · commit `358282b`. Gravado palavra por palavra pelo Documentador (o Auditor só leu nesta chamada; plano §5).

Papel: Auditor de risco · Norma: OWASP ASVS e ISO 31000

## Veredito da 2ª rodada (commit 358282b): Libera com ressalvas

Todas as correções pedidas estão no lugar. Nada bloqueia. Duas ressalvas ficam abertas porque são riscos que continuam existindo, não falhas de texto: S2 depende de o dono ligar os alertas, e R1 só fica de fato travado com o PR da E38·A.

## Conferência das correções
- **R1. Corrigido, com risco que continua.**
  - A conferência do QA com `git diff --stat` está na linha "Ferramentas" de cada papel: analista-qa, auditor-risco, engenheiro-seguranca, revisor-codigo e gerente-projeto na linha 14, revisor-design na linha 13 e engenheiro-dados na linha 14. Está também em `processo-sdd.md:86` e no ADR 0027, linha 55.
  - A fila, item 2 (`docs/BACKLOG.md:15`), diz "revisor só escreve `specs/<pasta>/revisao-<área>.md`", com a trava a cargo do Engenheiro de segurança e do DevOps no PR da E38·A.
  - Os relatórios do Gerente (`revisao-5b.md`, `revisao-7b.md`, `revisao-fechamento.md`) seguem o padrão `revisao-*.md`, então a conferência do QA também os pega.
  - O que continua: até a E38·A, o limite depende de o agente obedecer e de o QA conferir.
- **R2. Corrigido.** O item (f) está em `docs/moldes/pergunta.md:33-34`: riscos altos e ressalvas do Auditor e do Engenheiro de segurança, nas palavras deles. A linha 36 põe no M2 os pontos de acesso, dado de cliente ou de saúde, dinheiro e produção, um por um.
- **R3. Corrigido.** `AGENTS.md:58-59` diz "acesso, dado de cliente ou de saúde, dinheiro e produção vão sempre ao dono".
- **R4. Corrigido.** A branch da fatia sai da `previas` e o PR vai à `previas` com os 5 checks: `AGENTS.md:141-142`, `processo-sdd.md:36` e `processo-sdd.md:52-53`.
- **R5. Corrigido.** "mais as conferências depois de Bloqueia" está em `AGENTS.md:140-141`, `processo-sdd.md:45` e `processo-sdd.md:52`.
- **S1. Corrigido.** `SECURITY.md:116` diz "no npm, versão maior em PR separado".
- **S2. Encaminhado, risco aberto.** Vai ao dono no pedido de merge, com link e cliques, e está na fila (`BACKLOG.md:71`). Enquanto os alertas estiverem desligados, uma dependência com falha conhecida só aparece no PR semanal (ASVS V14.2.1). Recomendo ao dono ligar antes do 1º estúdio real, de preferência já.
- **S3. Adiado, sem efeito na segurança.** Fica com o Arquiteto, na próxima mudança do plano da fundação.

## Observação nova (baixa, não bloqueia)
- `AGENTS.md:127` (§8) ainda diz "Uma tarefa, uma branch". O §9 (`AGENTS.md:141`) já diz uma branch por fatia, e não há risco porque as duas saem da `previas` e passam pela CI. Para não haver leitura em conflito, sugiro "uma tarefa (ou fatia), uma branch". **Corrige:** o Arquiteto, quando convier.

## Não verificado
- A CI verde do commit 358282b.
- Os arquivos fora dos citados acima, entre eles a spec (142 linhas mudadas), `plan.md`, `tasks.md` e o ADR 0027 além da linha 55.
- O estado dos alertas de vulnerabilidade: a API negou acesso ao meu token.
- Se o link do Painel é privado.
- Não acrescentei esta 2ª rodada em `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo/specs/20261129-110000-processo-modelo-de-trabalho/revisao-risco.md`. As regras desta chamada não me deixam editar arquivo nem fazer commit. O texto acima é o relatório, para quem me chamou gravar ou para me chamar de novo com a permissão da regra nova.
