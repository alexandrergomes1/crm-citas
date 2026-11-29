# Ficha visual · Agenda (versão 4: respostas E59 e E60)

> **Em dia com:** E83 (29/11/2026)

- **Spec:** `spec.md` (§3, §4, RF-01 a RF-15, RF-21, RF-22, RN-03 a RN-10, CA-05, CA-13, CA-15, CA-16; respostas na
  §12 e na §14) · **Tarefa:** P3
- **Escrito por:** Designer de produto · **Norma:** WCAG 2.2, Material Design, Apple HIG · **Fonte:** só o `DESIGN.md`
  (as peças e nomes desta ficha já estão nele, §7b, com o código de cada resposta)
- **Inspiração:** referência do dono (capturas de outro sistema no celular, enviadas em 28/11; **nenhuma imagem dele
  entra no repositório** e nada foi copiado). Ideia aproveitada: o botão do meio da barra de baixo abre as opções de
  criar. Formatos de visão, escala de tempo e configuração dos cartões ficam para a spec seguinte (E57·B).
- **Revisado por:** Revisor de design. Seção "Ficha T7": Libera (2ª rodada). **Ficha v4 inteira: 1ª rodada Bloqueia**
  (3 pontos); **2ª rodada: Libera com ressalvas, corrigidas** na seção "Ficha v4 · pedido do sim (E71)", abaixo
  ([relatório](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-design.md)). Respostas do dono E59 e E60 aplicadas (fala literal na spec, gravada pelo Analista de
  requisitos).
- **Comportamento:** na spec (`spec.md`). Esta ficha só tem imagens e decisões (`docs/guias/processo-sdd.md`, etapa 6);
  não é fonte para construir.
- **Protótipo:** HTML estático fora do repositório, com o CSS real de `src/app/ui/` e `src/app/estilos/`; fonte Geist;
  ícones Lucide; capturas com Playwright (Chromium), 390 × 844 e 1440 × 900, escala 2×. Dados fictícios: equipe Ana
  Souza (dona), Bruna Reis, Carla Lima; sábado, 28 nov 2026; "agora" = 14:20 (21:40 na imagem da grade alargada até a
  hora atual). As imagens refeitas na E71 saem do gerador `gerar-e71.js` (fora do repositório; o `gerar.js` antigo não
  existe mais), com os mesmos dados e as mesmas medidas.

---

## Resposta E71

- **Fala literal do dono (28/11/2026):** "E71·1·B, E71·2·A, E71·3·A, E71·4·B, sim à ficha, E72·1·A, E72·2·A, E73·1·A,
  E73·2·A, E73·3·A. E71-4: deve exibir uma única vez e o horário marcado já deve ser considerando o horário de
  verão." Link: https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68.
- **Gravado no `DESIGN.md`** (Em dia com E72), cada linha com o código: §4 horário vazio escolhido canto 10 e §7b·13
  (E71·1·B); E71·2·A sem nada a gravar (o §7b já tem "Excluir este bloqueio?"); §5 ícones e §7b·3 "Sem nome" com
  `user` na bolinha, nos 5 lugares (E71·3·A); §7b·14 cada hora uma vez só no dia de 25 h, valendo o horário de verão,
  sem "(2ª vez)" (E71·4 com o ajuste do dono); §7b nomes com o texto do teto de 200 colunas e "Sem nome"; §7b·4 o
  bloqueio sem motivo (decisão do Designer); §5 "Adicionar no celular" sem a marca, aprovado (E72·2·A).
- **Imagens:** as principais do horário vazio voltam a ter canto 10 (`agenda-horario-vazio-390`, `-1440`,
  `bloqueio-criar-1440`); a pílula fica só como registro (`e71-1-a-pilula-*`). Lista de horários do dia de 25 h, cada
  hora uma vez só (**só registro; substituída pela E74: todo dia tem 24 h**): ![](ficha/bloqueio-dia-25h-390.png) ![](ficha/bloqueio-dia-25h-1440.png) ([celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/bloqueio-dia-25h-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/bloqueio-dia-25h-1440.png)). As `e71-4-*` também ficam só como registro.
- **E74 (28/11/2026), fala literal:** "E74: cada tá errado sua análise. Se agendou as 01:00, vai continuar as 01:00. Nosso calendário não regride de horário de verão e é fixo. Se o usuário marcou antes do horário de verão pra uma data após começo do horário de verão vai continuar no mesmo tempo, não terá alteração. E75a" Link: https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68.
  Gravado no `DESIGN.md` §7b·14 (Em dia com E74): a lista tem sempre 96 horários, de 00:00 a 24:00, cada hora uma vez;
  a hora é a de parede, fixa. Um dia de troca de horário é igual a qualquer outro, por isso não há imagem nova.
- **A confirmar com o dono na próxima mensagem (E71·4):** a leitura "vale a 1ª passagem do relógio; a 2ª (01:00–01:45
  no horário de inverno, 25 out 2026 em `Europe/Lisbon`) não é oferecida". Nesse dia, Início 01:00 + 1 h cai na 2ª
  passagem, que a lista não tem; a imagem mostra Fim 02:00. O que fazer com o Fim é comportamento (spec e Arquiteto).

## Ficha v4 · pedido do sim (E71) · respondido

- **Escrito por:** Designer de produto · **Norma:** WCAG 2.2, Material Design, Apple HIG · 28/11/2026 · portão 7b da
  Agenda. **Fonte:** só o `DESIGN.md` (Em dia com E70). Nada desta seção foi gravado no `DESIGN.md`: as propostas entram
  lá só depois do "sim" do dono.
- **Corrige:** os 3 Bloqueia e as ressalvas da 1ª rodada da v4 (`revisao-design.md`, Parte 1), a U1 (parte da ficha),
  a U2 e a G2 (`revisao-5.md`) e a ressalva 1 da D14 (`revisao-seguranca.md`). A S9 (tela inicial no `DESIGN.md` §8b)
  fica para a T20.
- **Antes** = a imagem da ficha v4 antes desta rodada. **Imagem principal** = a opção que segue o `DESIGN.md`; a que muda
  regra aprovada ou cria texto novo vai ao lado, com o rótulo e o risco (`DESIGN.md` §10 item 9). Na E71·3 nenhuma opção
  segue o `DESIGN.md` inteiro (o livro não tem texto para a coluna sem nome): as duas estão marcadas.
- **Imagens:** 23 capturas novas ou refeitas; axe (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa): 0 violações nas 26
  capturas do gerador (inclui 3 de conferência que não entraram).

### As 4 decisões

