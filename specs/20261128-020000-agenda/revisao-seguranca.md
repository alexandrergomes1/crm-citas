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

## Engenheiro de segurança · T26, 1ª parte (contrato, servidor, dados, banco) · 29/11/2026 · commit `92d5c06`

Papel: Engenheiro de segurança · Norma: OWASP ASVS 4.0.3, RGPD e LGPD

**T26 · construção (etapa 9) · revisão de segurança do commit `92d5c06`**

**Veredito: Libera.** Nenhum bloqueio e nenhuma ressalva que impeça seguir. Há duas observações para as próximas etapas e nada novo para o dono decidir.

Só li o código e rodei `pnpm test`: 25 arquivos e 822 testes, todos verdes.

### Chaves e alcance · Libera
- O catálogo tem só `agenda.ver`, `.criar`, `.editar` e `.remover`, sem chave de ocupação (`src/domain/acesso/chaves.ts:22-25`).
- A matriz tem as 8 linhas: recepção `todos` e profissional `proprios`, com a resposta do dono citada em cada uma (`src/domain/acesso/matriz.ts:21-33`).
- A cópia no banco é igual, e só as três ações que gravam entram em `acoes_que_gravam` (`supabase/migrations/20261128230718_agenda_permissoes.sql:8-30`).
- Há o caso explícito `profissional × agenda.ver → proprios` e o teste da exportação que o banco copia (`matriz.test.ts`).
- Cada ação declara a chave do seu módulo (`src/server/agenda/ler-dia.ts:127`, `bloqueios.ts:144,156,168`).

### Só a própria coluna, nas duas camadas (CA-13) · Libera
- **Servidor:** com "próprios", a consulta já pede só a pessoa (`ler-dia.ts:71`, `src/data/agenda/colunas.ts:41`). Depois `colunasVisiveis` filtra de novo (`ler-dia.ts:75`), e os bloqueios voltam a ser filtrados pela lista permitida, mesmo que o banco mandasse outros (`ler-dia.ts:93-96`). O teste cobre o caso "o banco mandasse outras" (`ler-dia.test.ts:209`).
- **Banco:** a política `bloqueios_ler` entrega a linha só com `todos`, ou com `proprios` e a linha da própria pessoa (`20261128230721_agenda_bloqueios.sql:112-118`). O pgTAP 140 prova a política sozinha: a profissional pede todas as linhas, recebe só as dela, e não lê as colegas nem pedindo por elas (`140_…_test.sql:100-105`).
- **Gravar:** com "próprios", gravar em outra coluna é recusado com `sem_permissao` antes de ir ao banco, sem trocar a pessoa calado (`bloqueios.ts:92,109`). Ao alterar, valem a linha antiga e a nova (`bloqueios.ts:120`). No banco, `using` e `with check` conferem as duas, e "é coluna" fica no `with check` (`…_bloqueios.sql:121-156`).
- **Privilégio mínimo:** tudo é tirado de `public`, `anon`, `authenticated` e também `service_role` (atende a ressalva da 2ª rodada). Ninguém grava `org_id` nem `criado_por` (`…_bloqueios.sql:104-109`).
- **Exceção aceita, escrita nos ADRs 0006 · D7 e 0021:** a tabela de membros continua legível por todo membro do estúdio no banco; os nomes das colegas são protegidos só pelo servidor.

### `in.(...)` com a lista permitida · Libera
- A lista enviada ao banco é calculada no servidor (colunas visíveis menos as escondidas); uuid que não é coluna visível é ignorado (`ler-dia.ts:80-91`).
- A consulta usa `.in('profissional_id', …)` com uuid conferido (`src/data/agenda/bloqueios.ts:272-278`), e o teste prova `in.(...)` e nunca `not.in` (`ler-dia.test.ts:232-236`).
- O filtro `or` do alterar monta texto só com uuid conferido e hora na forma fixa, então não dá para injetar filtro (`data/agenda/bloqueios.ts:296-302`).

### `alcances` e `orgId` · Libera
- `alcances` é calculado pela rotina protegida da porta 3; a chave que falha fica ausente, e o objeto é congelado (`src/server/portas/executar.ts:55-72,195-199`). Tudo isso tem teste (`executar.test.ts:292-358`).
- Quem autoriza é só `ctx.alcance`. `alcances` só vira os booleanos `pode` de cada coluna para a tela (`ler-dia.ts:99-103`); os alcances crus não saem.
- `orgId` em `SessaoLida`, com `comEstudio` derivado dele e o comentário corrigido (`src/server/sessao/acoes.ts`). O uso na tela não foi revisto (telas depois).

### Nome de exibição, nunca o e-mail · Libera
- A consulta lê só `user_id, papel, ativo, nome_exibicao`, nunca o e-mail (`colunas.ts:37`).
- A coluna leva só `{ id, nome, pode }`. O papel das colegas não sai do servidor, e o nome vazio fica `null`, que a tela mostra como "Sem nome" (`ler-dia.ts:24,107`).
- A regra do nome no banco (sem espaço nas pontas, 1 a 60 caracteres, sem caractere de controle) existe, e não há permissão nova para gravá-lo (`20261128230716_agenda_nome_exibicao.sql`).

