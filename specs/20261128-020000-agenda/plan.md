# Plano · Agenda (primeira versão, item 5 da fila)

- **Em dia com:** E81 (29/11/2026)
- **Spec:** `specs/20261128-020000-agenda/spec.md` (Approved; mudanças na tabela §14, commits `217a715`, `a0159f6`,
  `de894bf`, a reescrita limpa `27d81dd` e a E70 `c14fabe`)
- **Correções da revisão do portão 7b (28/11/2026):** pelos relatórios `revisao-5.md` (C1, I1, I3, I4, E1, S5, S6, U2
  na linha dos pontos abertos), `revisao-codigo.md` (Bloqueia D3 com D5, D12, D18 e as ressalvas), `revisao-design.md`
  (Parte 2: D12, D17, D18), `revisao-seguranca.md`, `revisao-dados.md` e `revisao-risco.md`: a ficha deixa de ser fonte
  de construção (fontes: spec e `DESIGN.md`); só as colunas à vista são lidas, com a rota `/agenda` em `ssr: false`
  (§5.3, §5.6; ADR 0006 · D3, D5); folha "Adicionar" com opções fixas no layout (§5.6; D18); lugar de cada peça do §7b,
  lista de horários como peça nova e os 4 ícones da Agenda no `icone.tsx` (§5.6, §10; D12); regras de banco como
  decisão (§4.3; D19); `pode` por coluna e `alcances` só para a tela (§2.6; D11); pontos de tela que dependem do dono
  (§3.1); provas novas (§5.2 a §5.5, §7); relatórios de revisão no §10.
- **Correções da 2ª rodada (28/11/2026; spec com a E72, commit `58404c2`):** `revisao-5.md` 2ª rodada (C2, M1, L2) e
  as ressalvas da 2ª rodada de dados, segurança e risco: a Agenda do celular sem "+ Adicionar" no topo (RF-25, E72·2)
  fica parada até a resposta e a prova passa ao CA-17; RF-23 a RF-25 e CA-17 citados pelo nome (§3.1, §7, §11, T28);
  e2e da dona que é a única coluna sem o botão Equipe; teto de 200 colunas; `grant select, delete`; `revoke` de
  `service_role`; lista permitida com `in.(...)`; trava de sessão fora do `beforeLoad` de `/agenda`; "M = colunas que a
  pessoa pode ver" (R5); `escondidas` ignorada com M ≤ 1 (R6).
- **Acerto de 28/11/2026 (spec `8bfac31`):** a coluna sem nome passou da E72·3 para a **E71·3**; limite técnico do
  Início padrão da RF-23 depois das 23:45 (§5.2; ADR 0006 · D20).
- **Ressalvas R4 e R6 da etapa 5b (28/11/2026):** §3.1 sem o texto curto do bloqueio (decisão do Designer no
  `DESIGN.md` §7b·4), itens 1 e 8 juntos, códigos E71·1, E71·2 e E71·3/E71·4 citados; §8 com o que falta à ficha (o
  "sim" à E71); ADR 0006 até a D20.
- **Ressalvas do Revisor de código, 3ª rodada (28/11/2026):** ordem de `bloqueios.ts` ao criar e ao alterar (§5.3;
  D15), exceção só do "instante oferecido", casos de `America/Santiago` 04/04/2026 e do quarto de hora exato (§5.2;
  D15, D20); o dia de 25 h espera a E74 (§3.1).
- **Regra de tempo do dono, E74 (28/11/2026):** "Se agendou as 01:00, vai continuar as 01:00. Nosso calendário não
  regride de horário de verão e é fixo." A agenda trabalha na **hora de parede fixa** do estúdio: todo dia tem 24 h e 96
  horários; início e fim guardados como **data e hora local sem fuso** (`timestamp without time zone`); sobreposição
  por `tsrange`; o fuso do estúdio só dá "hoje" e "agora" (ADR 0006 · D2, D3, D15, D17, D19, D20). Saem os dias de 23 h
  e 25 h, a "1ª/2ª passagem" e os casos de `America/Santiago`; a T0c fecha. Revisão pendente das decisões que mudaram
  (Revisor de código e Engenheiro de dados).
- **Ressalvas da 4ª rodada do Revisor de código e ADR 0007 do Engenheiro de dados (29/11/2026):** `hourCycle: 'h23'` e
  teste contra data local no domínio (§5.2; D2); conversão do texto do `timestamp` em `src/data/agenda/bloqueios.ts`
  e bloqueio 23:45–24:00 fora do dia seguinte (§5.4, §5.5; D3); janela para `dia` e Início, Fim até 2100-01-01T00:00
  (§5.3; D15); banco alinhado ao ADR 0007: teto de 24 h e `bloqueios_mesmo_dia`, leitura `inicio >= dia and inicio <
  dia + 1`, RN-02 fora do bloqueio (§4.3; D3, D19).
- **T24, 2ª parte (telas), 29/11/2026 (decisões técnicas):** `criarSoNaPropria` na resposta de `agenda.dia.ler` (§5.3,
  §5.6; D11); menu do horário vazio pelo `MenuAcoes` aberto de fora (§5.6, §10; D12); `quartoLivre`, `proximoLivre` e
  `primeiroLivre` no domínio, com `ocupaOHorario` (§5.2).
- **Lacunas achadas na construção das telas (29/11/2026; decisões técnicas):** `agenda.dia.ler` devolve o `fuso` da
  empresa, lido do `ctx.fuso` (§5.3; ADR 0006 · D2); `e2e/escolher-estudio.spec.ts` no §10 só para o endereço `/agenda`;
  `MenuAcoes` estendido com gatilho preto e item "em desenvolvimento", e a cópia `MenuComNota` sai (§5.6, §10; D12).
- **Revisões da construção, código T24 2ª parte e design T27, 2ª rodada (29/11/2026; decisões técnicas):** a peça
  **`CampoHorario`** sai de `bloqueio-painel.tsx` para `src/app/ui/lista-horarios.tsx`/`.css` (N1); **`Painel` e `Folha`
  ganham `acoes`** no cabeçalho, antes do ✕, e sai o ⋮ posto no DOM (N2); **`Erro` com `frase` opcional**, e a regra
  `.ds-estado__frase:empty` sai de `agenda.css` (ressalva d, R3); **`dataLonga`** vai para `campos.tsx`, ao lado de
  `dataPorExtenso`, as duas com `semAno` e começando com maiúscula (R4, ressalva a); nota "em desenvolvimento" do
  `MenuAcoes` embaixo do nome; a pílula do agora não cobre a hora cheia (`grade-agenda`, já no §10) (§5.6, §6, §10; ADR
  0006 · D12).
- **R8 e R9 da revisão de código e ressalva do design (29/11/2026; texto ao código `e90804f`):** a rota da Agenda sem
  `pendingComponent`: o `loader` devolve `{ dia, dados: Promise }`, `useLeituraDoDia` dá carregando, pronta ou erro na
  mesma árvore e a tela tem `key` = dia pedido (§5.6; ADR 0006 · D5); `situacaoDaLeitura` pura com teste (R9); o branco da
  primeira pintura foi medido fora do e2e, num build de produção (0,32 a 0,54 s; §12).
- **R8 da revisão de código (29/11/2026; decisão técnica de escopo):** `e2e/entrar.spec.ts` entra no §10 só na
  `abrirSuaConta` (esperar o fim do carregando da Agenda, que passou a ser o destino de `/` pela RF-12);
  `e2e/preparo-global.ts` não abre para isso (§10, §12).
- **R2 da revisão de código (29/11/2026):** os 9 nomes de medida da Agenda no `tokens.css` e no `tokens.test.ts`, com a
  regra do `DESIGN.md` de cada um (§10; ADR 0006 · D12).
- **Respostas do dono de 28/11/2026 (E71·1·B, E71·2·A, E71·3·A, E71·4·B com ajuste, "sim à ficha", E72·1·A,
  E72·2·A):** §3.1 solto; lista de horários com uma entrada por hora local também no dia de 25 h, valendo a 1ª
  passagem (§5.2, §5.3; ADR 0006 · D15); CA-17 em vigor; ADRs 0006 e 0021 "Aceito".
- **Escrito por:** Arquiteto de software · **Norma:** modelo C4 e ADR (mais Clean Architecture, Twelve-Factor, WCAG 2.2,
  OWASP ASVS 4.0.3 V4 e boas práticas do Postgres e do Supabase) · **Revisão:** feita (etapa 5 do Analista
  de requisitos, 3ª rodada, `revisao-5.md`; etapa 5b do Gerente de projeto, com as ressalvas R4 e R6 corrigidas)
- **Revisão de 28/11/2026 (spec §14, linhas E54·1 a E55·4 e E54·3/E57·B/E58·A):** sai o "Ocupado" e toda leitura de "ocupados" (E58·A); saem RF-16 a RF-20
  (E57·B, só "em desenvolvimento"); entram RF-12 a RF-15, RF-21 e RF-22 (E54·1, ·2, ·3, ·4, E54·5 trocada, E55·1·A a
  E55·4); L-2 e L-4 resolvidas (E55·1·A, E55·2·A).
- **Revisão de 28/11/2026 (spec §14, linha E59·A/E60, `DESIGN.md` nos commits `d3f9a43` e `e1ccf73`, ficha v4):** E59·A respondida
  (grade 08:00–20:00 que se alarga, RN-11; sai a de 24 h); "+ Novo" vira **"+ Adicionar ▾"** (E60·5) e o bloqueio fica
  dentro dele (E60·1·A); o `Agendar` da barra de baixo vira o **botão do meio só com ícone** que abre a folha
  "Adicionar", em todo o app (E60·2); linha do agora em `--id` (E60·3·A); "Equipe" com ícone de pessoas (E60·4;
  `users` pela E70·3·A, que responde a E63); a profissional não vê o "Equipe" (E70·4·A, pergunta da ficha T7, spec §12).
- **Ficha T7 respondida (E70, 28/11/2026):** E70·1·A (vazio da Agenda com o nome do item do "+ Adicionar ▾": "Novo
  agendamento"; na v1, "Bloquear horário"); E70·2·A (o botão do meio cria na agenda em todo o app; o "+ Adicionar" do
  topo cria o item da tela); E70·3·A (`ICONE_EQUIPE = 'users'`; E63 fechada); E70·4·A (`barra.tsx` esconde o "Equipe"
  para quem vê uma coluna só). **Pontos de tela ainda abertos:** os da §3.1 "Depende da resposta do dono"; cada
  um para a tarefa de tela que o usa até a resposta estar na spec ou no `DESIGN.md`.
- **Decisões técnicas deste plano:** `docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` (D1 a D20; D17 em vigor com a
  E59·A; D19 = regras de banco que o ADR 0007 aplica; D20 = Início padrão da RF-23 depois das 23:45) e `docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`
  (substitui a linha `agenda.ver` da matriz do ADR 0020). **ADR 0007** (`docs/adr/0007-agenda-tabelas-do-antigo.md`):
  do **Engenheiro de dados, na tarefa T3** (não neste plano); as ressalvas de banco de `revisao-dados.md` entram nele.
- **Lido no código da `previas` em 28/11/2026 (nada editado):** `src/server/portas/{acao,tipos,catalogo,executar,erros}.ts`
  e `molde.test.ts`; `src/domain/acesso/{chaves,matriz}.ts` e `matriz.test.ts`; `src/data/{cliente,erros,sessao}.ts`;
  `src/server/sessao/acoes.ts`; `src/app/routes/{__root,_app}.tsx`, `src/app/routes/_app/index.tsx`,
  `src/app/i18n/textos.ts`, `src/app/ui/*` (exportações: `MenuAcoes`, `CampoSelecao`, `Painel`, `Folha`, `Janelinha`,
  `Aviso`, `Seletor`, `Agendar`, entre outras), `src/app/estilos/app.css`; `supabase/migrations/*` (inclusive
  `20261128002042_membros.sql` e `20261128002045_politicas_base.sql`: `membros` sem nome, `grant update (papel, ativo)`,
  `membros_ler` para todo membro do estúdio); `supabase/moldes/*`; `supabase/tests/database/010_` e `110_`;
  `supabase/matriz/matriz.test.ts`; `e2e/preparo-global.ts`; `tests/integracao/preparo.ts`; `playwright.config.ts`;
  `package.json`; `eslint.config.mjs`; ADR 0004, 0018 (D18, D24), 0019 e 0020. **Também lidos em 28/11 (revisão E59·A/E60, spec §14):**
  `src/app/ui/estrutura.tsx` e `.css` (`Agendar`, `BarraBaixo`), `src/app/ui/estados.tsx` (`SemResultado` e `Erro` já
  usam o botão `claro`; `EstadoVazio` usa `contorno`), `src/app/ui/icone.tsx`, `src/app/paginas/vitrine.tsx` (quadro
  "RC-5 · Agendar" e a barra de baixo), `e2e/vitrine.spec.ts` (linhas do RC-5), `src/app/estilos/tokens.css`
  (`--d-agendar`, `--id`) e `node_modules/lucide-react` 1.79.0 (tem `users` e `user-group`). **Também lidos em 28/11
  (portão 7b):** `src/app/ui/campos.tsx` (`CampoSelecao` é `<select>` nativo), `camadas.tsx`, `estados.tsx`
  (`Carregando` já espera 0,3 s), `botao.tsx`, `conteudo.tsx` (exportações); `src/data/cliente.ts` (`criarCliente`,
  opção `fetch` só para teste; só gravações contadas) e `src/data/erros.ts`; `src/server/portas/executar.ts`
  (`alcanceDaSessao`) e `tipos.ts`; `src/server/sessao/acoes.ts` (`SessaoLida`); `src/app/start.ts` e
  `src/server/http/middleware.ts` (`semCache`: `no-store` em página e ação); `supabase/migrations/20261128002045_politicas_base.sql`;
  `lucide-react` 1.79.0 (`Menu`, `ListOrdered`, `CalendarRange`, `Check`); `@tanstack/react-router` 1.170.46 e
  `router-core` 1.171.39 (`ssr`, `loaderDeps`, `pendingComponent`, `pendingMs`, `useMatch` com `shouldThrow`,
  `router.invalidate`); `@tanstack/react-start` 1.169.7 (skills "Selective SSR" e
  `examples/05-ssr-false-browser-loader.tsx`).