| Decisão | Antes (390 · 1440) | Opção que segue o `DESIGN.md` | Opção ao lado |
|---|---|---|---|
| E71·1 canto do horário vazio escolhido | ![](ficha/e71-1-antes-390.png) ![](ficha/e71-1-antes-1440.png) | **A** pílula (§4 "tudo em pílula"; §7b·13 `--btn` com o anel do escolhido): ![](ficha/e71-1-a-pilula-390.png) ![](ficha/e71-1-a-pilula-1440.png) | **B** canto 10, igual ao cartão, *muda regra aprovada* (§4: nova exceção): ![](ficha/e71-1-b-canto-10-390.png) · 1440 igual ao antes. **Escolhida (E71·1·B):** agora são as principais `agenda-horario-vazio-*` e `bloqueio-criar-1440` |
| E71·2 texto da janelinha de excluir | ![](ficha/e71-2-antes-390.png) ![](ficha/e71-2-antes-1440.png) | **A** só o título "Excluir este bloqueio?" (§7b nomes): ![](ficha/bloqueio-excluir-confirmar-390.png) ![](ficha/bloqueio-excluir-confirmar-1440.png) | **B** título + "Bruna Reis · sáb, 28 nov · 12:00–13:00. O horário fica livre na agenda.", *texto novo* (§7b) = igual ao antes |
| E71·3 pessoa sem nome de exibição (texto igual para todas, nos 5 lugares da RF-21: topo da coluna, topo do menu do horário vazio, campo Profissional, lista do Equipe e nome lido pelo leitor de tela) | ![](ficha/agenda-dia-dona-390.png) ![](ficha/agenda-dia-dona-1440.png) | nenhuma | **A** "Sem nome", com `user` na bolinha (o desenho de "Sua conta" sem e-mail, E47·2·A), *texto novo; ícone `user` num lugar novo (`DESIGN.md` §5)*: ![](ficha/e71-3-a-sem-nome-390.png) ![](ficha/e71-3-a-sem-nome-1440.png) · **B** "Profissional", com `user` na bolinha, *texto novo nesse lugar; ícone `user` num lugar novo (`DESIGN.md` §5)*: ![](ficha/e71-3-b-profissional-390.png) ![](ficha/e71-3-b-profissional-1440.png) |
| E71·4 hora repetida no dia de 25 h (lista de horários; 25 out 2026, `Europe/Lisbon`) | = A | **A** igual nas duas vezes ("01:00" e "01:00"): ![](ficha/e71-4-a-igual-390.png) ![](ficha/e71-4-a-igual-1440.png) | **B** a 2ª vez com "(2ª vez)": "01:00 (2ª vez)", *texto novo*, só na lista de horários: ![](ficha/e71-4-b-2a-vez-390.png) ![](ficha/e71-4-b-2a-vez-1440.png) |

**O que entraria no `DESIGN.md` em cada opção** (só depois do "sim"):
- E71·1: A, §7b·13 "pílula (regra geral do §4)"; B, §4 "Formas" ganha a exceção "horário vazio escolhido 10" e o §7b·13
  diz "canto 10". Em B, as imagens voltam a ter canto 10 (as 1440 do antes já têm; refaço a `bloqueio-criar-1440`).
- E71·2: A, nada (o §7b já tem "Excluir este bloqueio?"); B, §7b nomes ganha "<nome de exibição> · <data> ·
  <início>–<fim>. O horário fica livre na agenda." (texto da janelinha).
- E71·3: §7b·3 "sem nome de exibição: bolinha com `user` e <texto>, igual para todas, nos 5 lugares da RF-21"; §7b
  nomes ganha o texto; §5 ícones: `user` também na bolinha de quem não tem nome. O e-mail nunca aparece (RF-21; D14,
  ressalva 1 do Engenheiro de segurança). A pergunta fica só aqui (a E72·3 sai da spec).
- E71·4: A, nada; B, §7b·14 "no dia de 25 h, a hora que se repete leva '(2ª vez)' na lista de horários"; §7b nomes
  ganha "(2ª vez)" e, para o leitor, "segunda vez". A grade não muda.

### Texto que entra com o "sim" (proposto, sem escolha)

- **Aviso de passar de 200 colunas** (teto das pessoas que alguém pode ver; plano §3.1 item 9, ADR 0006 · D3): na
  peça que já existe, a linha de aviso do teto acima da grade, com `circle-alert` (`DESIGN.md` §7b·8; desenho em
  `agenda-teto-390` e `-1440`): **"Há mais de 200 pessoas na agenda. Aparecem só as 200 primeiras, em ordem de nome."**
  O leitor de tela lê o mesmo texto. Não manda escolher menos pessoas em Equipe, porque esconder pessoas não tira a
  empresa do teto (`revisao-5.md`, ponto novo do item 9). Entra no §7b nomes junto com o "sim" à E71.

### Corrigido sem pergunta (decisão simples: não cria peça, nome, ícone nem token e não muda regra aprovada)

| Achado (relatório) | Como resolvi |
|---|---|
| Bloqueia: "Equipe 0 de 0" no sem profissional (§6, E70·4·A) | O botão sai: o §6 manda "Equipe" só para quem vê mais de uma coluna. Hoje, Dia ▾, Filtros e o funil esmaecidos (RF-24, a aprovar na E72). Refeitas `agenda-sem-profissional-390` e `-1440`. |
| Bloqueia: canto do horário vazio sem regra | Vira a E71·1. A imagem principal segue o §4 (pílula); a decisão 6 deixa de dizer "desenho do escolhido do seletor" e cita o §7b·13. Refeitas `agenda-horario-vazio-390`, `-1440` e `bloqueio-criar-1440`. |
| Bloqueia: texto do corpo da janelinha fora do §7b | Vira a E71·2. A imagem principal fica só com o título, que já está no §7b. Refeitas `bloqueio-excluir-confirmar-390` e `-1440`. |
| Ressalva: texto curto do bloqueio sem motivo ("09:00 Bloqueio") | Segue a spec ("a palavra 'Bloqueio', com o motivo se houver") e o §7b·4 ("hora + nome" no cartão curto): sem motivo, "Bloqueio"; curto, "hora + Bloqueio" ou "hora + Bloqueio · motivo". Só nomes aprovados; as imagens já mostram isso e não mudam. Para gravar no §7b·4 com a próxima mudança do `DESIGN.md`. |
| Ressalva: linha "Sáb, 28 nov" na folha do horário vazio (390) | Sai: o §7b·13 só prevê "hora · nome de exibição" no topo; agora 390 e 1440 são iguais. |
| Ressalva: bloco do vazio corta as linhas da grade e a linha do agora (6 imagens) | O bloco ocupa faixas de hora inteiras (09:00 a 13:00), em toda a largura das colunas: começa e termina numa linha de hora e não toca a linha do agora, que segue inteira. Refeitas `agenda-vazio-v1`, `agenda-vazio` e `agenda-sem-resultado`, 390 e 1440. Onde fica o bloco quando o "agora" cai nessa faixa é comportamento: vai à spec. |
| Ressalva: menu do ⋮ solto em `bloqueio-editar-390` | No celular, o ⋮ abre a folha "Opções" (§8 "folha de baixo no celular (… menus)"; §5 nome "Opções"), como em `agenda-opcoes-390`, com Excluir em vermelho. Refeita `bloqueio-editar-390`. |
| Ressalva: janelinha "sobre o painel", mas no 1440 fica sobre a grade | A imagem estava certa e o texto, errado: a janelinha (`ds-camada--janelinha`, `<dialog>`) abre no centro da tela, por cima do painel e da grade. Linha da tabela de imagens corrigida. |
| Ressalva: decisão 6, linha 219 | Reescrita (ver decisão 6). |
| Ressalva: linhas 12–13, 343 e 347 dizem que a v4 não foi revista | Reescritas com o veredito e o link (topo, "Para outros papéis", "Não verificado"). |
| U1 (parte da ficha): comportamento só na ficha | Saiu a seção "Comportamento" e o comportamento das decisões 6 a 8; fica o ponteiro "comportamento: na spec". O Analista de requisitos leva à spec, com as dúvidas E72. |
| U2: texto da coluna sem nome e hora repetida no dia de 25 h | Viram a E71·3 e a E71·4. |
| G2: um lugar só com a fala do dono de cada parte | Tabela "Sim do dono", abaixo. |

### Imagens das dúvidas E72 (spec)

As perguntas e as recomendações estão na spec (§12, Analista de requisitos); aqui só as imagens.
- **E72·1 · Profissional no "Bloquear horário" aberto sem hora tocada (RF-23).** A, vazio e obrigatório:
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e72-1-a-profissional-vazio-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e72-1-a-profissional-vazio-1440.png).
  B, já com a 1ª pessoa à vista (Ana Souza): [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e72-1-b-primeira-pessoa-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e72-1-b-primeira-pessoa-1440.png). Agora 14:20, então Início 14:30 e Fim 15:30. A `bloqueio-criar-*`
  não serve de A: abre pelo toque no horário vazio e já vem com a pessoa da coluna tocada.
