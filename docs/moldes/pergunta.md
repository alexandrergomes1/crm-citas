# Molde de mensagem ao dono

> Aprovado pelo dono em 27/11/2026 (E9). Ajustes da revisão aprovados em 27/11/2026 (E12·2). Mudanças aprovadas em
> 28/11/2026 (E66 e E73), escritas pelo Analista de requisitos, e em 29/11/2026 (E77·A, E79 e E80), escritas pelo
> Arquiteto de software.
> Escrito por: Gerente de projeto · Revisado por: Gerente de projeto (outra instância, que não escreveu) ·
> Norma: Scrum Guide e Kanban. Regra: `AGENTS.md` §7. Vale para toda parada em que a IA espera o dono.

## Regras de toda mensagem
- **Uma mensagem por parada**, que se entende sozinha, sem ler a conversa, e cabe no celular.
- Começa com o **código e o assunto** e diz **qual papel fala e qual norma seguiu**.
- Logo depois, o bloco **"▶ PRECISA DE VOCÊ"**, separado do resto: só o que o dono precisa ler e decidir. Se não há
  nada, o bloco diz **"▶ Nada para você"**. Depois vem **"Só para informar"**, com o resto.
- Cada pergunta e cada dúvida diz **o que é** e **o que muda** antes das opções.
- Todo arquivo citado para o dono ler vai com **link clicável**: do Claude, quando houver, ou do GitHub
  (`https://github.com/alexandrergomes1/crm-citas/blob/<branch>/<caminho>`).
- O dono decide pelo que a mensagem mostra; a conferência técnica é dos revisores, antes da mensagem.
- Termo técnico com uma linha de explicação na primeira vez.
- **Nunca** uma lista ou um documento longo: o detalhe fica no arquivo, com o link; a mensagem resume.
- Cada escolha tem código (ex.: E9·A). Com uma pergunta só e uma recomendação, "sim" vale; com mais, o dono
  responde com os códigos.
- Sai com o aviso no celular, em uma linha, sem dado pessoal; sem meio de aviso, diga ao dono em uma linha que não
  pôde avisar.

## Painel do dono
Uma página do Claude (artefato) por sprint, que o dono abre pelo link (`AGENTS.md` §7). O Gerente de projeto monta o
conteúdo a cada parada, e a conversa principal, que tem a ferramenta de artefato, cria e atualiza a página (ADR
0027). O estado das etapas segue o `tasks.md` do sprint (tarefa marcada com o commit de prova) e os relatórios
gravados, porque o `docs/STATUS.md` só muda no fim da fatia. Se a conversa fecha antes do fim do sprint, o mesmo
Painel segue na conversa nova.
- **Mostra:** (a) o que precisa do dono agora; (b) as etapas do sprint, com o estado de cada uma; (c) o que o dono
  já aprovou, com as palavras dele; (d) as telas em imagem; (e) as decisões em aberto, cada uma com opções com
  código, recomendação e um botão que copia a resposta para colar no chat; (f) os riscos altos e as ressalvas do
  Auditor de risco e do Engenheiro de segurança, nas palavras deles.
- **No M1:** a meta, as entregas, as fatias e por que o sprint cabe numa conversa (número de fatias e de tarefas).
- **No M2:** os pontos da spec de acesso, dado de cliente ou de saúde, dinheiro e produção, um por um.
- **Decisão de tela:** sempre com imagem feita com o `DESIGN.md` ou a ficha visual, e opções; a que segue o
  `DESIGN.md` é a recomendada, e a que muda regra aprovada leva o rótulo "muda regra aprovada" (molde "Ficha visual").
- **É a única coisa que o dono precisa ler:** nenhuma parada pede que ele leia um arquivo do repositório para decidir.
- **A mensagem do chat** continua no molde da parada (título com código e papel, "▶ PRECISA DE VOCÊ",
  recomendação, aviso no celular) e traz o link do Painel; ela resume e aponta.
- **Não é registro:** cada opção mostrada e cada resposta do dono ficam escritas no repositório (`docs/decisoes/` e,
  se for da spec, na spec) no mesmo turno da resposta, com o texto das opções.
- **Nunca leva** segredo (senha, chave, token) nem dado pessoal ou de saúde; as imagens usam só dados de exemplo.

