# Revisão de segurança · agenda

> Relatório literal do Engenheiro de segurança, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## ADR 0006 e ADR 0021 · 1ª rodada · 28/11/2026

Papel: Engenheiro de segurança · Norma: OWASP ASVS 4.0.3, RGPD e LGPD

**Revisão E16·1 dos ADRs 0006 e 0021 (portão 7b da Agenda, passo c)**

Nenhuma decisão bloqueia. Todas liberam com ressalvas, e nenhuma ressalva é de acesso a decidir pelo dono. As ressalvas são de texto ou de prova e voltam ao Arquiteto de software e ao Engenheiro de dados, antes ou durante a construção.

Conferi contra o código o que os ADRs dizem que já existe:
- A porta 3 nega quando não há permissão, inclusive se a fonte de permissões falha (`src/server/portas/executar.ts:44-52` e `:175-176`).
- A função de acesso do banco nega em todo caso de dúvida (`supabase/migrations/20261128035000_matriz_permissoes.sql:43-63`).
- O molde recusa leitura por `GET` no modo estúdio (`src/server/portas/catalogo.ts:39-41`).
- Toda resposta de ação vai sem cache (`src/server/portas/acao.ts:60`).
- O registro grava só identificadores e nomes de colunas, nunca o texto do motivo (`supabase/migrations/20261128013147_registro_funcoes.sql:49-89`).
- O estúdio enviado pela tela só é comparado com o da sessão, no pré-pedido do banco (`supabase/migrations/20261128013152_estudios_da_pessoa_e_pre_pedido.sql:120,157`).
- A linha 45 do ADR 0020, que o ADR 0021 substitui, confere.
- O catálogo de chaves e a matriz ainda estão vazios (`src/domain/acesso/chaves.ts:22`, `src/domain/acesso/matriz.ts:75`), como esperado antes da Agenda.

### ADR 0006 (`/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md`)

- **D6 · Libera com ressalvas.** O acesso por chave e alcance cumpre ASVS V1.4.4, V4.1.3 e V4.2.1. As políticas do plano (`plan.md:227-232`) conferem a linha antiga e a nova ao alterar.
  - Ressalva (volta ao Arquiteto): escrever no ADR que o servidor recusa com `sem_permissao` quando a profissional pede outra pessoa. Hoje não está dito se ele recusa ou troca a pessoa calado; recusar deixa rastro no registro.
  - Prova exigida: o teste "mover bloqueio para a coluna de outra pessoa e de volta", no servidor e no banco (CA-14).
- **D7 · Libera com ressalvas.** As duas camadas estão certas para a tabela de bloqueios, e não haver função privilegiada de "ocupados" reduz o que pode ser atacado.
  - Ressalva 1 (volta ao Engenheiro de dados): o ADR 0007, citado como "forma final" da camada do banco, **não existe** em `docs/adr/`. Sem ele, a segunda camada é só sugestão do plano.
  - Ressalva 2 (volta ao Arquiteto): a lista de colunas (nomes das colegas, na tabela de membros) só tem a camada do servidor. A política `membros_ler` deixa qualquer membro ler todos os membros do estúdio (`20261128002045_politicas_base.sql:24-26`). O plano admite isso (`plan.md:104,500`), mas os ADRs 0006 · D7 e 0021 dizem "duas camadas" sem essa exceção. O risco tem de estar escrito no ADR, com o gatilho de revisão: Equipe, item 6a ou acesso direto ao banco.
- **D8 · Libera.** É compatível com a regra de que o módulo nunca decide pelo papel (ADR 0020 · D5): o papel das colegas é dado do estúdio e não sai do servidor, que manda só identificador e nome (minimização, RGPD art. 5(1)(c)).
  - Observação: a resposta também não deve trazer `criado_por` do bloqueio. Fica para o Revisor de código conferir no `ler-dia.ts`.
- **D9 · Libera.** A leitura vai em `POST`, e a URL leva só a data (ASVS V8.3.1). Confere com o molde.
- **D10 · Libera com ressalvas.** `orgId` é identificador do estúdio, não dado pessoal; a resposta vai sem cache, e a autoridade continua sendo a sessão.
  - Ressalva (volta ao Arquiteto): atualizar o comentário de `SessaoLida`, que diz "único traço pessoal" (`src/server/sessao/acoes.ts:126-135`).
  - Prova exigida: teste de que `orgId` vem vazio sem sessão ou sem estúdio escolhido.
