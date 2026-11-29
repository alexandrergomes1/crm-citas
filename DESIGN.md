# DESIGN.md · design system do crm-citas

> **Em dia com:** E81 (29/11/2026)
>
> **Aprovado pelo dono em 27/11/2026** (o design feito com ele nesse dia) e em 28/11/2026 (E66: §10 item 9, E65·1; E70·1·A a E70·4·A, ficha T7 da Agenda: "E70-1a, e70-2a, e70-3 a, e70-4a"; E71·1·B, E71·2·A, E71·3·A, E71·4 com o ajuste do dono, "sim à ficha" v4 da Agenda, E72·2·A: "E71·1·B, E71·2·A, E71·3·A, E71·4·B, sim à ficha, E72·1·A, E72·2·A, [...] E71-4: deve exibir uma única vez e o horário marcado já deve ser considerando o horário de verão."). Fonte única de aparência e comportamento
> das telas: toda tela segue só o que está aqui. Peça, cor, nome ou medida que não está aqui **não se usa**: entra
> aqui primeiro, com aprovação do dono. Escrito pelo Designer de produto; normas: WCAG 2.2, Material Design, Apple HIG.
> **Atualizado em 28/11/2026 com as respostas do dono da Agenda** (E55·3·A, E58·A, E59·A, E60·1·A, E60·2, E60·3·A,
> E60·4, E60·5; ficha `specs/20261128-020000-agenda/ficha-visual.md`) e com as decisões de aparência do Designer nela
> (marcadas "decisão do Designer").
> Imagens: `docs/design/imagens/`. **Se texto e imagem divergirem, vale este texto; a imagem é corrigida.** Canvas com todas as versões, para consulta: `docs/design/README.md`.
>
> **Comentário do dono para debater depois (27/11, não é decisão):** "nao gostei do botao branco e prefiro o preto
> em cada tela e o de agendar outra cor sem competir". Hoje vale o que está abaixo.

## 1. Hierarquia: três níveis de atenção

| Nível | O que é | Como aparece |
|---|---|---|
| 1 · O que fazer | a ação principal da tela | **preto cheio**, uma por tela |
| 2 · Onde estou e o que escolhi | navegação e seleção | discreto: trilho claro com o escolhido em branco; item atual do menu em fundo claro com o ícone azul ardósia |
| 3 · O conteúdo | informação | texto preto; detalhe em cinza; cor só para estado, sempre com ícone e palavra |

Se duas coisas da mesma tela disputam o olho, uma delas está no nível errado.

## 2. Camadas de profundidade (quatro)

1. **Fundo** `--page #ECEBE6`: atrás de tudo.
2. **Superfície** `--card #FFFFFF`: cabeçalho, blocos de conteúdo, menus, painéis, barras. O cabeçalho do celular é separado do conteúdo por uma sombra leve; no computador, a barra do topo por uma linha de 1 px.
3. **Controle** `--btn #F2F1ED`: botão claro, trilho do seletor, item atual do menu. **Controle nunca fica direto sobre o fundo**, sempre sobre uma superfície branca.
4. **Destaque**: só o escolhido (branco, um pouco acima, com sombra leve) e a ação (preta).

## 3. Cores (cada uma com um papel só)

| Token | Valor | Papel |
|---|---|---|
| `--page` | #ECEBE6 | fundo |
| `--card` | #FFFFFF | superfície |
| `--btn` / `--track` | #F2F1ED | controle claro e trilho do seletor |
| `--line` | #EAE9E4 | linha fina entre itens de uma lista |
| `--ink` | #16181D | texto principal, ação principal (inclusive o botão do meio da barra do celular), marcado (caixinha, interruptor) |
| `--ink2` | #4A4F57 | texto de apoio, rótulo de campo; número da pílula de contador |
| `--ink3` | #5E636B | detalhe, cabeçalho de tabela, quantidade, texto de exemplo no campo |
| `--field` | #8C9098 | contorno de campo (3,2:1) |
| `--selRing` | #D8D7D1 | anel do escolhido (seletor, horário vazio escolhido); nome para a cor que já estava no §8b (E70·1·A) |
| `--id` | #3E5C76 | azul ardósia: **só onde estou** (ícone do menu atual, item atual da barra de baixo; linha e hora do agora na grade da Agenda, E60·3·A). Nunca botão, nunca contador |
| `--brand` | #7A5A22 | dourado: só a inicial da empresa |
| `--warn` / `--warnSoft` | #9A5B06 / #FBEFD9 | âmbar: pendente, reservado, aguardando · o claro também é o fundo da pílula de contador com pendência (número em #8A5205) |
| `--ok` / `--okInk` / `--okSoft` | #1F6B45 / #17583A / #E3F0E8 | verde: ícone (`--ok`) e texto (`--okInk`) de concluído, pago, em dia · o claro só como fundo de ícone |
| `--danger` / `--dangerSoft` | #B3261E / #FBEAE8 | vermelho: erro, ausência, bloqueio, excluir · o claro só como fundo do ícone de erro |
| `--c1`…`--c4` | #7D5A8C · #B0583A · #A07A2C · #5C7F6A | cor de categoria, na ordem em que as categorias foram criadas (a 5ª volta à 1ª): faixa de 4 px à esquerda da linha, sempre com o nome escrito (cabeçalho do grupo ou detalhe da linha) |

