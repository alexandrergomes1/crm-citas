# Etapa 5 · conferência dos três · agenda

## 1ª rodada · 28/11/2026

Papel: Analista de requisitos · Norma: IEEE 29148 e BABOK

**O que foi conferido:** `spec.md`, `plan.md` e `tasks.md` da pasta, pela análise do Spec Kit
(`.claude/skills/speckit-analyze/SKILL.md`, só leitura), mais a ficha (`ficha-visual.md`), o `DESIGN.md` inteiro,
`docs/guias/processo-sdd.md`, `docs/guias/pastas.md`, `AGENTS.md` (a constituição do Spec Kit,
`.specify/memory/constitution.md`, só aponta para ele), ADR 0006 e 0021 (cabeçalho e linhas citadas),
`src/app/ui/icone.tsx` e as linhas E54 a E70 de `docs/decisoes/2026-11-27-fundacao.md`.
`check-prerequisites.sh` (com `SPECIFY_FEATURE_DIRECTORY` da pasta): `FEATURE_DIR` certo; não há `data-model.md`
(conferência de campos com restrição não se aplica). Sem `.specify/extensions.yml`: nenhum gancho.

**Veredito: Não passa** (1 CRITICAL).

### Achados

| ID | Categoria | Gravidade | Local | Resumo | Recomendação | Volta a |
|---|---|---|---|---|---|---|
| C1 | Constituição | CRITICAL | plan.md:38-40; tasks.md:5-6; tasks.md:69 | O plano diz que a ficha v4 "passa a ser fonte deste plano", e as tarefas dizem "a ficha v4, que é fonte" e "pela ficha aprovada". A etapa 6 do `processo-sdd.md` (trava E65, aprovada pelo dono com a E66) diz "Comportamento vai à spec. A ficha não é fonte para construir". | Tirar a ficha das fontes de construção no plano e nas tarefas. Fontes: spec e `DESIGN.md`. A ficha fica só para o Revisor de design comparar as capturas (T27). Depende da U1: o comportamento que hoje só a ficha tem precisa ir antes para a spec. | Arquiteto |
| U1 | Falta especificar | HIGH | ficha-visual.md:218-231 (decisões 6 a 8), :280-281; spec.md:122-136, :153 (RF-13) | Há comportamento que só a ficha tem, sem a spec nem o `DESIGN.md`: (a) no horário vazio, ↑/↓ de 15 em 15 min e Esc devolve o foco; (b) "Bloquear horário" aberto sem hora tocada: Início = próximo quarto de hora (hoje) ou 08:00 (outro dia), e Profissional vazio e obrigatório para dona e recepção; (c) o Fim só lista horários depois do Início; (d) no estado "sem profissional", Hoje, Dia ▾, Equipe, Filtros e funil ficam esmaecidos. Sem a spec, o e2e não tem critério para provar. | Levar (a) a (d) para RF/RN e CA da spec (tela: na aprovação, o dono vê, `AGENTS.md` §4), ou marcar cada um como fora. A ficha fica só com imagens e até 4 decisões (etapa 6). | Analista (spec); Designer (ficha) |
| U2 | Falta especificar | HIGH | spec.md:157 (RF-21); plan.md:142-143 contra plan.md:20; tasks.md:27-28 | O texto da coluna quando a pessoa não tem nome de exibição (`nome_exibicao` pode ser nulo, plan §4.1) e o rótulo da hora repetida no dia de 25 h (D15) não estão na spec nem no `DESIGN.md`. O plano os deixa "para o Designer", mas a linha 20 diz "Nenhum ponto aberto de tela neste plano". O CA-07 proíbe nome fora do `DESIGN.md`. | Designer propõe os dois textos no `DESIGN.md` §7b, com o "sim" do dono (texto de tela). A spec RF-21 diz o que mostrar sem nome (nunca o e-mail). O plano corrige a linha 20. | Designer (ficha/`DESIGN.md`); Analista (RF-21); Arquiteto (plan:20) |
| I1 | Inconsistência | HIGH | plan.md:431 (§10) contra plan.md:332-333 (§5.6); `DESIGN.md`:95; src/app/ui/icone.tsx:3-50 | Pela lista fechada, o `icone.tsx` só muda num comentário. Mas os ícones da Agenda no `DESIGN.md` §5 (`menu`, `list-ordered`, `calendar-range`, `check`) não estão no `icone.tsx`, que é o único arquivo que importa `lucide-react`. O §5.6 põe `icone` entre os ajustes "se o §7b pedir", e o §10 não. Quem constrói sai do escopo ou não desenha os ícones. | No §10, `icone.tsx` com "comentário e os ícones da Agenda do `DESIGN.md` §5"; T19 cita isso. | Arquiteto |
| I2 | Inconsistência | MEDIUM | spec.md:101, :143 (RF-03), :212 (CA-05) contra `DESIGN.md`:115 (§6); plan.md:120, :341; tasks.md:91 | Na spec: "a profissional não vê o botão Equipe". No `DESIGN.md` §6, no plano e nas tarefas: "Equipe" só aparece para quem vê mais de uma coluna. A regra muda num caso: empresa só com a dona, que vê 1 coluna e, pela spec, veria o botão "Equipe 1 de 1". | Alinhar o texto da RF-03 e do CA-05 ao `DESIGN.md` §6, que o dono aprovou com a E70 ("só para quem vê mais de uma coluna; a profissional não vê"). Linha na §14. | Analista |
| I3 | Cobertura | MEDIUM | plan.md:369 (§7); tasks.md:96-97 | A T22 manda o "CA-05 inteiro como no `plan.md` §7", mas a linha do `e2e/agenda.spec.ts` não tem dois itens do CA-05 (spec.md:212): o vazio com o nome do menu (E70·1·A) e a Agenda do celular sem "+ Adicionar" no topo. | Pôr os dois na linha do §7 (ou no `agenda-estados.spec.ts`, para o vazio). | Arquiteto |
| I4 | Inconsistência | MEDIUM | plan.md:445 (§10 "Processo"); `docs/guias/pastas.md`:17 | A lista fechada não tem os relatórios de revisão da pasta (`revisao-design.md`, que já existe, e este `revisao-5.md`), que o `pastas.md` permite. Na T23 (`git diff` contra o §10), eles aparecem como fora do escopo. | Pôr `specs/20261128-020000-agenda/revisao-*.md` no §10 "Processo". | Arquiteto |
| I5 | Constituição (registro) | MEDIUM | spec.md:297 (§14, `daf9bd2`); `DESIGN.md`:69 | A linha da §14 muda a tela ("vazio da v1 com 'Bloquear horário'" e "Agenda do celular sem '+ Adicionar' no topo") sem a fala do dono. O `AGENTS.md` §4 exige a linha de aprovação nesse caso. O vazio da v1 entrou depois na E70·1·A. A falta do "+ Adicionar" no topo do celular da Agenda está no `DESIGN.md` como "decisão do Designer". | Na §14, citar a fala que aprovou cada um (o vazio: E70·1·A). Se não houver fala para o topo do celular, a pergunta vai ao dono (é tela). | Analista |
| G1 | Portão (anotado, não é meu corrigir) | MEDIUM | plan.md:7-8; tasks.md:7-8; docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:3, :12; docs/adr/0021-agenda-profissional-so-a-propria-coluna.md:3, :7 | Os cabeçalhos ainda dizem "Revisão: pendente" (e os ADRs "Status: Proposto"). O portão 7b exige revisões e ADRs sem "pendente". | Atualizar depois da etapa 5 que passar e da 5b. Quem atualiza: o papel do arquivo. | Arquiteto |
| G2 | Portão (anotado) | MEDIUM | ficha-visual.md:12-13, :347; tasks.md:24-28 | A ficha diz que só a seção "Ficha T7" foi revista, e que "o resto da v4 ainda não foi revisto". A T2 está aberta com "Falta: Revisor de design rever a v4". A ficha não tem um "Sim do dono" para a v4 inteira (só a resposta literal da T7, ficha-visual.md:22). O portão 7b pede as duas coisas. | Revisor de design revê a v4. A ficha mostra, num lugar só, a fala do dono que aprova cada parte. | Designer |
| S1 | Frase velha | LOW | spec.md:109-111 | "A forma do botão do meio e a do 'Adicionar' do topo nas telas do celular [...] o Designer avalia e mostra na ficha". Isso já foi decidido (E60·2, E70·2·A; `DESIGN.md` §5:68-69). | Trocar pela regra que vale, citando o `DESIGN.md` §5. | Analista |
| S2 | Frase velha | LOW | spec.md:154 (RF-14) | "o tom exato vem do `DESIGN.md`, Designer". O `DESIGN.md` §3:46 e §7b·12 já fixam `--id`. | Citar `--id` (`DESIGN.md` §7b·12). | Analista |
| S3 | Frase velha | LOW | spec.md:235-236 (§10) | Diz que "o `DESIGN.md` recebe as linhas da ficha antes da construção", mas isso já foi feito (`DESIGN.md`:3-5, Em dia com E70). | Passar para o passado ou tirar. | Analista |
| S4 | Frase velha | LOW | spec.md:277-278 (Assumption 4) | Diz que o Arquiteto fixa no plano a ferramenta de acessibilidade e os tetos. Já fixou: plan.md:359-360 (500 itens, ≤ 2 idas) e :371 (AxeBuilder). | Citar o plano §6 e §7. | Analista |
| S5 | Frase velha | LOW | plan.md:4-5; tasks.md:4 | As duas citam a spec só até o commit `27d81dd`, sem o `c14fabe` (E70, spec.md:303). | Pôr o `c14fabe`. | Arquiteto |
| S6 | Frase velha | LOW | plan.md:488-490 (§12) | O risco "a spec e o `DESIGN.md` gravarem a E70 antes da construção [...] não verificado" já não vale: as duas gravaram (spec.md:303; `DESIGN.md`:3-5). | Tirar ou dar como fechado. | Arquiteto |
| S7 | Frase velha | LOW | docs/adr/0006-agenda-tempo-idiomas-e-tetos.md:27 | "Equipe com ícone de pessoas, qual deles na E63": a E63 foi fechada pela E70·3·A (`users`). | Citar a E70·3·A. | Arquiteto |
| S8 | Frase velha | LOW | spec.md:97 | "Opções (o que fica dentro sai da ficha)". Os itens já estão no `DESIGN.md` §7b (Exportar · Imprimir, "em desenvolvimento"), e a ficha não é fonte (C1). | Citar Exportar e Imprimir, "em desenvolvimento". | Analista |
| S9 | Frase velha | LOW | `DESIGN.md`:244 (§8b "Tela inicial") | "até a Agenda existir": com a RF-12 construída, `/` abre a Agenda e a regra perde o sentido. O plan.md:306-307 já diz que a linha é do Designer. | Atualizar junto com a T20. | Designer |
| A1 | Repetição | LOW | spec.md:101 e :112-113; :104-109 | O ícone `users` do Equipe aparece duas vezes na mesma §4, e a regra do botão do meio se repete no mesmo bloco. | Deixar uma menção de cada. | Analista |
| E1 | Cobertura | LOW | tasks.md:87-95 (T21) | A guarda da escolha do "Equipe" no aparelho (Assumption 2; `equipe-guardada.ts`) e o `filtros.tsx` (RF-06) só entram pelo "`agenda/*`", sem nome na tarefa. | Nomear os dois na T21. | Arquiteto |

