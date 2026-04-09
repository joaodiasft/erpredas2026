Quero implementar o módulo de auditoria do sistema "Redação Nota Mil Admin".

## Objetivo
Registrar todas as ações sensíveis do sistema.

## Ações que devem gerar logs
- login do admin
- criação de aluno
- edição de cadastro
- alteração de pagamento
- alteração de frequência
- troca de turma
- criação/edição/exclusão de aviso
- registros de redação
- alterações críticas nas configurações

## Requisitos
O log deve guardar:
- usuário
- role
- ação
- entidade
- valor anterior
- valor novo
- data
- IP
- userAgent

## Sua tarefa
Gere:
1. modelagem final
2. middleware ou helper para registrar logs
3. tela de auditoria no painel admin
4. filtros e pesquisa
5. boas práticas de retenção e segurança

Quero implementação séria e profissional.