- **Fontes de construção:** a **spec** (comportamento) e o **`DESIGN.md`** (inteiro, §5, §6, §7, §7b, §8, §8b; aparência
  e nomes). **A ficha visual (`ficha-visual.md` e `ficha/*.png`) não é fonte para construir** (`processo-sdd.md` etapa
  6): serve só ao Revisor de design para comparar as capturas (T27). Comportamento que só a ficha tem não se constrói
  até estar na spec (achado U1 da etapa 5, do Analista).

## 1. Resumo (C4)
**Contexto:** dona, recepção e profissional usam a tela Agenda; nenhum sistema externo novo.
**Contêiner:** o app (TanStack Start) e o banco local do Supabase, já ligados pelo Entrar (PR #7).
**Componentes (uma leitura do dia):**

```
/            → redireciona para /agenda (RF-12, E55·2·A)
/agenda?dia=AAAA-MM-DD   (src/app/routes/_app/agenda.tsx, ssr: false; só a data na URL da tela: RNF-04)
   │ loader no navegador → escondidas = equipe-guardada (aparelho, por estúdio; ADR 0006 · D5)
   │ → lerDia({ data: { estudioDaTela, dados: { dia, escondidas } } })   (POST: ADR 0018 · D18)
   ▼
src/server/agenda/ler-dia.ts = acaoPost.handler(acao({ permissao: 'agenda.ver', grava: false, ... }))
   │ 6 portas de src/server/portas/executar.ts → ctx { usuarioId, orgId, alcance, alcances, idioma, fuso, ... }
   │ regras puras                               │ leitura com o token da pessoa (ctx.banco)
   ▼                                            ▼
src/domain/agenda/*                    src/data/agenda/* ──► public.membros (com nome_exibicao) · public.bloqueios
(dia, horários, bloqueio, grade, acesso)                      (RLS por estúdio + app.pode(chave, alcance))
```

Gravações (criar, alterar, excluir bloqueio) seguem o mesmo caminho por `src/server/agenda/bloqueios.ts`.

## 2. Acesso (spec §3, RF-09 a RF-11, CA-03, CA-13, CA-14; ADR 0020)

### 2.1 Chaves e linhas da matriz que a Agenda acrescenta
Em `src/domain/acesso/chaves.ts`: `MODULOS.agenda = ['ver', 'criar', 'editar', 'remover']` (nenhuma chave de ocupação,
E58·A). Em `src/domain/acesso/matriz.ts`, `MATRIZ_PADRAO` ganha 8 linhas, com a resposta citada ao lado:

| Chave | Recepção | Profissional | Resposta |
|---|---|---|---|
| `agenda.ver` | `todos` | `proprios` | ordem do dono de 28/11 e E58·A (só a própria coluna, sem "ocupado"); ADR 0021 substitui a linha do ADR 0020 |
| `agenda.criar`, `agenda.editar`, `agenda.remover` | `todos` | `proprios` | E26·2·A |

A dona tem tudo por regra fixa (ADR 0020 · D4): não tem linha. A cópia no banco é a migration M2 (§4.2), e a linha do
`110_matriz_permissoes_test.sql` entre os marcadores passa a ser o `JSON.stringify(exportarMatriz())` novo; o
`supabase/matriz/matriz.test.ts` e o pgTAP `110_` travam a diferença (ADR 0020 · D7, D8).

### 2.2 Ações e chaves (ADR 0020 · D1: o módulo da chave é o primeiro trecho do nome)
| Ação (`nome`) | `permissao` | `metodo` / `grava` | O que faz |
|---|---|---|---|
| `agenda.dia.ler` | `agenda.ver` | `POST` / `false` | lê colunas e itens de um dia |
| `agenda.bloqueio.criar` | `agenda.criar` | `POST` / `true` | cria bloqueio (e o "Desfazer" do excluir) |
| `agenda.bloqueio.alterar` | `agenda.editar` | `POST` / `true` | altera bloqueio |
| `agenda.bloqueio.excluir` | `agenda.remover` | `POST` / `true` | exclui bloqueio |

`POST` também na leitura: o molde recusa `GET` no modo `estudio` (`conferirDefinicao`; ADR 0018 · D18). As três que
gravam entram em `app.acoes_que_gravam` pela M2.

### 2.3 O que "próprios" quer dizer na Agenda (ADR 0020 · D3)
`src/domain/agenda/acesso.ts` recebe **alcance e `usuarioId`, nunca papel** (ADR 0020 · D5):
- `colunasVisiveis(alcanceVer, usuarioId, colunas)`: `todos` → todas; `proprios` → só a coluna `usuarioId` (ou
  nenhuma, se a pessoa não é coluna).
- `podeGravarNa(alcanceDaChave, usuarioId, profissionalId)`: `todos` → qualquer coluna; `proprios` → só a própria. Ao
  alterar, vale para a linha antiga **e** para a nova. Falhou: o servidor **recusa com `sem_permissao`**, nunca troca a
  pessoa calado (ADR 0006 · D6).
- Recepção não é coluna: com `proprios` (só possível no item 6a) ela não veria coluna nenhuma (estado "sem
  profissional"); nada a fazer agora.

### 2.4 Só a própria coluna, em duas camadas (E58·A; spec §3, RF-10, CA-13) · ADR 0006 · D7
- **Sem "Ocupado" nesta spec:** nenhuma chave, leitura, item nem peça de "Ocupado". "Ver as outras" e "ver ocupação"
  entram no item 6a.
- **Banco:** a política de leitura de `bloqueios` só entrega a linha a quem tem `agenda.ver` `todos` ou (`proprios` e
  `profissional_id = auth.uid()`). Fica como defesa, não por causa do "Ocupado": se o servidor errar, o banco não dá as
  outras colunas.
- **Servidor:** com `ctx.alcance === 'proprios'`, a leitura do dia pede ao banco só a coluna da pessoa e devolve só ela;
  o teste do servidor confere que nenhuma outra coluna nem item sai (CA-13). **Exceção: a lista de colegas tem uma
  camada só.** `public.membros` (com `nome_exibicao`) continua legível por todo membro (`membros_ler`, item 3): só o
  servidor não manda à tela as outras pessoas (minimização, RGPD art. 5(1)(c)). Gatilho de revisão: Equipe, item 6a
  ou acesso direto ao banco (ADR 0006 · D7; ADR 0021).
- **Conflito (RN-04):** com `proprios`, a pessoa só grava na própria coluna, então o conflito só precisa da própria
  coluna, que a RLS já entrega. Nenhuma leitura de horário de outra coluna.

### 2.5 Colunas pelo papel das colegas × ADR 0020 · D5 · ADR 0006 · D8
**Compatível, com quatro condições** (sem mudança desde a revisão MP1): (1) o papel da pessoa da sessão fica fora do
trabalho, só o alcance decide; (2) "é coluna" mora num lugar só de cada lado: `ehColuna(membro)` em `acesso.ts` (ativo e
papel `dona` ou `profissional`) e uma condição no banco que recusa bloqueio de quem não é coluna (RN-07); (3) o servidor
não manda o papel das colegas à tela, só `id`, nome de exibição e iniciais; (4) se o item 6a separar "atende clientes"
do papel, só `ehColuna` e a condição do banco mudam, com pergunta ao dono na spec do 6a.

### 2.6 O que a tela recebe para esconder botões (RF-11; ADR 0020 · D9) · ADR 0006 · D11
O `ContextoEstudio` ganha `alcances: Readonly<Partial<Record<Chave, Alcance>>>` (só leitura): o alcance de cada chave
do módulo da ação, calculado pela rotina protegida da porta 3 (`alcanceDaSessao` em `executar.ts`, nunca a fonte
direto; falha fechada por chave: a chave que falha fica ausente e a ação não é recusada por ela). **`alcances` serve só
para devolver à tela:** o trabalho e o domínio autorizam só por `ctx.alcance` (escrito também no comentário do tipo em
`tipos.ts`; ADR 0006 · D11, R4 da revisão de risco). `agenda.dia.ler` devolve, por coluna, `pode: { criar, editar,
remover }`, calculado no servidor por `podeGravarNa(ctx.alcances[chave], ctx.usuarioId, coluna.id)`, e não os alcances
crus; a tela só lê esses booleanos para esconder o ⋮, o "Bloquear horário" do "+ Adicionar ▾" (computador) e da folha
"Adicionar" do botão do meio (celular; visível se alguma coluna tem `pode.criar`) e o menu do horário vazio (RF-13)
onde a pessoa não grava. **No "Equipe N de M", M = colunas que a pessoa pode ver** (com `agenda.ver` `proprios`, só a
própria; nunca o total de colunas do estúdio; R5 da revisão de risco) e N = as de M que estão à vista. O botão "Equipe N de M" some quando a pessoa vê uma coluna só (E70·4·A, pergunta da
ficha T7, spec §12; regra de tela, não de acesso: o que ela vê já está fechado pela E58·A). Esconder não protege: quem decide é a
porta 3 e o banco. **Revisores de D10/D11:** Revisor de código, Engenheiro de segurança e Auditor de risco, ninguém que
construiu o Entrar.

### 2.7 Estúdio da tela · ADR 0006 · D10
`SessaoLida` ganha `orgId: string | null` (identificador, sem dado pessoal; contexto da rota, nunca na URL). Mudam
`src/server/sessao/acoes.ts`, o teste dele, `tests/integracao/entrar.test.ts` e o `SEM_SESSAO` de
`src/app/routes/__root.tsx`. No trabalho, `comEstudio` passa a ser `orgId !== null` (derivado, com teste de que não
divergem e de que `orgId` vem `null` sem sessão e sem estúdio escolhido); o comentário de `SessaoLida` passa a dizer que
a inicial é o único traço pessoal e que `orgId` é identificador. `acoes.test.ts` confere a lista exata de chaves da
resposta (acrescentar `orgId`). A página já sai com `no-store` (`semCache`, `src/app/start.ts`). Recebeu
`estudio_trocado` → a tela recarrega **uma vez** (RF-15 do Entrar), sem laço (e2e, §7).

## 3. Lacunas e pontos abertos

### 3.1 Resolvidas pela spec de 28/11
- **L-2 · Nome da coluna:** E55·1·A (RF-21). Onde mora: §4.1 e ADR 0006 · D14.
- **L-4 · Tela inicial:** E55·2·A (RF-12): `/` redireciona para `/agenda` (§5.6).
- **L-3 · Peças que o `DESIGN.md` não tem** (grade de horas, cabeçalho de coluna com nome e iniciais, cartão do
  agendamento, bloqueio na grade, linha do "agora", data em pílula com calendário, escolha do "Equipe N de M",
  atalhos de motivo): **gravadas no `DESIGN.md` §7b**; a construção segue o §7b (a ficha não é fonte). Onde mora cada
  peça: §5.6 e ADR 0006 · D12. A lista de horários do §7b·14 (itens 44, atual com `--btn`, forte e `check`) é **peça
  nova** `src/app/ui/lista-horarios.tsx`: `CampoSelecao` é um `<select>` do navegador (`campos.tsx`) e não desenha isso.
- **Respondidas pelo dono em 28/11/2026** (https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68: "E71·1·B, E71·2·A,
  E71·3·A, E71·4·B, sim à ficha, E72·1·A, E72·2·A, [...] E71-4: deve exibir uma única vez e o horário marcado já deve
  ser considerando o horário de verão."); a construção segue a spec e o `DESIGN.md` quando o Analista e o Designer
  gravarem cada uma:
  1. coluna sem nome de exibição: **"Sem nome"**, com o ícone `user` na bolinha, igual para todas, nos 5 lugares da
     RF-21, nunca o e-mail (**E71·3·A**; D14);
  2. cada hora aparece **uma vez só** na lista e na grade (**E71·4·B**), em todo dia, porque a agenda é de hora de parede
     fixa, com 24 h e 96 horários em todo dia (**E74**, que substitui a leitura da "1ª passagem"; ADR 0006 · D15; §5.2);
  3. horário vazio escolhido com **canto 10**, igual ao cartão (**E71·1·B**; muda o `DESIGN.md` §4 e §7b·13, Designer);
  4. texto curto do bloqueio e bloqueio sem motivo: decisão do Designer no `DESIGN.md` §7b·4 (não esperava o dono);
  5. janelinha de excluir **só com o título** "Excluir este bloqueio?" (**E71·2·A**);
  6. RF-13 teclado (↑/↓ de 15 em 15 min, Enter, Esc devolve o foco), RF-15 Fim só depois do Início, **RF-23**
     ("Bloquear horário" sem hora tocada; D20) e **RF-24** (controles esmaecidos sem profissional) (**E72·1·A**);
  7. **RF-25**: a Agenda do celular **sem "+ Adicionar" no topo** (**E72·2·A**);
  8. (junto com o item 1);
  9. aviso do teto de colunas: **"Há mais de 200 pessoas na agenda. Aparecem só as 200 primeiras, em ordem de nome."**
     (entrou com o "sim à ficha").
  O **CA-17** vale e prova os itens 1, 2, 6 e 7 (`e2e/agenda-e72.spec.ts`, T22b).
  10. **E74** (regra de tempo): o que foi marcado às 01:00 fica às 01:00, também nos dias de troca de horário e se a
      dona mudar o fuso; Fim = Início + 1 h em hora de parede, parando às 24:00 (RN-10, D20).
- **Ainda em espera:** nada do dono.
  O "Agendar" da barra de baixo está resolvido (E60·2, E70·2·A, §5.6).

### 3.2 Grade da v1 · E59·A respondida (spec §14 e RN-11; ADR 0006 · D17)
Sai a grade de 24 h. Vale a faixa de **08:00 a 20:00 que se alarga**:
- **Domínio:** `faixaVisivel(dia, itens, agora)` em `grade.ts`, função pura com teste: começa em `min(08:00, início do
  primeiro item, agora se o dia é hoje)` arredondado para baixo na hora cheia e termina em `max(20:00, fim do último item,
  agora se o dia é hoje)` arredondado para cima; cortada no dia do estúdio (RN-01; 00:00 a 24:00 em hora de parede, E74). Em outro dia, o
  "agora" não conta (RN-11).
- **Rolagem inicial** (`DESIGN.md` §7b·2; ADR 0006 · D17): abre em 08:00 se a hora atual cabe na primeira tela; senão,
  rolada com a hora atual a um terço do alto, sem passar do fim da grade. Cálculo puro em `grade.ts`
  (`rolagemInicial(faixa, agora, alturaVisivel)`). **Quem aplica é a peça `GradeAgenda`** (`src/app/ui/grade-agenda.tsx`),
  pela propriedade `rolagem?: RolagemDaGrade` = `{ chave, minutoInicial, inicioDaFaixa }`: a tela passa em
  `minutoInicial` o `rolagemInicial` do domínio; a peça mede o próprio cabeçalho por `ref` e rola sozinha, com as
  funções puras `rolagemAoAbrir` (ao abrir e quando a `chave`, o dia, muda) e `ajusteSemSalto` (quando `inicioDaFaixa`
  muda sem mudar a `chave`). A página não mede nem rola a grade.
- **Tela:** o "agora" da faixa e da linha vem do relógio do navegador, levado à hora de parede do fuso do estúdio
  por `agoraNoFuso` com o `fuso` que vem na resposta de `agenda.dia.ler` (§5.3; nunca o fuso do navegador; E74), relido a cada minuto (a faixa do
  servidor sai sem o "agora" e a tela a alarga depois de montar; a `GradeAgenda` mantém a mesma hora no alto, sem salto, pelo `inicioDaFaixa`; prova no
  e2e, §7); `grade.tsx` desenha só a faixa; o menu do horário vazio (RF-13) só existe dentro dela; a linha do "agora" em
  `--id` aparece sempre que o dia é hoje (D17).
- **Seletor de horários:** não muda; continua o dia inteiro (RN-09), para poder bloquear fora da faixa (aí a faixa se
  alarga ao salvar).
- **Banco, servidor e tetos:** nada muda; a faixa sai dos itens que a leitura do dia já traz.
- **Risco aceito na resposta:** 08–20 é fixo, não é o horário de funcionamento (spec seguinte, E57·B).

### 3.3 Pessoa que deixou de ser coluna
Pendência da spec da Equipe (spec §12); defesa: a ligação sem apagar em cascata (§4.3).

### 3.4 Ideias do antigo (E54) · situação
| Ideia | Situação | Onde entra |
|---|---|---|
| E54·1 menu no horário vazio | aprovada (RF-13) | `grade.tsx` e a peça de grade em `src/app/ui/`; abre por toque, Enter e Espaço (WCAG 2.1.1); escondido pela RF-11 |
| E54·2 linha do "agora" | aprovada (RF-14) | `dia.ts` (`posicaoDoAgora(dia, agoraLocal)`, nulo fora do dia; `agoraLocal` = hora de parede no fuso do estúdio, E74) e a peça de grade; 2 px `--id`, atrás dos cartões, hora em pílula `--id` com texto branco (E60·3·A, `DESIGN.md` §7b·12) |
| E54·3 atalhos de motivo | aprovada (RF-22) | lista fixa de 5 chaves de texto em `bloqueio-painel.tsx`, textos no bloco `agenda` dos 3 idiomas; o atalho só preenche o campo motivo (RN-03); sem tabela, sem "Médico" |
| E54·4 1 h e fim que acompanha | aprovada (RF-15, RN-10) | `horarios.ts` (`fimSugerido`, função pura com teste) e `bloqueio-painel.tsx` |
| E54·5 | **trocada** pelo seletor de horários (RF-15, RN-09) | `horarios.ts` (opções do seletor) e `esquemas.ts` + `bloqueios.ts` (recusa no servidor); ADR 0006 · D15 |
| E54·6, ·7, ·8 | fora (E57·B) | spec seguinte |

## 4. Banco (tipo Banco; forma final do Engenheiro de dados no ADR 0007, T3)
As **regras** abaixo marcadas "(D19)" são decisão deste plano (ADR 0006 · D19) e o ADR 0007 as aplica; o resto é
sugestão, e a decisão por tabela e a forma das migrations são do Engenheiro de dados. As ressalvas de
`revisao-dados.md` entram no ADR 0007.

### 4.1 Decisão por tabela do antigo · Engenheiro de dados decide na T3 (ADR 0007, conferido por outra instância)
| Tabela (antigo) | Sugestão | Motivo |
|---|---|---|
| `time_blocks` | **reescrever** como `public.bloqueios` | ficam estúdio, profissional, início, fim, motivo e autor; saem `resource_id`, `location_id`, `repeat_rule`, tipo e cor |
| `staff_members` | **descartar** (E26·3·A; spec §7) | as colunas saem de `public.membros`; e-mail, telefone, cor e comissão não são da Agenda |
| `staff_shifts`, `time_block_types`, `resources`, `agenda_waitlist` | **adiada** | fora da v1 |
| `appointments` | **na spec do Agendamento** | a Agenda só lê, quando a tabela existir |
| (novo) nome de exibição | **coluna `nome_exibicao` em `public.membros`** (ADR 0006 · D14) | ver abaixo |

**Onde mora o nome de exibição (D14):** em `public.membros`, por vínculo pessoa × estúdio.
- Por vínculo, não por pessoa: a mesma pessoa pode estar em dois estúdios e cada um mostra o nome que quiser; o
  isolamento por estúdio vem da RLS que `membros` já tem (`ARCHITECTURE.md` §5).
- Não em `auth.users` (metadados): a própria pessoa muda os metadados pela API de Auth, sem passar pelas portas, e
  eles valem para todos os estúdios.
- Não em tabela nova: seria mais uma ida por tela (teto D3) e mais RLS e teste, para um campo só.
- Regra (D19·10): `nome_exibicao text null`, `check (nome_exibicao = btrim(nome_exibicao) and
  char_length(nome_exibicao) between 1 and 60 and nome_exibicao !~ '[[:cntrl:]]')`; **sem** `grant update` para
  `authenticated` nesta spec (não há tela de edição; o módulo Equipe acrescenta o privilégio e a ação). A coluna nasce
  legível por todo membro do estúdio (`grant select` e `membros_ler` que já existem; exceção do §2.4). Em desenvolvimento, nomes fictícios postos pelo preparo dos testes (`e2e/preparo-global.ts`,
  `tests/integracao/preparo.ts`) e pelo `supabase/tests/database/010_` se ele precisar. Sem gatilho de registro novo
  (nenhuma ação grava o campo).
- Nunca o e-mail no lugar (RF-21). Iniciais: calculadas na tela a partir do nome, nunca guardadas.

### 4.2 Migrations (`pnpm exec supabase migration new <nome>`; data e hora depois de `20261128035000`)
| # | Nome | Conteúdo (sugestão; forma final do Engenheiro de dados) |
|---|---|---|
| M1 | `agenda_nome_exibicao` | `alter table public.membros add column nome_exibicao ...` (§4.1); `comment on column`; sem novo `grant` |
| M2 | `agenda_permissoes` | `insert` em `app.chaves_permissao` (4 chaves `agenda.*`) e em `app.matriz_permissoes` (8 linhas do §2.1), no molde de `20261128035000_matriz_permissoes.sql`; `insert` em `app.acoes_que_gravam` das 3 ações que gravam |
| M3 | `agenda_bloqueios` | `create extension if not exists btree_gist with schema extensions` (D19·7); tabela, RLS ligada e forçada, `revoke all` de `public`, `anon`, `authenticated` e `service_role`, `grant select, delete` e `grant insert`/`grant update` por coluna (D19·2), políticas por `app.pode(...)`, índices, restrições e o gatilho `create trigger bloqueios_registro after insert or update or delete on public.bloqueios for each row execute function app.registrar_mudanca('id')`; função de gatilho nova, se houver, com `revoke all … from public, anon, authenticated, service_role` (D19·8) |

### 4.3 `public.bloqueios` (regras D19; forma final no ADR 0007)
| Coluna | Tipo e regra |
|---|---|
| `id` | `uuid primary key default gen_random_uuid()` |
| `org_id` | `uuid not null default app.estudio_da_sessao()` (D19·1: o estúdio vem da sessão, nunca do pedido) |
| `profissional_id` | `uuid not null` |
| `inicio`, `fim` | **`timestamp without time zone not null`** (data e hora de parede do estúdio, sem fuso; E74, D19·0); `check (fim > inicio)`; `check (fim - inicio >= interval '5 minutes')` (RN-03); **teto e mesmo dia, no banco (ADR 0007 · D8):** `bloqueios_maximo_24_h` `check (fim - inicio <= interval '24 hours')` e `bloqueios_mesmo_dia` `check (fim <= date_trunc('day', inicio) + interval '1 day')` (D19·5; o mesmo dia dá o piso da leitura); **passo (RN-09), sempre:** `check (extract(epoch from inicio) % 900 = 0 and extract(epoch from fim) % 900 = 0)` (D19·4; em `timestamp` sem fuso o `epoch` é nominal e não depende do `TimeZone` da conexão). Quebrar dá `23514` → `erro_interno`: é defesa atrás do servidor, que recusa antes com `entrada_invalida` |
| `motivo` | `text null`, `check (char_length(motivo) <= 200)` (RN-03) |
| `criado_por` | `uuid not null default auth.uid()` |
| `criado_em` | `timestamptz not null default now()` |

- **Privilégio (D19·2):** `revoke all on public.bloqueios from public, anon, authenticated, service_role` (padrão do ADR
  0019 · D1); depois `grant select, delete on public.bloqueios to authenticated`, `grant insert (profissional_id,
  inicio, fim, motivo)` e `grant update (profissional_id, inicio, fim, motivo)`; ninguém grava `id`, `org_id`,
  `criado_por` nem `criado_em`; `service_role` sem privilégio nenhum.
- **Ligação composta (RN-07; D19·9):** `foreign key (org_id, profissional_id) references public.membros (org_id,
  user_id)`, **sem** `on delete cascade` (§3.3; apagar em cascata dispararia o gatilho de registro sem `x-acao`, que
  recusa). Custo: `23503` → `erro_interno` ao apagar membro com bloqueio, conta ou estúdio; trava o "apagar os meus
  dados" (RGPD art. 17). Nenhum caminho do app apaga na v1; pendência da Equipe e da vida do estúdio (ADR 0006,
  Consequências).
- **Profissional é coluna (RN-07, E26·3·A; D19·3):** uma condição só, dentro do `with check` de criar e de alterar:
  existe em `public.membros` (com a trava) a linha do mesmo `org_id`, `user_id = profissional_id`, `ativo` e papel
  `dona` ou `profissional` (CA-14). Mudar o papel ou `ativo` depois não reconfere os bloqueios que já existem.
- **Mesmo dia do estúdio (RN-03; D19·5 e ·6):** em `src/domain` (com teste) **e** no banco, pelo `check` acima. Com
  hora de parede guardada sem fuso, mudar o fuso do estúdio não move nenhum bloqueio (E74), então a regra não depende
  de valor que muda; sem gatilho.
- **Sem sobreposição entre bloqueios (RN-04; D19·7):** `exclude using gist (org_id with =, profissional_id with =,
  tsrange(inicio, fim, '[)') with &&)` (**`tsrange`**, de `timestamp` sem fuso; D19·7), com `btree_gist` no esquema `extensions` (no `public`, as funções dela
  quebram as listas do `010_`; disponível no banco local: não verificado, §12). `23P01` já vira `conflito` em
  `src/data/erros.ts`. Bloqueio × agendamento: na spec do Agendamento.
- **Índices:** `(org_id, profissional_id, inicio)` e o da exclusão (o `010_` exige índice que comece por `org_id`).
- **Leitura do dia (D3; ADR 0007 · D9):** `inicio >= 'AAAA-MM-DD 00:00' and inicio < '<dia seguinte> 00:00'`, em
  hora de parede, sem fuso, com `profissional_id in (...)`, `order by inicio, id`, `limit 501`. Como
  `bloqueios_mesmo_dia` impede bloqueio que cruze a meia-noite, todo bloqueio do dia começa nele, e o índice
  `(org_id, profissional_id, inicio)` limita os dois lados. Um bloqueio 23:45–24:00 (fim = dia seguinte às 00:00) só
  aparece no dia em que começa. **A RN-02 (cruzar a meia-noite) não vale para bloqueio**; fica para o Agendamento.
- **Políticas** (`to authenticated`; `S` = `org_id = (select app.estudio_da_sessao())`; `pode(c, a)` =
  `(select app.pode(c, a))`; `eu` = `profissional_id = (select auth.uid())`):
  - ler: `S and (pode('agenda.ver','todos') or (pode('agenda.ver','proprios') and eu))`;
  - criar: `with check S and coluna and (pode('agenda.criar','todos') or (pode('agenda.criar','proprios') and eu))`;
  - alterar: `using` e `with check` com `agenda.editar` (linha antiga e nova), `coluna` no `with check`;
  - apagar: `using S and (pode('agenda.remover','todos') or (pode('agenda.remover','proprios') and eu))`;
  - `grant update (profissional_id, inicio, fim, motivo)`: ninguém grava `org_id` nem `criado_por`.
- **Sem função de "ocupados"** (E58·A): nenhuma função `security definer` nova; o `010_` só muda se a lista de
  privilégios por tabela pedir `bloqueios`.

### 4.4 Testes pgTAP (`supabase/tests/database/`, `pnpm db:test`)
| Arquivo | Prova |
|---|---|
| `110_matriz_permissoes_test.sql` | **só** a linha entre os marcadores (e o `plan(...)` se houver casos `agenda.*`) |
| `120_agenda_bloqueios_isolamento_test.sql` | molde `supabase/moldes/isolamento_tabela_test.sql`: A não lê, cria, altera nem apaga de B; sem papel e sem login, nada (CA-02, CA-03) |
| `130_agenda_bloqueios_regras_test.sql` | RN-03 (inclusive o `check` de mesmo dia: fim no dia seguinte às 00:15 recusado, às 00:00 aceito), RN-04 (com `tsrange`), RN-07 ("é coluna": recepção e membro inativo recusados) e o passo de RN-09 (`:07`, segundos e fração de segundo recusados; em duas configurações de `TimeZone` da conexão, o resultado e o valor lido são os mesmos); **mudar `estudios.fuso_horario` não muda `inicio` nem `fim` de nenhum bloqueio** (E74) **ao criar e ao alterar** (CA-14); `org_id` e `criado_por` enviados no `insert` → recusados pelo privilégio por coluna |
| `140_agenda_bloqueios_permissoes_test.sql` | chave e alcance (CA-03, CA-13, CA-14): dona e recepção em qualquer coluna; profissional só na própria, ao criar, alterar (linha antiga e nova; **mover para a coluna de outra pessoa e de volta**) e apagar; profissional que pede todas as linhas recebe só as dela (a política sozinha, sem o servidor); chave apagada da matriz → nada |
| `150_registro_bloqueios_test.sql` | molde `supabase/moldes/registro_tabela_test.sql` (porta 6; motivo nunca no registro, RF-09) |
| `160_agenda_nome_exibicao_test.sql` | nome isolado por estúdio (A não lê o de B); `authenticated` não grava o campo, nem a dona; `anon` nada; tamanho 1 a 60; espaço nas pontas e caractere de controle recusados |
| `010_base_estrutura_test.sql` | só se a lista de privilégios por tabela pedir `bloqueios` (as funções do `btree_gist` ficam fora das listas por estarem no esquema `extensions`) |

## 5. Código por camada (regra de dependência do `ARCHITECTURE.md` §3, travada pelo lint)

### 5.1 Contrato da camada de serviço (lido em `src/server/portas/`; não se muda além do §2.6)
- Cada ação: `export const x = acaoPost.handler(acao({ nome, metodo: 'POST', sessao: 'estudio', permissao: '<chave>',
  entrada: z.strictObject({...}), grava, trabalho }))`.
- A tela chama `x({ data: { estudioDaTela, dados } })`, tipa com `ChamadaDaTela<typeof x, typeof entrada>` e recebe
  `{ ok: true, valor } | { ok: false, codigo }`.
- `trabalho(ctx, dados)`: `ctx` = `ContextoEstudio` (com `alcances`, §2.6). `src/domain` recebe só valores.
- Recusa do módulo: `throw new Recusa('entrada_invalida' | 'conflito' | 'sem_permissao')`; erro do banco por
  `codigoDoErro`, **com uma exceção nas gravações de bloqueio** (§5.4; ADR 0006 · D19·11): `codigoDaGravacao` traduz
  `42501` → `sem_permissao` e `23503` → `conflito`; os outros erros seguem `codigoDoPostgrest`.
- No máximo **uma** gravação por ação (`src/data/cliente.ts` conta). Registro (porta 6): gatilho na M3.

### 5.2 `src/domain/agenda/` (TypeScript puro, com teste; Engenheiro de software)
| Arquivo | O que tem | Regras |
|---|---|---|
| `tipos.ts` | `MomentoLocal` (número: milissegundos da hora de parede contados como se fosse UTC, por `Date.UTC`; não é instante UTC; E74), `DataLocal` (`AAAA-MM-DD`), `Intervalo` (`[inicio, fim)` em `MomentoLocal`), `DiaDoEstudio`, `ItemDaGrade` (`bloqueio`, `agendamento`), `Coluna`, `MembroDaEquipe`. O texto `HoraLocal` (`AAAA-MM-DDTHH:MM`) fica na borda com o banco, em `src/data/agenda/bloqueios.ts` | — |
| `dia.ts` | limites do dia em hora de parede (00:00 a 24:00, sempre 24 h; aritmética com `MomentoLocal` e `Date.UTC`, sem fuso), dia anterior e seguinte, corte do item na borda, `posicaoDoAgora`; **só** `agoraNoFuso(agora, fuso)` (→ `MomentoLocal`) e `hojeNoFuso(agora, fuso)` (→ `DataLocal`) usam `Intl.DateTimeFormat`, com `hourCycle: 'h23'` e `formatToParts`; `agora` em milissegundos UTC, como `Date.now()`, vindo de quem chama (ADR 0006 · D2) | RN-01, RF-01, RF-02, RF-14 (RN-02 não vale para bloqueio) |
| `horarios.ts` | `PASSO_MINUTOS = 15`; `horariosDoDia(dia)` (**96 horários**, 00:00 a 23:45, mais a borda 24:00 só para o Fim; iguais em todo dia, sem fuso; E74, ADR 0006 · D15); `estaNoPasso(hora)`; `fimSugerido(inicio, fimAtual, dia)` (Início + 1 h em hora de parede, parando às 24:00; RN-10); `inicioPadrao(dia, agoraLocal)`: no dia de hoje, o próximo quarto de hora **depois** de agora, no máximo 23:45; em outro dia, 08:00 (RF-23, E72·1·A; ADR 0006 · D20) | RN-03, RN-09, RN-10, RF-15, RF-23 |
| `bloqueio.ts` | validar (fim > início, ≥ 5 min, mesmo dia, no passo, motivo ≤ 200) e achar conflito `[início, fim)` na mesma coluna, ignorando Cancelado, Ausência e o próprio item ao alterar | RN-03, RN-04, RN-09 |
| `grade.ts` | itens sobrepostos lado a lado (no máximo 3, o 3º vira "+N"); filtros (status, bloqueio; Cancelado escondido por padrão); contador; teto; `faixaVisivel` e `rolagemInicial` (§3.2); **`quartoLivre`, `proximoLivre` e `primeiroLivre`** (o quarto de hora livre na coluna, o próximo para ↑/↓ e o primeiro a partir das 08:00), que contam só o que **`ocupaOHorario`** de `bloqueio.ts` conta (Cancelado e Ausência não ocupam, RN-04); saem de `paginas/agenda/grade.tsx` | RN-05, RN-06, RN-08, RN-11, RF-06 |
| `acesso.ts` | `ehColuna`, `colunasVisiveis`, `podeGravarNa`, só por alcance e `usuarioId` | RN-07, RF-10, §2.3 a §2.5 |

- "Agora" por parâmetro (`agora` em milissegundos UTC); o fuso só entra em `agoraNoFuso` e `hojeNoFuso` (ADR 0006 · D2).
- Testes (CA-01, CA-15): limites do dia sempre de 24 h, também em 29/03/2026 e 25/10/2026 (dias de troca em
  `Europe/Lisbon`); `agoraNoFuso` e `hojeNoFuso`: o instante `2026-03-29T01:30:00Z` em `Europe/Lisbon` dá 29/03 às 02:30 de parede, e
  `2026-11-28T23:30:00Z` em `America/Sao_Paulo` dá 28/11 às 20:30; encostar;
  Cancelado e Ausência; teto; `horariosDoDia` com **96** horários em todo dia, inclusive 29/03/2026 e 25/10/2026, cada
  um uma vez, mais a borda 24:00; `estaNoPasso` recusa :07 e segundos; **janela de datas**: `dia` e Início de 2000-01-01 a 2099-12-31, Fim até 2100-01-01T00:00 (23:45–24:00 de
  31/12/2099 aceito; Início em 2100-01-01 recusado); o arquivo próprio **`src/domain/agenda/sem-data-local.test.ts`** lê os `.ts` da pasta (menos os de teste) e **proíbe** os métodos que usam o fuso da máquina — `getHours`, `getDate`, `getMonth`, `getFullYear`, `getDay`, `getMinutes`, `getSeconds`, `getMilliseconds`, `getTimezoneOffset`, `getYear` e os `set…` deles —, `toLocale…`, `Date.parse` e `new Date` com texto; **permite** `new Date(número)` e `Date.UTC` com `getUTC*` (ADR 0006 · D2); `fimSugerido` (1 h, acompanha, para às 24:00; 01:15 → 02:15 também em 25/10/2026); `inicioPadrao` (hoje às
  10:07 → 10:15; às 10:00:00 → 10:15 e às 10:00:30 → 10:15; hoje às 23:50 → 23:45 com Fim 24:00; outro dia → 08:00);
  `faixaVisivel` (sem item = 08–20; item às 06:30 abre às 06:00; item até 21:15 fecha às 22:00; hoje às 21:40 fecha às
  22:00; outro dia às 21:40 fica 08–20; nunca passa de 00:00–24:00); `acesso.test.ts`: `todos`/`proprios` × própria
  coluna/outra, ao criar e ao alterar.
- **Testes que saem pela E74:** dias de 23 e 25 h (92 e 96/100 horários), meia-noite que não existe (`America/Santiago`,
  `America/Sao_Paulo` em 04/11/2018), 1ª e 2ª passagem, `America/Santiago` 04/04/2026, e o teste de todos os fusos de
  `Intl.supportedValuesOf('timeZone')` com deslocamento múltiplo de 15 min (a premissa "passo em UTC = passo local" deixou
  de existir: não há UTC na regra).
- `src/domain/exemplo.ts` e `exemplo.test.ts` **saem**.

### 5.3 `src/server/agenda/` (Engenheiro de software)
| Arquivo | O que tem |
|---|---|
| `esquemas.ts` | `z.strictObject` de cada ação: dia `{ dia? (AAAA-MM-DD, de 2000-01-01 a 2099-12-31; sem ele, hoje no fuso), escondidas (lista de uuid, no máximo 200, sem repetir) }` (ADR 0006 · D3, D15); bloqueio `{ profissionalId (uuid), inicio, fim (hora de parede `AAAA-MM-DDTHH:MM`, **sem deslocamento nem `Z`**: com fuso → `entrada_invalida`; 24:00 vai como o dia seguinte às 00:00; `dia` e Início de 2000-01-01 a 2099-12-31, Fim até 2100-01-01T00:00), motivo? (≤ 200) }`; alterar = o mesmo + `id`; excluir `{ id }`. Sem campo de estúdio: campo a mais → `entrada_invalida` |
| `ler-dia.ts` | `agenda.dia.ler`: limites do dia (`dia.ts`, em hora de parede; `ctx.fuso` só para "hoje" quando falta `dia`) → colunas que a pessoa pode ver, as M (1 ida; com `proprios`, só a própria; teto de **200**, lidas com `limit 201`, `order by` nome e `id`; passou, `passouDoTetoColunas`) → o servidor monta a **lista permitida** = M menos `escondidas` (`uuid` que não é coluna visível é ignorado; **com M ≤ 1, `escondidas` é ignorada inteira**, R6) → bloqueios **só dessa lista**, com `in.(...)` (`.in('profissional_id', permitidas)` do postgrest-js 2.119.2), **nunca `not.in` com a lista que veio do navegador**, por sobreposição com piso, `order by inicio, id`, `limit 501` (1 ida; §4.3) → `{ dia, colunas: [{ id, nome, pode: { criar, editar, remover } }], escondidas (as que valeram), itens, passouDoTeto, passouDoTetoColunas, fuso, criarSoNaPropria }`; **`criarSoNaPropria` = `ctx.alcances['agenda.criar'] === 'proprios'`** (RF-23: com ele, o Profissional do bloqueio fica preso à coluna em que `pode.criar` é verdadeiro; sem ele, vazio e obrigatório; ADR 0006 · D11); **`fuso` = `ctx.fuso`**, o `estudios.fuso_horario` que a porta já leu no contexto da sessão (`src/data/sessao.ts`), **sem ida nova ao banco** e sem mudar `src/data`; a tela o usa em `agoraNoFuso` e `hojeNoFuso` para a linha do agora (RF-14), a faixa até a hora atual (RN-11, D17) e o Início padrão de hoje (RF-23). `pode` por `podeGravarNa(ctx.alcances[chave], ctx.usuarioId, id)`; nada de outra coluna com `proprios`; papel das colegas e `criado_por` nunca na resposta |
| `bloqueios.ts` | três ações que gravam: `podeGravarNa` **só pelo `ctx.alcance`** (nunca `ctx.alcances`; falhou: `sem_permissao`, sem ir ao banco, nunca troca a pessoa) → **antes do banco**, ao criar e ao alterar: hora de parede sem fuso, `estaNoPasso`, janela e mesmo dia (falhou: `entrada_invalida`; CA-15; ADR 0006 · D15) → 1 leitura (linha antiga, ao alterar e excluir, e os itens da coluna no dia, num pedido só) → `bloqueio.ts` (falhou: `entrada_invalida` ou `conflito`) → 1 gravação |
| `ler-dia.test.ts`, `bloqueios.test.ts` | `trabalho` com `ctx` falso, cujo `banco` vem de `criarCliente({ ..., fetch })` (`src/data/cliente.ts`, `fetch` falso que responde e **conta os pedidos a `/rest/v1/`**): campo de estúdio em `dados` → `entrada_invalida` (CA-04); profissional não grava em outra coluna nem move bloqueio para outra e de volta → `sem_permissao` (ADR 0006 · D6); com `proprios`, a resposta só tem a coluna da pessoa (CA-13); colunas escondidas não são pedidas ao banco (RN-08); `escondidas` com 201 itens ou `uuid` inválido → `entrada_invalida`; com M ≤ 1, `escondidas` com a própria coluna não a esconde (R6); o pedido de bloqueios usa `in` com a lista permitida e nunca `not.in`; 201 colunas → 200 e `passouDoTetoColunas`; forma exata de cada coluna (`id`, `nome`, `pode`) e de cada item (sem `criado_por`); `criarSoNaPropria` verdadeiro com `agenda.criar` `proprios`, falso com `todos` e falso com a chave ausente; a resposta traz `fuso` igual ao `ctx.fuso` do contexto falso (dois fusos diferentes no teste), e a contagem de idas não muda (≤ 2); com `alcances` diferente de `alcance`, a gravação segue `alcance` (R4); hora fora do passo ou fora da janela → `entrada_invalida` (CA-15); hora com deslocamento ou `Z` (`2026-10-25T01:00+01:00`) → `entrada_invalida` sem ir ao banco; `2026-10-25T01:00` (dia de troca em `Europe/Lisbon`) aceito e gravado como `2026-10-25 01:00:00`, e lido de volta igual (E74); motivo nunca em erro (CA-09); ≤ 2 leituras no dia, ≤ 1 leitura + 1 gravação por ação (RNF-02) |

O `molde.test.ts` já percorre todo arquivo com `acao({`: as ações da Agenda entram nele sem mudar o teste. **Uma
linha muda:** o caso "chave fora do catálogo" usa `agenda.remover`, que a T6 torna chave de verdade; passa a usar
`agenda.exportar`, que não está em `MODULOS.agenda` (só as 4 ações base; `exportar` é sensível e não entra sem o dono,
ADR 0020 · D2). Os outros casos do teste não mudam.
**Comentário de exemplo do `acao.ts` (decisão técnica, opção A):** o caso "nome de ação não se repete entre arquivos"
lê todo `src/`, inclusive o comentário do molde em `src/server/portas/acao.ts:7`, que usa o nome real
`agenda.bloqueio.criar` e passaria a colidir com a ação de verdade. Só essa linha do comentário muda: `nome:
'modulo.recurso.criar'` e `permissao: 'modulo.criar'` (a chave tem de ser do módulo do nome, ADR 0020 · D1). Motivo:
uma linha, sem mudar código, e o teste continua protegendo os nomes. Alternativa descartada: excluir o `acao.ts` desse
caso (o teste deixaria de ver um arquivo de `src/`).

### 5.4 `src/data/agenda/` (Engenheiro de software; consultas conferidas pelo Engenheiro de dados)
| Arquivo | O que tem |
|---|---|
| `colunas.ts` | membros ativos que são coluna, com `nome_exibicao`, por `clienteDoBanco(ctx.banco)`; com `proprios`, filtra pelo `usuarioId`; o papel só para `ehColuna`, não sai do servidor |
| `bloqueios.ts` | bloqueios que cruzam `[inicioDoDia, fimDoDia)` das colunas pedidas, por sobreposição em hora de parede, com o piso `inicioDoDia`, `order by inicio, id` e `limit` (§4.3); **a conversão de ida e volta mora aqui**: envia `AAAA-MM-DDTHH:MM:00` e lê o texto que o PostgREST devolve com segundos (`"2026-10-25T01:00:00"`), cortado para `AAAA-MM-DDTHH:MM`; texto de volta com deslocamento, `Z` ou segundos diferentes de `00` → `erro_interno`; sem `Date` nem conversão de fuso; linha antiga + itens de uma coluna num pedido; criar (sem enviar `org_id` nem `criado_por`: vêm dos `default`), alterar, apagar por `id`. Nenhum filtro por `org_id` vindo de fora; **erro das gravações por `codigoDaGravacao`** (achado F1 do Auditor de risco, `a85c84f`): `42501` (a política recusou: a pessoa deixou de ser coluna ou a chave não deixa) → `sem_permissao`; `23503` (o vínculo com `membros` sumiu entre a conferência e a gravação) → `conflito`; os outros erros seguem `codigoDoPostgrest` (`23P01` → `conflito`, `23514` → `erro_interno`) |

Sem teste de unidade próprio; a prova é o pgTAP, `tests/integracao/agenda.test.ts` e o e2e.

### 5.5 `tests/integracao/agenda.test.ts` (banco local, `pnpm test:integracao`)
Pelas 6 portas reais: sem login e sem papel, nada (CA-03); `estudioDaTela` de outro estúdio → `estudio_trocado` (CA-04);
profissional recebe só a própria coluna, sem item de outra (CA-13); recepção grava em qualquer coluna, profissional só
na própria (CA-03); hora fora do passo recusada (CA-15); **"é coluna" igual nos dois lados** (ADR 0006 · D8): o mesmo
conjunto de membros (dona, recepção, profissional ativa e inativa) passa por `ehColuna` e pela gravação no banco, e o
resultado é igual; **ida e volta da hora de parede** (ADR 0006 · D3): `2026-10-25T01:00` gravado volta igual pela leitura
do dia; um bloqueio 23:45–24:00 aparece no dia em que começa e não no dia seguinte; texto com deslocamento ou `Z` é
recusado com `entrada_invalida`.

### 5.6 `src/app/` (Engenheiro de software; fontes: spec e `DESIGN.md`, nunca a ficha)
- **Rota** `src/app/routes/_app/agenda.tsx` (ADR 0006 · D5): **`ssr: false`**, então `beforeLoad` e `loader` desta rota
  rodam só no navegador (a camada `_app` segue com SSR). **A trava de sessão (sem sessão → Entrar; sem estúdio →
  Escolher empresa) fica no `beforeLoad` do `_app.tsx` e nunca vai para o `beforeLoad` de `/agenda`**, que com `ssr:
  false` não roda no servidor; quem decide de fato é a porta 1 em cada ação. `validateSearch` só `dia`; sem `dia`, o servidor usa hoje no
  fuso. `loaderDeps` só com `dia`. O `loader` lê as colunas escondidas de `equipe-guardada.ts` (por `orgId`) e chama
  `lerDia` com `estudioDaTela = context.sessao.orgId` (§2.7) e `{ dia, escondidas }`, e **devolve `{ dia, dados: Promise }` sem esperar
  a leitura** (sem `pendingComponent` nem `pendingMs`, que saíram em `e90804f`). **`useLeituraDoDia`** (`paginas/agenda/agenda.tsx`)
  dá `carregando`, `pronta` ou `erro` **na mesma árvore** da tela: relida no mesmo dia (depois de gravar, do Equipe ou
  do "Tentar de novo" com dados à vista), a leitura anterior fica à vista até a nova chegar; em outro dia, carregando.
  A tela é montada de novo com **`key` = dia pedido** (o do endereço), na hora do toque; a chegada da leitura não monta
  nada de novo. O layout lê a mesma situação para a visibilidade de "Bloquear horário" (D18). **`errorComponent`** fica só
  para erro fora da leitura (a moldura, o título e "Tentar de novo"). Motivo: R8 da revisão de código; uma árvore de
  carregando à parte saía quando a leitura chegava e montava de novo a moldura, e Sua conta (folha ou menu aberto) se
  perdia. Ao mudar o "Equipe", a tela guarda a
  escolha e chama `router.invalidate()`. Folha `agenda.css` pelo `head` com `?url`.
- **`/` abre a Agenda (RF-12):** `src/app/routes/_app/index.tsx` passa a redirecionar para `/agenda` (`redirect` do
  TanStack Router no `beforeLoad`); `src/app/paginas/inicio.tsx` e `inicio.test.tsx` saem (só a rota os usa);
  `e2e/inicio.spec.ts` passa a provar o redirecionamento. A linha "tela inicial até a Agenda existir" do `DESIGN.md`
  §8b é do Designer.
- **Estrutura** `src/app/routes/_app.tsx` e `src/app/navegacao.ts`: menu principal (1440) e barra de baixo (390) pelo
  mapa do `DESIGN.md` §7 e §8b, Agenda ligada e os outros "em desenvolvimento". O `_app.tsx` guarda o estado da folha
  "Adicionar" e a desenha (ADR 0006 · D18).
- **Botão do meio da barra, em todo o app (E60·2; `DESIGN.md` §5, §8b; ADR 0006 · D18):** em `src/app/ui/estrutura.tsx`
  o `Agendar` (círculo 52 com o nome "Agendar" escrito) **sai** e entra `BotaoAdicionar`: círculo 52 `--ink`, só o
  ícone `calendar-plus` branco, **sem nome escrito**, `aria-label="Adicionar"` (o texto vem do arquivo de idioma),
  `aria-haspopup="dialog"` e `aria-expanded`; área de toque ≥ 44 (WCAG 2.5.8). `BarraBaixo` troca a propriedade
  `agendar` por `adicionar` (`{ rotulo, aberto, onClick }`). Em `estrutura.css`, `.ds-agendar` e `.ds-agendar__nome`
  saem, e o círculo fica centrado na barra de 72. O token `--d-agendar` **não muda de nome** (nome técnico, ninguém o
  vê; renomear mexeria em `tokens.css`, `tokens.test.ts` e `vitrine.css` sem ganho). Na vitrine, o quadro "RC-5 ·
  Agendar" vira "RC-5 · Adicionar" e a barra de exemplo usa o `BotaoAdicionar`; `e2e/vitrine.spec.ts` acompanha
  (círculo 52, nenhum texto visível, nome acessível "Adicionar"). Comentário do `icone.tsx` ("Agendar") passa a
  "botão do meio".
- **Folha "Adicionar"** (`src/app/paginas/adicionar.tsx`, ADR 0006 · D18, E70·2·A): `Folha` com o título "Adicionar" e
  **opções fixas, as mesmas em toda tela**: **Novo agendamento · Bloquear horário** (`DESIGN.md` §5 e §6), numa
  constante única que também alimenta o "+ Adicionar ▾" da Agenda no computador. **O botão do meio cria na agenda em
  qualquer tela; nenhuma tela entrega opções à folha (sem contexto de opções por tela).** O `_app.tsx` guarda se a folha
  está aberta e um único pedido "abrir bloqueio" na memória (estado React, nunca na URL, RNF-04). "Novo agendamento":
  "em desenvolvimento" até o Agendamento (RF-08). "Bloquear horário": na `/agenda`, a Agenda lê o pedido, abre o painel
  e o limpa; em outra tela, o layout leva à `/agenda` e o painel abre lá. Visibilidade de "Bloquear horário" (RF-11):
  alguma coluna com `pode.criar` na última leitura do dia, lida pelo layout em `useMatch({ from: '/_app/agenda',
  shouldThrow: false })`. Na v1 só a Agenda vive dentro do `_app`.
- **Peças novas do `DESIGN.md` §7b em `src/app/ui/`** (ADR 0006 · D12), com `componentes.test.tsx`, `@import` em `app.css`
  e a vitrine:
  - `grade-agenda.tsx` e `.css`: grade com a faixa, coluna das horas 56/44 (§7b·1, ·2), com a **rolagem feita pela
    peça** (`rolagem?: RolagemDaGrade` = `{ chave, minutoInicial, inicioDaFaixa }`; mede o próprio cabeçalho por `ref`
    e rola por `rolagemAoAbrir` e `ajusteSemSalto`, funções puras exportadas da peça; §3.2) e o **estado desenhado pela
    peça** (`estado?: EstadoDaGrade` = `{ conteudo, inicioMin, duracaoMin }`: o vazio ou o sem resultado já pronto, posto
    na área das colunas, no trecho da faixa dado por `inicioMin` e `duracaoMin`, no meio da parte à vista); cabeçalho de coluna 44 com
    bolinha 24 e nome de exibição (·3); cartões do agendamento e do bloqueio em `--btn` canto 10 com os três conteúdos
    por duração (·4); altura mínima 44/40, no máximo 3 lado a lado e o cartão "+N" (·5); linha de aviso do teto com
    `circle-alert` (·8); linha do "agora" em `--id` (·12); horário vazio escolhido com 1 h em `--btn` e o anel do
    escolhido (·13; canto 10, E71·1·B). **A pílula da hora do agora nunca cobre o rótulo da hora cheia:** o rótulo
    fica na linha dele e a pílula logo abaixo (achado Bloqueia da T27, 2ª rodada; é desta peça, não da página).
  - `seletor-data.tsx` e `.css`: data como botão ▾ (celular) e em pílula com calendário (§7b·6). O texto sem o ano
    vem de `dataPorExtenso(..., { semAno: true })` (`campos.tsx`); sai o `semOAno`, que cortava o texto no último
    espaço.
  - `lista-horarios.tsx` e `.css`: lista de horários de 15 em 15 min, itens 44, o atual com fundo `--btn`, forte e
    `check` (§7b·14). Peça nova porque `CampoSelecao` é `<select>` nativo. **No mesmo arquivo, a peça `CampoHorario`**
    (o campo Início/Fim, N1 da T24): rótulo com a marca de obrigatório, botão em pílula com ▾ (`aria-haspopup="listbox"`,
    `aria-expanded`, nome = rótulo + valor por `aria-labelledby`) que abre a `ListaHorarios` flutuante; abrir põe o foco
    no horário atual; Esc e escolher fecham e devolvem o foco ao botão; tocar fora fecha; Tab fecha e segue a ordem.
    Propriedades: `rotulo`, `obrigatorio`, `opcoes`, `valor`, `onEscolher`. Reusa as classes `ds-campo*` de
    `campos.css` e `ds-menu__lista` de `camadas.css`; o estilo `.agenda-horario*` de `agenda.css` vira
    `.ds-campo-horario*` em `lista-horarios.css`. Prova: `componentes.test.tsx` (atributos, obrigatório, valor à vista) e
    `e2e/vitrine.spec.ts` (abre, Esc fecha com o foco de volta, tocar fora fecha, escolher fecha), com um quadro na
    vitrine ao lado da `ListaHorarios`. Fica em `lista-horarios.tsx`, e não em `campos.tsx`, porque o campo e a lista
    mudam juntos e `campos.tsx` não tem camada flutuante.
- **Ajustes em peça existente** (só o que o §7b pede): `campos.tsx`/`.css` (campo só leitura, fundo `--page`, sem
  contorno, com a frase de motivo, §7b·9; **datas por extenso**, abaixo); `botao.tsx`/`.css` (atalho de motivo em pílula de 36, toque 44, texto 13,
  §7b·15; botão de ícone esmaecido e tocável para a lupa "em desenvolvimento", §7b·16); `estrutura.tsx`/`.css`
  (`BotaoAdicionar`); `icone.tsx` (**`menu`, `list-ordered`, `calendar-range` e `check`** no mapa `nomeados`, os
  ícones da Agenda do `DESIGN.md` §5, mais o comentário do botão do meio). **`MenuAcoes` estendido** em `camadas.tsx`/`.css`
  com três variantes: **abrir por um gatilho de fora** (modo controlado: `aberto`, `onFechar` e a âncora do elemento que
  abriu, para a posição e para devolver o foco; sem essas propriedades, a peça segue como hoje), usado pelo menu do
  horário vazio da grade no computador, cuja cópia em `paginas/agenda/grade.tsx` sai; e as duas já decididas: gatilho **preto** (a ação principal "+ Adicionar ▾", `DESIGN.md` §5 nível 1) e item com a nota
  **"em desenvolvimento"** ("Novo agendamento", RF-08; `DESIGN.md` §8); serve a "+ Adicionar ▾", Opções e ao menu do
  horário vazio no computador; a cópia `MenuComNota` de `paginas/agenda/adicionar.tsx` sai. **No item "em
  desenvolvimento", a nota fica embaixo do nome**, na linha de baixo, alinhada ao nome (nunca ao lado, que quebra em
  duas colunas apertadas no menu do horário vazio e no "+ Adicionar ▾"; ressalva da T27, 2ª rodada), em todo menu
  que usa a peça; muda o item em `camadas.tsx` e `.ds-menu__nota` em `camadas.css`.
  **`Painel` e `Folha` com ações no cabeçalho** (N2 da T24): `FolhaPainelProps` ganha `acoes?: ReactNode`, que a
  `Camada` desenha dentro de `.ds-camada__cabecalho`, depois do título e **antes do ✕** (ordem do §7b·17: ⋮ e depois
  ✕), num `.ds-camada__acoes` de `camadas.css`; sem `acoes`, nada muda; a `Janelinha` não recebe. A tela passa o ⋮
  (`MenuAcoes` com Excluir) por `acoes`; saem de `bloqueio-painel.tsx` o `querySelector('.ds-camada__cabecalho')`, o
  `insertBefore`, o `createPortal` e o `useLayoutEffect` que montavam o lugar, e de `agenda.css` a
  `.agenda-bloqueio__opcoes`. Motivo: a tela mexia na estrutura interna de uma peça do design system, que pode mudar
  sem aviso (ADR 0004; dívida D24 do ADR 0018). Prova: `componentes.test.tsx` (as ações saem antes do ✕ no cabeçalho;
  sem `acoes`, o cabeçalho igual ao de hoje).
  **`Erro` com `frase` opcional** (ressalva d da T27 e R3 da T24): `ErroProps.frase?: string`; sem frase, o `<p
  class="ds-estado__frase">` não é desenhado; com frase, igual a hoje. A Agenda passa só o título ("Não foi possível
  carregar a agenda") e "Tentar de novo", sem `frase=""`, e sai de `agenda.css` a regra `.agenda__erro
  .ds-estado__frase:empty`. Motivo: o `DESIGN.md` §8 pede no erro "o que houve e 'Tentar de novo'", e o título já diz o
  que houve; parágrafo vazio no HTML é ruído para o leitor de tela e a regra na página esconderia por fora uma parte da
  peça (ADR 0004). A decisão de mostrar só o título é do Revisor de design, pelo `DESIGN.md`. Prova:
  `componentes.test.tsx` (sem frase, nenhum `ds-estado__frase`).
  **Datas por extenso, um lugar só** (R4 da T24 e ressalva a da T27): em `campos.tsx`, ao lado de `dataPorExtenso`
  (curta: "Sáb, 28 nov 2026"), entra **`dataLonga`** (longa: "Sábado, 28 de novembro de 2026"), trazida de
  `paginas/agenda/agenda.tsx`; as duas recebem `(iso, idioma, opcoes?: { semAno?: boolean })`, contam em UTC pelo
  `Intl.DateTimeFormat` e **devolvem a primeira letra em maiúscula** (`toLocaleUpperCase(idioma)`): é o começo do
  rótulo de um controle. Assim o botão ▾ e a pílula da barra (`SeletorData`, `semAno`), o campo Data do bloqueio
  (`CampoData`) e o subtítulo do computador (`dataLonga(..., { semAno: true })`) começam com maiúscula ("Sáb, 28 nov")
  sem regra na página. Sem `semAno`, o ano fica, como hoje. A página não formata data com `Intl` (ADR 0006 · D12: a
  página só compõe). Prova: `componentes.test.tsx` (pt, es-ES e en, com e sem ano; texto inválido → vazio); os
  `expect` de hoje com "sex, 4 dez 2026" passam a "Sex, 4 dez 2026".
  **Reuso sem mudança:** `Folha` (folha "Adicionar", Filtros, menu do horário
  vazio no celular, ☰ com Modo de ver e Lista de espera, §7b·11), `LinhaQueAbre`
  com `valor` ("6 de 7", §7b·10), `Janelinha`, `Aviso`, `Caixinha` (Equipe, §7b·7), `Carregando`, `EstadoVazio`,
  `SemResultado`.
- **Ícone do botão Equipe (E60·4; E70·3·A responde a E63):** em `src/app/paginas/agenda/barra.tsx` (e no estado "sem
  profissional"), o ícone vem de uma constante única `ICONE_EQUIPE = 'users'`. `user-group` não entra.
- **Tela** em `src/app/paginas/agenda/`:

| Arquivo | O que tem |
|---|---|
| `agenda.tsx` | composição: barra do topo com **+ Adicionar ▾** (1440) ou cabeçalho e barra de baixo com o botão do meio (390; **sem "+ Adicionar" no topo do celular na Agenda**, RF-25, E72·2·A), barra da grade, grade, estados; lê e limpa o pedido "abrir bloqueio" do layout (não entrega opções à folha); estado "sem profissional" com "Ver equipe" em botão claro `--btn` (`Botao variante="claro"`, `DESIGN.md` §8); "Limpar filtros" e "Tentar de novo" já são claros em `SemResultado` e `Erro`; "Bloquear horário" do vazio segue com contorno (`EstadoVazio`); erro só com o título e "Tentar de novo" (`Erro` sem `frase`); subtítulo do computador por `dataLonga(..., { semAno: true })` de `campos.tsx` (nenhuma formatação de data com `Intl` na página) |
| `barra.tsx` | Hoje, setas, data, Dia ▾ (só Dia; os outros "em desenvolvimento", CA-16), **Equipe N de M com `ICONE_EQUIPE` e o nome, só quando a pessoa vê mais de uma coluna** (E70·4·A, pergunta da ficha T7, spec §12; `DESIGN.md` §6), Filtros ▾ com contador, Lista de espera e Opções (Exportar e Imprimir "em desenvolvimento"); no celular, a lupa esmaecida tocável "em desenvolvimento" |
| `adicionar.tsx` | **+ Adicionar ▾** do computador pelo `MenuAcoes` com gatilho preto e o item "em desenvolvimento" (`aria-haspopup="menu"`; sem cópia local da peça), com a mesma constante de opções da folha "Adicionar" (`src/app/paginas/adicionar.tsx`): "Novo agendamento" ("em desenvolvimento" até o Agendamento) e "Bloquear horário" (escondido sem coluna com `pode.criar`). Nenhum botão com o nome "Novo" (E60·5) |
| `grade.tsx` | grade pela peça `grade-agenda` na **faixa 08:00–20:00 que se alarga** (`faixaVisivel`) e com a `rolagemInicial` (§3.2); linha do "agora" em `--id` na coluna de hoje (RF-14, D17); horário vazio com menu por toque, Enter e Espaço (RF-13), "HH:MM · nome" no topo, escondido onde a coluna não tem `pode.criar`; ⋮ escondido pelo `pode.editar`/`pode.remover` da coluna; teclas a mais (↑/↓, Esc) só quando estiverem na spec (§3.1); o menu do horário vazio no computador é o `MenuAcoes` aberto de fora (sem cópia local); `quartoLivre`/`proximoLivre`/`primeiroLivre` vêm de `src/domain/agenda/grade.ts` |
| `bloqueio-painel.tsx` | criar e alterar: `Painel` (1440) ou `Folha` (390); início e fim pela peça **`CampoHorario`** de `lista-horarios.tsx` com as opções de `horariosDoDia`, sem campo de digitar e sem cópia local do campo; nasce com 1 h e o fim acompanha (`fimSugerido`); atalhos Almoço · Folga · Reunião · Curso · Pessoal preenchem o motivo; com `proprios`, profissional só a própria pessoa (campo só leitura); Excluir no ⋮, passado ao `Painel`/`Folha` por `acoes` (nenhum `querySelector`, `insertBefore` nem `createPortal` no cabeçalho da camada), com `Janelinha` e `Aviso` com "Desfazer"; o campo Profissional segue `criarSoNaPropria` da resposta (verdadeiro: preso à coluna com `pode.criar`; falso: vazio e obrigatório, também numa empresa com uma coluna só), nunca a quantidade de colunas (RF-23) |
| `filtros.tsx` | `Painel`/`Folha`: status e bloqueio, contador de filtros ligados, "Limpar filtros" (RF-06) |
| `equipe.tsx`, `equipe-guardada.ts` | escolha de colunas (**M = colunas que a pessoa pode ver**, R5) com `Caixinha`; `equipe-guardada.ts` lê e grava no armazenamento local só os identificadores escondidos, por estúdio (o servidor ignora a lista com M ≤ 1, R6), e é lido pelo `loader` (D3, D5); mudou a escolha → guarda e `router.invalidate()` |
| `agenda.css` | só `var(--...)` e só a disposição da tela; nenhuma regra que mude por dentro uma peça do design system (saem `.agenda-horario*`, `.agenda-bloqueio__opcoes` e `.agenda__erro .ds-estado__frase:empty`) |
| `agenda.test.tsx` | `renderToString`: uma só ação preta ("+ Adicionar ▾" ou o botão do meio); nenhum botão com o nome "Novo" sozinho nem "Agendar"; "Equipe" ausente com uma coluna só; status com nome acessível; nenhum campo de digitar hora; nenhum texto fixo fora do arquivo de idioma; nome de exibição no topo da coluna, nunca o e-mail; Profissional vazio e obrigatório com `criarSoNaPropria` falso e uma coluna só, e preso à própria com `criarSoNaPropria` verdadeiro |

- **Idiomas (RNF-05):** bloco `agenda` em `src/app/i18n/{pt,es,en}.ts` (textos, atalhos de motivo, frases dos códigos
  de erro, "empresa"/"business"); os nomes da barra e da folha "Adicionar", que valem em todo o app (Adicionar, Novo
  agendamento, Bloquear horário, os itens da barra), entram num bloco `navegacao` novo nos três arquivos (o `comum` não
  muda); `textos.ts` e `formatar.ts` intactos; em `i18n.test.ts` muda **só a linha da lista de blocos** (`expect(Object.keys(TEXTOS.pt)).toEqual([...])`, que passa a incluir `agenda` e `navegacao`).
- **Agendamento ainda não construído (RF-08):** "Novo agendamento" (no "+ Adicionar ▾", na folha "Adicionar" e no menu
  do horário vazio) e o toque no cartão ficam "em desenvolvimento"; a grade mostra só bloqueios.

## 6. Desfazer, tetos e estados (ADR 0006)
- **Desfazer a exclusão (D4):** "Desfazer" chama `agenda.bloqueio.criar` com os dados guardados na memória da tela;
  sai outro `id`, o registro fica com duas linhas sem ligação, e a recriação passa por todas as travas (pode dar
  `conflito`).
- **Teto de itens (D3):** 500 por dia, das colunas à vista, lidos com `order by inicio, id` e `limit 501`; passou, a
  tela avisa (RN-08) e "Escolha menos pessoas em Equipe" reduz de fato a leitura.
- **Teto de idas ao banco no trabalho (D3):** leitura do dia ≤ 2 (colunas, bloqueios); gravação 1 leitura + 1 gravação;
  contadas no teste pelo `fetch` falso (§5.3).
- **Erro:** só o título e "Tentar de novo" (`Erro` sem `frase`, §5.6); "Tentar de novo" refaz o `loader`. **Carregando:** `Carregando` de `src/app/ui/estados.tsx` (0,3 s).

## 7. Testes de tela (Playwright, projetos `celular` 390 e `computador` 1440)
Dados fictícios no banco **local**. Contas (dona, recepção, duas profissionais, estúdios A e B, com nome de exibição
fictício) no `e2e/preparo-global.ts`; os bloqueios são criados pelos testes, pela tela ou pela ação (ADR 0006 · D13).

| Arquivo | Prova |
|---|---|
| `e2e/agenda.spec.ts` | CA-05: `/` abre a Agenda em hoje; troca de dia e Hoje; Equipe N de M com o ícone `users`, **M = colunas que a pessoa pode ver** (recepção vê M = todas as colunas; R5), e sem o botão para a profissional **e para a dona que é a única coluna da empresa** (L2); a profissional que escondeu a própria coluna num aparelho em que antes viu mais colunas continua vendo a dela (R6); esconder uma pessoa no Equipe tira a coluna e a escolha volta igual depois de recarregar a página (D5); filtros e "Limpar filtros"; "+ Adicionar ▾" (1440) e a folha "Adicionar" do botão do meio (390) com as duas opções, e nenhum botão "Novo" nem "Agendar"; botão do meio sem texto visível e com o nome acessível "Adicionar"; grade de 08:00 a 20:00 e alargada por item e pela hora atual (relógio do navegador fixado com `page.clock.setFixedTime`, lido nos tipos do Playwright 1.65.1 instalado); **alargar pelo "agora" depois de montar não faz a rolagem saltar** (D17); linha do agora com a cor de `--id`; menu do horário vazio por toque e por teclado; criar (só seletor, 1 h, atalho), alterar, conflito recusado, excluir com "Desfazer"; nome de exibição nas colunas; `estudio_trocado` recarrega a tela uma vez, sem laço (§2.7). CA-13: como profissional, só a própria coluna. CA-15: nenhum campo de digitar hora. CA-16: outros formatos do "Dia ▾" e lupa "em desenvolvimento". CA-09: a URL só tem `dia` |
| `e2e/agenda-e72.spec.ts` | **CA-17** (E72·1·A, E72·2·A, E71·3·A, E71·4·B, E74): horário vazio por teclado (RF-13); "Bloquear horário" sem hora tocada (RF-23); Fim depois do Início (RF-15); controles esmaecidos sem profissional (RF-24); Agenda do celular sem "+ Adicionar" no topo (RF-25); "Sem nome" com `user` na bolinha nos 5 lugares, nenhum e-mail (RF-21); no dia de troca de horário (`page.clock.setFixedTime` em 25/10/2026, empresa em `Europe/Lisbon`), a lista tem 96 horários, 01:00 uma vez só, a grade tem 24 h, e o bloqueio salvo às 01:00 aparece às 01:00 depois de recarregar (E74); RF-23: a dona numa empresa só com ela vê o Profissional vazio e obrigatório (Salvar recusado vazio), e a profissional o vê preso a ela |
| `e2e/agenda-estados.spec.ts` | CA-06: carregando, vazio **com o nome do item do menu** (E70·1·A, CA-05): na v1, "Bloquear horário", o mesmo texto do item do "+ Adicionar ▾"; "Novo agendamento" no vazio só quando o Agendamento existir (prova na spec dele), sem resultado, sem profissional, erro |
| `e2e/agenda-acessibilidade.spec.ts` | CA-08: `AxeBuilder` com `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, com painel, folha, menus e janelinha abertos; grade e menu do horário vazio por teclado |

## 8. Papéis
| Etapa | Papel |
|---|---|
| Branch e PR de rascunho (T1) | Engenheiro de DevOps |
| Ficha visual e peças novas do `DESIGN.md` (T2; v4 e ficha T7 feitas; T7 revisada e E70 respondida; v4 inteira revista; "sim à ficha" e E71 respondidos em 28/11) | Designer de produto; confere o Revisor de design; aprova o dono |
| Decisão por tabela, migrations, pgTAP (T3 a T5) | Engenheiro de dados |
| Matriz, domínio, servidor, dados, telas, idiomas, e2e (T6 a T22) | Engenheiro de software |
| Revisar código | Revisor de código |
| Revisar o contrato tocado (§2.6, §2.7) | Revisor de código, Engenheiro de segurança e Auditor de risco, ninguém que construiu o Entrar |
| Revisar banco e o ADR 0007 item por item (E16·1) | Engenheiro de dados (outra instância) e Auditor de risco |
| Revisar acesso e privacidade (chaves, alcance, só a própria coluna, nome de exibição, CA-09, CA-13) | Engenheiro de segurança e Auditor de risco |
| Revisar a tela | Revisor de design |
| Veredito CA-01 a CA-17 | Analista de qualidade (QA) |
| Conferir o pedido · registros · pedido de merge | Analista de requisitos · Documentador · Gerente de projeto |

## 9. Branch (Engenheiro de DevOps)
`feat/agenda` sai da `previas` (PR #7 dentro). PR de rascunho com base na `previas`; nada é juntado sem o dono (E22·B).
Conflito esperado só em `src/app/routeTree.gen.ts` (regenera-se).

## 10. Arquivos (lista FECHADA)
Fora desta lista nada muda (`AGENTS.md` §6). Arquivo que uma ferramenta crie fora daqui: parar e relatar. "(se ...)" =
só com a condição cumprida, registrada no PR.

**Banco (Engenheiro de dados):** `supabase/migrations/<ts>_agenda_nome_exibicao.sql` · `<ts>_agenda_permissoes.sql` ·
`<ts>_agenda_bloqueios.sql` · `supabase/tests/database/110_matriz_permissoes_test.sql` (só a linha entre os marcadores e
o `plan(...)`) · `120_agenda_bloqueios_isolamento_test.sql` · `130_agenda_bloqueios_regras_test.sql` ·
`140_agenda_bloqueios_permissoes_test.sql` · `150_registro_bloqueios_test.sql` · `160_agenda_nome_exibicao_test.sql` ·
`010_base_estrutura_test.sql` (se privilégio por tabela ou a coluna nova pedir) ·
`docs/adr/0007-agenda-tabelas-do-antigo.md`.

**Acesso:** `src/domain/acesso/chaves.ts` (só `MODULOS.agenda`) · `src/domain/acesso/matriz.ts` (só as 8 linhas) ·
`src/domain/acesso/matriz.test.ts`.

**Contrato (§2.6 e §2.7):** `src/server/portas/tipos.ts` e `executar.ts` (só `alcances`) · `executar.test.ts` ·
`src/server/sessao/acoes.ts` (só `orgId`) · `acoes.test.ts` · `tests/integracao/entrar.test.ts` (só a forma de
`sessao.ler`) · `src/server/portas/molde.test.ts` (só a chave do caso "chave fora do catálogo": `agenda.remover` →
`agenda.exportar`) · `src/server/portas/acao.ts` (só a linha 7 do comentário de exemplo: `modulo.recurso.criar` e
`modulo.criar`; §5.3).

**Domínio:** `src/domain/agenda/{tipos,dia,horarios,bloqueio,grade,acesso}.ts` e
`{dia,horarios,bloqueio,grade,acesso,sem-data-local}.test.ts`; apagar `src/domain/exemplo.ts` e `exemplo.test.ts`.

**Servidor:** `src/server/agenda/{esquemas,ler-dia,bloqueios}.ts` e `{ler-dia,bloqueios}.test.ts`.

**Dados:** `src/data/agenda/{colunas,bloqueios}.ts`.

**Integração:** `tests/integracao/agenda.test.ts` · `tests/integracao/preparo.ts` (só o nome de exibição fictício nas
contas, se o teste pedir).

**Telas:** `src/app/routes/_app/agenda.tsx` · `src/app/routes/_app/index.tsx` (redirecionar, RF-12) ·
`src/app/routes/_app.tsx` · `src/app/routes/__root.tsx` (só o `SEM_SESSAO`) · `src/app/routeTree.gen.ts` (gerado) ·
`src/app/navegacao.ts` · `src/app/paginas/adicionar.tsx` (folha "Adicionar" e o contexto, D18) ·
`src/app/paginas/agenda/{agenda,barra,adicionar,grade,bloqueio-painel,filtros,equipe}.tsx` ·
`src/app/paginas/agenda/equipe-guardada.ts` · `agenda.css` · `agenda.test.tsx` · `src/app/i18n/{pt,es,en}.ts` (só os
blocos `agenda` e `navegacao`) · `src/app/i18n/i18n.test.ts` (só a linha da lista de blocos) · `src/app/paginas/inicio.tsx` e `inicio.test.tsx` (apagar; hoje só `_app/index.tsx` os usa) ·
`e2e/inicio.spec.ts`.

**Design system (só peças do `DESIGN.md` §5, §7b e §8b; ADR 0006 · D12):** `src/app/ui/grade-agenda.tsx` e `.css`
(inclusive a pílula do agora que não cobre a hora cheia) · `src/app/ui/seletor-data.tsx` e `.css` (inclusive o texto
sem o ano por `dataPorExtenso`) · `src/app/ui/lista-horarios.tsx` e `.css` (§7b·14, **com a peça `CampoHorario`**) ·
`src/app/ui/componentes.test.tsx` · `src/app/estilos/app.css` (só os `@import`) · **botão do meio em todo o app (E60·2,
E70·2·A, D18):** `src/app/ui/estrutura.tsx` e `estrutura.css` (`Agendar` sai, `BotaoAdicionar` entra, `BarraBaixo` com
`adicionar`) · `src/app/ui/icone.tsx` (**os ícones da Agenda do `DESIGN.md` §5: `menu`, `list-ordered`,
`calendar-range` e `check`**, e o comentário do botão do meio) · `src/app/paginas/vitrine.tsx` (quadro RC-5, barra de
exemplo e as peças novas) · `vitrine-dados.ts` · `vitrine.css` (se a vitrine pedir) · `e2e/vitrine.spec.ts` (linhas do
RC-5, das peças novas e do `CampoHorario`) · `src/app/ui/campos.tsx` e `campos.css` (só o campo só leitura, §7b·9, e as
datas por extenso: `dataPorExtenso` e `dataLonga` com `semAno` e maiúscula no começo) · `src/app/ui/botao.tsx`
e `botao.css` (só o atalho de motivo de 36, §7b·15, e o botão de ícone esmaecido da lupa, §7b·16) · `src/app/ui/camadas.tsx` e `camadas.css` (só as três
variantes do `MenuAcoes`: gatilho preto, item "em desenvolvimento" com a nota embaixo do nome e abrir por gatilho de
fora; e a propriedade `acoes` de `Painel` e `Folha`, desenhada antes do ✕; D12) · `src/app/ui/estados.tsx` (só a
`frase` opcional do `Erro`) · (se o §7b pedir) `estados.css` · `src/app/estilos/tokens.css` e
`src/app/ui/tokens.test.ts` (só os **9 nomes** abaixo, que dão nome às medidas do `DESIGN.md` §7b e ao canto do §4;
nenhum valor novo; `--id` e `--d-agendar` já existem e não mudam) ·
`src/app/paginas/sua-conta.tsx` e `sua-conta.css` (se o `DESIGN.md` mudar o lugar de Sua conta).

**Os 9 nomes de medida da Agenda** (R2 da revisão de código, conferida pelo Revisor de design; cada valor já está no
`DESIGN.md`, o nome só evita medida solta, que o `tokens.test.ts` proíbe fora do `tokens.css`, RT-9):

| Nome | Valor | Regra do `DESIGN.md` |
|---|---|---|
| `--w-horas` | 44 (celular), 56 (computador, no `@media`) | §7b·1: coluna das horas 56 (computador) e 44 (celular) |
| `--h-hora` | 64 | §7b·1: 64 px por hora |
| `--w-coluna-agenda` | 160 | §7b·6: duas colunas de 160 à vista no celular |
| `--h-cab-coluna` | 44 | §7b·3: cabeçalho da coluna 44 |
| `--d-bolinha-coluna` | 24 | §7b·3: bolinha 24 |
| `--w-linha-agora` | 2 | §7b·12: linha do agora de 2 px `--id` |
| `--h-atalho` | 36 | §7b·15: atalhos de motivo em pílula de 36 (toque 44) |
| `--h-item-horario` | 44 | §7b·14: lista de horários, itens 44 |
| `--r-cartao` | 10 | §4 (Formas): cartão da Agenda 10 (E70·1·A) e horário vazio escolhido 10 (E71·1·B); §7b·4 e ·13 |

**Como o `tokens.test.ts` os aceita:** os oito de medida estão no mapa `esperadoRaiz` (comentário "DESIGN.md §7b
(Agenda)"), e `--r-cartao` no mesmo mapa (comentário "DESIGN.md §4"), cada um com o valor exato, conferido pelo caso
"RT-2 a RT-8"; `--w-horas: 56px` também está em `esperadoComputador` (caso "computador", lido do bloco `@media
(min-width: 840px)`). Por estarem nesses mapas, passam no caso "nenhum token não previsto" sem entrar em
`aceitosForaDoPlano`. No `tokens.css`, os oito ficam no bloco `RT-7b · Agenda (DESIGN.md §7b)` e `--r-cartao` entre os
raios. Diferente das cores (lidas do `DESIGN.md` §3, ADR 0004 · D7), as medidas são uma lista escrita no teste: se o
`DESIGN.md` mudar uma delas, o teste não acusa sozinho (§12).

**Testes de tela:** `e2e/preparo-global.ts` (só as contas da Agenda e o nome de exibição) · `e2e/agenda.spec.ts` ·
`e2e/agenda-estados.spec.ts` · `e2e/agenda-acessibilidade.spec.ts` · `e2e/agenda-e72.spec.ts` (CA-17) ·
`e2e/escolher-estudio.spec.ts` (só o endereço esperado depois de escolher a empresa: `/` passa a `/agenda`, RF-12) ·
`e2e/entrar.spec.ts` (**só a função `abrirSuaConta`**: antes de tocar em "Sua conta", espera o carregando da Agenda
acabar, por um sinal da própria tela, como o anúncio "Carregando a agenda" que some ou a grade à vista; R8 da revisão
de código; os casos e as asserções do teste não mudam). `e2e/preparo-global.ts` **não** abre para isso: `esperarPagina`
(`networkidle`) serve a todas as suítes, e trocá-lo é decisão de infraestrutura de teste fora desta spec (§12).

**Ficha visual (Designer de produto; não é fonte para construir):** `specs/20261128-020000-agenda/ficha-visual.md` e
`ficha/*.png`.

**Texto:** `DESIGN.md`, só as linhas que o dono aprovar na ficha (Designer de produto) · `docs/STATUS.md`,
`docs/BACKLOG.md`, `CHANGELOG.md`, `docs/decisoes/` (Documentador).

**Processo:** `specs/20261128-020000-agenda/{spec.md,plan.md,tasks.md}` · `specs/20261128-020000-agenda/revisao-*.md`
(relatórios de revisão, gravados pelo Documentador; `docs/guias/pastas.md`) ·
`docs/produto/avaliacao-crm-agenda/agenda-ideias.md` ·
`docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` · `docs/adr/0021-agenda-profissional-so-a-propria-coluna.md`.

**Saiu desta lista (28/11):** tudo de "Ocupado" (peça, ícone, leitura e função de "ocupados") e tudo de RF-16 a RF-20
(`lista.ts`, `agenda.mes.ler`, resumo da coluna, horário de funcionamento, busca da lupa). Na revisão E59·A/E60 (spec §14): `novo.tsx`
(virou `agenda/adicionar.tsx`) e a grade de 24 h.

**Intactos:** `src/server/portas/{catalogo,erros}.ts`, `src/server/portas/acao.ts` (menos a linha 7 do comentário,
acima), `src/server/http/**`,
`src/data/{cliente,erros,sessao,ambiente}.ts`, `src/app/i18n/{textos,formatar}.ts`,
`src/app/estilos/base.css`, as migrations e os testes do banco já existentes (menos `110_` e `010_` como acima),
`supabase/moldes/**`, `supabase/matriz/**`, `supabase/config.jsonc`, `supabase/seed.sql`, `scripts/**`,
`src/*/AGENTS.md`, `src/*/CLAUDE.md`, `package.json`, `pnpm-lock.yaml`, `eslint.config.mjs`, `playwright.config.ts`,
`.github/**`, `ARCHITECTURE.md`, `AGENTS.md`, `docs/adr/0020-permissao-por-chave-modulo-acao.md` (a linha substituída
fica como está; vale o ADR 0021).

## 11. Critério → prova
| CA | Prova | Quem confere |
|---|---|---|
| CA-01 | `src/domain/agenda/*.test.ts` verdes | QA |
| CA-02 | pgTAP 120, 130 e 160 | Engenheiro de dados revisor; QA |
| CA-03 | pgTAP 120 e 140; `matriz.test.ts`, `supabase/matriz/matriz.test.ts` e `110_`; testes do servidor e `tests/integracao/agenda.test.ts` | QA; Engenheiro de segurança |
| CA-04 | `tests/integracao/agenda.test.ts` e testes do servidor | Revisor de código |
| CA-05, CA-06 | `e2e/agenda.spec.ts`, `e2e/agenda-estados.spec.ts` e `e2e/inicio.spec.ts` nos 2 projetos | QA |
| CA-07 | checklist `DESIGN.md` §10 nas capturas 390 e 1440 | Revisor de design |
| CA-08 | `e2e/agenda-acessibilidade.spec.ts` nos 2 projetos | QA |
| CA-09 | testes do servidor, pgTAP 150 e e2e (URL, registro, erro) e revisão | Engenheiro de segurança |
| CA-10 | ADR 0007 com cada tabela da spec §7 e a coluna nova; migrations só das reescritas | Auditor de risco |
| CA-11 | histórico da CI; nenhum `supabase link`, `db push`, `--remote` ou `--linked` | Auditor de risco |
| CA-12 | relatórios sem "Bloqueia"; veredito do QA; conferência do dono na prévia | Gerente de projeto |
| CA-13 | `ler-dia.test.ts`, pgTAP 140, `tests/integracao/agenda.test.ts`, `e2e/agenda.spec.ts` | Engenheiro de segurança; QA |
| CA-14 | pgTAP 130 e 140 (cada regra ao criar e ao alterar) | Engenheiro de dados revisor |
| CA-15 | `horarios.test.ts`, `bloqueio.test.ts`, `bloqueios.test.ts`, `tests/integracao/agenda.test.ts`; `agenda.test.tsx` (sem campo de digitar hora) | QA; Revisor de código |
| CA-16 | `git diff` × spec (nenhum arquivo de RF-16 a RF-20) e `e2e/agenda.spec.ts` | Revisor de código; QA |
| CA-17 | `e2e/agenda-e72.spec.ts` nos 2 projetos (RF-13, RF-15, RF-21, RF-23 a RF-25; E72·1·A, E72·2·A, E71·3·A, E71·4·B, E74); `horarios.test.ts` e `bloqueios.test.ts` no dia de troca de horário | QA; Revisor de design |
| Escopo | `git diff --name-only origin/previas...HEAD` comparado com o §10 | Revisor de código |

## 12. Riscos e não verificado
- **Não verificado:** `btree_gist` no banco local (sem ela, a exclusão do §4.3 vira gatilho; Engenheiro de dados na
  T3); desempenho de `app.pode(...)` em cada política (ADR 0020, risco aberto); o plano de consulta da leitura
  do dia (`explain`, T14); o `Intl` do Node e do Chromium em `agoraNoFuso` e `hojeNoFuso` nos dias de troca (o teste do CA-01
  prova); `Temporal` no Cloudflare Workers (por isso não se usa); que `date_trunc('day', timestamp)`, `extract(epoch
  from timestamp)` e `tsrange` sejam aceitos em `check` e `exclude` no Postgres da imagem local (o Engenheiro de dados
  confere na T3 e o pgTAP prova).
- **Hora de parede (E74), consequência da regra do dono:** no dia em que o relógio volta 1 h, dois momentos reais têm a mesma
  hora na agenda; no dia em que adianta, a agenda mostra uma hora que o relógio pulou. A agenda não converte para UTC;
  a spec que precisar de instante real (lembretes, integrações) decide a conversão no ADR dela.
- **Botão do meio em todo o app (D18):** muda uma peça já juntada (`Agendar`, item 4); nenhuma tela juntada a usa
  (`_app.tsx` ainda não desenha a barra), só a vitrine e o `e2e/vitrine.spec.ts`. Não verificado: se quem usa entende o
  botão sem nome escrito.
- **Rota `/agenda` sem SSR (D5):** a grade só aparece depois do `loader` no navegador. Não verificado: o que o servidor
  desenha para a rota antes disso (nada da área da Agenda até o `loader` rodar no navegador). **Branco da primeira
  pintura:** medido fora do e2e, num build de produção (`pnpm build`, servido com `srvx serve --prod`), com
  Playwright num teste à parte, rede "Slow 4G" do DevTools (150 ms de latência, 1,6 Mbit/s para baixo, 750 kbit/s para
  cima) e CPU 4 vezes mais lenta, em 7 rodadas: **branco de 0,32 a 0,54 s**, abaixo do limite de 1 s, então a área
  **não** mostra o carregando já na primeira pintura. O e2e não mede: roda em modo de desenvolvimento, onde o número
  passa de 5 s e não diz nada sobre produção. O número fica gravado em `specs/20261128-020000-agenda/revisao-design.md`,
  que o Documentador grava na T30.
  **Ressalva 1 do design:** nesse vão aparece o fundo `--page` vazio; faltam a superfície da grade, a barra do topo do
  1440 (título, busca e "+ Adicionar ▾") e o cabeçalho do 390 (☰, título e data); ficam à vista só o menu lateral
  (1440) e a barra de baixo (390). **Ressalva 2 do design:** se o tempo subir, a saída é o servidor desenhar a moldura
  com as linhas cinza, sem voltar a ter duas árvores (R8). **Proposta para o futuro** (Arquiteto): uma medida automática
  que falhe acima de 1 s, que exige um e2e de produção, que não existe; o Documentador a leva à seção sem ordem de
  `docs/BACKLOG.md`. O caminho de `useMatch` com
  a árvore gerada (D18) não foi rodado.
- O §2.6 e o §2.7 tocam arquivos do Entrar já juntados: se os revisores de D10/D11 recusarem, RF-11 e o envelope ficam
  sem caminho e o plano volta à 5b.
- `membros_ler` deixa todo membro ler o nome de exibição das colegas direto no banco; hoje a API direta está barrada
  pela chave do servidor (ADR 0018 · D16) e o servidor não manda as outras colunas com `proprios`. Se o item 6a ou a
  Equipe abrirem acesso direto, rever.
- **Revisões da construção de 29/11 (§5.6):** o `DESIGN.md` §8 diz que, na função que não existe, "o texto ao lado diz
  'em desenvolvimento'", e o `camadas.css` de hoje lê "ao lado" como na mesma linha; a nota embaixo do nome vem da
  ficha aprovada ("sim à ficha") e da ressalva do Revisor de design. Se o Designer de produto não gravar no §8 que, no
  menu, a nota fica na linha de baixo, a construção segue uma ressalva e não o `DESIGN.md`. O mesmo vale para a data
  que começa com maiúscula nos controles: não achei a regra escrita no `DESIGN.md`. Não verificado: como o `Intl` do
  Node e do Chromium escreve `weekday: 'short'` em es-ES e en (ponto final, maiúscula), que os testes da peça provam.
- **`esperarPagina` com `networkidle`** (`e2e/preparo-global.ts`): a documentação do Playwright desaconselha
  `waitForLoadState('networkidle')` para teste ("DISCOURAGED"; espera por um sinal na tela, como `expect(...).toBeVisible()`).
  Não muda nesta spec: o ajuste vale para todas as suítes, não só a Agenda. **Proposta para o futuro** (Arquiteto, R8):
  trocar `esperarPagina` por esperas de sinal na tela numa tarefa própria; o Documentador a leva à seção sem ordem de
  `docs/BACKLOG.md`.
- **Medidas do §7b no `tokens.test.ts`:** o teste compara os 9 nomes com valores escritos nele, não lidos do
  `DESIGN.md` (só as cores do §3 são lidas, ADR 0004 · D7). Mudança de medida no `DESIGN.md` precisa da mesma linha
  no teste; quem revisa a tela confere.
- Numeração: ADR 0007 e os pgTAP `120_` a `160_` podem colidir com specs do núcleo em branches paralelas; o
  Documentador confere no PR.

## 13. Item 5·0 · vazio sem "Bloquear horário" (fatia pequena; `docs/BACKLOG.md` item 5·0)
Escrito por: Arquiteto de software · Norma: modelo C4 e ADR · 29/11/2026. Fonte: observação da E81 (o dia vazio não
sugere "Bloquear horário"; o foco é o novo agendamento), E81·2·A, E81·3·A e a pergunta E83 (spec §4, Estados). **A
construção só começa com a E83 respondida e gravada na spec** (T34) **e o portão 7b do Gerente de projeto** (T35). O plano serve às três opções:
**A** ícone `calendar` + "Ainda não há agendamentos neste dia" + frase curta, sem botão (recomendada) · **B** o mesmo
mais "Novo agendamento" com contorno, esmaecido, com a nota "em desenvolvimento" · **C** só a grade, sem estado.

**Decisão técnica:** nenhuma nova, sem ADR. Reusa a peça `ds-estado` dentro da grade (`estado` da `GradeAgenda`), o
`Botao` com `aria-disabled` e `nota` (o mesmo de "Ver equipe") e a chave `navegacao.novoAgendamento`. As chaves de
texto que deixam de ser usadas saem dos 3 idiomas (código morto sai; o `i18n.test.ts` exige as mesmas chaves em pt, es
e en, ADR 0006 · D1).

**Arquivos permitidos (lista FECHADA):**
| Arquivo | Quem | O que muda |
|---|---|---|
| `src/app/paginas/agenda/agenda.tsx` | Engenheiro de software | ramo `todos.length === 0` (linhas 353–368) e o comentário do topo (linha 5). **A:** ícone, `vazioAgendamentosTitulo` e `vazioAgendamentosFrase`, sem botão. **B:** o mesmo e `<Botao variante="contorno" aria-disabled nota={textos.comum.emDesenvolvimento}>` com `textos.navegacao.novoAgendamento`, sem `onClick`. **C:** o ramo sai; `estadoNaGrade` fica `null` no dia vazio, e o "sem resultado" continua só quando há itens escondidos pelo filtro. Em todas: sai o botão "Bloquear horário" do vazio |
| `src/app/i18n/pt.ts`, `es.ts`, `en.ts` | Engenheiro de software | saem `vazioBloqueiosTitulo` e `vazioBloqueiosFrase` (A, B, C). **A e B:** ficam `vazioAgendamentosTitulo` e `vazioAgendamentosFrase`; a frase passa ao texto aprovado na E83 (o de hoje, "Marque um agendamento para este dia.", sugere uma ação que a v1 não tem); es e en traduzidos com o mesmo sentido. **C:** saem também as duas `vazioAgendamentos*` (a spec do Agendamento as cria de novo quando precisar) |
| `src/app/paginas/agenda/agenda.test.tsx` | Engenheiro de software | o caso do celular (linhas 97–103): no vazio, nenhum "Bloquear horário" dentro de `ds-grade__estado`; **A e C:** nenhum `ds-botao--contorno` fora das camadas; **B:** um só contorno, "Novo agendamento", com `aria-disabled="true"` e a nota. Caso novo do vazio: o título (A, B) ou nenhum `ds-estado` na grade (C). O caso do computador (linhas 86–95) **não muda**: "Bloquear horário" segue no menu |
| `e2e/agenda-estados.spec.ts` | Engenheiro de software | o caso do vazio (linhas 80–97) reescrito para a opção escolhida, com a captura `agenda-vazio` em 390 e 1440 e a prova de que não há botão "Bloquear horário" no vazio; o "sem resultado" (linha 103) cria o bloqueio pelo "+ Adicionar ▾" (1440) ou pelo botão do meio e a folha "Adicionar" (390), como `bloquearSemHora` do `e2e/agenda.spec.ts`; comentário do topo (linhas 1–2) |
| `e2e/agenda-acessibilidade.spec.ts` | Engenheiro de software | linha 31: abrir o bloqueio pelo mesmo caminho (+ Adicionar ▾ ou botão do meio), não pelo vazio; as asserções de violação não mudam |
| `DESIGN.md` §6 (linhas 104–105) e §8 (estados, textos de estado vazio, data nos controles e "Botões especiais") | Designer de produto | o vazio da Agenda na v1 sem "Bloquear horário", marcado "(a aprovar, E83)" até a resposta; nas duas regras do §8 aprovadas na E81·3·A, o código E81·3·A no lugar de "decisão do Designer": (1) a data escrita num controle ou no subtítulo começa com maiúscula; (2) num item de menu, a nota "em desenvolvimento" fica embaixo do nome |
| `specs/20261128-020000-agenda/ficha-visual.md` e `ficha/*.png` | Designer de produto | as imagens das opções A, B e C da E83, em 390 e 1440, para o dono escolher; "Sim do dono" depois da resposta |
| `specs/20261128-020000-agenda/spec.md` | Analista de requisitos | a resposta da E83 e a exceção E81·2·A (só texto, sem código), com a linha na tabela "Mudanças" |
| `specs/20261128-020000-agenda/{plan.md,tasks.md}` | Arquiteto de software | esta seção e as tarefas T32 a T41 |
| `specs/20261128-020000-agenda/revisao-*.md`, `docs/STATUS.md`, `docs/BACKLOG.md`, `CHANGELOG.md`, `docs/decisoes/` | Documentador | relatórios e controle, no mesmo PR |

**Não muda:** RF-08 ("+ Adicionar ▾" e a folha "Adicionar" com Novo agendamento · Bloquear horário; `adicionar.tsx`,
`src/app/paginas/adicionar.tsx`), RF-13 (menu do horário vazio, `grade.tsx`), RF-23 (Profissional do bloqueio), todo o
bloqueio (criar, alterar, excluir, "Desfazer", painel e folha), `podeBloquear` e `abrirNovo` (seguem usados pelo menu),
o domínio, o servidor, o banco, as peças de `src/app/ui/`, a vitrine, `e2e/agenda.spec.ts` e `e2e/agenda-e72.spec.ts`
(não usam o botão do vazio; o toque às 15:00 continua fora das 09:00–13:00 nas três opções).

**Testes:** `pnpm typecheck`, `pnpm lint`, `pnpm test` (`agenda.test.tsx`; `i18n.test.ts` com as chaves iguais nos 3
idiomas; o teste de idioma da linha 200 segue sem "Bloquear horário" e "Ainda não há" em es e en) e `pnpm test:e2e`
nos projetos `celular` (390) e `computador` (1440): `agenda-estados.spec.ts` (vazio com a captura `agenda-vazio`, sem
resultado), `agenda-acessibilidade.spec.ts`, `agenda.spec.ts` e `agenda-e72.spec.ts` verdes sem mudança. Sem
`pnpm db:test` (nada em `supabase/`).

**Não verificado:** a frase final do vazio em es e en (sai com a E83); que nenhum outro teste fora dos listados use o
botão do vazio (busca por `.ds-estado` com "Bloquear horário" em `e2e/` achou só as linhas 84 e 103 de
`agenda-estados.spec.ts` e 31 de `agenda-acessibilidade.spec.ts`; o e2e prova).
