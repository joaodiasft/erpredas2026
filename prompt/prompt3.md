Quero que você gere o schema.prisma completo do sistema "Redação Nota Mil Admin".

## Requisitos obrigatórios
Modelos necessários:
- User
- Aluno
- Responsavel
- Professor
- Curso
- Turma
- Matricula
- Pagamento
- Frequencia
- Aula
- Redacao
- Aviso
- AvisoLeitura
- Notificacao
- AuditLog

## Regras
- usar PostgreSQL
- compatível com Supabase
- usar enums para status
- criar relacionamentos corretamente
- incluir campos createdAt e updatedAt quando fizer sentido
- matrícula automática deve ser suportada pela estrutura
- aluno pode ter até 2 cursos
- responsável pode acompanhar vários alunos
- professor só se relaciona com turmas
- aviso pode ser geral, por curso, turma ou aluno
- notificação vinculada a user
- auditoria precisa registrar ação, entidade, antes/depois, data e usuário

## Importante
Além do schema.prisma, gere também:
1. explicação de cada modelo
2. observações sobre índices e constraints
3. sugestões de melhorias futuras
4. seed.ts inicial com:
   - cursos
   - turmas
   - um admin inicial
   - enums e dados coerentes

Quero código real, consistente e pronto para usar.