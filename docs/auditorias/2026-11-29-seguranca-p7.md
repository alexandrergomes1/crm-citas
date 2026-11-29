Papel: Engenheiro de segurança · Norma: OWASP ASVS 4.0.3, RGPD e LGPD

## Veredito
O gitleaks, o Dependabot e a conferência dos limites gratuitos estão **feitos**. Os três podem ser marcados no `SECURITY.md` §7. Há uma ressalva no Dependabot: ele só faz as atualizações semanais de versão. Os alertas de vulnerabilidade e as atualizações de segurança estão desligados no GitHub, e isso segue aberto. Também é preciso trocar a frase de abertura do §7 ("Nada disto está construído"), porque deixou de ser verdade.

## Provas (worktree `wt/modelo-sec`, igual à `origin/previas` `a2c723a` nesses arquivos)
- **gitleaks:** `.github/workflows/ci.yml` linhas 108 a 126, job `segredos`.
  - A imagem v8.30.1 é fixada pelo digest (linha 125) e roda com `--redact --log-opts=HEAD` (linha 126). Ela varre toda a história que chega a HEAD.
  - Entrou no PR #4, commit `dccaa5b`. O merge foi autorizado com "E37a" em `specs/20261128-005000-fundacao-tecnica/spec.md` linha 8.
  - É um dos 5 checks exigidos pelo ruleset da E35 (`docs/decisoes/`, linha 78).
  - Último CI na `previas` (execução 46254537093, PR #10): `segredos` em success.
- **Dependabot:** `.github/dependabot.yml` linhas 7 a 18 (npm) e 19 a 29 (github-actions).
  - `target-branch: previas` (linhas 9 e 21), semanal (linhas 11 e 23), espera de 3 dias (linhas 13 e 14, 25 e 26). Correções e versões menores vêm num PR só; versão maior vem separada (linhas 16 a 18). A regra técnica está no ADR 0002 · D8 e D4.
  - Pela API do GitHub: o workflow "Dependabot Updates" está ativo e rodou com sucesso em 28/11 para npm e github-actions. Ainda não abriu nenhum PR, porque tudo estava atualizado.
- **"Ver limites" (E14·3):** o registro existe, mas o `SECURITY.md` não aponta para ele.
  - Está em `specs/20261128-005000-fundacao-tecnica/plan.md` §9, linhas 206 a 219, lido em 27/11/2026 com links oficiais.
  - Conclusão de lá: runner padrão grátis em repositório público, Dependabot sem custo, gitleaks MIT sem chave, nenhum limite que afete o projeto.
  - A spec pede isso no R13 (linha 49) e no CA10 (linha 82). O dono reforçou na E23·3·A ("só gratuito"). A resposta sobre o limite dos checks está no comentário da E35 (`docs/decisoes/`, linha 79).

## Texto exato para o §7 (substitui as linhas 72 e 80 e os subitens 1 a 7 das linhas 105 a 119; o resto fica como está)

Linha 72:
```
Cada item entra por spec própria (`ARCHITECTURE.md`). Marcado [x]: feito, com a prova ao lado; o resto não está construído.
```

Linha 80:
```
- [x] gitleaks e Dependabot (E14·3), com os limites gratuitos conferidos. Prova: job `segredos` em
  `.github/workflows/ci.yml` (linhas 108 a 126; gitleaks 8.30.1 fixado pelo digest, com `--redact`, em toda a história de
  HEAD), um dos 5 checks exigidos (E35); `.github/dependabot.yml` (npm e github-actions, semanal, para a `previas`);
  ambos desde o PR #4 (`dccaa5b`). Limites lidos em 27/11/2026, com links oficiais, em
  `specs/20261128-005000-fundacao-tecnica/plan.md` §9: grátis em repositório público com runner padrão; nenhum limite
  afeta o projeto. Segue aberto o item 4 da lista abaixo.
```

Subitens (linhas 105 a 119):
```
  1. "Prazo para responder a quem avisar de uma falha e prazo para corrigir." **Pendente**; os prazos: **a decidir
     com o dono, antes do 1º estúdio real** (completa o §1).
  2. "Quais versões têm suporte de segurança." **Pendente**; decisão técnica do Engenheiro de segurança (ou
     do DevOps), com ADR e aviso ao dono em uma linha.
  3. "Varredura de segredos com o gitleaks como trava na CI." **Feito** (E14·3; prova na lista acima).
  4. "Política de atualização do Dependabot." **Em parte**: as atualizações de versão têm regra (semanal, para a
     `previas`, espera de 3 dias, versão maior em PR separado; ADR 0002 · D8 e D4). Falta: os alertas de vulnerabilidade
     e as atualizações de segurança do Dependabot estão desligados no GitHub (ligar é configuração do repositório,
     feita pelo dono, com link e cliques); o prazo para juntar uma correção de segurança; e quando trocar a imagem do
     gitleaks, que o Dependabot não vê (troca à mão, por PR, ADR 0002). A regra: decisão técnica do Engenheiro de
     segurança (ou do DevOps), com ADR e aviso ao dono em uma linha.
  5. "Prazos concretos de guarda dos registros e dos dados." **Em parte**: a guarda da lei está acima (E68·A); os
     demais prazos: **a decidir com o dono**, depois do "Estudo de retenção de registros".
  6. "Troca de chave depois de um vazamento." **Pendente**; entra no roteiro de incidente (§6). O
     procedimento: decisão técnica do Engenheiro de segurança (ou do DevOps), com ADR e aviso ao dono em uma linha.
     Trocar a chave em produção precisa de autorização do dono, e isso não muda a E40·B (§5).
  7. "Contato do encarregado de dados (DPO)." **Pendente**; quem é e qual o contato: **a decidir com o dono, antes
     do 1º estúdio real** (RGPD art. 37 a 39, LGPD art. 41).
```

## O que segue aberto, com gatilho
- **Alertas e atualizações de segurança do Dependabot desligados.** A API do GitHub responde "Dependabot alerts are disabled for this repository" e `dependabot_security_updates: disabled`.
  - Hoje uma dependência com falha conhecida só é notada no PR semanal de versão. A norma é a ASVS V14.2.1.
  - Ligar é configuração do repositório, ou seja, acesso. Quem pede ao dono é o Gerente, com link e cliques. A E35 já pôs `previas` como branch padrão, então os PRs de segurança iriam para a `previas`, não para a `main`. Isso resolve o risco D2 do plano.
  - Gatilho: recomendo agora, e no máximo antes do 1º estúdio real.
- **Regra do item 4** (prazo para juntar uma correção de segurança e quando trocar a imagem do gitleaks): ADR do Engenheiro de segurança ou do DevOps. Gatilho: assim que os alertas forem ligados.
- **Itens 1 e 7:** a decidir com o dono, antes do 1º estúdio real.
- **Itens 2, 5 e 6:** sem mudança.
- **Para o Documentador:** o `docs/STATUS.md` linha 121 fala em "PRs abertos do Dependabot" e numa decisão D2 pendente.
  - Não há PR do Dependabot, nem aberto nem fechado: a lista de PRs vai do #1 ao #10, todos do dono.
  - A parte da branch já foi resolvida pela E35.
  - Sobra só a decisão de ligar os alertas.
- **A `main` ainda não tem `.github/`** (nada foi publicado em produção). Gatilho: a primeira publicação. Até lá, a trava vale só na `previas`.
- A varredura de segredos e o bloqueio de envio do próprio GitHub estão ligados. É uma camada a mais, que não está registrada no `SECURITY.md`. Pode entrar numa linha, se o Documentador quiser.

## Não verificado
- Os outros itens do §7 não foram auditados a fundo. O primeiro (6 portas e teste de isolamento por tabela) parece em andamento: há testes de isolamento em `supabase/tests/database/` (020, 030, 120) e `src/server/portas`. Não conferi tabela por tabela, então ele deve continuar desmarcado.
- Não reli as páginas oficiais de cobrança do GitHub hoje. Usei a leitura do plano, de 27/11.
- Não vi as telas de configuração do repositório. Os estados acima vêm só da API.
- Não editei nenhum arquivo; quem aplica o texto é o Documentador. Quem revisa é outro papel (Auditor de risco), não eu.

Arquivos: `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo-sec/SECURITY.md`, `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo-sec/.github/workflows/ci.yml`, `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo-sec/.github/dependabot.yml`, `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo-sec/specs/20261128-005000-fundacao-tecnica/plan.md`, `/tmp/claude-0/-home-user-crm-citas/aab45377-02bc-55b6-b11d-b3f738501b27/scratchpad/wt-modelo-sec/docs/STATUS.md`.