Contraste conferido: todo texto ≥ 4,5:1 sobre fundo, superfície e trilho; contorno de campo ≥ 3:1. Temas Barbearia e Essencial: mesmas regras, cores a definir com o dono.

## 4. Texto, espaços, formas, alturas

- **Fonte:** Geist. **Escala:** 20 forte (título da tela) · 18 forte (título de folha e janela) · 16 forte (título de bloco) · 15 (texto no celular) · 14 (texto e botão no computador) · 13 (detalhe, subtítulo, tabela do computador) · 12 (cabeçalho de tabela, etiqueta, número de contador) · 11 (mínimo: só barra de baixo, menu recolhido, hora da grade).
- **Espaços:** 4 · 8 · 12 · 16 · 20 · 24 · 32. Margem da tela 16 no celular e 24 no computador; entre blocos 12.
- **Formas:** tudo em pílula (botão, campo de uma linha, busca, chip, seletor, item de menu aberto, aviso). Exceções: bloco e menu aberto canto 20; campo de várias linhas canto 16; item do menu recolhido 16; janelinha 24; folha 28 no topo; quadrado da inicial 10; cartão da Agenda (agendamento e bloqueio) 10 (E70·1·A); horário vazio escolhido da Agenda 10 (E71·1·B); caixinha 7.
- **Alturas:** celular 44 (botão, campo, botão de ícone), linha de lista 64, barra de baixo 72, cabeçalho 64. Computador 40 (botão, busca, botão de ícone, item de menu), linha de tabela 40 com texto 13, barra do topo 64, menu aberto 232 e recolhido 84, submenu 216.
- **Toque:** 44 no celular e 40 no computador, mesmo quando o desenho é menor (área invisível).
- **Sombra:** só no que flutua (menu aberto, folha, painel, aviso), no escolhido do seletor e na borda do cabeçalho.

## 5. Controles (um desenho para cada tipo)

