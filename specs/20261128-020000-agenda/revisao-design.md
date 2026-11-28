# Revisão de design · agenda

> Relatório literal do Revisor de design, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## Ficha T7 (E70) · 1ª rodada · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen. Veredito geral: Bloqueia. A E70·3 e a E70·4 falham no item 9 do §10. A E70·1 e a E70·2 passam, com ressalvas. A mensagem não pode ir ao dono antes de corrigir as duas. Itens do §10: 1 sim; 2 sim; 3 sim; 4 sim; 5 sim com ressalva (Agenda no 1440 sem busca da tela, coberto só quando o acerto 2 da E70·1 for gravado); 6 sim; 7 em parte (nomes acessíveis e axe não verificáveis em imagem); 8 E70·1, E70·2 e E70·4 não; E70·3 user-group na coluna 'segue o DESIGN.md' sem estar aprovado (E63); 9 não na E70·3 e na E70·4 → Bloqueia. E70·1: Libera com ressalvas (--selRing é nome novo de cor existente; a busca vale nesta spec, vem na spec seguinte E57·B; a B não diz o que acontece com o vazio da v1). E70·2: Libera com ressalvas ('Adicionar na agenda' aparece só como título da folha; o botão continua só ícone, não contradiz a E60·2; a B muda o título da folha 'Adicionar' do §6/E60·5 e o nome lido pelo leitor de tela; falta imagem da C mostrando o que o botão abre em Clientes). E70·3: Bloqueia (A e B também quebram 'um ícone por coisa' e aparecem sem rótulo nem risco; B na coluna errada; A sem link de imagem). E70·4: Bloqueia (B vai contra a RF-11 e aparece sem rótulo nem risco; falta link do 1440). Mensagem: falta 'O que muda' em cada pergunta; links quase só do 390; 'Em dia com' da seção T7 (E66·3) diverge do topo (E65·7). Não verificado: commits d71e870 e 62d00bf; nomes para leitor de tela, ordem do Tab e axe; contraste medido; imagens aprovadas da E55·3·A; ARCHITECTURE.md e processo-sdd.md nesta rodada; teste com quem usa.

## Ficha T7 (E70) · 2ª rodada · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen. Veredito geral: Libera com uma ressalva só de texto. Os dois Bloqueia (E70·3 e E70·4) e as ressalvas da 1ª rodada estão resolvidos. A mensagem pode ir ao dono depois de: (1) a linha 'Revisado por' trazer o veredito; (2) este relatório gravado. Itens do §10: 1 sim; 2 não há; 3 sim; 4 sim; 5 sim (falta de busca na Agenda como regra só desta spec, E57·B, vale com o sim da E70·1); 6 sim; 7 em parte (leitor de tela e axe não verificados); 8 só nas opções laterais, rotuladas ('Adicionar na agenda', 'Cliente', user-group, --selRing nome novo de cor existente); 9 sim nas quatro decisões. E70·1: Libera. E70·2: Libera. E70·3: Libera (o Bloqueia saiu). E70·4: Libera (o Bloqueia saiu). Mensagem no molde; falta só o veredito na linha 'Revisado por'. Fora do escopo: topo da ficha, linhas 12–13, ainda diz 'A v4 ainda não foi revista'. Não verificado: commit d558e97; leitor de tela, ordem do Tab e axe; contraste medido; imagens da E55·3·A; ARCHITECTURE.md e processo-sdd.md nesta rodada; teste com quem usa.

## Ficha v4 inteira (3ª rodada da T7 · 1ª da v4 inteira) e ADR 0006 D12, D17, D18 · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen

### Parte 1 · Ficha v4 inteira · 3ª rodada da T7 / 1ª da v4 inteira · 28/11/2026

**Veredito geral: Bloqueia.** Três pontos falham no item 9 do §10: o canto do horário vazio, o "Equipe 0 de 0" e o texto da janelinha de excluir. A ficha não está pronta para pedir o "sim" do dono à v4 inteira. Conferi as 59 imagens da v4 (as das linhas 159 a 190). As da T7 ficam com o veredito da 2ª rodada.

#### Ponto obrigatório: canto 10 no horário vazio

O `DESIGN.md` §4 (linha 59) dá canto 10 só ao "cartão da Agenda (agendamento e bloqueio)" (E70·1·A). O §7b·13 (linha 169) diz como é o horário vazio escolhido, "`--btn` com o anel do escolhido", e não diz o canto. O canto dele não está escrito em lugar nenhum.

| Imagem | O que tem canto 10 | O que não deveria ter | Segue o §4? |
|---|---|---|---|
| `agenda-horario-vazio-390.png` | cartões (certo) e o horário 13:00–14:00 escolhido | o horário escolhido (aparenta canto 10, igual ao cartão) | **não** |
| `agenda-horario-vazio-1440.png` | igual | igual | **não** |
| `bloqueio-criar-1440.png` | igual (o escolhido continua visível atrás do painel) | igual | **não** |
| `bloqueio-criar-390.png` | só os cartões; a folha cobre o escolhido | — | sim |