## Pergunta ou aprovação de arquivo
**[Código] · [assunto em até 8 palavras]** (fala o [papel] · norma [X])
- **▶ PRECISA DE VOCÊ** (ou **▶ Nada para você**).
- **O que é:** uma ou duas linhas. **Como está hoje:** o fato, com a imagem se houver; o link do arquivo vai em
  **Só para informar**.
- **O que muda:** o que fica diferente para o dono e para o sistema.
- **Opções:** **[Código]·A** … → o que acontece · **[Código]·B** … → o que acontece.
- **Recomendo [A]:** o motivo, com a norma ou o fato (nunca "já foi decidido antes").
- **Revisado por:** o papel que conferiu e o que ele achou.
- **Como voltar atrás:** uma linha que diz como se desfaz a escolha, se o dono mudar de ideia.
- **Responda:** o formato exato.
- **Só para informar:** o resto, se houver.

## Ficha visual (só tela)
**[Código] · [tela]** (fala o Designer de produto · norma WCAG 2.2; já conferida pelo Revisor de design)
- Vai no M2, no Painel do dono, junto da aprovação da spec (`processo-sdd.md` §2): as decisões da ficha vão dentro
  da mensagem "Aprovação da spec", numa mensagem só; o Designer de produto escreve essa parte e a assina.
- **▶ PRECISA DE VOCÊ:** até 4 decisões, cada uma com código, o que é, o que muda, opções e recomendação.
- Imagens de antes e depois, nas larguras de teste do `DESIGN.md`.
- Imagem principal só com o `DESIGN.md`; opção que muda regra aprovada vai ao lado, com o rótulo 'muda regra aprovada'
  e o risco.
- As referências do dono (ex.: Fresha) servem para avaliar e agregar, nunca para copiar fielmente.
- "Decisão simples", que o Designer decide sozinho, é a que não cria peça, nome, ícone nem token e não muda regra
  aprovada. O resto pede o "sim" do dono.
- **Revisado por:** Revisor de design, o veredito e o link clicável de `revisao-design.md`.
- **Como voltar atrás** e **Responda**. Depois, **Só para informar**.

## Aprovação da spec
**[Código] · Aprovar a spec: [tarefa]** (fala o Analista de requisitos · norma IEEE 29148)
- **▶ PRECISA DE VOCÊ:** link do Painel do dono (M2). **O que é** e **o que muda para você:** 2 a 4 linhas. O
  link clicável da spec vai em **Só para informar**.
- **Dúvidas** (no máximo 3, juntas), cada uma com código, o que é, o que muda, opções e recomendação.
- **Em tela:** as decisões da ficha visual (molde "Ficha visual"), na mesma mensagem.
- **O que o papel decidiu sozinho ("Assumptions"):** resumo curto, com link; recuse qualquer uma pelo número.
- **Revisado por** · **Risco e como voltar atrás** · **Responda:** os códigos. Depois, **Só para informar**.
- A resposta é gravada na spec como "Aprovação do dono" (fala literal, data, link).

## Pedido de merge
**Merge do PR [nº] ([código]) · [o que entra, em até 8 palavras]** (fala o Gerente de projeto · norma Kanban)
- É o M4, uma vez por fatia; em tela, com o M3 (link da prévia).
- **▶ PRECISA DE VOCÊ:** link clicável do PR e commit `[SHA curto]`. **O que entra:** em português simples; em
  tela, o link da prévia.
- **Prova:** CI verde no commit citado · prova do tipo (`AGENTS.md` §9) · revisores sem "Bloqueia" · veredito do
  QA · documentos de controle no PR · o que ficou "não verificado".
- **Risco e como voltar atrás** · **Recomendação.**
- **Responda:** "[código] juntar". A IA grava em "Aprovação do merge" a fala literal, a data, o link e o commit, e
  junta só esse commit. Se outra mudança entrar na branch antes, a revisão e o pedido são refeitos.
- **Só para informar:** o resto, se houver.

## Pedido de publicação (produção)
**Publicar: PR [nº] `previas` → `main` ([código])** (fala o Engenheiro de DevOps · norma DORA)
- **▶ PRECISA DE VOCÊ:** link clicável do PR e commit `[SHA curto]`. O que vai, o que o estúdio vai notar,
  mudanças de banco junto (ou "nenhuma").