| Peça | Para quê | Computador | Celular | Nunca |
|---|---|---|---|---|
| Ação principal | o mais importante da tela | "+ Adicionar" preto, com nome, na barra do topo; "+ Adicionar ▾" quando cria mais de um tipo (na Agenda abre Novo agendamento · Bloquear horário; E60·1·A, E60·5) | **botão do meio da barra de baixo**, preto, só com o ícone `calendar-plus` e o nome "Adicionar" no leitor; abre a folha "Adicionar" com as mesmas opções do "+ Adicionar ▾" da Agenda; vale em todo o app (E60·2): **cria na agenda em qualquer tela**, e o "+ Adicionar" do topo cria o item da tela (E70·2·A); em tela sem barra, o botão do rodapé (Checkout, Salvar); em tela sem menu, o botão preto do bloco (Entrar) | duas pretas na mesma tela; "+" redondo preto só ícone no topo (decisão do Designer, Agenda v4: seria a 2ª peça preta e ícone sozinho em ação que não é universal) |
| Adicionar no celular | criar o item da tela | — | "+ Adicionar" **com contorno** (1 px `--ink3`, fundo transparente), com nome, no topo da tela; na Agenda não há, porque quem cria é o botão do meio da barra (decisão do Designer, Agenda v4; aprovada pelo dono, E72·2·A) | preto (o preto do celular é o botão do meio da barra) ou cinza (cinza é ferramenta) |
| Ação secundária | outras ações da tela | "Opções ▾" claro | ⋮ no topo (nome "Opções") | outro nome para o mesmo menu |
| Botão de ícone | fechar, voltar, ⋮, ajuda, notificações, funil; mostrar/esconder senha, dentro do campo, à direita | sem fundo | sem fundo | fundo cinza em ícone universal |
| Ícone ou ícone + nome | — | ícone **e** nome em Filtros, Ordenar, Categoria, Modelo, modo de ver, Equipe e Lista de espera; **só nome** em Opções, Hoje e nas ações principais com texto | ícone sozinho só nos universais, no funil e no botão do meio da barra (E60·2) | ícone sozinho em ação que não é universal |
| ☰ e ⋮ | navegar × agir | ícone de painel abre e recolhe o menu | ☰ abre as visões da Agenda; ⋮ ações do objeto onde está | ação no ☰; navegação no ⋮ |
| Menu principal | trocar de módulo | coluna com ícone e nome; atual em fundo claro com ícone azul; recolhe para 84 px quando o módulo tem seções | barra de baixo: Agenda, Clientes, botão do meio (Adicionar, só ícone; E60·2), Catálogo, Mais; atual em azul com ponto | preto no item atual |
| Seções | trocar de tela dentro do módulo | submenu ao lado, sem repetir o nome do módulo | lista de seções (nível 1) com ícone simples, nome, quantidade e ›; a seção é o nível 2 com ‹ | aba ou seletor |
| Seletor | uma entre poucas opções à vista: abas do painel; categorias no celular | trilho claro, escolhido branco | igual; se não cabe, rola com esmaecido na ponta | preto no escolhido; aba que some quando vazia |
| Aba vazia | nada a mostrar ainda | fica no lugar; estado vazio com "Adicionar <coisa>" | igual | esconder a aba; adicionar só pelo ⋮ |
| Categoria | agrupar a lista | botão "Categoria: Todas ▾" na barra da lista | o seletor | coluna lateral |
| Modo de ver | a mesma coisa de outro jeito | botão com ícone: "Dia ▾", "Mês ▾" | igual; na Agenda, no ☰ do cabeçalho (E55·3·A, E70·1·A) | várias opções expostas |
| Busca da tela | achar algo nesta tela | campo em pílula, primeiro item da barra; **na Agenda desta versão não há** (a barra da grade começa em Hoje; a busca da Agenda vem na spec seguinte, E57·B; E70·1·A) | campo em pílula, com o funil ao lado; na Agenda desta versão, só a lupa esmaecida "em desenvolvimento" (E57·B, E70·1·A) | lupa sozinha (exceção: Agenda no celular) |
| Busca geral | achar qualquer coisa | "Buscar no sistema ⌘K" no topo | — | confundir com a busca da tela |
| Filtros | esconder o que não interessa | "Filtros ▾" com a pílula de contador dentro; abre painel à direita | funil sem fundo quando nenhum filtro está ligado; com filtro ligado, funil e pílula no mesmo botão claro; abre folha de baixo | filtro solto na tela; valores dos filtros escritos na tela |
| Ordenar | mudar a ordem | "Ordenar: <ordem atual> ▾" | primeira linha da folha de Filtros, escrita "Ordenar" com o valor à direita | "Ajustar ordem" (é mover à mão; fica em Opções) |
| Contador | quantos há ali | **pílula cinza suave** (fundo rgba(22,24,29,.07), número 12 `--ink2`) com o **total**; a mesma pílula em **âmbar suave** (`--warnSoft`, número #8A5205) quando há pendência dentro, e o número continua o total; no subtítulo, número e palavra ("4 pendentes"); igual nas seções, no seletor, nas abas, nas listas e nos botões | igual · sempre o total, mesmo em dia · zero não aparece | número solto sem pílula; número flutuando sobre ícone; pílula escura ou azul |
| Contador em botão de ícone | filtros ligados, avisos não lidos | o ícone e a pílula juntos no mesmo botão (funil + 2; sininho + 3 em âmbar suave, porque não lido pede atenção) | igual | número flutuando no canto do ícone |
| Etiqueta | marca da cliente ou item | ícone + palavra, sem fundo | igual | fundo colorido; cor fora de estado |
| Status | situação | botão "ícone + nome ▾" no agendamento; ícone + palavra nas listas | igual; no cartão pequeno da Agenda só o ícone (nome no leitor) | bolinha de cor |
| Topo | ajuda, notificações, sua conta | ajuda, sininho com a pílula ao lado e Sua conta, sempre | sininho e Sua conta só no topo do nível 1 de cada módulo; nas telas internas, ‹ voltar | contador preto ou azul |
| Ações de uma linha | editar, duplicar, arquivar, excluir | ⋮ no fim da linha | igual; as ações do agendamento ficam no ⋮ do topo do painel | ações da linha no topo da tela |
| Resumo de valores | totais no rodapé | "Total ▴ valor"; ▴ abre o detalhe | igual | valor repetido |

**Status do agendamento (ícones Lucide):** Reservado `clock` · Confirmado `thumbs-up` · Chegou `door-open` · Iniciado `play` · Concluído `circle-check` · Ausência `user-x` · Cancelado `circle-x` · Bloqueio de horário `lock`.
**Situação de formulário:** Aguardando a cliente `hourglass` (âmbar) · Bloqueia o checkout `shield-alert` (vermelho) · Concluída `circle-check` (verde).
**Etiquetas:** 1ª visita `user-plus` · VIP `crown` · Recorrente `repeat` · Retoque pendente `brush` (âmbar) · Alergia `circle-alert`.
**Equipe (botão "Equipe N de M" da Agenda e ícone do estado "sem profissional"):** `users`, o mesmo de Clientes: **exceção ao "um ícone por coisa", decidida pelo dono (E70·3·A, que fecha a E63; E60·4: "icone deve ser dos bonequinhos")**; o módulo Equipe do menu segue com `briefcase`. **Agenda:** Modo de ver `menu` (☰ do celular) · Lista de espera `list-ordered` · Dia `calendar-range` · horário escolhido na lista `check` · botão do meio `calendar-plus` (E55·3·A, E60·2).
**Senha:** Mostrar `eye` · Esconder `eye-off`. **Sua conta sem e-mail:** `user` (na bolinha, no lugar da inicial; E47·2·A). **Pessoa da equipe sem nome de exibição (Agenda):** o mesmo `user` na bolinha, com "Sem nome" (E71·3·A). **Um ícone por coisa em todo o app** (exceções do dono: `users` em Clientes e no botão Equipe da Agenda, E70·3·A; `user` em Sua conta sem e-mail e na coluna sem nome, E71·3·A); o mapa de ícones entra aqui com aprovação do dono.

## 6. Nomes dos botões

| Nome | Quando | Nunca escrever |
|---|---|---|
| Adicionar | criar o item da lista que está na tela; o botão do meio da barra, também "Adicionar" (nome no leitor), cria na agenda em qualquer tela (E70·2·A) | Novo, Nova cliente, Criar, Cadastrar, Enviar formulário |
| Adicionar ▾ | o mesmo botão cria mais de um tipo (serviço ou produto no agendamento; receita ou despesa no Financeiro; agendamento ou bloqueio na Agenda, E60·5); no celular, a folha do botão do meio se chama "Adicionar" | + Serviço, + Produto, Novo, Novo ▾ |
| Adicionar <coisa> | dentro de um estado vazio ou de uma aba: Adicionar nota; exceção: o vazio da Agenda usa o nome do item do "Adicionar ▾", "Novo agendamento", quando o Agendamento existir (E70·1·A); na v1, o vazio da Agenda fica sem botão (a aprovar, E83) | Nova nota, Criar |
| Novo agendamento · Bloquear horário | itens do "Adicionar ▾" da Agenda e da folha "Adicionar" do botão do meio (E60·1·A, E60·5); "Novo agendamento" também no vazio da Agenda, com contorno, quando o Agendamento existir (E70·1·A); "Bloquear horário" nunca no vazio da Agenda (observação da E81) | Adicionar agendamento, Agendar, Novo bloqueio |
| Opções | menu de ações secundárias (importar, exportar, imprimir, ajustar ordem); no celular é o ⋮ | Ações, Menu |
| Ordenar: <ordem> | mudar a ordem | Classificar, Ajustar ordem |
| Filtros · Limpar filtros · Mostrar N <itens> | abrir, desligar e aplicar filtros | Filtrar, Aplicar, OK, Limpar |
| Buscar <coisa> | texto do campo | Pesquisar, Procurar |
| Categoria: Todas · Modelo: Todos | botão de categoria | Filtrar por… |
| Ver <coisa> · Dados ▾ | abrir o detalhe · abrir mais dados no próprio cartão | Abrir, Detalhes, Mais |
| Editar · Duplicar · Arquivar · Excluir | ⋮ da linha, nesta ordem; Excluir em vermelho e pede confirmação | Apagar, Remover, Copiar |
| Salvar · Cancelar · Fechar · Voltar | formulários (Cancelar desfaz e fecha); ✕ fecha e volta para onde estava; ‹ volta uma etapa | Gravar, Confirmar, Sair (no sentido de fechar), Retornar |
| Abrir o menu · Recolher menu | menu do computador | Expandir, Minimizar |
| Hoje · Equipe N de M · Lista de espera | atalhos da Agenda; "Equipe" só aparece para quem vê mais de uma coluna (a profissional não vê o botão, E70·4·A) | Agora, Profissionais, Espera |
| Checkout · Pagar <valor> · Cancelar agendamento | agendamento e pagamento | Cobrar, Finalizar, Desmarcar |
| Mais | só o último item da barra de baixo | Menu, Outros |
| Ajuda · Notificações · Sua conta | topo | Suporte, Avisos, Perfil |
| Entrar | ação da tela Entrar | Login, Acessar |
| Entrando… | estado do botão Entrar enquanto envia | — |
| Sair | encerrar a sessão (Sua conta, Escolher empresa) | Logout, Desconectar |
| Mostrar senha · Esconder senha | botão do olho no campo Senha (nome no leitor) | — |
| E-mail · Senha | rótulos dos campos da tela Entrar | — |
| Escolher empresa · Entrar | títulos das telas sem menu | Escolher estúdio |
| Trocar de empresa | item do menu Sua conta (só com mais de uma empresa) | Trocar de estúdio |
| 1 empresa · N empresas | contador no subtítulo de Escolher empresa | estúdios |
| Carregando empresas · Não foi possível carregar | textos só para o leitor de tela (Escolher empresa) | — |
| "Não foi possível entrar. Confira o e-mail e a senha e tente de novo." | erro da tela Entrar | — |
| **Título da tela** | computador: na primeira seção do módulo, o nome do módulo; nas outras, o nome da seção. Celular: nível 1 (lista de seções) leva o nome do módulo; nível 2 leva sempre o nome da seção | "Visão geral" como título |

**Palavra para o negócio de quem usa o sistema (E47·1·A, termo escolhido pelo Designer por delegação do dono):**
**empresa** (pt) · **empresa** (es) · **business** (en; plural "businesses"). Vale em toda tela, aviso e mensagem; é
feminina em pt e es ("a empresa", "uma empresa"). Nunca escrever estúdio, clínica, salão, estabelecimento, conta (é a
da pessoa: Sua conta, Minha conta) nem workspace. "Unidade" fica livre para um local dentro da empresa, se vier.
Os nomes técnicos (`estudio`, `org_id`) não mudam. Motivo: o produto não é de um mercado só (pedido do dono);
"empresa" é a palavra comum do dono de pequeno negócio em pt e es e cabe no celular ("Trocar de empresa", 17
caracteres); "business" é a palavra simples do mesmo sentido em en, sem o jargão de "workspace" (Nielsen 2: falar a
língua de quem usa; Nielsen 4: uma palavra só para a mesma coisa). Fontes: Fresha (workspace = conta do negócio; location = unidade)
https://www.fresha.com/help-center/knowledge-base/workspace-settings/101696-switch-between-workspaces · Trinks, Avec e
Belasis usam "estabelecimento"/"salão", que prendem a um mercado ou a um lugar físico.

## 7. O que é o quê, por módulo

| Módulo | Ação principal | Seções | Categoria | Filtros (dentro do botão) | Modo de ver | Outros |
|---|---|---|---|---|---|---|
| Agenda | Adicionar ▾ (Novo agendamento · Bloquear horário; E60·5) | — | — | na v1 só status e bloqueio (spec da Agenda, RF-06); profissional, serviço e etiqueta entram depois, cada um com a sua spec | Dia ▾ | Hoje · Equipe N de M · Lista de espera · Opções |
| Clientes | Adicionar | — | — | etiquetas, cadastro, saldo, última visita, aniversário, origem | — | Ordenar · Opções |
| Catálogo | Adicionar | Serviços · Pacotes · Combos · Planos de assinatura · Produtos | Categoria | online, profissional, pede formulário | — | Ordenar · Opções |
| Financeiro | Adicionar ▾ | Visão geral · Relatórios · DRE · Contas a pagar · Comissões | — | tipo, forma de pagamento, profissional | Mês ▾ | Opções |
| Formulários | Adicionar | Visão geral · Fichas · Modelos · Termos | Modelo | situação, profissional, data | — | Ordenar · Opções |

Os outros módulos seguem o mesmo molde, um por spec. O lugar de cada módulo e seção vem de um mapa só (configuração da navegação), para mudar de lugar sem mexer nas telas.

## 7b. Agenda: peças e nomes (E55·3·A, E58·A, E59·A, E60·1 a E60·5)

**Peças.**
1. **Grade do dia:** coluna das horas 56 (computador) e 44 (celular), hora 11 `--ink3`, 64 px por hora, linhas `--line` sobre `--card` (E55·3·A).
2. **Faixa de horas (E59·A, ADR 0006 D17):** 08:00 a 20:00, que se alarga com item fora e até a hora atual (começa na hora cheia antes do primeiro item e termina na hora cheia depois do último ou da hora atual; nunca corta); abre em 08:00 se a hora atual cabe na primeira tela, senão rolada com ela a um terço do alto, sem passar do fim.
3. **Cabeçalho da coluna:** 44, bolinha 24 e nome de exibição 13 forte; nunca o e-mail (E55·1·A, E55·3·A). **Sem nome de exibição:** "Sem nome", com `user` na bolinha, igual para todas, nos 5 lugares onde o nome aparece (topo da coluna, topo do menu do horário vazio, campo Profissional, lista do Equipe e nome lido pelo leitor de tela); nunca o e-mail nem parte dele (E71·3·A).
4. **Cartão do agendamento e do bloqueio:** `--btn`, canto 10, três conteúdos por duração (1 h ou mais: nome, "início–fim · serviço" e status com ícone e palavra; 45 min: nome e ícone, hora e serviço; menos: "hora + nome" e ícone); bloqueio com `lock` e "Bloqueio · <motivo>" (E55·3·A); sem motivo, só "Bloqueio"; no cartão curto, "hora + Bloqueio" ou "hora + Bloqueio · <motivo>" (decisão do Designer, Agenda v4, com o "sim à ficha", E71: só nomes aprovados, pela spec "a palavra 'Bloqueio', com o motivo se houver").
5. **Altura mínima** 44 (celular) e 40 (computador); itens que se cruzam lado a lado, no máximo 3; com 4 ou mais, o 3º lugar vira o cartão "+N" (E55·3·A).
6. **Celular:** data como botão ▾ abaixo do título; faixa colada ao cabeçalho com ‹ Hoje › · Equipe N de M · ⋮ (Opções); duas colunas de 160 à vista e as outras rolam para o lado, com esmaecido na ponta (E55·3·A).
7. **Equipe N de M:** menu (computador) e folha (celular) com caixinhas (E55·3·A); ícone `users` (E60·4, E70·3·A); a profissional não vê o botão (E70·4·A).
8. **Linha de aviso do teto** acima da grade, com `circle-alert` (E55·3·A).
9. **Campo só leitura:** fundo `--page`, sem contorno, com a frase de motivo embaixo (E55·3·A).
10. **Valor "6 de 7"** à direita na linha que abre, na folha e no painel de Filtros (E55·3·A).
11. **Lista de espera** dentro do ☰ no celular, "em desenvolvimento" (E55·3·A).
12. **Linha do agora:** 2 px `--id` na largura das colunas, atrás dos cartões, sem toque; na coluna das horas a hora em pílula `--id` com texto branco 11 forte; só no dia de hoje; anda a cada minuto, sem animação (E60·3·A).
13. **Horário vazio escolhido:** o toque cai no quarto de hora tocado e marca 1 h em `--btn` com o anel do escolhido e canto 10, igual ao cartão (E71·1·B); abre menu (computador) ou folha (celular) com "hora · nome de exibição" no topo e Novo agendamento · Bloquear horário (E54·1, E60·1·A).
14. **Lista de horários** (Início e Fim do bloqueio): de 15 em 15 min, sem digitar; itens 44; o atual com fundo `--btn`, forte e `check` (E54·5 trocada). Sempre **96 horários, de 00:00 a 24:00**, cada hora uma vez só, em todo dia; a hora é a de parede, fixa, e nada muda com o horário de verão (E71·4 "deve exibir uma única vez"; E74, 28/11/2026: "E74: cada tá errado sua análise. Se agendou as 01:00, vai continuar as 01:00. Nosso calendário não regride de horário de verão e é fixo. Se o usuário marcou antes do horário de verão pra uma data após começo do horário de verão vai continuar no mesmo tempo, não terá alteração. E75a").
15. **Atalhos de motivo:** botões claros em pílula de 36 (toque 44), texto 13, acima do Motivo; tocar troca o texto do campo (E54·3).
16. **Lupa esmaecida tocável** no cabeçalho do celular, com o aviso "em desenvolvimento" (E57·B).
17. **Bloqueio:** painel 480 (computador) e folha (celular), título "Bloqueio de horário"; ao editar, ⋮ com Excluir (E55·3·A).

**Nomes (E55·3·A e E60·5).** Adicionar (botão ▾, folha e nome no leitor do botão do meio) · Novo agendamento ·
Bloquear horário · Bloqueio · Bloqueio de horário · Profissional · Data · Início · Fim · Motivo · "Exemplo: almoço" ·
Almoço · Folga · Reunião · Curso · Pessoal · "Preencher o motivo" (leitor) · "Fim mudou para HH:MM" (leitor) ·
"Você bloqueia só a sua agenda." · Salvar · Cancelar · Bloqueio salvo · Bloqueio excluído · "Excluir este bloqueio?" ·
"Já há um bloqueio ou agendamento neste horário. Escolha outro horário." · "Não foi possível desfazer: o horário já foi
ocupado." · Exportar · Imprimir · Modo de ver · Dia · 3 dias · Semana · Mês · Equipe · Status · Bloqueios · "Mostrar
bloqueios" (leitor) · Mostrar N itens · "HH:MM · <nome>" (topo do menu do horário vazio) · Agora, HH:MM (leitor) · Dia
anterior · Dia seguinte · "escolher data" (leitor) · "Buscar na agenda, em desenvolvimento" (leitor) · "A busca na
Agenda está em desenvolvimento." · Carregando a agenda · "Ainda não há agendamentos neste dia" · "Os agendamentos do dia aparecem aqui." (vazio
da v1, sem botão; a aprovar, E83) · "Marque um agendamento para este dia." (só com o Agendamento, E70·1·A) ·
"Nenhum item com os filtros ligados" · "Os filtros escondem todos os itens deste dia." · "Ainda não há ninguém na
agenda" · "Cada pessoa da equipe que atende aparece aqui como uma coluna." · Ver equipe · "Não foi possível carregar a
agenda" · "Este dia tem mais de 500 itens e nem todos aparecem. Escolha menos pessoas em Equipe." · "Há mais de 200 pessoas na agenda. Aparecem só as 200 primeiras, em ordem de nome." (linha de aviso do teto de colunas, item 8; com o "sim" à ficha v4, E71) · "Sem nome" (pessoa sem nome de exibição, E71·3·A)
**Nunca:** Novo (sozinho), Agendar, Ocupado (E58·A), "estúdio".