### CA-03 (cada papel só o que pode) · Libera, pelos testes lidos
O pgTAP 140 cobre: dona, recepção e profissional; sem `agenda.ver` não se lê nada, nem o próprio; sem a chave no catálogo, nem a dona lê; o estúdio B não aparece (`140_…_test.sql:52-237`). No servidor, um campo de estúdio no pedido é recusado sem ir ao banco (`ler-dia.test.ts:132`).

### CA-09 e dado pessoal fora do registro de erro e da URL · Libera
- Não há nenhum `console`, logger ou `.message` em `src/server`, `src/data` e `src/domain`. Só códigos de erro saem (`Recusa`, `ErroDoBanco`), e o teste prova que o motivo não vai junto quando o banco devolve uma mensagem com ele (`src/server/agenda/bloqueios.test.ts:48,104`).
- O registro grava só o `id`, pelo gatilho que já existia (`…_bloqueios.sql:159-161`); a recusa grava só ação e código.
- Os pedidos ao banco levam na URL só uuid, data e hora; o motivo vai no corpo.
- A URL da tela ainda não foi construída (ver abaixo).

### Observações (não bloqueiam)
1. A ligação sem apagar em cascata trava o "apagar os meus dados" (RGPD art. 17). A pendência já está registrada para as specs da Equipe e da vida do estúdio e precisa virar pergunta ao dono quando chegar lá.
2. A troca para hora de parede (E74, gravada pelo dono) muda os tipos para `timestamp` sem fuso. Não muda a segurança. O texto do ADR 0006 · D19, que ainda fala de 25 h e de `timestamptz`, fica para o Arquiteto conferir.

Não verificado:
- Não rodei `pnpm db:test` (pgTAP 120 a 160), porque não estava autorizado; os testes de banco foram só lidos.
- As telas não foram revistas: `orgId` como `estudioDaTela`, a URL só com `dia`, `escondidas` guardadas no aparelho e o "Sem nome".
- Não rodei `pnpm typecheck` nem `pnpm lint`, e não vi a CI.
- Não conferi no ambiente que a chave do servidor fecha a API direta (ADR 0018 · D16).
- Não conferi `e2e/preparo-global.ts` além de confirmar que o e-mail é usado só para criar contas de teste.

## Engenheiro de segurança · T26, 2ª parte (telas) · 29/11/2026 · commit `d32c115`

Papel: Engenheiro de segurança · Norma: OWASP ASVS 4.0.3, RGPD e LGPD

**T26 · construção, 2ª parte (telas) · revisão de segurança do commit `d32c115`**

**Veredito: Libera.** Os nove pontos pedidos foram conferidos, sem bloqueio. Ficam duas observações que não impedem seguir e nada novo para o dono decidir.

Só li o código e rodei `pnpm test`: 26 arquivos e 888 testes, todos verdes.

### Pontos pedidos

- **`orgId` como `estudioDaTela` · Libera.** A leitura usa `context.sessao.orgId` (`src/app/routes/_app/agenda.tsx:68,89`). As gravações usam o mesmo `orgId` da leitura que desenhou a tela (`agenda.tsx:125-127`). Assim, uma tela aberta antes de a empresa mudar recebe `estudio_trocado` e não grava na empresa nova. Sem `orgId`, a tela vai para "Escolher empresa" e nada é pedido (`agenda.tsx:63-66`).
- **URL só com `dia` · Libera.** `validateSearch` aceita só `dia` e só se for uma data válida (`agenda.tsx:87`). A navegação entre dias monta só `{ dia }` (`agenda.tsx:129`). O pedido de "abrir bloqueio" fica na memória do layout, não na URL (`src/app/routes/_app.tsx:58,79`). Não há outro `search` nas telas.
- **`escondidas` no aparelho, sem dado pessoal · Libera.** A chave é `agenda.equipe.escondidas.<orgId>`, e o valor guarda só uuid, sem repetir e no máximo 200. Valor estranho ou erro vira lista vazia (`src/app/paginas/agenda/equipe-guardada.ts:10-48`). Não guarda nome. O servidor continua ignorando o que não for coluna visível.
- **"Sem nome", nunca o e-mail · Libera.** A tela usa `nome ?? textos.agenda.semNome` (`src/app/paginas/agenda/grade.tsx:33-34`), e as iniciais são calculadas na tela. Nas telas da Agenda nada lê e-mail; a única inicial de e-mail é a da bolinha Sua conta, que já existia (`_app.tsx`).
- **`pode` só esconde · Libera.** Todos os usos só decidem o que aparece: ⋮, painel, horário vazio, folha "Adicionar" e a lista de pessoas do painel (`agenda.tsx:37,154,176,297,321`; `grade.tsx:192,228,289`). A decisão real continua na porta 3 e no banco, que a 1ª parte desta revisão conferiu. Sem os dados da Agenda, "Bloquear horário" fica escondido (`podeBloquearEmAlguma(undefined)` → `false`, `agenda.tsx:37`), ou seja, a tela também falha fechada.
- **Trava de sessão fora do `beforeLoad` de `/agenda` · Libera.** A trava continua no `beforeLoad` do `_app`, que roda no servidor (`_app.tsx:20-23`), com o comentário explicando por quê. A rota `/agenda` (`ssr: false`) não tem `beforeLoad`, e o loader trata `sem_login` e `sem_estudio` mandando para Entrar ou Escolher empresa (`agenda.tsx:74-81`).
- **Textos de erro sem dado pessoal · Libera.** As frases saem só dos códigos de erro (`src/app/i18n/pt.ts:13-22`; `agenda.tsx:107-108,200,203`). Não há nome, motivo nem e-mail nelas. O "Desfazer" guarda os dados do bloqueio excluído só na memória da tela (`agenda.tsx:331`).
- **`estudio_trocado` sem laço · Libera.**
  - Uma marca em `sessionStorage` (só a hora) deixa recarregar uma vez; se o erro voltar antes de uma leitura boa, a marca sai e a tela mostra o erro (`agenda.tsx:45-53,73`).
  - Uma leitura boa limpa a marca (`agenda.tsx:70`).
  - "Tentar de novo" pode recarregar de novo, mas só quando a pessoa toca, uma vez por toque. Nunca sozinho.
  - O pré-pedido recusa a gravação antes de ela acontecer, e recarregar não reenvia gravação, porque as ações não são envio de formulário.
  - Há e2e (`e2e/agenda.spec.ts:329`), que não rodei.
