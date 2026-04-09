# 📘 PARTE 6 — REGRAS DE ACESSO (RBAC + SEGURANÇA)

---

## 🎯 1. Objetivo

Definir todas as regras de:

- controle de acesso (RBAC)
- permissões por perfil
- segurança do sistema
- auditoria
- proteção de dados (LGPD)

Este módulo garante que cada usuário veja **somente o que pode ver** e faça **somente o que pode fazer**.

---

## 🧠 2. Modelo de Controle de Acesso

O sistema utilizará **RBAC (Role-Based Access Control)**.

### 📌 Perfis


type UserRole =
  | "ADMIN"
  | "PROFESSOR"
  | "ALUNO"
  | "RESPONSAVEL";

##🔐 3. Princípio Fundamental

O ADMIN tem controle total.
Todos os demais usuários possuem acesso restrito e controlado.

##👤 4. Permissões por Perfil
###🧑‍💼 ADMIN

✔ Acesso total ao sistema

Pode:

criar, editar e inativar usuários
gerenciar alunos, professores e responsáveis
cadastrar e alterar turmas
gerenciar cursos
lançar e editar pagamentos
controlar frequência
registrar redações
criar avisos
enviar notificações
acessar relatórios
acessar auditoria
realizar backup
configurar sistema

###👨‍🏫 PROFESSOR

✔ Acesso limitado (somente leitura)

Pode visualizar:

alunos da própria turma
frequência
calendário de aulas
avisos

❌ Não pode:

editar dados
acessar financeiro
alterar frequência
cadastrar informações


###🎓 ALUNO

✔ Acesso individual

Pode visualizar:

suas aulas
seus pagamentos
sua frequência
seus avisos
status de redação
notificações

❌ Não pode:

ver outros alunos
editar dados
alterar informações

###👨‍👩‍👧 RESPONSÁVEL

✔ Acesso vinculado

Pode visualizar:

dados dos alunos vinculados
pagamentos
frequência
avisos
notificações

❌ Não pode:

editar dados
acessar alunos não vinculados


##🔄 5. Matriz de Permissões

| Ação                | ADMIN | PROFESSOR | ALUNO | RESPONSÁVEL |
| ------------------- | ----- | --------- | ----- | ----------- |
| Ver alunos          | ✔     | ✔ (turma) | ❌     | ✔ (vinc.)   |
| Editar alunos       | ✔     | ❌         | ❌     | ❌           |
| Ver pagamentos      | ✔     | ❌         | ✔ (Proprio)    | ✔ (vinc.)           |
| Editar pagamentos   | ✔     | ❌         | ❌     | ❌           |
| Ver frequência      | ✔     | ✔         | ✔ (Proprio)     | ✔  (vinc.)          |
| Editar frequência   | ✔     | ❌         | ❌     | ❌           |
| Ver aulas           | ✔     | ✔         | ✔  (Proprio)    | ✔  (vinc.)          |
| Editar aulas        | ✔     | ❌         | ❌     | ❌           |
| Ver avisos          | ✔     | ✔         | ✔     | ✔           |
| Criar avisos        | ✔     | ❌         | ❌     | ❌           |
| Enviar notificações | ✔     | ❌         | ❌     | ❌           |
| Acessar relatórios  | ✔     | ❌         | ❌     | ❌           |
| Acessar auditoria   | ✔     | ❌         | ❌     | ❌           |


##🔐 6. Autenticação
###📌 Método principal
Email + senha (Supabase Auth)

###📌 Admin
Email + senha
Token adicional obrigatório:
redas2026
MFA (futuro)

###📌 Aluno
Email + senha

###📌 Responsável
Matrícula do aluno + senha compartilhada

##🔒 7. Autorização

Todas as requisições devem validar:

function authorize(user: User, action: string) {
  // verifica role
  // verifica permissão
  // bloqueia se não autorizado
}


##🧾 8. Auditoria (Obrigatória)

Todas as ações críticas devem ser registradas.

###📊 Estrutura
interface AuditLog {
  id: string;
  userId: string;
  role: string;
  action: string;
  entity: string;

  oldValue?: any;
  newValue?: any;

  ip?: string;
  userAgent?: string;

  createdAt: Date;
}


##📌 Ações auditadas
criação de aluno
edição de dados
alteração de pagamento
alteração de frequência
troca de turma
envio de aviso
exclusões
login admin

##🔐 9. Segurança de Dados
###📌 Regras
aluno só acessa seus dados
responsável só acessa alunos vinculados
professor só acessa sua turma
admin acessa tudo

###📌 Proteções obrigatórias
sanitização de entrada (XSS)
codificação HTML
validação de dados
proteção contra SQL Injection
controle de sessão

##🛡️ 10. Segurança de Sessão
expiração automática
logout por inatividade
renovação de token
bloqueio de sessão inválida

##🔑 11. Controle de Acesso a Dados (Row Level)

Implementar política tipo:

-- exemplo conceitual
SELECT * FROM alunos
WHERE user_id = current_user_id;


##📡 12. Proteção de API
todas as rotas protegidas
autenticação obrigatória
validação de role
validação de parâmetros
rate limiting (futuro)

##🔐 13. LGPD e Privacidade
###📌 Regras
dados de menores protegidos
acesso restrito por perfil
logs de acesso
dados não expostos desnecessariamente

##⚠️ 14. Tentativas de Acesso Indevido

Sistema deve:

bloquear acesso não autorizado
registrar tentativa
alertar admin (futuro)


##🔁 15. Fluxo de Autenticação
Usuário entra →
Valida credenciais →
Valida role →
Gera sessão →
Libera acesso conforme permissão


##🧠 16. Escalabilidade

Sistema preparado para:

múltiplos níveis de acesso
expansão de permissões
novas regras de segurança


##✅ CONCLUSÃO

Este módulo garante:

✔ segurança total
✔ controle de acesso
✔ privacidade de dados
✔ rastreabilidade
✔ base para autenticação robusta