# ADR 0026 · Regra de conversa grande: registros que já estão em outra branch, conflito de git e sinal da ferramenta

- **Status:** Aceito (spec `specs/20261128-213456-processo-conversa-grande/` aprovada pelo dono, E73·1·A a
  E73·3·A, 28/11/2026; etapa 5 "Passa" e 5b "Libera com ressalvas", sem "Bloqueia"). Ordem dos merges: E75·A
  (caso A, este PR primeiro)
- **Autor:** Arquiteto de software · **Norma:** ADR (Nygard), modelo C4 (nível de documentação), trunk-based
  development (integração)
- **Revisão:** feita · etapa 5, Analista de requisitos (`specs/20261128-213456-processo-conversa-grande/revisao-5.md`,
  "Passa"; achados corrigidos em `959a157`) · etapa 5b, Gerente de projeto
  (`specs/20261128-213456-processo-conversa-grande/revisao-5b.md`, "Libera com ressalvas")
- **Aviso ao dono:** uma linha no pedido de merge (`AGENTS.md` §3 item 3)
- **Complementa:** ADR 0022 (registros entre branches). Lá a resolução era "fica a versão da `previas`"; aqui o lado
  que fica depende de qual branch entra primeiro (Decisão 2).

## Contexto
1. As 4 linhas "Ordem" de 28/11 e as respostas E73·1·A a E73·3·A estão só na `feat/agenda` (texto igual desde o
   `ff9e9a3`, primeiro commit com as 3 linhas E73; lido de novo no `a103614`, onde a numeração mudou). A spec (RF-16) manda gravá-las também na `previas`, por este PR.
2. A spec §8 sugeria "mesmo texto, letra por letra, para o git juntar sem conflito". A revisão 5b (achado 4) mostrou
   que o exemplo engana. Fato conferido com git nesta sessão: a `feat/agenda` já contém a `previas` (`bb0d07a` é a
   base comum) e acrescenta 22 linhas no fim das decisões; este PR acrescenta 7 no mesmo ponto. Os dois lados mudam o
   mesmo trecho, então o git **sempre** marca conflito ali. O mesmo vale para `docs/STATUS.md` §Como continuar, que
   os dois lados reescrevem.
3. A trava "Aprovações com prova" (`decisao-com-prova.mjs`, ADR 0003) lê as linhas das decisões como conjunto: toda
   linha da base tem de existir igual no resultado, em qualquer posição; linha editada reprova.
4. Achado 7: `docs/guias/processo-sdd.md` §4 diz "Outra parada só se a construção achar algo que a spec não cobre";
   a troca de conversa é uma parada a mais (E73·3·A: uma só).
5. Sinal da ferramenta (spec §8, "proibido adivinhar"). Lido na documentação oficial do Claude Code
   (`code.claude.com/docs/en/hooks`, `.../costs`, 28/11/2026): a ferramenta resume a conversa sozinha quando ela chega
   perto do limite (compactação "auto") ou por `/compact` ("manual"); o aviso de memória perto do limite é mostrado a
   quem usa; os ganchos `PreCompact`, `PostCompact` e `SessionStart` (com origem `compact`) disparam nesses momentos,
   e o texto que um gancho `SessionStart` escreve entra no contexto que a IA lê. A documentação não diz que a IA
   recebe, sem gancho, um aviso fixo de que a conversa foi resumida.

## Decisão
1. **Cópia letra por letra, por comando.** As 8 linhas (as 7 da spec e a E75·A) entram no fim das decisões da `previas` copiadas da
   `feat/agenda` achadas pelo código da 1ª coluna (`grep -F`), nunca pelo número da linha, e conferidas com
   `grep -Fx` contra a `feat/agenda` (plano §3.8), sem edição à mão. O objetivo não é evitar o conflito
   (ele vai existir), e sim que a resolução seja **escolher um lado inteiro** e que a trava passe.
