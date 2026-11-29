# Política de segurança do crm-citas

> Aprovado pelo dono em 27/11/2026 (E14; ajustes E14·1, E14·2 e E14·3) e em 28/11/2026 (E66, com a guarda E68·A;
> `specs/20261128-180247-processo-revisao/spec.md`). Escrito por: Engenheiro de segurança · Revisado por: Auditor de risco
> (§7 de 28/11/2026: revisado pelo Auditor de risco em 28/11/2026: Libera com ressalvas (corrigidas)) ·
> Norma: OWASP ASVS 4.0.3 (nível 2 no sistema todo; requisitos de nível 3 aplicados ao módulo da ficha de saúde),
> RGPD e LGPD.
> Fonte: `AGENTS.md`, `ARCHITECTURE.md`, `docs/decisoes/2026-11-27-fundacao.md` (até o E14) e a spec acima (E66 e E68·A).

## 1. Como avisar uma falha de segurança (E14·1)
- Avise diretamente o dono do projeto, em particular. Quando o sistema tiver domínio próprio, um e-mail de segurança
  entra aqui. (Este repositório é público, então o aviso privado de falha do GitHub pode ser ligado nas configurações do
  GitHub, mas não está em uso; o jeito de avisar continua o desta seção, E14·1.)
- Não abra issue pública, não comente em PR e não publique a falha antes de ela ser corrigida.
- No aviso, nunca coloque dado pessoal, dado de saúde, senha, chave ou token.

## 2. Segredos
- Senha, chave e token nunca no código, no chat, em registro ou no repositório (`AGENTS.md` §6).
- Segredos ficam só em cofres: os painéis do GitHub, da Cloudflare e do Supabase, e o gerenciador de senhas
  (`ARCHITECTURE.md` §7).
- A chave da cifra da ficha de saúde fica fora do banco, num cofre de segredo, com troca planejada (`ARCHITECTURE.md` §7).
- A chave de serviço do banco, que passa por cima da trava, só em tarefas internas listadas (`ARCHITECTURE.md` §4).

## 3. Acesso e isolamento entre estúdios
- Todo pedido passa pelas 6 portas, nesta ordem (`ARCHITECTURE.md` §4): quem é (login válido) · de qual estúdio
  (vem da sessão, nunca do pedido) · o que pode (papel no estúdio) · dados certos (validação com esquema) · banco
  com trava (RLS por estúdio, com a sessão da pessoa) · registro (auditoria sem dado pessoal, que não pode ser
  alterado e tem prazo de guarda).
- O navegador nunca fala direto com o banco, mesmo com a trava.
- Um banco só; toda tabela do estúdio tem `org_id` e trava RLS, e cada tabela tem teste automático que prova que um
  estúdio nunca vê o outro (`ARCHITECTURE.md` §5).
- Um estúdio não atrapalha os outros: limite de pedidos por estúdio, listas paginadas, limite de idas ao banco por tela.
- Cada pessoa tem um papel em cada estúdio (dona, recepção, profissional) (`ARCHITECTURE.md` §6).
- Painel admin: área separada, login próprio e dupla verificação; o dono pode entrar como o estúdio para suporte,
  sem aviso ao estúdio (E4·2).
- Avisos de parceiros (pagamento, mensagem) têm a assinatura conferida e são processados uma vez só (`ARCHITECTURE.md` §10).
- O banco só muda por migration aplicada pela CI; a IA nunca publica nem aplica mudança no banco remoto (`AGENTS.md` §1).

## 4. Dado pessoal e ficha de saúde
- Todos os dados na União Europeia (E5·1; rever se o Brasil ficar lento). Cópias e fornecedores também na UE, ou com contrato de tratamento de
  dados (DPA) e base para a transferência.
- Dado pessoal e de saúde nunca em registro de erro, endereço (URL) ou notificação.
- Respostas da ficha de saúde cifradas no banco (E5·2; ASVS V6.1.2).
- Ficha de saúde, entra por spec: consentimento explícito da cliente (RGPD art. 9; LGPD art. 11); avaliação de
  impacto (DPIA, RGPD art. 35); o estúdio é o responsável pelos dados e a plataforma é a operadora, com contrato.