### Conferências pedidas sem achado
- **"Em dia com: E70"** é igual em spec.md:3, plan.md:3, tasks.md:3, ficha-visual.md:3 e `DESIGN.md`:3.
- **"Ocupado"** só aparece como proibição ou como o que saiu (spec.md:68, :85, :150, :220; plan.md:70, :98, :233,
  :449; tasks.md:13). Nada o constrói.
- **RF-16 a RF-20** aparecem só como reservados ou fora (spec.md:156, :223; tasks.md:13; plan.md:449-450). Nenhuma
  tarefa os constrói, e o CA-16 está coberto (T21, T22, T24).
- **Busca na Agenda:** no computador só a busca geral, e a barra da grade começa em Hoje (spec.md:97-101;
  `DESIGN.md`:80). No celular, a lupa "em desenvolvimento" (spec.md:102-103). Nada contradiz a E70·1·A.
- **Ícone `users` do Equipe (E70·3·A):** spec.md:101, :113, :143; plan.md:334-335; tasks.md:18, :91; `DESIGN.md`:95,
  :163. `user-group` não entra.
- **Profissional sem o botão Equipe (E70·4·A):** está nos três. A diferença de regra está na I2.
- **Canto 10 do cartão (E70·1·A):** plan.md:329; `DESIGN.md`:59, :160.
- **Assumptions (spec.md:271-282):** nenhuma trata de acesso, saúde, dinheiro ou produção. A 2 guarda no aparelho só
  identificadores da equipe, sem dado de cliente.