- Também diverge do texto da própria ficha. A decisão 6 (`ficha-visual.md:219`) diz "no desenho do escolhido do seletor". Pelo §4 e pelo §8b, o escolhido do seletor é uma pílula de fundo branco, não um retângulo `--btn` de canto 10.
- **Volta ao Designer de produto.** O canto do horário vazio entra como decisão na mensagem da v4: a proposta "canto 10, igual ao cartão" vai com o rótulo de peça nova e só entra no §4 depois do "sim". Se o dono aprovar, as 3 imagens ficam como estão. Se não, o Designer refaz as 3. Ele também corrige o texto da decisão 6 (linha 219).

#### Itens 1 a 9 do §10 (ficha inteira)

1. **Uma peça preta, "+ Adicionar" com contorno:** sim. No computador, "+ Adicionar ▾". No celular, o círculo do meio. Folha, painel e janelinha têm o próprio preto (§8b). Na Agenda do celular não há "+ Adicionar" no topo (§5).
2. **Controle direto sobre o fundo cinza:** não há. A barra da grade e a grade ficam em blocos brancos.
3. **Tipos e nomes do §5 e §6:** em parte.
   - `agenda-sem-profissional-390/1440.png` mostra "Equipe 0 de 0" esmaecido. O §6 (linha 115) diz que "Equipe" só aparece para quem vê mais de uma coluna. É também o desenho do botão sem escolha esmaecido que o dono recusou na E70·4 (opção B). A linha 281 da ficha repete o erro.
   - O texto curto do bloqueio, "09:00 Bloqueio" e "12:15 Bloqueio" (`agenda-dia-dona-1440.png`, `agenda-celular-pior-caso-*`), não está definido no §7b·4, que só tem "Bloqueio · <motivo>". Bloqueio sem motivo também não está.
4. **Azul, âmbar e contadores:** sim. Azul só na linha do agora, no menu e na barra de baixo. Âmbar só em Reservado. A pílula está no funil e no "Filtros 1". O "6 de 7" e o "+3" seguem o §7b.
5. **Busca, filtros, ordenar, categoria:** sim. Sem busca da tela na Agenda (E70·1·A), lupa "em desenvolvimento" no celular, filtros no botão, sem Ordenar.
6. **Título:** sim. "Agenda".
7. **Toque, contraste, nomes acessíveis; estados:** em parte. Vazio, sem resultado, carregando e erro existem. Toque, leitor de tela e sombra do painel não dá para conferir em imagem.
8. **Peça, cor ou nome fora do `DESIGN.md`:** sim, há três:
   - o canto do horário vazio;
   - o texto "Bruna Reis · sáb, 28 nov · 12:00–13:00. O horário fica livre na agenda." (`bloqueio-excluir-confirmar-390/1440.png`), que não está nos nomes do §7b (linhas 175–187) nem na spec;
   - o "Equipe 0 de 0" no estado sem profissional.
9. **Tudo com código ou "decisão do Designer":** não, pelos mesmos três pontos → **Bloqueia**.

#### Veredito por seção

| Seção (linhas da `ficha-visual.md`) | Veredito | Achado e a quem volta |
|---|---|---|
| Topo (1–16) | Libera com ressalvas | O "Em dia com: E70" é igual no `DESIGN.md`, spec, plano e tarefas. As linhas 12–13 ainda dizem "o resto da v4 ainda não foi revisto": precisam trazer este veredito e o link. **Documentador** (grava este relatório), **Designer** (a linha). |
| Ficha T7 (20–133) | Libera (3ª rodada) | Nada novo. A 2ª rodada vale. |
| Respostas E59/E60 (137–143) | Libera | — |
| Decisões do Designer v4 (145–151) | Libera | — |
| Imagens · antes (159, 163) | Libera | — |
| Imagens · dia dona e profissional, "+ Adicionar" aberto, grade alargada (2), pior caso, dia v1, carregando, erro, teto, Opções, lupa, Modo de ver, Equipe, Filtros (164–183) | Libera com ressalvas | Texto curto do bloqueio sem regra (item 3). **Designer**: escrever no §7b, com o código, ou tirar. |
| Imagens · horário vazio (167) | **Bloqueia** | Canto 10 (acima). Ressalva: `agenda-horario-vazio-390.png` mostra a linha "Sáb, 28 nov" na folha, que o §7b·13 não prevê e a versão 1440 não tem. **Designer**. |
| Imagens · vazio v1, vazio, sem resultado (172, 173, 176) | Libera com ressalvas | Nas 6 imagens, o bloco do estado vazio corta as linhas da grade de forma irregular e interrompe a linha do agora, que pelo §7b·12 vai na largura das colunas. **Designer**. |
| Imagens · sem profissional (177) | **Bloqueia** | "Equipe 0 de 0" contra o §6 e a E70·4·A. **Designer**: tira o botão ou leva a pergunta ao dono. |
| Imagens · bloqueio criar, lista de horários, profissional, conflito, excluído (184–188, 190) | Libera, menos `bloqueio-criar-1440.png` | `bloqueio-criar-1440.png` cai no Bloqueia do canto 10. |
| Imagens · bloqueio editar (187) | Libera com ressalva | Em `bloqueio-editar-390.png`, o menu do ⋮ não está preso ao ⋮, cobre o campo Profissional e deixa "Excluir" deslocado numa caixa grande. **Designer**. |
| Imagens · excluir, janelinha (189) | **Bloqueia** | Texto do corpo fora do §7b (item 8). Ressalva: no 1440 a janelinha fica sobre a grade, mas a linha 189 diz "sobre o painel". **Designer**: propor o texto ao dono ou tirar; acertar a posição. |
| Decisões do Designer v3 (197–240) | Libera com ressalva | Decisão 6, linha 219 ("desenho do escolhido do seletor"). **Designer**. |
| Comportamento (242–281) | Libera com ressalva | O `processo-sdd.md` etapa 6 manda comportamento para a spec ("a ficha não é fonte para construir"), e aqui fica uma 2ª fonte. A linha 281 já diverge do §6. **Analista de requisitos** confere se está tudo na spec; **Designer** enxuga. |
| Nomes e peças (283–316) | Libera com ressalva | Falta o texto da janelinha (ou ele sai da imagem). **Designer**. |
| Gravado no `DESIGN.md` (318–324), E63 (326–331), E70·4 (333–338) | Libera | Registros fechados. |
| Para outros papéis e Não verificado (340–361) | Libera com ressalva | As linhas 343 e 347 ainda dizem que a v4 não foi revista. **Designer**. |