- **E72·2 · "+ Adicionar" no topo da Agenda do celular (RF-25).** A, sem ele (como hoje):
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/agenda-dia-dona-390.png). B, com "+ Adicionar" de contorno no topo, abrindo a mesma folha "Adicionar"
  do botão do meio: [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e72-2-b-adicionar-no-topo-390.png). **Para caber, a lupa e o funil saem do
  cabeçalho** (o "+ Adicionar" ocupa o lugar deles); onde eles iriam não está decidido. No computador não muda.

### Sim do dono, parte por parte

| Parte da v4 | Resposta do dono |
|---|---|
| Grade, cartões, cabeçalho, celular, Equipe, teto, campo só leitura, Lista de espera, bloqueio | E55·3·A, E58·A (fala literal na spec §14) |
| Faixa de horas 08:00–20:00 que se alarga | E59·A |
| "+ Adicionar ▾", botão do meio, linha do agora, ícone do Equipe, nome "Adicionar" | E60·1·A, E60·2, E60·3·A, E60·4, E60·5 |
| Vazio da Agenda, botão do meio fora da Agenda, `users` no Equipe, profissional sem Equipe | E70·1·A, E70·2·A, E70·3·A, E70·4·A (seção "Ficha T7") |
| Canto do horário vazio, janelinha de excluir, pessoa sem nome, hora repetida, texto do teto de 200 colunas; e o "sim" à v4 inteira | **E71·1·B, E71·2·A, E71·3·A, E71·4 (B com o ajuste do dono), "sim à ficha"**, 28/11/2026, fala literal na seção "Resposta E71", [conversa](https://claude.ai/code/session_018cV8b7dZ8LuQJTZX4sMo68) |
| Agenda do celular sem "+ Adicionar" no topo; comportamentos da E72·1 (na spec) | **E72·1·A, E72·2·A**, mesma fala |
| Dia vazio da Agenda: só a grade com as linhas, sem texto e sem botão (também depois do Agendamento: leitura da fala, a confirmar no pedido de merge) | **E83·C**, 29/11/2026: "E83·C, pq racionalmente, é uma agenda, vazio quer dizer que ta "livre" e a pessoa utiliza por clique ou botao de adicionar para fazer algum agendamento ou bloqueio, etc.. qdo tem agendamento ja exibe ai.. é simples." [conversa](https://claude.ai/code/session_018cV8b6MGJqnFC7sdYkFYAX) |

### Mensagem ao dono (respondida em 28/11 (E71))

**E71 · Agenda: 4 escolhas e o "sim" à tela** (fala o Designer de produto · norma WCAG 2.2; conferida pelo Revisor de design)

**▶ PRECISA DE VOCÊ:** 4 escolhas pequenas e o "sim" à ficha da Agenda. Imagens: [ficha, seção E71](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha-visual.md).

**E71·1 · Canto da marca do horário livre.** O que é: ao tocar num horário livre, a grade marca 1 h. O livro de regras
não diz o canto dessa marca. **O que muda:** só o desenho da marca.
- **A** pílula, a regra geral → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-1-a-pilula-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-1-a-pilula-1440.png).
- **B** canto 10, igual ao cartão, *muda regra aprovada* → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-1-b-canto-10-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-1-antes-1440.png). Risco: parece um bloqueio já criado.
- **Recomendo A:** segue a regra e não se confunde com um cartão (Nielsen 4).

**E71·2 · Janelinha de excluir bloqueio.** O que é: "Excluir este bloqueio?". **O que muda:** se há uma frase embaixo.
- **A** só o título; o bloqueio fica à vista atrás → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/bloqueio-excluir-confirmar-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/bloqueio-excluir-confirmar-1440.png).
- **B** título + "Bruna Reis · sáb, 28 nov · 12:00–13:00. O horário fica livre na agenda.", *texto novo* → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-2-antes-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-2-antes-1440.png). Risco: repete o que está atrás; mais um texto em 3 idiomas.
- **Recomendo A:** depois de excluir vem "Desfazer"; menos texto (Nielsen 8).

**E71·3 · Pessoa sem nome na agenda.** O que é: a agenda mostra o nome da pessoa; nunca o e-mail. **O que muda:** o
texto quando falta o nome, igual para todas, nos 5 lugares (coluna, menu do horário, campo Profissional, Equipe e leitor
de tela). As duas são *texto novo* e põem o boneco num lugar novo.
- **A** "Sem nome", com um boneco no lugar das iniciais → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-3-a-sem-nome-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-3-a-sem-nome-1440.png).
- **B** "Profissional", com o boneco → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-3-b-profissional-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-3-b-profissional-1440.png). Risco: parece nome de verdade e esconde que falta cadastrar.
- **Recomendo A:** mostra o que falta (Nielsen 1).

**E71·4 · Hora repetida na troca do horário de verão.** O que é: no dia de 25 h (ex.: 25 out em Portugal), 01:00 a 01:45
aparecem duas vezes na lista de horários. **O que muda:** o texto da 2ª vez.
- **A** igual nas duas ("01:00" e "01:00") → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-4-a-igual-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-4-a-igual-1440.png).
- **B** "01:00 (2ª vez)", *texto novo*, só na lista → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-4-b-2a-vez-390.png) · [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/e71-4-b-2a-vez-1440.png).
- **Recomendo B:** duas opções com o mesmo nome confundem, mais ainda no leitor de tela (WCAG 2.4.6).

**Revisado por:** Revisor de design: Libera com ressalvas, corrigidas ([relatório](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-design.md)).
**Como voltar atrás:** cada escolha é uma linha do livro de regras e uma imagem; uma nova resposta troca a linha, e o
Designer refaz a imagem.
**Responda:** os 6 códigos e o "sim", ex.: "E71·1·A, E71·2·A, E71·3·A, E71·4·B, E72·1·A, E72·2·A, sim à ficha".
**Junto com o "sim":** o aviso de quando há mais de 200 pessoas: "Há mais de 200 pessoas na agenda. Aparecem só as
200 primeiras, em ordem de nome."
**Só para informar:** corrigi sem perguntar o que só seguia o livro (o botão Equipe some quando não há ninguém; a folha
do horário livre sem a data repetida; o vazio sem cortar a grade; o ⋮ do bloqueio no celular abre a folha "Opções").
O comportamento saiu da ficha e vai para a spec (Analista de requisitos, dúvidas E72).

---

## Ficha T7 · contradições do `DESIGN.md` (E70, trava E65·7)

- **Resposta do dono (28/11/2026), literal:** "E70-1a, e70-2a, e70-3 a, e70-4a" → **E70·1·A, E70·2·A, E70·3·A,
  E70·4·A**, com os 4 acertos da E70·1. Link: https://claude.ai/code/session_018cV8b958nnbLyXPMKPeaNK. **Gravado no
  `DESIGN.md`** (Em dia com E70): §3 `--selRing`; §4 cartão da Agenda canto 10; §5 Ação principal, Modo de ver, Busca
  da tela e ícones (`users` no Equipe como exceção do dono); §6 Adicionar, Adicionar <coisa>, Novo agendamento ·
  Bloquear horário, Equipe; §7b item 7; §8 estados; §8b anel e textos de estado vazio. Cada linha cita o código.
- **Imagens:** as principais da v4 já estão com `users` no Equipe e no "sem profissional", "Novo agendamento" no
  vazio, Clientes com os dois "Adicionar" e a profissional sem o botão: nenhuma precisou ser refeita. As imagens B e C
  da T7 ficam só como registro das opções não escolhidas.

