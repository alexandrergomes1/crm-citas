# Portão 7b · processo-conversa-grande

> Relatório literal do Gerente de projeto, gravado pelo Documentador (Diátaxis). Quem só lê não grava; o texto abaixo não foi editado.

## 1ª rodada · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Portão 7b (T-03) · regra de conversa grande (pasta `wt-processo`, `a42601e`)**
Tipo: texto, sem ficha. Só li os arquivos. Pela regra do portão (`docs/guias/processo-sdd.md` §2, etapa 7b; E65·4), um item que falha impede a construção.

| Item | Resultado | Onde |
|---|---|---|
| Spec "Approved", com "Aprovação do dono" e as linhas de mudança | ok | spec.md:8-9; "Mudanças" l. 218-220 (E73, revisão 5 e E75·A, com commits) |
| ADR 0026 "Aceito", com a revisão feita | ok | ADR 0026:3-10 |
| Revisão 5 sem "pendente" nem "Bloqueia" | ok | revisao-5.md:58, "Passa" |
| Ressalvas 1 e 4 da minha 5b do plano | ok | plan.md:38 inclui `revisao-5.md`; o ADR já não diz "pendente" |
| Revisão 5b do plano gravada | **falha** | achado 1 |
| "Em dia com" igual nos três | igual (E73·3·A), mas **desatualizado** | achado 2 |

**Achados**

1. **revisao-5b.md (o arquivo inteiro), volta ao Documentador.** O arquivo tem só a 1ª rodada (l. 5, "Bloqueia") e a 2ª (l. 43-70). Essas duas revisaram só a spec. A minha 5b do plano, das tarefas e do ADR 0026 ("Libera com ressalvas", achados 1 a 4) não foi gravada. Mesmo assim, o ADR 0026:10 e a spec.md:212 citam esse arquivo como prova da 5b. Sem o relatório gravado, a 5b do plano não tem prova, e o portão não passa. A correção: gravar a 3ª rodada, com o texto literal que já entreguei.
2. **"Em dia com" desatualizado nos três arquivos.** Spec l. 7, plano l. 3 e tarefas l. 3 dizem E73·3·A. Mas a spec (l. 117 e 220) e o plano (l. 301, 340 e 351) já trazem a E75·A, que é decisão do dono posterior. As tarefas não trazem: a T-93 (tasks.md:52-53) ainda leva ao dono uma "recomendação de ordem" que ele já decidiu, e o bloco "Caso B" (l. 55-56) não diz que só vale se a ordem mudar. A correção:
   - Analista: "Em dia com: E75·A" na spec.
   - Arquiteto: "Em dia com: E75·A" no plano e nas tarefas; na T-93 e no Caso B, o texto da E75·A.

**Ressalvas (não fazem o portão falhar)**

3. **tasks.md:15-19, Arquiteto.** A T-01, a T-02 e a T-02a estão feitas segundo os commits citados, mas continuam sem marca. Marcar.
4. **plan.md §3.8, Arquiteto e Documentador.** A E75·A está nas decisões só na `feat/agenda` (l. 188-189 da cópia local); nesta branch não está. Pela E75·A, este PR entra primeiro na `previas`. Então, depois do merge, a `previas` vai ter a regra e o caso A sem a decisão do dono que os sustenta, até a Agenda entrar. Proposta: copiar a linha da E75·A junto com as 7, pelo mesmo comando, como 8ª linha. A cópia segue letra por letra pelo código, e assim a trava continua passando.
5. **Desvio de fluxo** (achado 2 da minha 5b do plano): a spec foi aprovada antes de existir plano. Isso vai em uma linha na 3ª rodada da 5b e no pedido de merge (T-93).

**Veredito: Não passa (achados 1 e 2).** Nada se constrói. O 1 volta ao Documentador, e o 2 ao Analista e ao Arquiteto. As ressalvas 3 e 4 vão junto, de preferência. Corrigidos os achados, eu confiro o portão de novo; a T-03 continua aberta.

Não verificado:
- Que `a42601e`, `2d420ad` e `e5b972e` são os commits lidos (li a pasta de trabalho, sem git).
- O texto das linhas da E75·A na `feat/agenda` (só vi que elas existem, na cópia local, sem abrir a l. 188-189 inteira).
- Se a trava `decisao-com-prova.mjs` passa com uma 8ª linha copiada (ressalva 4).
- O conteúdo do `revisao-5.md` além do veredito e das linhas L3 e L5.