- Vida do estúdio: exportar, cancelar e apagar os dados, com prazo de guarda; pedidos de "apagar os meus dados"
  (RGPD e LGPD).

## 5. Exceções declaradas pelo dono
Valem como estão; não se corrigem nem se contornam sem nova decisão do dono (`AGENTS.md` §6).
- **E4·2b (troca):** a entrada do dono num estúdio não é registrada em lugar nenhum. Resposta: "E a ordem é pra não
  gravar registro do dono".
- **E6·1:** dentro do estúdio, nada do que o dono faz fica registrado (nem a entrada nem as mudanças). Resposta: "E61b".
- **E6·2:** no modo "entrar como o estúdio", o dono pode abrir as fichas de saúde. Resposta: "e62b".
- Risco aceito pelo dono: a ASVS e o dever de prova do RGPD (art. 5(2)) pedem registro de acesso a dado sensível;
  o estúdio pode atribuir a uma funcionária uma mudança feita pelo suporte, e não há prova de acesso à ficha de saúde
  nesse modo (`ARCHITECTURE.md` §6).
- **E39·3·B (ajuste):** a sessão cai depois de **1 h parada** (máximo de 12 h). Resposta: "E39·3·B (1hr parado)".
  Fica abaixo da ASVS V3.3.2 nível 2 só na parada (a norma pede 30 min). Risco: aparelho dividido na recepção fica
  aberto até 1 h. Risco aceito pelo dono: "E39·3·i" (28/11/2026).
- **E40·B:** a chave que cifra as fichas de saúde fica como segredo da Cloudflare, não num cofre que cifra sozinho (KMS).
  Resposta: "E40·B". Fica abaixo da ASVS V6.4.2 nível 3 (cumpre a cifra da V6.1.2). Risco: quem tiver acesso ao
  servidor pode ler a chave; ela nunca vai ao repositório, ao chat, a registro nem ao banco.

## 6. Incidente e prazos de aviso
- Roteiro de incidente escrito (`ARCHITECTURE.md` §9).
- Vazamento: aviso à autoridade em até 72 h na UE (RGPD art. 33) e em até 3 dias úteis no Brasil (ANPD); aviso às
  pessoas afetadas quando o risco é alto.
- Produção: perda máxima de 24 h de dados e até 4 h fora do ar (E5·3), com cópia diária cifrada e restauração testada.

## 7. Pendências antes da produção
Cada item entra por spec própria (`ARCHITECTURE.md`). Marcado [x]: feito, com a prova ao lado; o resto não está construído.
- [ ] As 6 portas e o teste de isolamento por estúdio em cada tabela.
- [ ] Cifra da ficha de saúde e cofre da chave, com troca planejada.
- [ ] Consentimento, DPIA e contrato estúdio–plataforma para a ficha de saúde.
- [ ] Fornecedores na UE ou com DPA.
- [ ] Roteiro de incidente escrito, com o papel de operadora (avisar o estúdio sem demora, só em vazamento de
  dados, E14·2) e os prazos de aviso às pessoas afetadas.
- [ ] Criar o e-mail de segurança quando houver domínio (E14·1).
- [x] gitleaks e Dependabot (E14·3), com os limites gratuitos conferidos. Prova: job `segredos` em
  `.github/workflows/ci.yml` (linhas 108 a 126; gitleaks 8.30.1 fixado pelo digest, com `--redact`, em toda a história de
  HEAD), um dos 5 checks exigidos (E35); `.github/dependabot.yml` (npm e github-actions, semanal, para a `previas`);
  ambos desde o PR #4 (`dccaa5b`). Limites lidos em 27/11/2026, com links oficiais, em
  `specs/20261128-005000-fundacao-tecnica/plan.md` §9: grátis em repositório público com runner padrão; nenhum limite
  afeta o projeto. Segue aberto o item 4 da lista abaixo.