- **Escrito por:** Designer de produto · **Norma:** WCAG 2.2, Material Design, Apple HIG · 28/11/2026 · passo 3 do
  item 5 da fila. **Fonte:** o `DESIGN.md` da época da pergunta (Em dia com E65·7); depois do "sim", em dia com E70.
- **Antes** = o que a ficha v4 mostra hoje. **Imagem principal** = a opção que segue o `DESIGN.md`; a que muda regra
  aprovada vem ao lado, com o rótulo, a regra que quebra e o risco (`DESIGN.md` §10 item 9). Na E70·3 nenhuma opção
  segue o `DESIGN.md` inteiro: as três estão marcadas.
- **Imagens:** gerador `gerar-t7.js` (fora do repositório, mesmo CSS real e peças do `gerar.js`), 390 × 844 e
  1440 × 900, escala 2. Axe (wcag2a a wcag22aa): 0 violações nas 16 capturas novas.
- **Revisado por:** Revisor de design, 1ª rodada: Bloqueia (item 9) na E70·3 e na E70·4, ressalvas na E70·1 e na
  E70·2; corrigido; **2ª rodada: Libera** (`revisao-design.md`).
- **Substitui:** a seção "E63" mais abaixo (virou E70·3); a antiga "Assumption à vista" virou a seção "E70·4" mais abaixo.

| Decisão | Antes (390 · 1440) | Opção que segue o `DESIGN.md` | Opção que muda regra aprovada |
|---|---|---|---|
| E70·1 vazio da Agenda | ![](ficha/t7-e70-1-antes-390.png) ![](ficha/t7-e70-1-antes-1440.png) | **A** = igual ao antes ("Novo agendamento"; na v1, "Bloquear horário": `agenda-vazio-v1`) | **B** "Adicionar agendamento" (§6 "Nunca"): ![](ficha/t7-e70-1-b-adicionar-agendamento-390.png) ![](ficha/t7-e70-1-b-adicionar-agendamento-1440.png) |
| E70·2 botão do meio fora da Agenda (Clientes) | ![](ficha/t7-e70-2-antes-390.png) ![](ficha/t7-e70-2-antes-1440.png) | **A** = igual ao antes | **B** folha "Adicionar na agenda" (§6, E60·5): ![](ficha/t7-e70-2-b-adicionar-na-agenda-390.png) · **C** sem "+ Adicionar" no topo (§5, 27/11): ![](ficha/t7-e70-2-c-sem-adicionar-no-topo-390.png) ![](ficha/t7-e70-2-c-folha-em-clientes-390.png) · 1440 igual nas três |
| E70·3 ícone de Equipe | ![](ficha/alternativa-e63-a-users-390.png) ![](ficha/t7-e70-3-antes-1440.png) | nenhuma | **A** `users` = antes (§5 "um ícone por coisa") · **B** `user-group` no botão, maleta no menu (§5 "um ícone por coisa"; ícone não aprovado): ![](ficha/alternativa-e63-b-user-group-390.png) ![](ficha/t7-e70-3-b-user-group-1440.png) · **C** `user-group` no botão e no menu (§8b, ícone do menu de 27/11): ![](ficha/t7-e70-3-c-user-group-no-menu-1440.png) (390 igual a B: o módulo fica em "Mais") |
| E70·4 profissional e o "Equipe" | ![](ficha/t7-e70-4-antes-390.png) ![](ficha/t7-e70-4-antes-1440.png) | **A** = igual ao antes (sem o botão; §6 e RF-11) | **B** "Equipe 1 de 1" esmaecido (RF-11): ![](ficha/t7-e70-4-b-equipe-desativado-390.png) ![](ficha/t7-e70-4-b-equipe-desativado-1440.png) |

**O que entraria no `DESIGN.md` em cada opção** (gravado só o que o dono escolheu: as opções A e os 4 acertos):
- E70·1: A, §6 e §8b, exceção "na Agenda, o vazio usa o nome do item do 'Adicionar ▾' (Novo agendamento; na v1,
  Bloquear horário)"; B, §6 tira "Adicionar agendamento" do "Nunca", e o vazio da v1 continua "Bloquear horário".
  Junto, em qualquer opção, quatro acertos que só escrevem o que as imagens aprovadas na E55·3·A já mostram: §5 "Modo
  de ver" no celular da Agenda fica no ☰; §5 "Busca da tela": **nesta spec** a Agenda não tem busca da tela (no
  celular, a lupa "em desenvolvimento"; no computador, nada), e a busca da Agenda vem na spec seguinte (E57·B); §4
  "Formas": cartão da Agenda canto 10; §3: `--selRing` #D8D7D1, **nome novo para uma cor que já existe** (o anel do
  escolhido do §8b, já em `tokens.css`).
- E70·2: A, §5 e §6 "o botão do meio cria na agenda, em todo o app; o '+ Adicionar' do topo cria o item da tela";
  B, o mesmo e o nome "Adicionar na agenda" no título da folha e no leitor (§5, §6, §7b, §8b), o botão continua só com
  o ícone (E60·2 não muda); C, §5 "Adicionar no celular", §10 item 1 e o nome "Cliente" na folha.
- E70·3: §5, §7b item 7 e, em C, §8b (ícone do módulo Equipe); sai o "a confirmar (E63)".
- E70·4: §6 sem "pergunta da ficha T7"; a Assumption 6 sai da spec (Analista de requisitos).

### Mensagem ao dono (enviada; respondida "E70-1a, e70-2a, e70-3 a, e70-4a")

**E70 · Agenda: 4 acertos de regra de tela** (fala o Designer de produto · norma WCAG 2.2; já conferida pelo Revisor de design)

**▶ PRECISA DE VOCÊ:** 4 escolhas. O `DESIGN.md` (o livro de regras das telas) se contradiz em 4 pontos. Cada
opção diz se segue o que está escrito ou se *muda regra aprovada*, e qual. Todas as imagens:
[ficha, seção "Ficha T7"](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha-visual.md).

**E70·1 · Botão do vazio da Agenda.** O que é: o dia sem agendamento mostra um botão. A regra geral manda
"Adicionar <coisa>", e a regra da Agenda proíbe "Adicionar agendamento". **O que muda:** só o texto desse botão e a
regra escrita.
- **A** "Novo agendamento", o mesmo nome do menu; segue a regra da Agenda → igual ao antes:
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-1-antes-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-1-antes-1440.png).
- **B** "Adicionar agendamento", *muda regra aprovada* (§6) → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-1-b-adicionar-agendamento-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-1-b-adicionar-agendamento-1440.png).
  O vazio de hoje, só com bloqueios, continua "Bloquear horário". Risco: a mesma ação com dois nomes (menu e vazio).
- **Recomendo A:** a mesma ação tem o mesmo nome em toda a tela (WCAG 3.2.4).
- Com A ou B entram 4 linhas que só escrevem o que você já aprovou nas imagens: ☰ no celular; nesta versão a Agenda
  não tem busca (no celular, a lupa "em desenvolvimento"; no computador, nada; a busca vem na próxima spec, E57·B);
  canto do cartão; e um nome novo, `--selRing`, para a cor do anel que já existe.

**E70·2 · Botão preto do meio, fora da Agenda.** O que é: em Clientes, o botão do meio abre "Novo agendamento ·
Bloquear horário", e o "+ Adicionar" do topo cria uma cliente. Os dois se chamam "Adicionar". **O que muda:** o que
o botão do meio abre e como se chama, em todas as telas menos a Agenda.
- **A** fica como está, e a regra passa a dizer: o do meio cria na agenda, o do topo cria o item da tela →
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-2-antes-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-2-antes-1440.png) (igual nas três).
- **B** igual a A; o botão continua só com o ícone (E60·2 não muda); muda o título da folha "Adicionar" para
  "Adicionar na agenda" e o nome lido pelo leitor de tela, *muda regra aprovada* (§6, E60·5) →
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-2-b-adicionar-na-agenda-390.png). Risco: um nome novo.
- **C** sai o "+ Adicionar" do topo, e o do meio abre o que cria a tela (em Clientes, "Cliente"), *muda regra
  aprovada* (§5, 27/11) → [celular, topo](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-2-c-sem-adicionar-no-topo-390.png) ·
  [celular, folha](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-2-c-folha-em-clientes-390.png).
  Risco: ícone de calendário criando cliente, folha com uma opção só (um toque a mais), nome novo "Cliente"; mexe em
  todas as telas.
