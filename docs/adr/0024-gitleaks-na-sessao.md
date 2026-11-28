# ADR 0024 · gitleaks também na sessão, antes de enviar

- **Status:** Proposto (vira Aceito com a revisão do Arquiteto de software; 1ª revisão, 28/11: corrigir a norma — feito)
- **Autor:** Engenheiro de DevOps · **Norma:** OWASP ASVS 4.0.3 V2.10.4 (segredo fora do código e do repositório) e V6.4.1 (cofre de segredos); defesa em camadas
- **Spec:** [`specs/20261128-180247-processo-revisao/spec.md`](https://github.com/alexandrergomes1/crm-citas/blob/previas/specs/20261128-180247-processo-revisao/spec.md) §3 linha 32
- **Aviso ao dono:** uma linha no pedido de merge do item 4b

## Contexto
O gitleaks (procura senha e chave no código) roda na CI, no job `segredos` (`.github/workflows/ci.yml`, gitleaks 8.30.1),
em todo PR. Na conversa de 27/11 ficou recomendado rodá-lo também antes de enviar, para o segredo nem chegar ao
GitHub ([revisão da conversa](https://github.com/alexandrergomes1/crm-citas/blob/previas/docs/auditorias/conversas/2026-11-28-sessao-7Rj.md)). Fato conferido em 28/11: a sessão da IA não tem o gitleaks instalado.

## Decisão
1. Quando a sessão tiver o gitleaks, quem envia roda `gitleaks git --no-banner` antes do `git push`; achou algo, não envia.
2. Sem o gitleaks na sessão, vale a CI (job `segredos`), que continua obrigatória para o merge; o relatório diz
   "gitleaks na sessão: não verificado".
3. Instalar o gitleaks na sessão é configuração do ambiente; não entra no repositório.

## Consequências
- Segredo pego antes de virar histórico público (o repositório é público).
- Nenhuma ferramenta nova no projeto; nada muda na CI.