- **D11 · Libera com ressalvas.** Usar a mesma fonte de permissões, negando em caso de dúvida, é correto.
  - Ressalva 1 (volta ao Arquiteto): os alcances que vão para a tela têm de ser calculados pela mesma rotina protegida `alcanceDaSessao` (`executar.ts:44`), nunca chamando a fonte direto, para que um erro conte como "não pode".
  - Ressalva 2 (volta ao Arquiteto): escrever que o trabalho de uma ação nunca usa esses alcances para autorizar outra ação; quem autoriza é a porta 3 de cada uma.
  - Prova exigida: teste de fonte que falha numa chave, com a resposta "ausente" para essa chave.
- **D14 · Libera com ressalvas.** O nome fica por vínculo pessoa × estúdio, ninguém ganha permissão de gravar o campo e nunca se usa o e-mail.
  - Ressalva 1 (vai ao dono, pelo Designer): falta dizer o que a coluna mostra quando o nome está vazio (`null`). Hoje o perigo é alguém pôr o e-mail no lugar. É texto de tela, então quem decide é o dono.
  - Ressalva 2: depende do ADR 0007, que não existe (ver D7).
  - Lembrete: o acesso de leitura que já existe na tabela inteira (`politicas_base.sql:21`) passa a alcançar a coluna nova sozinho. É o mesmo ponto da D7, ressalva 2.
- **D15 · Libera com ressalvas.** A validação no servidor cumpre ASVS V5.1.3.
  - Ressalva 1 (volta ao Arquiteto): limitar o intervalo de datas aceito. Para datas antigas, os fusos históricos não são múltiplos de 15 min, o que quebra a premissa "passo em UTC = passo local", e a entrada fica sem limite.
  - Ressalva 2 (volta ao Engenheiro de dados): pôr a regra do passo também no banco, em vez de "se decidir".

### ADR 0021 (`/home/user/crm-citas/docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`)

- **Menor privilégio (ASVS V4.1.3) · Libera.** Fica fiel à ordem de 28/11 e à E58·A; não há chave nem alcance de ocupação.
- **Falha fechada (ASVS V4.1.5) · Libera.** Sem alcance, a porta 3 recusa e o banco devolve falso. Quem tem "próprios" sem ser coluna não vê coluna nenhuma (`plan.md:90-94`).
- **Dado de outra pessoa (ASVS V4.2.1) · Libera com ressalvas.** É a mesma ressalva da D7 sobre a tabela de membros: a segunda camada cobre só os bloqueios, e o ADR precisa dizer isso. Volta ao Arquiteto.
- **Minimização (RGPD art. 5(1)(c)) · Libera.** O motivo é texto livre e pode receber dado de saúde digitado pela própria pessoa. A regra RNF-04 e o critério CA-09 já o tiram de URL, registro e notificação. Sem ação agora.
- **Texto desatualizado · Libera com ressalvas.** Volta ao Arquiteto, para que a regra "resposta registrada não volta como pergunta" (`AGENTS.md` §5) não seja quebrada:
  - As linhas 48-49 e 54 dizem que não se perguntou ao dono se a regra vale no Agendamento. O dono já respondeu na E64·A (`docs/decisoes/2026-11-27-fundacao.md:148`): vale. Trocar por "E64·A respondida; a linha `agendamento.ver` do ADR 0020 muda no ADR da spec do Agendamento".
  - As linhas 46-47 citam a "Assumption 6, a confirmar", mas ela já foi respondida na E70·4·A (`fundacao.md:171`).
  - As linhas 4 e 15-19 citam §16 e §17 da spec, que hoje são a §14 "Mudanças".

### Decisões do dono
Nenhuma nova de acesso. Só o texto da coluna sem nome (D14, ressalva 1) vai a ele, pelo Designer.