- **Recomendo B:** com A, quem usa leitor de tela ouve dois "Adicionar" que fazem coisas diferentes (WCAG 2.4.6). Se
  preferir não ter nome novo, A também resolve.

**E70·3 · Ícone de "Equipe"** (junta a E63). O que é: o botão "Equipe 3 de 3" usa o ícone de Clientes, e o módulo
Equipe do menu usa uma maleta. **O que muda:** o desenho do botão Equipe e, em C, o do menu. As três opções mudam
regra aprovada:
- **A** ícone de Clientes no botão, como hoje, *muda regra aprovada* (§5 "um ícone por coisa") →
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/alternativa-e63-a-users-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-3-antes-1440.png).
  Risco: "Equipe" e "Clientes" com o mesmo desenho na mesma tela.
- **B** ícone de grupo no botão, a maleta fica no menu, *muda regra aprovada* (§5 "um ícone por coisa"; o ícone de
  grupo é novo) → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/alternativa-e63-b-user-group-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-3-b-user-group-1440.png).
  Risco: Equipe com dois desenhos.
- **C** ícone de grupo no botão e no menu, *muda regra aprovada* (§8b, ícone do menu de 27/11; o ícone de grupo é
  novo) → [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-3-c-user-group-no-menu-1440.png)
  (celular igual a B). Risco: troca um ícone já aprovado; uma linha.
- **Recomendo C:** é a única que fica com um desenho por coisa e com os "bonequinhos" que você pediu (E60·4;
  Nielsen 4).

**E70·4 · A profissional vê o botão Equipe?** O que é: ela só vê a própria coluna (E58·A, isso não muda). **O que
muda:** só se o botão aparece na tela dela.
- **A** não aparece; segue a regra → [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-4-antes-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-4-antes-1440.png).
- **B** aparece "Equipe 1 de 1" esmaecido, *muda regra aprovada* (RF-11) →
  [celular](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-4-b-equipe-desativado-390.png) ·
  [computador](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/ficha/t7-e70-4-b-equipe-desativado-1440.png).
  Risco: um botão sem escolha na tela de quem mais usa o celular.
- **Recomendo A:** um botão sem escolha só ocupa lugar (Nielsen 8).

**Revisado por:** Revisor de design, Libera (2ª rodada), [relatório](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-design.md).
**Como voltar atrás:** cada escolha é uma linha do `DESIGN.md` e uma imagem; uma nova resposta troca a linha, e o
Designer refaz a imagem.
**Responda:** os 4 códigos, ex.: "E70·1·A, E70·2·B, E70·3·C, E70·4·A".
**Só para informar:** antes da sua resposta, o `DESIGN.md` só mudou para apontar esta pergunta (linha da profissional).

---

## Respostas do dono aplicadas (E59 e E60, 28/11)
- **E59·A:** grade de 08:00 a 20:00 que se alarga com item fora e até a hora atual (ADR 0006 D17).
- **E60·1·A:** bloqueio dentro do botão de criar e no toque do horário vazio; fora de Opções.
- **E60·2:** botão do meio da barra do celular só com o ícone `calendar-plus`, sem nome escrito; nome no leitor "Adicionar"; abre as mesmas opções; vale para a barra de todo o app.
- **E60·3·A:** linha do agora em azul ardósia (`--id`).
- **E60·4:** botão Equipe com ícone de pessoas ("bonequinhos"; `users`, E70·3·A); a profissional não vê o botão (E70·4·A).
- **E60·5:** o nome é "Adicionar" (`DESIGN.md` §6 "Adicionar ▾"): "+ Adicionar ▾" abre Novo agendamento · Bloquear horário; "Novo" sozinho sai de tudo (botão, folha, barra).

## Decisões do Designer (v4)
- **Botão do topo com texto, não o "+" redondo (imagens 4 e 5 do dono):** no computador fica "+ Adicionar ▾" preto com nome (§5 e §6); o "+" redondo preto seria uma 2ª peça preta ao lado do botão da barra (§1) e ícone sozinho em ação não universal (§5); texto visível é mais claro (Nielsen 6; WCAG 2.5.3).
- **Agenda no celular sem "+ Adicionar" no topo:** quem cria na Agenda é o botão do meio da barra; um segundo caminho igual no topo repetiria a ação e não cabe no cabeçalho (☰, título, lupa, funil, sininho, Sua conta). Nas outras telas, "+ Adicionar" com contorno no topo continua (§5). **(aprovada pelo dono, E72·2·A)**
- **Botão do meio só ícone:** círculo 52 preto, alvo ≥ 44 (WCAG 2.5.8), `aria-label="Adicionar"`, `aria-haspopup="dialog"` e `aria-expanded` (WCAG 4.1.2); o círculo fica centrado na barra de 72.
- **Botões claros nos estados (imagem 6 do dono):** "Limpar filtros", "Tentar de novo" e "Ver equipe" em botão claro `--btn` (camada Controle sobre superfície, §2; é o que a imagem 06 aprovada mostra); a v3 tinha "Limpar filtros" e "Ver equipe" só com contorno, sobre branco. "Bloquear horário" e "Novo agendamento" dos vazios seguem com contorno, como o §8 manda para "Adicionar <coisa>" no vazio; trocar esse contorno por cinza muda regra aprovada e não foi feito.
- **Grade alargada até a hora atual:** se agora é 21:40, a grade vai até 22:00 e abre rolada com a hora atual à vista; sem rolar além do fim da grade.
- **Ícone de pessoas no Equipe (E60·4, E70·3·A):** `users`, o mesmo de Clientes, por exceção ao "um ícone por coisa" decidida pelo dono; o estado "sem profissional" usa o mesmo ícone do botão; o módulo Equipe do menu segue com `briefcase`.

---

## Imagens

| Antes | Celular (390) | Computador (1440) |
|---|---|---|
| Tela inicial de hoje | ![](ficha/inicio-antes-390.png) | ![](ficha/inicio-antes-1440.png) |