#### Pronta para o "sim" à v4 inteira?

**Não.**
1. Os três Bloqueia acima precisam ser resolvidos, ou levados ao dono como decisão.
2. Não há mensagem da v4 no molde "Ficha visual" (`docs/moldes/pergunta.md`). A ficha só tem a mensagem da T7. Falta:
   - o bloco "▶ PRECISA DE VOCÊ" com até 4 decisões (candidatas: o canto do horário vazio e o texto da janelinha);
   - as imagens de antes e depois com link;
   - o "Revisado por" com este veredito e o link do `revisao-design.md`;
   - "Como voltar atrás" e "Responda".

   Volta ao **Designer**; o **Gerente de projeto** confere antes de enviar.

### Parte 2 · ADR 0006 · D12, D17, D18

| Decisão | Veredito | Achado (arquivo:linha) e a quem volta |
|---|---|---|
| D12 (`0006:45`) | Libera com ressalvas | Combina com o §7b e o §5: menu e folha reusados, peças em `src/app/ui/`. Duas ressalvas: (1) "o seletor de horários reusa `CampoSelecao`, **salvo pedido da ficha**" põe a ficha como fonte para construir, contra o `processo-sdd.md` etapa 6. Deve citar o `DESIGN.md` §7b·14. (2) A lista de peças omite as do §7b que também são novas: atalhos de motivo (15), campo só leitura (9), aviso do teto (8), cartão "+N" (5), lupa esmaecida (16). Precisa dizer onde moram. O "horário vazio escolhido" depende da Parte 1. **Arquiteto de software**. |
| D17 (`0006:58`) | Libera com ressalva | Confere com a spec (RF-14, `spec.md:154`; RN-11, `spec.md:173`) e com o §7b·2 e §7b·12: alarga até a hora atual, linha só no dia de hoje, anda a cada minuto. Ressalva de rastreio: o §7b·2 cita a D17 para a regra de rolagem ("abre em 08:00… senão a um terço do alto"), que a D17 não contém. A D17 também não cita a E60·3·A ao lado da E59·A. **Arquiteto** acrescenta a rolagem, ou o **Designer** tira a citação. |
| D18 (`0006:64`, `0006:76`) | **Bloqueia** | "A tela aberta entrega as opções por um contexto" e a consequência "toda tela nova… entrega as próprias opções à folha 'Adicionar'" contrariam a E70·2·A e o §5 (`DESIGN.md:68`): o botão do meio "cria na agenda em qualquer tela", e o "+ Adicionar" do topo cria o item da tela. Cada tela entregar as próprias opções é a opção C, que o dono não escolheu. Parte da D18 confere com o §8b: o botão em si (círculo 52 `--ink`, `calendar-plus`, `aria-label`, `aria-haspopup="dialog"`, `aria-expanded`) e "Bloquear horário" levando à `/agenda` sem nada na URL. A linha 8 do ADR não cita a E70; a linha 27 ainda diz "qual deles na E63", já fechada pela E70·3·A. **Arquiteto de software**: reescrever a D18 e as Consequências pela E70·2·A. |

**Não verificado:**
- CSS real do protótipo: o canto do horário vazio foi medido a olho na captura 2×, não no código.
- Sombra do painel de 480, do menu e da lista de horários (pouco visível nas capturas).
- Toque de 44/40, ordem do Tab, leitor de tela e axe.
- Contraste medido nas imagens.
- As 3 correções da 3ª rodada da v3 citadas nas linhas 12 e 347 (não li o relatório da v3).
- Se o `CampoSelecao` atual dá a lista do §7b·14.
- Se a spec já tem todo o comportamento das linhas 242–281.
- Teste com quem usa: `users` igual a Clientes e o botão do meio só com ícone.
- Imagens da T7: mantive a 2ª rodada, sem reabrir uma por uma.

