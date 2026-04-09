Quero que você implemente a estratégia completa de autenticação e autorização do sistema "Redação Nota Mil Admin".

## Stack
- Next.js App Router
- Supabase Auth
- Prisma
- TypeScript

## Regras
Perfis:
- ADMIN
- PROFESSOR
- ALUNO
- RESPONSAVEL

Permissões:
- ADMIN: acesso total
- PROFESSOR: apenas leitura da própria turma
- ALUNO: apenas os próprios dados
- RESPONSAVEL: apenas alunos vinculados

## Regras especiais
- login do admin exige:
  - email
  - senha
  - token adicional: redas2026
- aluno entra com email + senha
- responsável entra com matrícula do aluno + senha compartilhada
- rotas devem ser protegidas
- implementar RBAC
- criar helpers para autorização
- preparar middleware ou proteção de rota para App Router
- registrar logs de ações críticas

## Sua tarefa
Gere:
1. arquitetura da autenticação
2. fluxo de login por perfil
3. middleware/proteção de rotas
4. utilitários de autorização
5. exemplo de implementação de guardas
6. boas práticas de sessão e segurança

Quero código e explicação.