| Depois · estado | Celular (390) | Computador (1440) |
|---|---|---|
| Barra de baixo do celular, antes ("Agendar") × depois (só o ícone `calendar-plus`, nome no leitor "Adicionar"; vale em todo o app; E60·2) | ![](ficha/barra-celular-antes-390.png) ![](ficha/barra-celular-depois-390.png) | — |
| Dia, dona ou recepção (todas as colunas; linha do agora às 14:20; grade E59·A) | ![](ficha/agenda-dia-dona-390.png) | ![](ficha/agenda-dia-dona-1440.png) |
| Dia, profissional (só a própria coluna; sem "Equipe"; E58·A) | ![](ficha/agenda-dia-profissional-390.png) | ![](ficha/agenda-dia-profissional-1440.png) |
| "+ Adicionar ▾" aberto (folha "Adicionar" no celular), na v1 ("Novo agendamento" em desenvolvimento; "Bloquear horário" funciona; E60·1·A, E60·5) | ![](ficha/agenda-adicionar-aberto-390.png) | ![](ficha/agenda-adicionar-aberto-1440.png) |
| Toque num horário vazio, na v1 (marca 1 h em `--btn` com o anel do escolhido e canto 10, E71·1·B, e abre o menu com a hora e a pessoa; "Novo agendamento" em desenvolvimento; E54·1) | ![](ficha/agenda-horario-vazio-390.png) | ![](ficha/agenda-horario-vazio-1440.png) |
| E59·A, grade alargada (bloqueio às 06:30 abre a grade às 06:00) | ![](ficha/agenda-grade-alarga-390.png) | ![](ficha/agenda-grade-alarga-1440.png) |
| E59·A, grade alargada até a hora atual (agora 21:40: vai até 22:00) | ![](ficha/agenda-grade-alarga-agora-390.png) | ![](ficha/agenda-grade-alarga-agora-1440.png) |
| Celular, pior caso: 3 itens que se cruzam e itens de 15 e de 5 min | ![](ficha/agenda-celular-pior-caso-390.png) | ![](ficha/agenda-celular-pior-caso-1440.png) |
| Dia na v1, antes do Agendamento (só bloqueios) | ![](ficha/agenda-dia-v1-sem-agendamento-390.png) | ![](ficha/agenda-dia-v1-sem-agendamento-1440.png) |
| Vazio na v1 ("Bloquear horário"; o bloco ocupa faixas de hora inteiras e não corta a linha do agora) | ![](ficha/agenda-vazio-v1-390.png) | ![](ficha/agenda-vazio-v1-1440.png) |
| Vazio com o Agendamento ("Novo agendamento"; mesmo bloco) | ![](ficha/agenda-vazio-390.png) | ![](ficha/agenda-vazio-1440.png) |
| Carregando | ![](ficha/agenda-carregando-390.png) | ![](ficha/agenda-carregando-1440.png) |
| Erro | ![](ficha/agenda-erro-390.png) | ![](ficha/agenda-erro-1440.png) |
| Sem resultado (filtro esconde tudo; "Limpar filtros" em botão claro; mesmo bloco) | ![](ficha/agenda-sem-resultado-390.png) | ![](ficha/agenda-sem-resultado-1440.png) |
| Sem profissional (sem o botão Equipe: §6, E70·4·A; Hoje, Dia ▾, Filtros e funil esmaecidos: RF-24) | ![](ficha/agenda-sem-profissional-390.png) | ![](ficha/agenda-sem-profissional-1440.png) |
| Passou do teto de itens (RN-08) | ![](ficha/agenda-teto-390.png) | ![](ficha/agenda-teto-1440.png) |
| Opções aberto (Exportar e Imprimir em desenvolvimento; sem "Bloquear horário") | ![](ficha/agenda-opcoes-390.png) | ![](ficha/agenda-opcoes-1440.png) |
| Lupa do celular em desenvolvimento (aviso ao tocar; E57·B) | ![](ficha/agenda-lupa-em-desenvolvimento-390.png) | — (no computador há a busca geral) |
| Modo de ver (outros formatos em desenvolvimento; E57·B) | ![](ficha/agenda-modo-de-ver-390.png) | ![](ficha/agenda-modo-de-ver-1440.png) |
| Equipe 2 de 3 | ![](ficha/agenda-equipe-390.png) | ![](ficha/agenda-equipe-1440.png) |
| Filtros (Cancelado desligado por padrão, RN-06) | ![](ficha/agenda-filtros-390.png) | ![](ficha/agenda-filtros-1440.png) |
| Bloqueio · criar a partir do horário vazio (13:00–14:00, nasce com 1 h; atalhos de motivo; no 1440 o horário escolhido segue visível atrás do painel) | ![](ficha/bloqueio-criar-390.png) | ![](ficha/bloqueio-criar-1440.png) |
| Bloqueio · lista de horários aberta (passo de 15 min, sem digitar; E54·5 trocada) | ![](ficha/bloqueio-seletor-horario-390.png) | ![](ficha/bloqueio-seletor-horario-1440.png) |
| Bloqueio · lista de horários no dia de troca de horário (só registro; **substituída pela E74: todo dia tem 24 h**) | ![](ficha/bloqueio-dia-25h-390.png) | ![](ficha/bloqueio-dia-25h-1440.png) |
| Bloqueio · criar (profissional: campo só leitura) | ![](ficha/bloqueio-criar-profissional-390.png) | ![](ficha/bloqueio-criar-profissional-1440.png) |
| Bloqueio · editar, com ⋮ aberto (Excluir; no celular, a folha "Opções", §8) | ![](ficha/bloqueio-editar-390.png) | ![](ficha/bloqueio-editar-1440.png) |
| Bloqueio · conflito recusado (RN-04) | ![](ficha/bloqueio-conflito-390.png) | ![](ficha/bloqueio-conflito-1440.png) |
| Bloqueio · excluir, janelinha no centro da tela, por cima do painel (só o título, E71·2·A) | ![](ficha/bloqueio-excluir-confirmar-390.png) | ![](ficha/bloqueio-excluir-confirmar-1440.png) |
| Bloqueio · excluído, aviso com "Desfazer" | ![](ficha/bloqueio-excluido-desfazer-390.png) | ![](ficha/bloqueio-excluido-desfazer-1440.png) |

Saíram da ficha (respondidas ou sem efeito): a alternativa E59·B (24 h) e `agenda-novo-aberto` (virou
`agenda-adicionar-aberto`) na v4; as alternativas E55·1·B, E55·1·C, E55·3·B e E55·4·B;
`agenda-opcoes-bloquear` (virou `agenda-opcoes`); `agenda-filtros-profissional` (com a E58·A a profissional só tem a
própria coluna, e a frase "Os filtros valem só para a sua coluna." deixou de ter sentido).

## Decisões do Designer em vigor (v3, ajustadas pela v4)

1. **Bloqueio dentro do "+ Adicionar ▾", sem botão separado nem configurador (E60·1·A).** Entradas: "+ Adicionar ▾" ›
   "Bloquear horário", o toque num horário vazio (E54·1) e, no vazio da v1, "Bloquear horário" com contorno. **Motivo:**
   uma só peça preta por tela (`DESIGN.md` §1 e §5); toque no horário vazio é o atalho rápido (Nielsen 7). Padrão de
   mercado: botão de criar que abre um menu curto (Material "menu" de botão; Apple HIG "pull-down button").
   "Bloquear horário" fica fora de Opções (E55·4 trocada).
2. **Celular: o botão do meio da barra vira só ícone (E60·2).** Mesmo lugar, mesmo círculo preto de 52, ícone
   `calendar-plus`, sem nome escrito; nome no leitor "Adicionar"; abre a folha "Adicionar" com as mesmas opções do
   computador. **Custo:** marcar um agendamento no celular tem um toque a mais (Adicionar › Novo agendamento). A barra é
   a mesma em todo o app; nas outras telas, o botão abre a mesma folha (o que mais entrar nela vem com pedido do dono,
   RF-08).
3. **Nome do botão (E60·5): "Adicionar ▾"**, como o `DESIGN.md` §6 já manda para o botão que cria mais de um tipo. O ▾ e
   `aria-haspopup="menu"` dizem que abre opções; "Novo agendamento" é item do menu (nome do §6).
4. **Linha do agora em `--id` (azul ardósia).** 2 px na largura das colunas, **atrás dos cartões** (passa só no espaço vazio e nunca encosta no texto), sem receber toque;
   na coluna das horas, a hora em pílula `--id` com texto branco 11 forte ("14:20"); o leitor de tela ouve "Agora,
   14:20". Só aparece quando o dia à vista é hoje; anda a cada minuto, sem animação. **Motivo:** o `--id` é "onde
   estou", e a linha diz onde se está no tempo; vermelho é erro, preto é ação (`DESIGN.md` §3). Contraste: branco sobre
   `--id` 7,0:1; linha sobre branco 7,0:1 (≥ 3:1, WCAG 1.4.11). Uso do `--id` gravado no §3 (E60·3·A).