Arquivos: `/home/user/crm-citas/specs/20261128-020000-agenda/ficha-visual.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha/` · `/home/user/crm-citas/DESIGN.md` · `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` · destino do relatório: `/home/user/crm-citas/specs/20261128-020000-agenda/revisao-design.md`

## Ficha v4 inteira · 2ª rodada da v4 (4ª da T7) e ADR 0006 D12, D17, D18 · 2ª rodada · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen

## Parte 1 · Ficha v4 inteira · 2ª rodada da v4 (4ª da T7) · 28/11/2026

**Veredito da ficha: Libera com ressalvas.** Os 3 Bloqueia da 1ª rodada estão resolvidos, e as ressalvas daquela rodada também.

**A ficha ainda não pode ir ao dono.** Há duas contradições com a spec (ficam fora da ficha, voltam ao Analista de requisitos) e três acertos curtos de texto. A lista do que falta está no fim desta parte.

Material conferido:
- `ficha-visual.md` (topo, seção E71, decisões v3, nomes).
- As imagens refeitas: `agenda-horario-vazio-390/1440`, `bloqueio-criar-1440`, `bloqueio-excluir-confirmar-390/1440`, `agenda-sem-profissional-390/1440`, `agenda-vazio-v1-390`, `agenda-vazio-1440`, `agenda-sem-resultado-390` e `bloqueio-editar-390`.
- As novas: `e71-1-b-canto-10-390`, `e71-2-antes-390`, `e71-3-a-*`, `e71-3-b-*` e `e71-4-a/b-*` (390 e 1440).
- Spec §5 e §12 (E72).

### Os 3 Bloqueia da 1ª rodada

| Bloqueia | Agora | Situação |
|---|---|---|
| Canto 10 no horário vazio | Virou a E71·1. A imagem principal mostra pílula (`agenda-horario-vazio-390/1440`, `bloqueio-criar-1440`). O canto 10 fica ao lado, com o rótulo e o risco (`e71-1-b-canto-10-390`; o 1440 é o `e71-1-antes-1440`). A decisão 6 (`ficha-visual.md:325-327`) foi corrigida. | resolvido |
| "Equipe 0 de 0" | O botão saiu nas duas larguras (`agenda-sem-profissional-390/1440`), como manda o §6. | resolvido na ficha (a spec ainda diverge, ver abaixo) |
| Texto da janelinha de excluir | Virou a E71·2. A imagem principal mostra só "Excluir este bloqueio?". O texto novo fica ao lado, com o rótulo. | resolvido |

As ressalvas da 1ª rodada também estão resolvidas:
- A folha do horário vazio já não traz a data.
- O bloco do vazio ocupa faixas de hora inteiras e não corta a linha do agora.
- O ⋮ do bloqueio no celular abre a folha "Opções" com Excluir em vermelho.
- O texto da janelinha "sobre o painel" foi corrigido.
- O comportamento saiu da ficha (`ficha-visual.md:345-347`).
- As linhas "Revisado por" e "Não verificado" foram atualizadas.

### Itens 1 a 9 do §10 (ficha inteira, com a E71)

1. **Uma peça preta:** sim. Nas telas novas, as peças pretas são o botão do meio, "+ Adicionar ▾" e o Salvar da camada aberta.
2. **Controle direto sobre o fundo cinza:** não há.
3. **Tipos e nomes do §5 e §6:** sim. O Equipe some no sem profissional. O ⋮ do celular abre uma folha (§8). A lista de horários segue o §7b·14.
4. **Azul, âmbar e contadores:** sim. Nada mudou aqui.
5. **Busca, filtros, ordenar, categoria:** sim.
6. **Título:** sim.
7. **Toque, contraste, nomes acessíveis; estados:** em parte. Os estados existem. Toque, leitor de tela e contraste não dá para conferir em imagem.
8. **Peça, cor ou nome fora do `DESIGN.md`:** só nas opções ao lado, todas rotuladas: canto 10, o texto da janelinha, "Sem nome", "Profissional" e "(2ª vez)". As imagens principais não têm nada fora. Na E71·3, nenhuma opção segue o livro, e as duas estão marcadas, como pede o §10 item 9.
9. **Tudo com código ou rótulo:** sim, com uma ressalva. O `user` na bolinha da coluna sem nome é um uso novo de um ícone que já existe. O §5 diz "um ícone por coisa; o mapa de ícones entra aqui com aprovação do dono". A tabela (`ficha-visual.md:47`) e a mensagem (`:105-108`) falam só em "texto novo". O rótulo deve dizer também "ícone `user` num lugar novo (§5)". Volta ao **Designer de produto**.

### Veredito por seção