## 8. Campos, camadas e estados

- **Campos:** rótulo acima; obrigatório com * cinza; erro com contorno vermelho e mensagem com ícone embaixo; seleção e data em pílula com ▾ ou calendário; nota em campo de várias linhas (canto 16); caixinha e interruptor pretos quando ligados.
  Erro que não pode dizer qual campo falhou: numa linha acima da ação, com ícone e palavra, `role="alert"`, sem contorno
  vermelho. Carregando de envio: botão esmaecido com "…ndo" (ex.: "Entrando…"), campos só leitura, sem linhas cinza.
  Data escrita num controle (botão de data, pílula da barra, campo Data) ou no subtítulo da tela começa com maiúscula
  ("Sáb, 28 nov", "Sábado, 28 de novembro"); no meio de uma frase, segue o idioma (E81·3·A: vale para o app todo).
- **Botões especiais:** Excluir com texto vermelho; desativado esmaecido (opacidade 60 %); quando a função ainda não existe, o texto ao lado diz "em desenvolvimento"; num item de menu, a nota fica embaixo do nome, alinhada a ele (E81·3·A: vale para o app todo).
- **Por cima:** menu aberto (Opções e ⋮) branco com sombra; janelinha de confirmação para o que não se desfaz; aviso embaixo depois de uma ação, com "Desfazer" quando der; folha de baixo no celular (filtros, menus) com linhas que abrem com ▾/▴; painel à direita no computador (filtros; agendamento com 480 px).
- **Estados de toda tela:** vazio (ícone, frase, "Adicionar <coisa>" com contorno; na Agenda, o nome do item do "Adicionar ▾", "Novo agendamento", quando o Agendamento existir, E70·1·A; na v1 da Agenda, ícone, "Ainda não há agendamentos neste dia" e "Os agendamentos do dia aparecem aqui.", sem botão e nunca "Bloquear horário", a aprovar, E83), sem resultado (o que foi buscado e "Limpar filtros" em botão claro `--btn`), carregando (linhas cinza só depois de 0,3 s, anunciado ao leitor de tela), erro (o que houve e "Tentar de novo" em botão claro `--btn`), sucesso (aviso). Outro botão de estado que não cria (ex.: "Ver equipe") também é claro `--btn`, nunca só contorno sobre branco (decisão do Designer, Agenda v4; é o que a imagem 06 mostra).