2. **Quem, quando e qual texto fica** (plano §4.3). Quem: o Documentador (RF-16), na pasta de trabalho dele; o
   Gerente de projeto confere.
   - **Caso A (escolhido pelo dono, E75·A): este PR entra primeiro.** Quando a `feat/agenda` trouxer a `previas`: decisões = lado da
     `feat/agenda` (contém as 8 linhas iguais); §Como continuar = parágrafo da regra da `previas` + parte variável da
     `feat/agenda`; fila: sai a linha "Regra de conversa grande", num commit próprio.
   - **Caso B: a `feat/agenda` entra primeiro.** Nesta branch, antes do pedido de merge: decisões = lado da
     `previas`; §Como continuar = parágrafo da regra desta branch + parte variável da `previas`; fila: sai a mesma
     linha.
   - Nos dois casos, a parte variável é a da troca de conversa gravada mais recente; nenhuma linha das decisões se
     edita.
3. **Conflito pequeno no `docs/STATUS.md`.** Na `previas`, §Como continuar copia a parte variável da `feat/agenda`
   e troca só o parágrafo "Regra (ordens do dono de 28/11)" pelo da regra nova; o resto do `docs/STATUS.md` não muda
   neste PR.
4. **`processo-sdd.md` §4 ganha uma linha:** "Troca de conversa: 1 parada, no molde 'Troca de conversa'; não conta
   por tarefa e não é etapa da tabela §2". A tabela §2 não muda (Assumption 6 da spec).
5. **Sinal:** o texto da regra cita o sinal como a spec aprovou (E73·1·A). Como não é confiável sem gancho, vale na
   prática "um PR juntado nesta conversa". Não se cria gancho neste PR (`.claude/hooks/` e `settings.json` estão fora
   do escopo e são do PR das travas, E38·A1).

## Motivo e norma
- Trunk-based development: o conflito de documento de controle é previsível quando cada lado só acrescenta e a
  resolução é "um lado inteiro"; nada de edição à mão em linha de decisão.
- ADR 0003 (trava de aprovações) é regra aprovada; a forma da cópia se ajusta a ela.
- C4/Diátaxis: a regra mora num lugar (`AGENTS.md` §7) e os outros arquivos só apontam; o guia não pode contradizer
  a regra (Decisão 4).
- `AGENTS.md` §6 (proibido adivinhar): o sinal foi lido na documentação oficial; o que ela não garante fica "não
  verificado".

## Consequências
- O merge entre `previas` e `feat/agenda` terá conflito esperado em `docs/decisoes/2026-11-27-fundacao.md` e
  `docs/STATUS.md` (e, no caso B, a linha da fila a tirar). Conferência: `grep -Fxc` de cada linha copiada e a trava
  com saída 0.
- Simulação das funções da trava (pasta temporária, `feat/agenda` no `ba799aa`): `previas` + 8 linhas passa, e a
  `feat/agenda` sobre isso (caso A) também passa.
- Até os dois merges, na `feat/agenda` ninguém edita as 8 linhas nem o parágrafo "Regra" do `docs/STATUS.md`.
- Os links das linhas E73 apontam para a branch `chore/processo-conversa-grande`; se ela for apagada depois do merge,
  o Documentador acrescenta uma "Nota" com o link na `previas` (a linha não se edita).
- **Proposta para o futuro** (registrada aqui, arquivo da área, `AGENTS.md` §5): um gancho `SessionStart` com origem
  `compact` que escreve à IA uma linha fixa ("a conversa foi resumida: confira a regra de conversa grande, `AGENTS.md`
  §7"). Daria o sinal (a) de forma confiável. Entra, se o dono quiser, no PR das travas do Claude (E38·A1), com o
  Engenheiro de DevOps; a ordem é do dono.
- Para desfazer: um ADR novo que substitui este; as linhas das decisões ficam (só se acrescenta).

## Mudanças
| Data | O que mudou | Motivo |
|---|---|---|
| 28/11/2026 | Decisão 1 e Consequências: "7 linhas" passa a "8 linhas" (entra a E75·A, a ordem dos merges escolhida pelo dono); a simulação da trava foi refeita no `ba799aa`. A decisão não muda: mesma cópia pelo código, mesma resolução do conflito. O Contexto 2 fica como foi escrito (fato daquela leitura, `a103614`) | portão 7b, 2ª rodada (`specs/20261128-213456-processo-conversa-grande/revisao-7b.md`); plano §3.8 no `1b57874` |

## Não verificado
- Que a IA vê, sem gancho, que a conversa foi resumida ou que a memória está perto do limite.
- O resultado real do merge (calculado pela forma dos arquivos e pela leitura da trava; confere-se na hora).