| Seção (linhas da `ficha-visual.md`) | Veredito | Achado e a quem volta |
|---|---|---|
| Topo (1–23) | Libera | "Em dia com: E70" igual no `DESIGN.md`, spec, plano e ficha. As linhas 12–15 ainda dizem "2ª rodada: pendente": trocar pelo veredito desta rodada. **Designer**. |
| E71·1 canto (45) | Libera | Pílula na principal, canto 10 ao lado com o rótulo e o risco. |
| E71·2 janelinha (46) | Libera | — |
| E71·3 coluna sem nome (47) | Libera com ressalvas | (1) O rótulo do ícone `user` (item 9). (2) A RF-21 (`spec.md:161`) põe o texto em 5 lugares: topo da coluna, topo do menu do horário vazio, campo Profissional, lista do Equipe e leitor de tela. As imagens só mostram o topo da coluna. Basta dizer na decisão que vale nos 5 lugares. (3) Depende da E72·3 (ver abaixo). **Designer**. |
| E71·4 hora repetida (48) | Libera com ressalvas | A opção B diz que vale também na coluna das horas da grade, mas isso não foi desenhado (o próprio "Não verificado" da ficha, linha 424, admite). A mensagem (`:111-115`) também não fala da grade, e o molde proíbe "resumo que esconde o que muda". **Designer**: desenhar a grade, ou tirar a grade da B e deixar só a lista. |
| Corrigido sem pergunta (60–76) | Libera | A ressalva do sem profissional vai na coerência com a spec, abaixo. |
| Sim do dono (78–86) | Libera | — |
| Mensagem E71 (88–123) | Libera com ressalvas | O molde "Ficha visual" está cumprido: código e tela, papel e norma, "▶ PRECISA DE VOCÊ", 4 decisões com o que é, o que muda, opções e recomendação, links 390 e 1440, "Como voltar atrás", "Responda" e "Só para informar". Faltam três coisas: (1) o "Revisado por" com este veredito (`:117`); (2) a grade na E71·4·B; (3) juntar com a E72 numa mensagem só (ver abaixo). **Designer** e **Gerente de projeto**. |
| Imagens refeitas e novas | Libera | Conferidas uma a uma. Nenhuma precisa ser refeita para ir ao dono, salvo a grade da E71·4·B, se o Designer mantiver a grade nessa opção. |
| Decisões v3 (318–343) e Nomes (349 em diante) | Libera | — |

### Coerência da ficha com a spec (E71 × E72)

- **E71·3 × E72·3 (`spec.md:288-292`): as duas não se contradizem, mas tratam do mesmo ponto.**
  - A E72·3 pergunta "texto igual para todas" × "com número".
  - A E71·3 pergunta quais palavras ("Sem nome" × "Profissional") e já supõe "igual para todas": nenhuma imagem mostra número.
  - Se o dono escolher E72·3·B, as imagens e o texto da E71·3 deixam de valer.
  - Ir em duas mensagens repete a pergunta e fere o molde ("uma mensagem por parada").
  - **Volta ao Analista de requisitos e ao Designer**, com o Gerente de projeto. Recomendo juntar numa pergunta só, na mesma mensagem: primeiro "igual × com número", depois as palavras. Também serve juntar tudo na E71·3.
- **Nota "só para saber" da E72·3 × E71·4: contradizem-se.**
  - A spec diz, em `spec.md:293-296`: "cada uma leva um rótulo que a distingue da outra… Não há escolha aqui".
  - Mas a E71·4·A, que é a opção que segue o `DESIGN.md`, deixa "01:00" igual nas duas vezes.
  - Se o dono escolher A, a spec fica errada.
  - **Bloqueia na spec, não na ficha. Volta ao Analista de requisitos.** A nota deve dizer que o rótulo depende da E71·4.
- **RF-24 (`spec.md:164`) e E72·1(d) (`spec.md:278-279`) × §6 e a imagem refeita: contradizem-se.**
  - A spec propõe "Hoje, Dia ▾, **Equipe**, Filtros e o funil esmaecidos" no sem profissional.
  - O §6 (E70·4·A) e a imagem refeita tiram o Equipe.
  - Além disso, em `agenda-sem-profissional-390.png` o funil não aparece esmaecido.
  - Com o "sim" à E72·1·A, o dono aprovaria um texto contra o §6 e contra a imagem.
  - **Bloqueia na spec. Volta ao Analista de requisitos:** tirar "Equipe" da RF-24, da E72·1(d) e da CA-17. Quanto ao funil, o Designer acerta a imagem ou o Analista tira o funil da RF-24.

### A ficha pode ir ao dono?

**Ainda não.** Vai assim que estas 4 coisas estiverem feitas:
1. O Analista corrige a RF-24, a E72·1(d) e a CA-17 (sem o Equipe), e a nota da E72·3 sobre a hora repetida.
2. A E71·3 e a E72·3 vão juntas, numa mensagem só, com a ordem certa.
3. A E71·4·B desenha a grade ou deixa de citá-la.
4. O "Revisado por" traz este veredito e o link do `revisao-design.md`; as linhas 12–15 também.

Nenhuma imagem principal precisa ser refeita.

## Parte 2 · ADR 0006 · D12, D17, D18 · 2ª rodada