- **Linhas "espera a E63" e "E70·2 em aberto"** (spec.md:296-297, :302): são histórico da §14, e o `AGENTS.md` §4
  manda guardar o histórico lá. Não contradizem o corpo.

### Cobertura (requisito → tarefas)

| Requisito | Tarefas | Notas |
|---|---|---|
| RF-01 | T7, T20, T22 | |
| RF-02 | T7, T21, T22 | |
| RF-03 | T11, T14, T21, T22 | regra do botão: I2 |
| RF-04 | T14, T15, T19, T21 | |
| RF-05 | T19, T21 | cartão de agendamento só depois do Agendamento |
| RF-06 | T10, T21, T22 | E1 |
| RF-07 | T9, T16, T21, T22 | |
| RF-08 | T19a, T21, T22 | |
| RF-09 | T4, T5, T6, T13, T15, T16 | |
| RF-10 | T5, T11, T14, T15, T17 | |
| RF-11 | T13, T21 | |
| RF-12 | T20 | |
| RF-13 | T21, T22 | teclado: U1 |
| RF-14 | T7, T19, T21, T22 | |
| RF-15 | T8, T21, T22 | |
| RF-16 a RF-20 | — (fora, CA-16) | |
| RF-21 | T3, T4, T14, T21, T22 | sem nome: U2 |
| RF-22 | T18, T21 | |
| RN-01, RN-02 | T7 | |
| RN-03, RN-04 | T5, T9, T16 | |
| RN-05, RN-06, RN-08, RN-11 | T10, T15 | |
| RN-07 | T5, T11 | |
| RN-09, RN-10 | T8, T16 | |
| RNF-01 | T4, T5 | |
| RNF-02 | T15, T16 | |
| RNF-03 | T22 | |
| RNF-04 | T16, T20, T22 | |
| RNF-05 | T18 | |
| CA-01 | T7 a T10 | |
| CA-02, CA-14 | T5 | |
| CA-03 | T5, T17 | |
| CA-04 | T15, T17 | |
| CA-05 | T22 | I3 |
| CA-06, CA-08 | T22 | |
| CA-07 | T27 | |
| CA-09 | T16, T22, T26 | |
| CA-10, CA-11 | T3, T25 | |
| CA-12 | T24 a T28 | |
| CA-13 | T15, T17, T22 | |
| CA-15 | T8, T16, T17, T22 | |
| CA-16 | T21, T22, T24 | |