- [ ] Cópia diária cifrada e restauração testada.
- [ ] Exportar, cancelar e apagar dados; pedidos de "apagar os meus dados".
- [ ] Monitoramento sem dado pessoal (Sentry e UptimeRobot, como proposta E2b, confirmados com o dono na vez deles).
- [ ] Termos de uso e política de privacidade (RGPD e LGPD), publicados antes do primeiro estúdio real (lista "o que
  falta" do E4, 27/11/2026).
- [ ] Banco online, antes da produção: hash da chave do servidor e chave de assinatura assimétrica, cada um pela sua
  spec. Nada se aplica no banco remoto sem autorização: a migration só pela CI, e a configuração no painel do Supabase
  o dono faz, com link e cliques (`AGENTS.md` §7); a IA nunca aplica (`AGENTS.md` §1).
- [ ] Guarda dos registros (E68·A, que substitui o "3 meses" da E66·1):
  - O que a lei exige: data, hora e endereço de internet (IP) de cada uso do sistema (Marco Civil da Internet, art. 5,
    VIII), por **6 meses** (art. 15). Gatilho e alcance da lei (art. 15: pessoa jurídica com fins econômicos; art. 11:
    empresa de fora que atende o Brasil): a conferir na fonte, e vão como pergunta ao dono na spec de guardar o IP.
    Guardado em sigilo, com acesso restrito (só quem a função exige) e apagado ao fim do prazo (LGPD art. 16). Ressalva: a
    autoridade pode pedir que um registro seja guardado por mais tempo (Marco Civil art. 15 §2; a conferir na fonte).
    O IP é dado pessoal: nunca em registro de erro, endereço (URL) ou notificação. Entra por spec própria (mudança de
    banco), que confere também o alcance diante da exceção E4·2b (§5), sem mudá-la; se houver conflito, vira pergunta
    ao dono.
  - O resto (o registro do que cada pessoa fez e os demais registros): **sem prazo definido** até o "Estudo de
    retenção de registros" da fila (padrão de mercado, espaço que cada registro ocupa, obrigatório e opcional, e
    proposta ao dono). Até lá, nenhum prazo é escolhido pela IA.
- [ ] Itens de segurança sem documento, listados pelo Engenheiro de segurança em 27/11/2026. Fonte conferida: um
  agente leu a conversa session_018cV8b7RjDnCe1vNegjYzNy (27/11, por volta das 21:05 às 21:07 UTC) e trouxe o texto
  literal (revisão da conversa em `docs/auditorias/conversas/2026-11-28-sessao-7Rj.md`). O dono ainda não respondeu a nenhum (a
  E14 não os levou a ele). Texto da conversa entre aspas:
  1. "Prazo para responder a quem avisar de uma falha e prazo para corrigir." **Pendente**; os prazos: **a decidir
     com o dono, antes do 1º estúdio real** (completa o §1).
  2. "Quais versões têm suporte de segurança." **Pendente**; decisão técnica do Engenheiro de segurança (ou
     do DevOps), com ADR e aviso ao dono em uma linha.
  3. "Varredura de segredos com o gitleaks como trava na CI." **Feito** (E14·3; prova na lista acima).
  4. "Política de atualização do Dependabot." **Em parte**: as atualizações de versão têm regra (semanal, para a
     `previas`, espera de 3 dias, no npm, versão maior em PR separado; ADR 0002 · D8 e D4). Falta: os alertas de vulnerabilidade
     e as atualizações de segurança do Dependabot estão desligados no GitHub (ligar é configuração do repositório,
     feita pelo dono, com link e cliques); o prazo para juntar uma correção de segurança; e quando trocar a imagem do
     gitleaks, que o Dependabot não vê (troca à mão, por PR, ADR 0002). A regra: decisão técnica do Engenheiro de
     segurança (ou do DevOps), com ADR e aviso ao dono em uma linha.
  5. "Prazos concretos de guarda dos registros e dos dados." **Em parte**: a guarda da lei está acima (E68·A); os
     demais prazos: **a decidir com o dono**, depois do "Estudo de retenção de registros".
  6. "Troca de chave depois de um vazamento." **Pendente**; entra no roteiro de incidente (§6). O
     procedimento: decisão técnica do Engenheiro de segurança (ou do DevOps), com ADR e aviso ao dono em uma linha.
     Trocar a chave em produção precisa de autorização do dono, e isso não muda a E40·B (§5).
  7. "Contato do encarregado de dados (DPO)." **Pendente**; quem é e qual o contato: **a decidir com o dono, antes
     do 1º estúdio real** (RGPD art. 37 a 39, LGPD art. 41).