| Decisão | Veredito | Achado (arquivo:linha) |
|---|---|---|
| D12 (`0006:59`) | Libera | A ficha saiu das fontes (agora só a spec e o `DESIGN.md`). A lista cobre as peças do §7b que faltavam: "+N", aviso do teto, campo só leitura, atalhos, lupa e Lista de espera. A `lista-horarios.tsx` virou peça nova, com o motivo. Três peças dependem de respostas do dono: o canto do horário vazio (E71·1), o rótulo "(2ª vez)" na lista (E71·4) e o `user` na bolinha da coluna sem nome (E71·3). A D14 e a D15 já dizem isso; a D12 pode citar as três numa linha. |
| D17 (`0006:72`) | Libera | A regra da rolagem do §7b·2 entrou na D17, com a função pura e a prova sem salto. A E60·3·A está citada. Confere com a RF-14 e a RN-11 (`spec.md:154`, `:180`). |
| D18 (`0006:78`, `0006:106-110`) | Libera | O Bloqueia saiu. As opções são fixas no layout, "nenhuma tela entrega opções à folha", e o "+ Adicionar" do topo cria o item da tela (E70·2·A). A consequência da linha 106 foi reescrita no mesmo sentido. O botão segue o §8b, e não há nada na URL. |

**Não verificado:**
- Não abri as imagens de antes da E71 (`e71-1-antes-*`, `e71-2-antes-1440`): por nome e por legenda, são as imagens antigas que vi na 1ª rodada.
- `agenda-vazio-v1-1440`, `agenda-vazio-390` e `agenda-sem-resultado-1440` refeitas: não abertas. Conferi só os pares delas.
- Se o Filtros do 1440 no sem profissional está esmaecido (na captura, a diferença de tom não se decide).
- Canto e sombra medidos no CSS: tudo foi conferido a olho, na captura 2×.
- Toque de 44/40, ordem do Tab, leitor de tela, o "segunda vez" para o leitor e o axe.
- Contraste medido.
- Se o `user` já está em `icone.tsx` (E47·2·A).
- Se os commits bb3ad5a, 484a2e2, 9e5722a e f624ec8 são os que estão na pasta: li o estado atual dos arquivos, sem `git`.
- Teste com quem usa.

Arquivos: `/home/user/crm-citas/specs/20261128-020000-agenda/ficha-visual.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/spec.md` · `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha/` · destino do relatório: `/home/user/crm-citas/specs/20261128-020000-agenda/revisao-design.md`

## Gravação da resposta E71 · 3ª rodada da v4 · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen

### Parte 1 · Gravação da resposta E71 no `DESIGN.md` e as 7 imagens · 3ª rodada da v4 · 28/11/2026

**Veredito: Libera com ressalvas, menos dois pontos que Bloqueiam:** o §7b·14 (`DESIGN.md:170`) e as imagens `bloqueio-dia-25h-390/1440`. Os dois são a mesma questão: o dia de 25 h ainda depende de uma confirmação do dono e de uma decisão sobre o Fim. O resto da gravação diz o mesmo que a fala do dono e cita o código.

Conferi:
- a fala e a leitura em `resposta-e71-e73.md`;
- o `DESIGN.md` (linhas 3, 5, 59, 69, 96, 159, 160, 169, 170, 187);
- a seção "Resposta E71" da ficha (`ficha-visual.md:26-42`);
- `agenda-horario-vazio-390/1440`, `bloqueio-criar-1440`, `bloqueio-dia-25h-390/1440` e `e71-1-a-pilula-1440`.

#### Cada linha nova do `DESIGN.md` × a resposta do dono

| Linha | Cita o código? | Diz o mesmo que a resposta, sem nada além? | Veredito |
|---|---|---|---|
| `:3` "Em dia com: E72" | — | Sim. Mas o plano e as tarefas ainda dizem E70 (ver abaixo). | Libera com ressalva |
| `:5` aprovação, com a fala literal e "[...]" no lugar da E73 | sim | Sim. O que o "[...]" corta é a E73, que não é tela. | Libera |
| `:59` §4, "horário vazio escolhido da Agenda 10" | E71·1·B | Sim. | Libera |
| `:69` §5, sem "+ Adicionar" no topo da Agenda do celular, "aprovada pelo dono" | E72·2·A | Sim. | Libera |
| `:96` §5 ícones, `user` com "Sem nome" | E71·3·A | Sim. Ressalva: a frase seguinte, "Um ícone por coisa… (exceção do dono: `users`…)", não cita o `user` em dois lugares (Sua conta sem e-mail e coluna sem nome). Dá para dizer que é a mesma coisa (pessoa sem identificação), mas vale uma palavra para não virar dúvida na construção. **Designer de produto**. | Libera com ressalva |
| `:159` §7b·3, "Sem nome", `user`, igual para todas, os 5 lugares, nunca o e-mail | E71·3·A | Sim. | Libera |
| `:160` §7b·4, bloqueio sem motivo | "decisão do Designer" | Pode, pelo §10 item 9. Estava na tabela "Corrigido sem pergunta" da ficha, que o dono aprovou com o "sim à ficha". Pode citar "sim à ficha, E71" ao lado. | Libera |
| `:169` §7b·13, canto 10 igual ao cartão | E71·1·B | Sim. | Libera |
| `:170` §7b·14, dia de 25 h | E71·4 com o ajuste | **Vai além do que o dono confirmou.** A fala diz só "exibir uma única vez" e "o horário marcado já deve ser considerando o horário de verão". A parte "1ª passagem do relógio, e a 2ª passagem não é oferecida" é uma leitura, que a própria resposta (`resposta-e71-e73.md:10`) e a ficha (`ficha-visual.md:40-42`) marcam "a confirmar com o dono". No `DESIGN.md` ela aparece como regra pronta, sem essa marca. Construir por ela agora seria construir sobre o que o dono ainda não confirmou. | **Bloqueia** |
| `:187` §7b nomes, aviso do teto de 200 e "Sem nome" | "sim à ficha v4, E71" e E71·3·A | Sim. O texto do teto foi mostrado na mensagem (`ficha-visual.md:162-163`) e entrou com o "sim". Não há imagem com essas palavras: a peça é a mesma de `agenda-teto-*`. | Libera |

