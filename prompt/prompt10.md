Quero implementar o módulo de avisos do sistema "Redação Nota Mil Admin".

## Tipos de aviso
- GERAL
- CURSO
- TURMA
- ALUNO

## Regras
- somente ADMIN cria
- aviso pode ter:
  - título
  - conteúdo
  - prioridade
  - data de início
  - data de fim
  - fixado
  - ativo
- deve existir confirmação de leitura
- aviso deve aparecer na home do aluno
- aviso deve ter mural completo

## Funcionalidades
Admin:
- criar
- editar
- excluir
- filtrar
- fixar
- definir público

Aluno:
- visualizar
- marcar leitura
- identificar não lidos

## Sua tarefa
Gere:
1. modelagem final
2. tabela e formulário admin
3. lógica de segmentação
4. tela de mural no app
5. card de avisos recentes da home
6. confirmação de leitura
7. validações

Quero tudo consistente com Prisma e Supabase.