- **`e2e/preparo-global.ts` · Libera com observação.**
  - **O limite de entradas do produto não mudou.** A migration continua com 10 por conta e 30 por IP em 15 min (`supabase/migrations/20261128013151_tentativas_entrada.sql:30-32`), e o diff não toca nenhuma migration. O que mudou foi o e2e: ele reaproveita a sessão para não bater no limite, sem afrouxar a regra.
  - Os cookies ficam em `test-results/.sessoes-agenda/`, com nome tirado de um hash do e-mail e permissão `0600` (só o dono do arquivo lê). A pasta está no `.gitignore`, são só contas fictícias do banco local, e as chaves são geradas a cada rodada.
  - A CI não publica esses arquivos: sobe só `playwright-report/` (quando falha) e `test-results/**/vitrine-*.png` (`.github/workflows/ci.yml:66-80`). O trace do Playwright está no padrão desligado, porque `playwright.config.ts` não o configura.
  - Os nomes de exibição dos testes são fictícios ("Ana Prado", "Bia Costa", …) e vão pela chave de serviço só no preparo local.
  - Observação: se alguém ligar `trace` ou subir `test-results/` inteiro como artefato da CI, os cookies de sessão iriam para um repositório público. Recomendo o DevOps deixar isso escrito num comentário do `ci.yml`.

### Extras conferidos no mesmo diff
- **Servidor e dados · Libera.** Toda leitura passou a filtrar também por `org_id = ctx.orgId`, o estúdio da sessão, além da trava (`src/data/agenda/bloqueios.ts:121,154,163-169`). Na gravação, o erro de permissão do banco (`42501`) vira `sem_permissao` e o de ligação (`23503`) vira `conflito`, só como código (`bloqueios.ts:76-86`). A resposta passa a levar o `fuso`, que é dado do estúdio e não dado pessoal (`src/server/agenda/ler-dia.ts:49-53`).
- **pgTAP 140 · Libera.** Ganhou o caso "a dona não apaga membro que tem bloqueio" (`23503`). Isso confirma a pendência do RGPD art. 17, já registrada para as specs da Equipe e da vida do estúdio.

### Observações (não bloqueiam)
1. Sair não apaga as `escondidas` do aparelho (`sairEVoltar` em `_app.tsx`). São só uuid, mas no aparelho dividido da recepção recomendo apagar ao sair. É decisão técnica de quem constrói; fica como recomendação.
2. A pendência do RGPD art. 17 (ligação sem cascata) segue para as specs da Equipe e da vida do estúdio, como pergunta ao dono quando chegar lá.

Não verificado:
- Não rodei `pnpm test:e2e`, então o laço do `estudio_trocado`, o "carregando" com `ssr: false` e a URL no navegador não foram provados por mim.
- Não rodei `pnpm db:test` (pgTAP 120 a 160).
- Não rodei `pnpm typecheck` nem `pnpm lint`, e não vi a CI.
- Não li inteiros `es.ts` e `en.ts`; conferi só `pt.ts`.
- Não li linha por linha `barra.tsx`, `filtros.tsx`, `equipe.tsx` e `src/app/ui/camadas.tsx`; só procurei neles URL, armazenamento, e-mail e `pode`.
- Não abri um `playwright-report/` real para confirmar que não leva cookies.
- Não conferi no ambiente que a chave do servidor fecha a API direta (ADR 0018 · D16).