## 8b. Medidas exatas (para quem constrói)

| Peça | Medida |
|---|---|
| Sombra do que flutua | `0 16px 40px rgba(22,24,29,.18)` |
| Escolhido do seletor | fundo branco; anel 1 px `--selRing` (#D8D7D1) + `0 1px 3px rgba(22,24,29,.14)` |
| Borda do cabeçalho do celular | `0 1px 0 --line` + `0 6px 14px -10px rgba(22,24,29,.25)` |
| Seletor | trilho com 4 px de folga; item 36 (total 44) no celular e no computador; texto 13; contador dentro: a pílula (regra do contador) |
| Botão do meio (barra) | círculo 52 preto `--ink`, ícone `calendar-plus` branco, sem nome escrito, centrado na barra de 72; `aria-label="Adicionar"`, `aria-haspopup="dialog"` e `aria-expanded`; abre a folha "Adicionar" (E60·2) |
| Botão de status | 36 de altura, área de toque 44 |
| Caixinha · interruptor | 22 com canto 7 · 44 × 26 |
| Anel de foco | 2 px `--ink3`, afastado 2 px |
| Larguras (computador) | título da barra 280 · busca geral 320 · busca da tela 280 · menu aberto 240 · janelinha 340 · painel 480 |
| Campo de formulário | 44 no celular e no computador |
| Cabeçalho de tabela | 36, texto 12 forte `--ink3` |
| Cabeçalho de grupo na lista | 14 forte + quantidade na pílula cinza (regra do contador) |
| Contadores | pílula 20 de altura, mínimo 20 de largura, 7 de folga lateral, canto 10; número 12 (cinza: 500 `--ink2`; pendência: 600 #8A5205 sobre `--warnSoft`) · em botão de ícone: ícone + pílula, folga 12/10, espaço 6 |

**Posição dos controles no computador.** Barra do topo: título e subtítulo · busca geral · Opções · ação principal · divisor · ajuda · notificações · Sua conta. Barra da lista (bloco branco): busca da tela · Categoria · Filtros · (à direita) Ordenar.

**Ordem do menu principal:** Agenda · Clientes · Catálogo · Estoque · Caixa · Financeiro · Formulários · Mensagens · Marketing · Fidelidade · Equipe; Ajustes fixo embaixo. Ícones: `calendar`, `users`, `tag`, `warehouse`, `banknote`, `chart-column`, `clipboard-list`, `message-circle`, `megaphone`, `heart`, `briefcase`, `settings`.

**Ordem padrão de "Ordenar":** Clientes "Última visita" · Catálogo "Nome" · Formulários "Atendimento".

**Peças de conteúdo:**
- **Bolinha da cliente:** 40 no celular, 24 na tabela do computador; fundo `--btn`, iniciais `--ink2` 13 forte; nunca colorida.
- **Sua conta:** bolinha 40 com a inicial da pessoa (inicial = primeira letra do e-mail da pessoa), fundo `--btn`; sem e-mail, o ícone `user` no lugar da inicial (E47·2·A; o nome no leitor continua "Sua conta"); abre a folha (celular) ou o menu (computador) Sua conta: Minha conta · Preferências · Meu faturamento · Trocar de empresa (só com mais de uma) · Sair.
- **Quadrado da inicial da empresa** (Escolher empresa; 10 de canto, `--brand`; enfeite, `aria-hidden`, o nome da linha é o nome da empresa). A letra (E47·1·A):
  1. Pega a primeira palavra do nome. Se ela, sem diferença de maiúscula e acento, é uma destas, pula: estúdio, studio,
     clínica, clinic, salão, salón, salon, barbearia, barbería, barbershop, spa, espaço, espacio, centro, center,
     centre, instituto, institute, ateliê, atelier. Pula só a primeira palavra, uma vez.
  2. Depois dela, pula também as ligações: de, da, do, das, dos, del, la, el, the, of.
  3. A letra é o primeiro caractere de letra ou número da palavra seguinte, em maiúscula, como está escrito (com acento).
  4. Se nada sobra depois de pular, usa a primeira letra da própria palavra pulada ("Estúdio" → E); nome sem letra nem número usa o primeiro caractere.
  Exemplos: "Estúdio Aurora" → A · "Clínica Lírio" → L · "Salão Bela" → B · "Studio da Ana" → A · "Spa" → S ·
  "Bela Pele" → B.
- **Linha do tempo:** acontecimentos do mais novo para o mais antigo, agrupados por dia ("Hoje", "Ontem"); cada item com ícone em bolinha 36 `--btn`, título 15 forte, detalhe 13 `--ink2` e hora 12 `--ink3` à direita; uma linha de 2 px `--line` liga as bolinhas; não lido com ponto `--id` de 8 (é "onde estou": o que ainda não foi visto).
- **Aviso no celular (push):** nome da empresa + o tipo do aviso ("Novo agendamento para amanhã"); nunca nome de cliente nem dado de saúde.

**Botão preto dentro de folha, painel ou janelinha:** o botão de confirmar da camada aberta é preto (Mostrar 8 clientes, Excluir na janelinha em vermelho); enquanto a camada está aberta, a tela de trás não conta.

**Tela sem menu** (Entrar, Escolher empresa): fundo `--page` e um bloco `--card` canto 20; no computador, 480 de
largura, centrado; no celular, largura toda, margem 16, no alto; título 20 forte com o nome da tela; sem barra, sem nome
do sistema, sem logotipo; a ação é a peça preta (Entrar) ou a lista (Escolher empresa); "Sair" claro no fim do bloco.

**Tela inicial:** entrar no sistema (endereço `/`) abre a Agenda (E55·2·A, RF-12 da spec da Agenda); não há tela
inicial própria.

**Textos de estado vazio:** "Ainda não há <itens>" + uma frase do que fazer + "Adicionar <item>" (ex.: "Ainda não há notas" · "Adicionar nota"); na Agenda, "Novo agendamento" com contorno quando o Agendamento existir (E70·1·A); na v1, "Ainda não há agendamentos neste dia" · "Os agendamentos do dia aparecem aqui.", sem botão (a aprovar, E83); "Bloquear horário" nunca no vazio (observação da E81).

## 9. Acessibilidade (sempre)

Contraste AA; toque 44/40; foco visível (anel de 2 px); nada só por cor (estado e pendência com palavra ou nome no leitor); seletor com papel de abas; status e botões de ícone com nome; movimento reduzido respeitado.

**Larguras de teste:** toda tela é testada em 390 px (celular) e 1440 px (computador) (E15·1).

## 10. Checklist de quem revisa uma tela (antes do dono ver)

1. Só há **uma** peça preta de ação na tela (no celular, o botão do meio da barra)? O "+ Adicionar" do celular está com contorno e com nome?
2. Algum controle está direto sobre o fundo cinza? (Não pode.)
3. Cada controle é de um tipo do §5, com o desenho e o nome de §5 e §6?
4. Azul aparece só em "onde estou"? Âmbar só em pendência/estado? Todo contador está na pílula do §5 (cinza = total; âmbar = há pendência), nenhum número solto ou flutuando sobre ícone?
5. Busca em campo, filtros no botão, ordenar como "Ordenar: …", categoria como botão (computador) ou seletor (celular)?
6. Título da tela segue a regra do §6?
7. Toque, contraste e nomes acessíveis conferidos? Estados vazio, sem resultado, carregando e erro existem?
8. Alguma peça, cor ou nome **fora** deste arquivo? Se sim, a tela para e a peça entra aqui primeiro.
9. Toda peça, nome, ícone e token da ficha está neste arquivo, com o código da resposta do dono ou marcado 'decisão do Designer'? A imagem principal mostra só o que está aqui; opção que muda regra aprovada vai ao lado, com o rótulo 'muda regra aprovada'. Algum 'não': Bloqueia.