Não verificado:
- Não li o ADR 0007 porque ele não existe, então a forma final das políticas, da regra do passo e da coluna `nome_exibicao` não foi revista.
- Não rodei nenhum teste.
- Não li `src/data/sessao.ts` (`ContextoDaSessao`) nem os testes `executar.test.ts` e `molde.test.ts` linha por linha.
- Não conferi se `btree_gist` existe no banco local.
- Não conferi, para todos os fusos aceitos, que o deslocamento atual é múltiplo de 15 min.
- Não conferi se outros caminhos (`estudios_da_pessoa`) expõem campos da tabela de membros.

## ADR 0006 e ADR 0021 · 2ª rodada · 28/11/2026

Papel: Engenheiro de segurança · Norma: OWASP ASVS 4.0.3, RGPD e LGPD

**2ª rodada da revisão E16·1 · ADRs 0006 e 0021 depois do commit `484a2e2` (juntado em `02c9f05`)**

Nenhuma decisão bloqueia. As ressalvas da 1ª rodada foram atendidas no texto; ficam quatro observações menores, todas para a construção, e nenhuma é decisão de acesso do dono.

Conferi no código o que os ADRs citam:
- O cabeçalho sem cache sai em toda página e em toda ação (`src/app/start.ts:4-7`, `src/server/http/middleware.ts:2,21-23`).
- `criarCliente` já aceita `fetch` falso, "só para teste" (`src/data/cliente.ts:96-100`), como a D3 diz.
- A trava de sessão e de estúdio continua na rota `/_app` (`src/app/routes/_app.tsx:10-13`), que é desenhada no servidor (SSR).
- O exemplo de `ssr: false` citado na D5 existe no pacote instalado (`@tanstack/react-start` 1.169.7, `skills/react-start/server-components/examples/05-ssr-false-browser-loader.tsx`).

Arquivos revistos:
- `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md`
- `/home/user/crm-citas/docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`
- `/home/user/crm-citas/specs/20261128-020000-agenda/plan.md` (§2, §4.3 e linhas 338-364)

### Ressalvas da 1ª rodada

- **D6 · Libera.** O ADR agora diz que o servidor recusa com `sem_permissao`, sem ir ao banco, e nunca troca a pessoa calado (ADR 0006:53). O teste "mover para outra coluna e de volta" está pedido no servidor e no banco (pgTAP 140, `plan.md:341`).
- **D7 · Libera.** A exceção da lista de colegas (`membros_ler`, uma camada só, a do servidor) está escrita, com o risco aceito e o gatilho de revisão (ADR 0006:54; ADR 0021:43-47). As regras de banco foram fixadas na D19.
  - Fica pendente: o ADR 0007, do Engenheiro de dados na T3, ainda não existe. A segunda camada só passa a valer de fato quando ele existir e o pgTAP 140 rodar.
- **D10 · Libera.** O comentário de `SessaoLida` vai ser corrigido, `comEstudio` passa a vir de `orgId`, e há teste de `orgId` vazio sem sessão ou sem estúdio (ADR 0006:57).
- **D11 · Libera.** Fica escrito que os alcances de cada chave são calculados pela rotina protegida `alcanceDaSessao`, que uma chave que falha fica ausente e que servem só para a tela; quem autoriza é só `ctx.alcance` (ADR 0006:58). Há prova pedida para os dois casos: fonte que falha numa chave, e gravação que segue `alcance` quando `alcances` diz outra coisa.
- **D14 · Libera.** A regra do nome ganhou "sem caractere de controle" e "igual a ele mesmo sem espaço nas pontas" (D19·10). A coluna nasce legível por todo membro, pela exceção da D7. O texto da coluna sem nome foi encaminhado ao dono pelo Designer e Analista, como pedi.
- **D15 · Libera.** Ficou a janela de datas 2000–2099, um teste que percorre os fusos e o passo de 15 min sempre no banco, com `epoch % 900`, que não depende do fuso da conexão (ADR 0006:62; D19·4).
- **ADR 0021 · Libera.** Cita a E64·A e a E70·4·A e aponta a §14 da spec; a exceção de `membros` está escrita e há o caso explícito no `matriz.test.ts`.

### Novidades