- **Risco e como voltar atrás** · **Recomendação.** · **Responda:** "[código] publicar".
- **Só para informar:** o resto, se houver.

## Troca de conversa
**[Código] · Trocar de conversa** (fala o Gerente de projeto · norma Kanban) · regra: `AGENTS.md` §7, "Conversa grande"
- **Só sai quando** (regra; não vai na mensagem): o Documentador reviu a conversa, o que faltava foi gravado, o prompt está gravado em
  `docs/STATUS.md` §Como continuar numa conversa nova e o Gerente de projeto deu "Aprovado" ao fechamento (uma
  conferência; de novo só depois de "Bloqueia"). Com "Bloqueia", não sai.
- **Uma parada só** (regra; não vai na mensagem; E73·3·A): aviso, resultado da revisão e prompt pronto na mesma mensagem.
- **▶ PRECISA DE VOCÊ:** copiar o prompt e abrir a conversa nova, ou responder "[Código] continuar aqui".
- **O que é:** o sinal que apareceu (o PR da última fatia do sprint foi juntado, ou a ferramenta fez o primeiro
  resumo automático da conversa; se a IA não vê o resumo, vale só o PR; E79·2·A). Se o sprint não acabou, ele segue
  na conversa nova, com o mesmo Painel. O trabalho parou no fim do passo atual, com commit (E73·2·A).
- **Revisão da conversa:** uma linha: [N] falas conferidas, [M] faltavam e foram gravadas, [P] pendências suas, com
  o link clicável do arquivo em `docs/auditorias/conversas/`.
- **Prompt**, num bloco de copiar, igual letra por letra ao gravado em `docs/STATUS.md`, com no mínimo:
  ```text
  Branch de início: <branch>
  Repositório: alexandrergomes1/crm-citas

  Leia antes de tudo: <arquivos>.
  Valem as regras: <regras>.
  Próximo passo: <o passo exato>. Pendente: <o que está pendente, ou "nada">.

  O que é meu vai numa mensagem só, no molde.
  Nada se copia do projeto antigo sem a minha autorização item por item.
  Nada se junta, nada se publica, banco só local.
  ```
- O prompt **não leva** segredo (senha, chave, token) nem dado pessoal ou de saúde.
- A branch de início existe no GitHub e tem o commit da revisão e do `docs/STATUS.md`. A `previas` só serve se
  nenhum registro do fechamento estiver esperando merge.
- **Opções:** **[Código]·A** trocar → você copia o prompt e abre a conversa nova; só você abre, a IA não abre ·
  **[Código]·B** continuar aqui → a conversa segue e o sinal é conferido de novo na próxima parada.
- **Recomendo [A]:** o motivo (o sinal que apareceu e o risco de o resumo perder detalhe).
- **Revisado por:** Gerente de projeto, o veredito ("Aprovado") e o link clicável do relatório
  (`specs/<pasta>/revisao-fechamento.md`, com a retrospectiva de 3 linhas).
- **Como voltar atrás:** a conversa antiga continua aberta; dá para voltar a ela.
- **Responda:** abra a conversa nova com o prompt, ou "[Código] continuar aqui".
- Sai com o aviso no celular (regras de toda mensagem). Depois, **Só para informar**.

## Proibido
- Mais de uma mensagem por parada; mais de 3 dúvidas por spec.
- Perguntar o que já foi respondido, sem o dono reabrir.
- Pergunta visual sem imagem de antes e depois.
- Resumo que esconde o que muda.
- Mensagem só com códigos (ex.: "E64·A?"), sem dizer o que é e o que muda.
- Caminho de arquivo solto, sem link clicável, para o dono ler.
- Mensagem sem o bloco "▶ PRECISA DE VOCÊ" ou "▶ Nada para você" no começo.
- Parada que pede ao dono ler um arquivo do repositório para decidir; opção ou resposta que fica só no Painel.
- Prompt de troca de conversa fora de um bloco de copiar, sem `Branch de início:` na primeira linha ou diferente do
  gravado em `docs/STATUS.md`.