**Volta ao Designer de produto:** marcar a linha `:170` "(leitura a confirmar com o dono, E71·4)" até a confirmação, ou tirar a leitura e deixar só a fala do dono.

#### As 7 imagens × o `DESIGN.md` atualizado

| Imagem | Segue? | Achado |
|---|---|---|
| `agenda-horario-vazio-390.png` | sim | O horário escolhido tem canto 10, igual ao cartão (§4 e §7b·13). A folha mostra só "13:00 · Bruna Reis". |
| `agenda-horario-vazio-1440.png` | sim | Igual. |
| `bloqueio-criar-1440.png` | sim | O escolhido aparece atrás do painel, com canto 10. |
| `e71-1-a-pilula-390/1440.png` | só registro | A pílula da opção que o dono não escolheu. Abri a de 1440. Na ficha ela está só na coluna das opções (`ficha-visual.md:62`). |
| `bloqueio-dia-25h-390.png` | **não (item 9)** | A lista de horários mostra cada hora uma vez, sem rótulo, como diz a linha `:170`. Mas o Fim mostra 02:00 para um Início 01:00, e esse comportamento não está escrito em lugar nenhum (análise abaixo). |
| `bloqueio-dia-25h-1440.png` | **não (item 9)** | Igual. |

#### Ponto aberto: o Fim com Início 01:00 no dia de 25 h

Em 25 out 2026, `Europe/Lisbon`, às 02:00 de verão o relógio volta para 01:00 de inverno.

- **Início 01:00 da 1ª passagem = 00:00 UTC. A RN-10 manda Fim = Início + 1 h = 01:00 UTC.** Na hora local, isso é 01:00 de inverno, a 2ª passagem, que a lista não oferece (§7b·14). A regra e a lista se contradizem.
- **A imagem mostra Fim 02:00 = 02:00 UTC: o bloqueio dura 2 h reais.** Na tela aparece "01:00–02:00", que parece 1 h. A pessoa não percebe que bloqueou o dobro (Nielsen 1, o estado do sistema à vista).
- **O mesmo vale para todo Início de 01:00 a 01:45.** Nenhuma duração entre 45 min e 2 h pode ser escolhida a partir desses horários: depois de 01:45 a lista pula para 02:00, que fica 1 h 15 min depois em tempo real.
- **A grade desse dia não está decidida.** O §7b·14 só fala da lista. O "exibir uma única vez" do dono pode valer também para a coluna das horas da grade, e a ficha tinha escrito "a grade não muda".

**Volta ao Analista de requisitos e ao Arquiteto de software**, para a RN-10 e a D15 do ADR 0006 (a D15 ainda diz "depende da resposta do dono"). Como é o que a tela mostra e quanto dura o bloqueio, a escolha vai ao **dono**, na mesma mensagem que confirma a leitura da E71·4. Opções a pôr na mensagem, sem recomendar aqui:
- (a) Fim 02:00, com a duração real mostrada na tela;
- (b) Fim parado na última hora antes do salto (01:45);
- (c) só no Fim, oferecer a 2ª passagem, o que quebra o "uma vez só".

Junto, perguntar se o "uma única vez" vale também para a grade.

Depois disso, o Designer refaz `bloqueio-dia-25h-390/1440` com o que for decidido, ou põe na imagem o rótulo "Fim: a decidir".

#### Itens 1 a 9 do §10 (linhas novas e as 7 imagens)

1. **Uma peça preta:** sim (botão do meio, "+ Adicionar ▾", Salvar do painel e da folha).
2. **Controle direto sobre o fundo cinza:** não há.
3. **Tipos e nomes do §5 e §6:** sim.
4. **Azul, âmbar e contadores:** sim.
5. **Busca, filtros, ordenar, categoria:** sim.
6. **Título:** sim.
7. **Toque, contraste, nomes acessíveis:** em parte; não dá para conferir em imagem.
8. **Peça, cor ou nome fora do `DESIGN.md`:** sim, nas imagens do dia de 25 h: o Fim 02:00 segue uma regra que não está escrita.
9. **Tudo com código e igual à resposta do dono:** não no §7b·14 (grava como regra uma leitura ainda a confirmar) e nas imagens do dia de 25 h → **Bloqueia** nesses dois pontos. O resto, sim.

#### Coerência da gravação

- **"Em dia com" não está igual nos 5 arquivos.** Spec, ficha e `DESIGN.md` dizem E72. O plano e as tarefas (`plan.md:3`, `tasks.md:3`) ainda dizem E70, mas a leitura da resposta pede os 5 iguais. O portão 7b não passa assim. Volta ao **Arquiteto de software** (plano e tarefas), com o **Documentador**.
- **A ficha diz duas coisas sobre o seu estado.** A seção "Mensagem ao dono (pronta; sai depois da conferência do Gerente de projeto)" (`ficha-visual.md:128`) ainda diz que a mensagem vai sair, mas a mensagem já foi respondida (`:44`). Volta ao **Designer**.

