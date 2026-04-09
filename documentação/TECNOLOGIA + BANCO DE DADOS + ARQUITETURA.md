# 📘 PARTE 8 — TECNOLOGIA + BANCO DE DADOS + ARQUITETURA

---

## 🎯 1. Objetivo

Definir a base técnica completa do sistema **Redação Nota Mil Admin**, incluindo:

- stack tecnológica
- arquitetura do sistema
- banco de dados
- autenticação
- armazenamento
- notificações
- organização do código

Este módulo transforma toda a documentação anterior em **estrutura real de desenvolvimento**.

---

## 🧠 2. Stack Tecnológica

### 📲 Mobile (App do Aluno)

- React Native
- Expo

---

### 💻 Painel Web (Admin)

- Next.js (App Router)
- TypeScript

---

### 🎨 UI / Componentes

- shadcn/ui
- TailwindCSS
- Font Awesome
- SAP Icon Font

---

### 🗄️ Backend / Dados

- Supabase (PostgreSQL)
- Prisma ORM

---

### 🔐 Autenticação

- Supabase Auth

---

### ☁️ Storage

- Supabase Storage

---

### 🔔 Notificações

- Expo Notifications

---

### ⚙️ Lógica de negócio

- Next.js (API routes / Server Actions)
- Supabase Edge Functions (futuro)

---

## 🧱 3. Arquitetura do Sistema

### 📌 Modelo geral

```txt
App Mobile (React Native)
        ↓
API (Next.js)
        ↓
Banco de Dados (Supabase Postgres)
        ↓
Storage / Auth / Notifications




##📌 Padrões utilizados
Separação de camadas
Componentização
View Models
Services (regras de negócio)
Repositórios (acesso ao banco)


##📂 4. Estrutura de Pastas (Monorepo sugerido)
/apps
  /mobile
  /admin-web

/packages
  /ui
  /utils
  /types
  /services

/prisma
  schema.prisma
  
##🗄️ 5. Banco de Dados (Prisma)
###📌 Configuração base
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}


##👤 6. Modelos Principais
####🔹 Usuário
model User {
  id        String   @id @default(uuid())
  nome      String
  email     String   @unique
  telefone  String?

  role      UserRole
  ativo     Boolean  @default(true)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  alunos    Aluno[]
}

####🔹 Aluno
model Aluno {
  id              String   @id @default(uuid())
  userId          String
  matricula       String   @unique
  dataNascimento  DateTime
  endereco        String?

  user            User     @relation(fields: [userId], references: [id])

  matriculas      Matricula[]
  pagamentos      Pagamento[]
  frequencias     Frequencia[]
  redacoes        Redacao[]
}

####🔹 Responsável
model Responsavel {
  id        String   @id @default(uuid())
  userId    String

  user      User     @relation(fields: [userId], references: [id])
  alunos    Aluno[]
}
####🔹 Curso
model Curso {
  id        String   @id @default(uuid())
  nome      String
  ativo     Boolean  @default(true)

  turmas    Turma[]
}
####🔹 Turma
model Turma {
  id           String   @id @default(uuid())
  nome         String
  cursoId      String
  modalidade   Modalidade

  diasSemana   String[]
  horarioInicio String
  horarioFim    String

  curso        Curso   @relation(fields: [cursoId], references: [id])

  matriculas   Matricula[]
  aulas        Aula[]
}
####🔹 Matrícula
model Matricula {
  id        String   @id @default(uuid())
  alunoId   String
  turmaId   String
  cursoId   String

  status    StatusMatricula

  dataInicio DateTime
  dataFim    DateTime?

  aluno     Aluno   @relation(fields: [alunoId], references: [id])
  turma     Turma   @relation(fields: [turmaId], references: [id])
}
####🔹 Pagamento
model Pagamento {
  id             String   @id @default(uuid())
  alunoId        String

  valor          Float
  desconto       Float?
  status         StatusPagamento

  dataVencimento DateTime
  dataPagamento  DateTime?

  aluno          Aluno @relation(fields: [alunoId], references: [id])
}
####🔹 Frequência
model Frequencia {
  id        String   @id @default(uuid())
  alunoId   String
  turmaId   String

  data      DateTime
  status    StatusFrequencia

  aluno     Aluno @relation(fields: [alunoId], references: [id])
}
####🔹 Aula
model Aula {
  id        String   @id @default(uuid())
  turmaId   String

  data      DateTime
  tema      String?

  status    StatusAula

  turma     Turma @relation(fields: [turmaId], references: [id])
}
####🔹 Redação
model Redacao {
  id        String   @id @default(uuid())

  alunoId   String
  turmaId   String

  tema      String
  data      DateTime
  quantidade Int?

  status    StatusRedacao

  aluno     Aluno @relation(fields: [alunoId], references: [id])
}
####🔹 Aviso
model Aviso {
  id        String   @id @default(uuid())

  titulo    String
  conteudo  String

  tipo      TipoAviso

  cursoId   String?
  turmaId   String?
  alunoId   String?

  fixado    Boolean  @default(false)

  dataInicio DateTime
  dataFim    DateTime?

  ativo     Boolean  @default(true)
}
####🔹 Notificação
model Notificacao {
  id        String   @id @default(uuid())
  userId    String

  titulo    String
  mensagem  String

  tipo      TipoNotificacao

  lida      Boolean  @default(false)

  createdAt DateTime @default(now())
}
####🔹 Auditoria
model AuditLog {
  id        String   @id @default(uuid())
  userId    String

  action    String
  entity    String

  oldValue  Json?
  newValue  Json?

  createdAt DateTime @default(now())
}


##🔤 7. Enums
enum UserRole {
  ADMIN
  PROFESSOR
  ALUNO
  RESPONSAVEL
}

enum Modalidade {
  PRESENCIAL
  ONLINE
}

enum StatusPagamento {
  PAGO
  PENDENTE
  VENCIDO
  NEGOCIADO
  ISENTO
}

enum StatusFrequencia {
  PRESENTE
  FALTA
  FALTA_JUSTIFICADA
  ATRASO
}

enum StatusAula {
  AGENDADA
  LIBERADA
  REALIZADA
  CANCELADA
  REMARCADA
}

enum StatusRedacao {
  ENTREGUE
  NAO_ENTREGUE
}

enum TipoAviso {
  GERAL
  CURSO
  TURMA
  ALUNO
}

enum TipoNotificacao {
  AULA
  FINANCEIRO
  FREQUENCIA
  AVISO
  REDACAO
}


##🔐 8. Autenticação (Supabase)
login com email + senha
controle por role
sessão segura
integração com banco

##☁️ 9. Storage
materiais
imagens
documentos futuros


##📡 10. Offline

Funciona sem internet para:

aulas carregadas
avisos salvos
perfil básico


##🔁 11. Backup
botão manual no admin
automático a cada 7 dias


##🧠 12. Boas Práticas
código modular
validação com Zod
React Hook Form
uso de services
uso de hooks


##📈 13. Escalabilidade

Preparado para:

novas funcionalidades
crescimento de usuários
integração com pagamentos
múltiplas unidades


##✅ CONCLUSÃO

Este módulo define:

✔ estrutura técnica completa
✔ banco de dados real
✔ arquitetura escalável
✔ base para implementação