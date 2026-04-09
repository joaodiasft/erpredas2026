# 📘 PARTE 2 — VISÃO DO NEGÓCIO + USUÁRIOS

---

## 🎯 1. Visão do Negócio

O sistema **Redação Nota Mil Admin** é uma plataforma educacional voltada para:

- Gestão acadêmica
- Controle financeiro
- Acompanhamento do aluno
- Comunicação institucional

### 🧠 Regra central do sistema

> O **ADMIN controla tudo**.  
> Todos os outros usuários possuem acesso limitado apenas para visualização.

---

## 🧩 2. Perfis do Sistema (User Roles)

```ts
type UserRole =
  | "ADMIN"
  | "PROFESSOR"
  | "ALUNO"
  | "RESPONSAVEL";
```

---

## 👤 3. Modelo Base de Usuário

```ts
interface BaseUser {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  role: UserRole;
  ativo: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 🎓 4. Perfil: ALUNO

### 📌 Descrição

Usuário principal do sistema. Acompanha sua jornada no curso.

### 📊 Estrutura

```ts
interface Aluno extends BaseUser {
  matricula: string; // ex: R0001
  dataNascimento: Date;
  endereco?: string;

  cursos: string[]; // até 2 cursos
  turmas: string[];

  responsavelId?: string;
}
```

### 🔒 Permissões

✔ Pode:

- visualizar suas aulas
- ver pagamentos
- ver frequência
- ver avisos
- ver status de redação
- receber notificações

❌ Não pode:

- editar dados
- ver outros alunos
- alterar informações

### 📱 Acesso

- Login com email + senha
- Acesso apenas aos próprios dados

---

## 👨‍👩‍👧 5. Perfil: RESPONSÁVEL

### 📌 Descrição

Responsável por acompanhar um ou mais alunos (ex: irmãos).

### 📊 Estrutura

```ts
interface Responsavel extends BaseUser {
  alunosIds: string[];
}
```

### 🔒 Permissões

✔ Pode:

- ver dados dos alunos vinculados
- ver pagamentos
- ver frequência
- ver avisos
- receber notificações

❌ Não pode:

- editar dados
- acessar alunos não vinculados

### 📌 Regra de acesso

- Login com matrícula do aluno + senha
- Senha compartilhada com o aluno

---

## 👨‍🏫 6. Perfil: PROFESSOR

### 📌 Descrição

Usuário com acesso restrito às turmas vinculadas.

### 📊 Estrutura

```ts
interface Professor extends BaseUser {
  turmasIds: string[];
}
```

### 🔒 Permissões

✔ Pode visualizar:

- alunos da própria turma
- frequência
- calendário de aulas
- avisos

❌ Não pode:

- editar dados
- acessar financeiro
- alterar frequência
- cadastrar informações

---

## 🧑‍💼 7. Perfil: ADMIN

### 📌 Descrição

Usuário com controle total do sistema.

### 📊 Estrutura

```ts
interface Admin extends BaseUser {
  acessoTotal: true;
}
```

### 🔐 Permissões

✔ Pode:

- cadastrar alunos
- editar dados
- trocar turma
- lançar pagamentos
- controlar frequência
- registrar redações
- criar avisos
- enviar notificações
- gerar relatórios
- gerenciar usuários

✔ Também atua como:

- financeiro
- secretaria
- coordenação

### 🔑 Autenticação

- email + senha
- token adicional: `redas2026`
- MFA (futuro)

---

## 🔄 8. Relacionamento entre Usuários

```txt
ADMIN
 ├── gerencia → ALUNOS
 ├── gerencia → PROFESSORES
 ├── gerencia → RESPONSÁVEIS

ALUNO
 ├── pertence → TURMA
 ├── pertence → CURSO
 ├── vinculado → RESPONSÁVEL

RESPONSÁVEL
 ├── pode ter → vários ALUNOS

PROFESSOR
 ├── vinculado → TURMA
```

---

## ⚙️ 9. Regras de Negócio Fundamentais

### 📌 Regra 1 — Controle central

Somente o ADMIN pode alterar dados.

### 📌 Regra 2 — Limite de cursos

Aluno pode estar matriculado em no máximo 2 cursos.

### 📌 Regra 3 — Matrícula automática

Formato:

`R0001`, `R0002`, `R0003`...

### 📌 Regra 4 — Isolamento de dados

- Aluno **NÃO** pode ver outro aluno
- Responsável vê apenas seus alunos
- Professor vê apenas sua turma

### 📌 Regra 5 — Histórico obrigatório

O sistema deve registrar:

- pagamentos
- frequência
- alterações
- movimentações

### 📌 Regra 6 — Exclusão lógica

Aluno nunca é deletado.  
Apenas inativado.

### 📌 Regra 7 — Solicitações

Usuário solicita → Admin resolve  
Não existe alteração direta pelo aluno.

---

## 🔐 10. Segurança e Controle de Acesso

### 📌 RBAC (Role-Based Access Control)

```ts
function canAccess(user: UserRole, action: string): boolean {
  // ADMIN: acesso total
  // PROFESSOR: leitura limitada
  // ALUNO: apenas próprio
  // RESPONSAVEL: apenas vinculados
}
```

### 📌 Auditoria

```ts
interface AuditLog {
  userId: string;
  action: string;
  entity: string;
  oldValue?: any;
  newValue?: any;
  timestamp: Date;
}
```

---

## 🧠 11. Fluxos Principais

### 📌 Cadastro de aluno

Admin cria aluno →  
Sistema gera matrícula →  
Sistema cria login →  
Aluno acessa app

### 📌 Uso do sistema

Aluno entra →  
Vê aulas →  
Vê pagamentos →  
Vê frequência →  
Recebe notificações

### 📌 Operação do admin

Admin:

- lança presença
- registra pagamento
- registra redação
- envia avisos

---

## 📊 12. Escalabilidade

O sistema está preparado para:

- múltiplas turmas
- múltiplos cursos
- vários alunos por responsável
- crescimento de dados
- novas funcionalidades futuras

---

## ✅ CONCLUSÃO

Esta etapa define completamente:

- ✔ papéis dos usuários
- ✔ regras do sistema
- ✔ permissões
- ✔ fluxos principais
- ✔ base para banco de dados e APIs
