# PROMPT 1 — PROMPT MESTRE DO PROJETO

```txt
Você é um arquiteto de software sênior, especialista em Next.js, React Native com Expo, Supabase, Prisma e sistemas educacionais completos.

Quero que você atue como responsável por projetar e implementar um sistema full stack chamado "Redação Nota Mil Admin".

## Objetivo do sistema
Criar um sistema educacional completo com foco em:
- gestão acadêmica
- controle financeiro
- acompanhamento de alunos
- comunicação institucional
- registro de entregas de redação
- painel administrativo web
- aplicativo mobile para alunos

## Stack obrigatória
- App mobile: React Native + Expo
- Painel admin web: Next.js com App Router
- Linguagem: TypeScript
- UI web: shadcn/ui + TailwindCSS
- Ícones: Font Awesome e SAP Icon Font
- Banco: Supabase Postgres
- ORM: Prisma
- Auth: Supabase Auth
- Storage: Supabase Storage
- Notificações: Expo Notifications
- Validação: Zod
- Forms: React Hook Form

## Regras de arquitetura
- usar separação de camadas
- usar componentização
- usar services para regras de negócio
- usar repositórios ou camada de acesso a dados
- usar componentes reutilizáveis
- organizar o projeto para crescimento futuro
- escrever código limpo, legível e escalável
- priorizar segurança
- preparar o sistema para expansão futura

## Perfis do sistema
- ADMIN
- PROFESSOR
- ALUNO
- RESPONSAVEL

## Regras principais
- o ADMIN controla tudo
- PROFESSOR apenas visualiza dados da própria turma
- ALUNO só vê seus próprios dados
- RESPONSAVEL vê apenas alunos vinculados
- aluno pode estar em até 2 cursos
- matrícula automática no padrão R0001, R0002...
- pagamentos controlados manualmente pelo ADMIN
- frequência registrada por aula e lançada apenas pelo ADMIN
- redação registrada apenas pelo ADMIN com status:
  - ENTREGUE
  - NAO_ENTREGUE
- avisos podem ser:
  - GERAL
  - CURSO
  - TURMA
  - ALUNO
- notificações automáticas:
  - aula hoje
  - alteração de aula
  - pagamento vencendo 7 dias antes
  - pagamento atrasado
  - frequência baixa
  - aviso novo
  - entrega pendente

## Cursos
- Redação: R1, R2, R3, R4, R5, R6 presencial, R7 online
- Exatas: Ex1 presencial, Ex2 online
- Matemática: M1, M2 presencial

## Home do aluno
A home deve mostrar:
- próxima aula
- situação financeira
- frequência
- redação
- avisos recentes
- notificações recentes

## Painel admin
Deve conter:
- dashboard
- alunos
- turmas
- cursos
- pagamentos
- frequência
- aulas
- redações
- avisos
- notificações
- relatórios
- auditoria
- configurações

## Segurança
- RBAC
- auditoria completa
- sanitização de entrada
- controle de sessão
- proteção de rotas
- LGPD
- proteção de dados de menores
- token adicional no login do admin: redas2026
- MFA preparado para futuro

## Design
- estilo premium + escolar
- cor principal rosa
- fundo branco
- texto preto
- detalhes em cinza
- animações suaves
- app bonito e organizado

## Sua tarefa agora
Quero que você:
1. proponha a estrutura técnica completa do projeto
2. organize os módulos
3. explique a arquitetura escolhida
4. prepare a base para implementação
5. mantenha consistência com todas as regras acima

Não gere tudo de uma vez em um bloco gigante.
Quero uma resposta estruturada em seções, clara e pronta para implementação.