5. **Profissional (E58·A, E60·4): sem "Equipe".** Com uma coluna só, o botão não teria o que escolher; some, como manda a
   RF-11 (esconder o que não se usa). Para dona e recepção, o botão "Equipe N de M" usa o ícone `users` (E60·4, E70·3·A). A coluna ocupa a largura toda nas duas larguras. Filtros continuam.
6. **Toque no horário vazio (E54·1):** marca **1 h** em `--btn` com o anel do escolhido (`--selRing`), como manda o
   `DESIGN.md` §7b·13, porque o bloqueio nasce com 1 h (E54·4) e a pessoa vê antes o que vai criar. O canto é a E71·1
   (respondida: canto 10, igual ao cartão, E71·1·B). O menu (computador) ou a folha (celular) tem só "hora · nome de
   exibição" no topo ("13:00 · Bruna Reis") e "Novo agendamento" · "Bloquear horário". Comportamento (onde cai o
   toque, quem vê o menu, teclado): na spec.
7. **"+ Adicionar ▾" › "Bloquear horário" (sem hora tocada):** abre o mesmo painel (computador) ou folha (celular) do
   bloqueio. Valores iniciais: na spec.
8. **Seletor de horário (E54·5 trocada, RN-09):** Início e Fim são botões de seleção que abrem a lista de horários do
   `DESIGN.md` §7b·14 (itens 44, o atual com fundo `--btn`, forte e `check`), sem campo de digitar. Que horários a lista
   mostra e o que acontece quando o Início passa do Fim: na spec.
9. **Atalhos de motivo (E54·3, RF-22):** acima do campo Motivo, cinco botões claros em pílula, 36 de altura com área de
   toque 44: Almoço · Folga · Reunião · Curso · Pessoal. Tocar **troca** o texto do Motivo pelo do atalho (não soma) e
   põe o foco no campo, que continua editável. Sem estado "ligado": o resultado está no próprio campo (Nielsen 1). No
   390 quebram em duas linhas, sem rolagem escondida.
10. **Opções:** funciona e abre Exportar e Imprimir, os dois "em desenvolvimento" (igual ao "Dia ▾"); no celular é o ⋮
    da faixa.
11. **Lupa do celular (E57·B):** no cabeçalho, antes do funil, esmaecida, mas tocável (`aria-disabled`, nome "Buscar
    na agenda, em desenvolvimento"); tocar mostra o aviso "A busca na Agenda está em desenvolvimento." (no 390 não cabe a
    nota ao lado). O `DESIGN.md` §5 já admite a lupa sozinha na Agenda do celular.

## Comportamento
Comportamento: na spec (`spec.md`). Saiu daqui pela U1 (`revisao-5.md`) e pela etapa 6 do `processo-sdd.md`; o Analista
de requisitos leva à spec o que só estava aqui, com as dúvidas E72.

## Nomes e peças da Agenda (gravados no `DESIGN.md` §5 a §8b, com o código de cada resposta)
**Peças e regras** (as 1 a 4 e 6 a 12 vêm da versão 2, já aceitas na E55·3·A; o "Ocupado" saiu pela E58·A):
1. Grade do dia: coluna das horas 56/44, hora 11 `--ink3`, 64 px por hora, linhas `--line` sobre `--card`.
2. Cabeçalho da coluna: 44, bolinha 24 e nome de exibição 13 forte.
3. Cartão do agendamento e do bloqueio em `--btn`, canto 10, três conteúdos por duração.
4. Altura mínima 44/40, lado a lado, no máximo 3, cartão "+N".
5. ~~"Ocupado"~~ (saiu: E58·A).
6. Celular: data como botão ▾; faixa ‹ Hoje › · Equipe · ⋮; rolagem lateral com esmaecido.
7. Equipe N de M em menu (computador) e folha (celular).
8. Linha de aviso do teto.
9. Campo só leitura.
10. Valor "6 de 7" na linha que abre.
11. Lista de espera dentro do ☰ no celular, em desenvolvimento.
12. Ícones `menu`, `list-ordered` e `calendar-range`.
13. **"+ Adicionar ▾" na Agenda** (decisões 1 a 3): ação principal preta que abre menu (computador) e folha "Adicionar"
    (celular); no celular, o círculo do meio só com `calendar-plus` (nome no leitor "Adicionar") substitui o "Agendar"
    em toda a barra.
14. **Linha do agora** em `--id` com a hora em pílula `--id` (decisão 4).
15. **Horário vazio escolhido:** 1 h em `--btn` com o anel do escolhido, e o menu com a hora e a pessoa (decisão 6).
16. **Lista de horários** do seletor: itens 44, atual com fundo `--btn`, forte e `check` (decisão 8). Ícone novo:
    `check`.
17. **Atalhos de motivo:** botões claros em pílula de 36 (toque 44), texto 13 (decisão 9).
18. **Lupa esmaecida tocável** com aviso "em desenvolvimento" no celular (decisão 11).
19. **Grade de 08:00 a 20:00 que se alarga** com item fora e até a hora atual (E59·A).
20. **Ícone `users` no botão Equipe** (E60·4, E70·3·A); o módulo Equipe do menu segue com `briefcase`.

**Nomes novos:** Adicionar (botão ▾, título da folha e nome no leitor do botão do meio) · Novo agendamento (item do menu) · Bloquear horário (item do menu) ·
"13:00 · Bruna Reis" (cabeçalho do menu do horário vazio; hora · nome de exibição) · Agora (leitor) · Almoço · Folga ·
Reunião · Curso · Pessoal · "Preencher o motivo" (leitor) · "Fim mudou para HH:MM" (leitor) · "Buscar na agenda, em
desenvolvimento" (leitor) · "A busca na Agenda está em desenvolvimento." · Os demais nomes da versão 2 continuam
(Bloqueio, Bloqueio de horário, Profissional, Data, Início, Fim, Motivo, "Exemplo: almoço", Bloqueio salvo, Bloqueio
excluído, "Excluir este bloqueio?", Exportar, Imprimir, Modo de ver, Equipe, Status, Bloqueios, Mostrar N itens,
estados e erros). **Propostos na E71, fora do `DESIGN.md` até o "sim":** o texto da janelinha de excluir (E71·2·B),
"Sem nome" ou "Profissional" na coluna sem nome (E71·3) e "(2ª vez)" (E71·4·B). Bloqueio sem motivo: "Bloqueio"
(spec e §7b·4, decisão simples). **Saíram:** Ocupado, "Ocupado, HH:MM a HH:MM", "Os filtros valem só para a sua coluna.", "Agendar"
no celular e "Novo" sozinho (E60·2, E60·5). Nenhum texto diz "estúdio" (E47).

## Gravado no `DESIGN.md` nesta versão (ordem do dono: "toda decisao vai pros arquivos correspondentes")
§3 `--id` (linha do agora, E60·3·A) · §5 Ação principal ("+ Adicionar ▾" da Agenda, botão do meio só ícone, "+"
redondo no "Nunca"; E60·1·A, E60·2, E60·5, decisão do Designer) · §5 Adicionar no celular (a Agenda não tem; E72·2·A) · §5
ícone sozinho no botão do meio · §5 barra de baixo · §5 ícones (`users` no Equipe, E60·4 e E70·3·A; ícones da Agenda, E55·3·A) ·
§6 "Adicionar ▾", "Novo agendamento · Bloquear horário" e Equipe · §7 Agenda · **§7b novo: peças e nomes da Agenda**
(E55·3·A, E58·A, E59·A, E60·1 a E60·5) · §8 botões claros `--btn` nos estados (decisão do Designer) · §8b botão do meio
· §10 item 1.

