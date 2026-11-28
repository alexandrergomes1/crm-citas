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
