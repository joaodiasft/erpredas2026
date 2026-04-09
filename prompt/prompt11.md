Quero implementar o módulo de notificações do sistema "Redação Nota Mil Admin".

## Tipos
- AULA
- FINANCEIRO
- FREQUENCIA
- AVISO
- REDACAO

## Regras
Notificações automáticas para:
- aula hoje
- alteração de aula
- pagamento vencendo 7 dias antes
- pagamento atrasado
- frequência baixa
- aviso novo
- entrega pendente

Também deve existir envio manual pelo ADMIN.

## Requisitos
- salvar notificações no banco
- exibir central de notificações no app
- marcar lida/não lida
- evitar duplicação
- usar Expo Notifications para push

## Sua tarefa
Gere:
1. modelagem final
2. service de criação e envio
3. estratégia de push + in-app
4. tela de central de notificações
5. card de notificações recentes da home
6. regras automáticas
7. estrutura preparada para jobs/cron futuros

Quero código real e arquitetura limpa.