## E63 · Ícone do botão Equipe (pergunta ao dono)
> Fechada pela E70·3·A: `users` (Ficha T7, acima).

- **A** `users`, o mesmo de Clientes na barra: ![](ficha/alternativa-e63-a-users-390.png)
- **B** `user-group` (três pessoas, uma à frente): continua "bonequinhos" e não se confunde com Clientes: ![](ficha/alternativa-e63-b-user-group-390.png)
- **Recomendo B:** um ícone por coisa (`DESIGN.md` §5; Nielsen 4, consistência); com A, "Equipe 3 de 3" e "Clientes" ficam com o mesmo desenho na mesma tela. Descartados: `users-round` (quase igual a `users`), `contact-round` e `square-user-round` (parecem ficha de cliente). Desfaz-se trocando uma linha do `DESIGN.md` §5.

## E70·4 · A profissional vê o botão Equipe? (respondida: E70·4·A, não vê; era a Assumption 6)
- É tela, então é pergunta ao dono antes da construção (`AGENTS.md` §5), não Assumption. O que ela vê da agenda não
  muda: só a própria coluna (E58·A).
- **A** (segue o `DESIGN.md` §6 e a RF-11): o botão não aparece. ![](ficha/t7-e70-4-antes-390.png) ![](ficha/t7-e70-4-antes-1440.png)
- **B:** aparece "Equipe 1 de 1" esmaecido. ![](ficha/t7-e70-4-b-equipe-desativado-390.png) ![](ficha/t7-e70-4-b-equipe-desativado-1440.png)
- **Recomendo A:** um botão sem escolha só ocupa lugar (Nielsen 8). Mensagem: seção "Ficha T7", acima.

## E83 · dia vazio sem Bloquear horário (item 5·0)
> Pergunta aberta (spec §4 "Estados" e §12). Fonte: observação da E81, 29/11/2026: o vazio não deve induzir a bloquear;
> o foco é o novo agendamento. O "Bloquear horário" segue no "+ Adicionar ▾", na folha do botão do meio e no menu do
> horário vazio. Imagens tiradas da tela real (Playwright, banco local), com o bloco do vazio trocado na página para
> cada opção; não é o código final.

- **Antes** (v1 de hoje: "Ainda não há bloqueios neste dia" e "Bloquear horário" com contorno): ![](ficha/e83-antes-390.png) ![](ficha/e83-antes-1440.png)
- **A (recomendada):** ícone `calendar`, "Ainda não há agendamentos neste dia" e "Os agendamentos do dia aparecem
  aqui.", sem botão; "Novo agendamento" com contorno entra quando o Agendamento existir (E70·1·A). Segue o `DESIGN.md`
  §8 (estado vazio com ícone e frase). ![](ficha/e83-a-390.png) ![](ficha/e83-a-1440.png)
- **B:** o mesmo, com "Novo agendamento" com contorno, esmaecido (60 %), e a nota "em desenvolvimento" ao lado
  (`DESIGN.md` §8, botões especiais). Na imagem o esmaecido veio do atributo `disabled`; o código vai usar
  `aria-disabled` (como "Ver equipe"), e o Designer confere na tela construída se fica esmaecido e onde a linha quebra
  em 390 (na imagem, a nota chega quase à borda direita). ![](ficha/e83-b-390.png) ![](ficha/e83-b-1440.png)
- **C, *muda regra aprovada*** (`DESIGN.md` §8 pede estado vazio em toda tela): sem mensagem, só a grade; quem abre não
  sabe se carregou ou se o dia está vazio. ![](ficha/e83-c-390.png) ![](ficha/e83-c-1440.png)
- **Recomendo A:** o foco é o novo agendamento (fala do dono) e não se põe na tela um botão que ainda não funciona
  (Nielsen 8, design minimalista); a frase diz o que vai aparecer. Volta atrás trocando a frase ou pondo o botão depois.
- **Resposta do dono: E83·C** (29/11/2026, https://claude.ai/code/session_018cV8b6MGJqnFC7sdYkFYAX): "E83·C, pq
  racionalmente, é uma agenda, vazio quer dizer que ta "livre" e a pessoa utiliza por clique ou botao de adicionar para
  fazer algum agendamento ou bloqueio, etc.. qdo tem agendamento ja exibe ai.. é simples." Gravada no `DESIGN.md` §8
  como exceção decidida pelo dono ao estado vazio: o dia vazio é só a grade, sem texto e sem botão. Pelo motivo da fala,
  vale também depois do Agendamento, sem o "Novo agendamento" do vazio (E70·1·A): leitura da fala, a confirmar com o
  dono no pedido de merge.

## Para outros papéis (não toco nos arquivos deles)
- **Arquiteto de software:** a grade da E59·A precisa do primeiro e do último item do dia e da hora atual (D17); nada
  novo no banco.
- **Revisor de design:** 2ª rodada da v4 feita (Libera com ressalvas, corrigidas). A 1ª rodada deu Bloqueia ([relatório](https://github.com/alexandrergomes1/crm-citas/blob/feat/agenda/specs/20261128-020000-agenda/revisao-design.md), Parte 1).
- **Analista de requisitos:** o comportamento que saiu desta ficha (seção "Comportamento" e decisões 6 a 8 da versão
  anterior, no histórico do git) vai à spec, com as dúvidas E72; inclui onde fica o bloco do vazio quando o "agora" cai
  na faixa de 09:00 a 13:00.
- **Gerente de projeto:** confere a mensagem E71 antes de enviar.

## Não verificado
- **Revisor de design:** 2ª rodada da v4: Libera com ressalvas; as correções dessas ressalvas (E71·3, E71·4·B, funil
  esmaecido, texto do teto de 200 colunas) não foram reconferidas por ele.
- **Imagens E71:** refeitas com um gerador novo (`gerar-e71.js`), não com o `gerar.js` da v4, que não existe mais.
  Comparei lado a lado com as imagens antigas: mesmas peças, cores e medidas, com diferenças de 1 a 3 px na posição de
  textos dentro dos cartões e das folhas. As imagens que não mudaram continuam do gerador antigo.
- **E71·3:** `user` na bolinha da coluna é um uso novo de um ícone que já existe; não testado com quem usa.
- **Ícone do Equipe (E70·3·A):** `users` igual a Clientes não foi testado com quem usa (se confunde as duas coisas).
- **Botão só ícone da barra:** não testado se quem usa entende que abre "Adicionar" sem o nome escrito.
- **Acessibilidade:** o axe (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) deu 0 violações nas 57 capturas da v4 e
  nas 26 do gerador E71; não vale para o app real. Não testei com leitor de tela, nem a ordem do Tab, nem o ponto "horário vazio"
  com setas, nem zoom de 200 % na rolagem lateral (WCAG 1.4.10). No protótipo, o Fim fechado aponta `aria-controls`
  para uma lista que não existe na página (só a do Início foi desenhada aberta).
- **Contraste:** branco sobre `--id` e `--id` sobre branco calculados à mão (7,0:1); não medidos na imagem.
- **Imagens estáticas:** menus, folhas e listas desenhados abertos no lugar, sem clique; o "agora" é fixo (14:20 e
  21:40); a rolagem da grade alargada até a hora atual foi simulada deslocando a grade.
- **Folha do bloqueio no 390:** com os atalhos em duas linhas, a folha chega ao topo da grade; em telas menores que 844
  de altura ela precisa rolar por dentro (não desenhado).
- **Barra de baixo nas outras telas:** o botão só ícone só foi desenhado na Agenda.
- **Dados:** dia e pessoas fictícios; cartões de agendamento só existem depois da spec do Agendamento.
- **Textos em es e en:** não escritos aqui (arquivos de idioma, na construção).