#### Próximos passos

O "sim" à ficha v4 já foi dado, então a ficha não volta ao dono. Para a confirmação da E71·4 vai uma mensagem curta, com o Fim do dia de 25 h e o escopo da grade. Até essa resposta, a construção da lista de horários e da grade no dia de 25 h fica parada. O resto da Agenda pode seguir no portão 7b depois que o "Em dia com" estiver igual nos 5 arquivos.

### Parte 2 · ADR 0006

Nada novo nesta rodada para a D12, a D17 e a D18 (continuam Libera, da 2ª rodada). A D15 precisa ser atualizada pela resposta E71·4 e pela decisão do Fim no dia de 25 h (acima). Volta ao **Arquiteto de software**.

**Não verificado:**
- `e71-1-a-pilula-390.png`: não abri (só a de 1440).
- Se o commit 6fbaa48 e o 90c88e1 são o que está na pasta: li o estado atual dos arquivos, sem `git`.
- Canto 10 medido no CSS: conferi a olho, na captura 2×.
- O que o leitor de tela lê na lista do dia de 25 h e no Fim.
- Toque, contraste e axe das 7 imagens.
- Se a mensagem enviada ao dono trazia os 5 lugares da E71·3 (a leitura diz que sim; não vi a mensagem enviada).
- Se `user` já existe em `icone.tsx`.
- Como a grade e os cartões aparecem no dia de 25 h (não desenhado).
- Teste com quem usa.

Arquivos: `/home/user/crm-citas/DESIGN.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha-visual.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha/bloqueio-dia-25h-390.png` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha/bloqueio-dia-25h-1440.png` · `/home/user/crm-citas/specs/20261128-020000-agenda/plan.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/tasks.md` · `/home/user/crm-citas/docs/adr/0006-agenda-tempo-idiomas-e-tetos.md` · destino do relatório: `/home/user/crm-citas/specs/20261128-020000-agenda/revisao-design.md`

## Ficha v4 · 4ª rodada · conferência do commit c29726d · 28/11/2026

Papel: Revisor de design · Norma: WCAG 2.2 e heurísticas de Nielsen

**Veredito: Libera, com uma ressalva.** Os dois Bloqueia da 3ª rodada saíram. A lista e a grade do dia de 25 h ficam paradas até a E74.

| Ponto | O que está agora | Veredito |
|---|---|---|
| Bloqueia 1 · `DESIGN.md:170` (§7b·14) | O que é do dono vem como fala literal da E71·4. A leitura (1ª passagem, sem a 2ª, sem rótulo) e "o Fim e a grade nesse dia" estão marcados "(leitura a confirmar com o dono, E74)". A regra deixou de parecer pronta. | **saiu** |
| Bloqueia 2 · `bloqueio-dia-25h-390/1440` | A legenda da ficha diz "Fim no dia de 25 h: a decidir (E74)" (`ficha-visual.md:39` e `:336`). Ressalva: a imagem continua mostrando "Fim 02:00" sem marca nela. Vale, porque a ficha não é fonte para construir e o `DESIGN.md:170` também marca o ponto. Quando a E74 for respondida, o **Designer de produto** refaz as duas imagens. | **saiu** |
| `DESIGN.md:96` | A exceção do `user` (Sua conta sem e-mail e coluna sem nome) entrou ao lado da exceção do `users`, com o código E71·3·A. | Libera |
| `DESIGN.md:160` | Cita "com o 'sim à ficha', E71". | Libera |
| `ficha-visual.md:128` | "Mensagem ao dono (respondida em 28/11 (E71))". | Libera |
| "Em dia com" | E72 nos 5 arquivos (spec, plano, tarefas, ficha, `DESIGN.md`). | Libera |

**Itens 1 a 9 do §10:**
- Itens 1 a 6: sem mudança desde a 3ª rodada; sim.
- Item 7: em parte; não dá para conferir em imagem.
- Item 8: nada fora do `DESIGN.md`. O dia de 25 h está marcado "a decidir".
- Item 9: sim.

**Volta a outro papel:**
- **Analista de requisitos e Arquiteto de software:** a RN-10 e a D15 do ADR 0006 no dia de 25 h, depois da E74 (o item da 3ª rodada continua aberto).

**Não verificado:**
- `bloqueio-dia-25h-1440.png`: não reabri; conferi a 390 e a legenda.
- Se o commit c29726d é o que está na pasta: li os arquivos, sem `git`.
- A mensagem da E74 ao dono (não vi).
- Toque, contraste, leitor de tela e axe.
- Teste com quem usa.

Arquivos: `/home/user/crm-citas/DESIGN.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha-visual.md` · `/home/user/crm-citas/specs/20261128-020000-agenda/ficha/bloqueio-dia-25h-390.png` · destino do relatório: `/home/user/crm-citas/specs/20261128-020000-agenda/revisao-design.md`
