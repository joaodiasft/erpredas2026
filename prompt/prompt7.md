Quero que você implemente o módulo de pagamentos do sistema "Redação Nota Mil Admin" com foco em painel admin web e visualização pelo aluno.

## Regras
- pagamento lançado manualmente pelo ADMIN
- aluno e responsável apenas visualizam
- status:
  - PAGO
  - PENDENTE
  - VENCIDO
  - NEGOCIADO
  - ISENTO
- deve permitir:
  - desconto
  - valor original
  - observação
  - data de vencimento
  - data de pagamento

## Funcionalidades
Painel admin:
- listar pagamentos
- filtrar por turma, aluno, status e período
- cadastrar pagamento
- editar pagamento
- alterar status
- marcar como pago
- marcar como negociado
- isentar

Aluno:
- ver situação financeira atual
- ver histórico
- ver próximo vencimento

## Sua tarefa
Gere:
1. modelagem final
2. rotas/ações
3. services
4. páginas do admin
5. card do financeiro na home do aluno
6. regras de notificação financeira
7. validações com Zod

Quero código e explicação objetiva.