## 2ª rodada · 28/11/2026

Papel: Gerente de projeto · Norma: Scrum Guide e Kanban

**Portão 7b (T-03), 2ª rodada · regra de conversa grande (pasta `wt-processo`, `1b57874`)**
Tipo: texto, sem ficha. Só li os arquivos.

| Item | Resultado | Onde |
|---|---|---|
| "Em dia com" igual na spec, no plano e nas tarefas | ok (E75·A) | spec.md:7; plan.md:3; tasks.md:3 |
| Spec "Approved", com "Aprovação do dono" e as linhas de mudança | ok | spec.md:8-9; "Mudanças" l. 218-221 |
| Revisão 5 sem "pendente" nem "Bloqueia" | ok | revisao-5.md:58, "Passa" |
| Revisão 5b sem "pendente" nem "Bloqueia" | ok | revisao-5b.md:79-111 (3ª rodada gravada, "Libera com ressalvas"). O "Bloqueia" da 1ª rodada (l. 35) foi resolvido na 2ª (l. 52-53) |
| ADR 0026 "Aceito", sem "pendente" | ok | ADR 0026:3-10 |

**Achados da 1ª rodada do portão**

1. **Resolvido.** A 3ª rodada da 5b está gravada (revisao-5b.md:79-111), e o desvio de fluxo está registrado nela.
2. **Resolvido.** A E75·A está no "Em dia com" dos três. A T-93 já não leva a ordem como recomendação (tasks.md:52-53), e o Caso B diz que só vale com nova decisão do dono (tasks.md:55).
3. **Resolvido.** A T-00 a T-02a estão marcadas (tasks.md:13-19).
4. **Resolvido no plano e nas tarefas** (plan.md:26, 209-233; tasks.md:24-26): agora são 8 linhas, contando a E75·A. Ficou faltando o ADR, que é o achado novo 5.

**Ressalvas novas (não fazem o portão falhar)**

5. **ADR 0026:35, 42, 71 e 73, ao Arquiteto, antes da T-10.** O ADR ainda diz "7 linhas"; o plano e as tarefas dizem 8. O ADR está "Aceito", então a correção entra como nota de mudança no próprio ADR, sem mudar a decisão. O portão não confere o ADR por "Em dia com", mas quem constrói não pode achar duas contas diferentes. Eu confiro na T-90.
6. **plan.md:38 (linha 13 do §2), ao Arquiteto.** O `revisao-7b.md` não está na lista fechada (CA-10). Acrescentar.
7. **spec.md:221, ao Analista.** A linha nova de "Mudanças" está sem o commit ("SHA no commit seguinte, se pedido"). O `AGENTS.md` §4 pede o commit; vale `7f55ee5`. Na mesma passada, a spec.md:212 (§9) ainda diz que a 5b liberou "na 2ª rodada"; a 3ª também já saiu.
8. **spec.md, RF-16 e CA-09, ao Analista, na T-41.** O plano copia a E75·A como 8ª linha (plan.md:349), mas a spec ainda fala em 4 linhas "Ordem" mais a resposta do dono. A cópia extra é decisão técnica e não muda o que o dono aprovou. Mesmo assim, o CA-09 precisa citá-la, para a etapa 10 (T-92) não ver como fora de escopo.

**Veredito: Passa.** A construção pode começar pela T-10. As ressalvas 5 e 6 vão ao Arquiteto (a 5 antes da T-10); a 7 e a 8 ao Analista, na T-41. Eu confiro todas na T-90.

Não verificado:
- Que `774e072`, `7f55ee5` e `1b57874` são os commits lidos (li a pasta de trabalho, sem git).
- Que a 3ª rodada gravada em revisao-5b.md é igual, letra por letra, ao texto que entreguei (conferi o título, os pontos-chave e o veredito, não cada linha).
- O texto da linha E75·A na `feat/agenda` `ba799aa` e a simulação da trava com 8 linhas (plan.md:346).
- O conteúdo do `revisao-7b.md` além das linhas que a busca mostrou.