- **Entrada `{ dia?, escondidas }`, até 200 uuid (D3) · Libera com ressalva.** O desenho está certo: as colunas lidas são as que a pessoa pode ver menos as escondidas. A lista só tira colunas, nunca acrescenta, e uuid desconhecido é ignorado sem revelar nada. Com "próprios", o resultado nunca passa da própria coluna. Há teto, validação de formato e recusa sem repetição (ASVS V5.1.3 e V5.1.4).
  - Ressalva (volta ao Engenheiro de software, confere o Revisor de código): a consulta ao banco deve ser montada com a **lista permitida** já calculada no servidor (`in.(...)`), nunca com um filtro de exclusão feito com a lista que veio do navegador (`not.in.(...)`). Assim, um erro na conta não abre as outras colunas.
  - Observação: os uuid das colegas guardados no aparelho são identificadores pseudônimos (RGPD, considerando 26). Na v1 só a recepção os guarda, porque a profissional não tem o botão Equipe. Recomendo limpar o armazenamento local ao sair, por causa do aparelho dividido da recepção. É decisão técnica de quem constrói; fica registrada como recomendação.
- **Rota `/agenda` com `ssr: false` (D5) · Libera com ressalva.** O que o servidor manda antes do `loader` é o layout `/_app`, com a inicial e o número de estúdios, mais a tela de "carregando". Nenhum dado da Agenda vai no HTML. A trava de sessão e de estúdio continua no `beforeLoad` da rota mãe, que roda no servidor, e a trava real segue sendo a porta 1 de cada ação.
  - Ressalva (volta ao Engenheiro de software): a trava de sessão nunca pode ser movida para `beforeLoad` da rota `/agenda`, que agora só roda no navegador.
  - O que de fato sai do servidor não foi rodado (ver abaixo).
- **`pode` por coluna, calculado no servidor (D11) · Libera.** Os valores saem de `podeGravarNa(ctx.alcances[chave], ctx.usuarioId, id)`, e a resposta leva só `{ id, nome, pode }`, sem papel e sem `criado_por`. Com "próprios", só a própria coluna aparece, então nada sobre as outras vaza. Isso tira a regra da tela (`ARCHITECTURE.md` §3), e esconder continua não protegendo.
  - Observação para a D18: quando o layout não tiver os dados do `loader` da Agenda, "Bloquear horário" deve ficar escondido, que é falhar fechado na tela. O Revisor de código confere.
- **D19 · Libera com ressalvas.** Está certo: o estúdio e o autor vêm da sessão, nenhum dos dois pode ser gravado, os privilégios são dados por coluna, "é coluna" fica numa condição só dentro do `with check`, o passo vale em qualquer fuso, a duração tem teto, não há sobreposição, as funções de gatilho recebem `revoke`, e a ligação não apaga em cascata.
  - Ressalva 1 (volta ao Engenheiro de dados, no ADR 0007): a D19·2 tira privilégio só de `anon` e `authenticated`. Pelo padrão do ADR 0019 (D1, D17), vale tirar também de `service_role` em `bloqueios`. O app nunca usa essa chave, mas sem o `revoke` o acesso fica aberto por padrão.
  - Ressalva 2 (vai ao dono, na spec da Equipe e na da vida do estúdio, não agora): a ligação sem cascata trava o "apagar os meus dados" (RGPD art. 17, LGPD art. 18), e mudar papel ou `ativo` não reconfere os bloqueios. A pendência está registrada nas Consequências do ADR 0006 e precisa virar pergunta nessas specs. É dado pessoal, então a decisão é do dono.

### Decisões do dono
Nenhuma nova nesta rodada. Continuam com ele, pelos papéis já indicados, o texto da coluna sem nome (D14) e, nas specs futuras, a ligação sem cascata diante do "apagar os meus dados" (D19).

Não verificado:
- O ADR 0007 não existe ainda, e não rodei nenhum pgTAP (140, 160) nem conferi `btree_gist`.
- Não rodei o que o servidor serve para `/agenda` com `ssr: false`. Li o código e a documentação; não vi uma resposta real nem o cabeçalho `no-store` medido.
- Não conferi o comportamento de `useMatch` sem os dados do `loader` (D18).
- Não verifiquei se `extract(epoch …) % 900` funciona com o tipo `numeric` na versão do Postgres local.
- Não conferi no ambiente que a chave do servidor fecha a API direta (ADR 0018 · D16); só li os documentos.
- Não rodei nenhum teste de unidade.