**Tarefas sem requisito:** T1 (branch e PR), T12 (apagar o exemplo), T23 (escopo), T29 a T31 (fechar). São do
processo e não precisam de requisito.

**Números:** 49 requisitos que pedem construção (17 RF em vigor, 11 RN, 5 RNF e 16 CA; RF-16 a RF-20 ficam
reservados) · 34 tarefas (T0, T0a, T1 a T31, T19a) · cobertura 100 % (todos com pelo menos 1 tarefa) · ambiguidade
ou falta de especificação: 2 (U1, U2) · repetição: 1 (A1) · CRITICAL: 1 (C1) · HIGH: 3 · MEDIUM: 6 · LOW: 11 (21 achados).

### Próximos passos
1. Arquiteto: C1, I1, I3, I4, E1 e as frases velhas S5 a S7 (plano, tarefas e ADR 0006). G1 fica para depois da
   etapa 5 que passar e da 5b.
2. Analista de requisitos: U1, U2 (RF-21), I2, I5, S1 a S4, S8 e A1 na spec, com linha na §14. O que mudar tela vai ao
   dono com a linha de aprovação (`AGENTS.md` §4).
3. Designer: U2 (textos no `DESIGN.md` §7b, com o "sim" do dono), U1 (tirar o comportamento da ficha), G2 e S9.
4. Feitas as correções, 2ª rodada desta etapa, na mesma seção nova deste arquivo.

Não verificado:
- Se a "decisão do Designer" de não ter "+ Adicionar" no topo da Agenda do celular foi mostrada ao dono em alguma
  ficha antes (I5). Não li as conversas.
- Os ADRs 0006 e 0021 inteiros. Li só o cabeçalho e as linhas citadas. O ADR 0007 ainda não existe (é da T3).
- As imagens da ficha (`ficha/*.png`). Não abri nenhuma, então não sei se o texto e as imagens batem.
- Os demais arquivos de `src/app/ui/` (`campos`, `estrutura`, `estados`). Não conferi se as peças do §7b cabem neles
  como o plano supõe. Do código, só li o `icone.tsx`.
- As linhas E54 a E57 de `docs/decisoes/2026-11-27-fundacao.md`, que não têm linha própria com esses códigos. Para
  elas, valem as falas literais da §14 da spec, sem conferir na fonte.
