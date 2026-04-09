# 📘 PARTE 4 — CURSOS, TURMAS, PAGAMENTOS E FREQUÊNCIA

---

## 🎯 1. Objetivo do Módulo

Este módulo é responsável por estruturar toda a base acadêmica e financeira do sistema, incluindo:

- cursos
- turmas
- matrículas
- pagamentos
- frequência

É o núcleo operacional do sistema, diretamente controlado pelo **ADMIN**.

---

## 🧠 2. Estrutura Acadêmica

### 📌 Cursos disponíveis

O sistema possui os seguintes cursos:

#### 📝 Redação

- R1 (Presencial)
- R2 (Presencial)
- R3 (Presencial)
- R4 (Presencial)
- R5 (Presencial)
- R6 (Presencial)
- R7 (Online)

#### 📐 Exatas

- Ex1 (Presencial)
- Ex2 (Online)

#### ➗ Matemática

- M1 (Presencial)
- M2 (Presencial)

---

## 🧩 3. Modelo de Curso

```ts
interface Curso {
  id: string;
  nome: string; // Redação, Exatas, Matemática
  descricao?: string;
  ativo: boolean;
  createdAt: Date;
}

## 🏫 4. Estrutura de Turmas

### Cada curso possui turmas específicas.

📌 Modelo de turma
interface Turma {
  id: string;
  nome: string; // R1, R2, Ex1, etc.
  cursoId: string;
  modalidade: "PRESENCIAL" | "ONLINE";

  professorId?: string;

  diasSemana: string[]; // Ex: ["SEGUNDA", "TERÇA"]
  horarioInicio: string;
  horarioFim: string;

  ativo: boolean;
  createdAt: Date;
}

##🎓 5. Matrícula do Aluno

###📌 Regras
aluno pode estar em até 2 cursos
matrícula gerada automaticamente
apenas ADMIN pode alterar matrícula
histórico deve ser mantido

####📊 Modelo de matrícula
interface Matricula {
  id: string;
  alunoId: string;

  turmaId: string;
  cursoId: string;

  status: "ATIVA" | "TRANCADA" | "CANCELADA" | "CONCLUIDA";

  dataInicio: Date;
  dataFim?: Date;

  createdAt: Date;
}

####🔢 Geração da matrícula

Formato padrão:

R0001, R0002, R0003...

###📌 Regras
incremental automático
nunca repetir número
não reutilizar matrícula excluída


##💰 6. Sistema de Pagamentos
###🎯 Objetivo

Controlar todas as movimentações financeiras dos alunos.

####📊 Modelo de pagamento
interface Pagamento {
  id: string;
  alunoId: string;

  valor: number;
  valorOriginal?: number;
  desconto?: number;

  tipo: "MENSALIDADE" | "MATRICULA" | "OUTRO";

  status:
    | "PAGO"
    | "PENDENTE"
    | "VENCIDO"
    | "NEGOCIADO"
    | "ISENTO";

  dataVencimento: Date;
  dataPagamento?: Date;

  observacao?: string;

  createdAt: Date;
}

##📌 7. Regras de Pagamento
###🔹 Controle
todos os pagamentos são lançados manualmente pelo ADMIN
não existe pagamento automático no app
###🔹 Visualização (Aluno/Responsável)

Podem visualizar:

valor da mensalidade
vencimento
status
histórico
atrasos
🔹 Status financeiros
Pago
Pendente
Vencido
Negociado
Isento
🔹 Notificações

###Sistema deve gerar alertas para:

vencimento em 7 dias
pagamento vencido
🔹 Regras adicionais
permitir desconto
permitir bolsa
permitir taxa de matrícula
permitir edição apenas pelo admin
registrar histórico de alterações

## 📊 8. Frequência
###🎯 Objetivo

Controlar a presença dos alunos por aula.

####📊 Modelo de frequência
interface Frequencia {
  id: string;
  alunoId: string;
  turmaId: string;

  data: Date;

  status:
    | "PRESENTE"
    | "FALTA"
    | "FALTA_JUSTIFICADA"
    | "ATRASO";

  observacao?: string;

  createdAt: Date;
}

##📌 9. Regras de Frequência
🔹 Lançamento
feito somente pelo ADMIN
registro por aula
🔹 Visualização

###Aluno e responsável podem ver:

presença
faltas
faltas justificadas
atrasos
percentual geral
🔹 Cálculo de frequência

###Percentual = (Presenças / Total de Aulas) * 100

🔹 Alertas

Sistema deve gerar alerta quando:

frequência estiver baixa
muitas faltas consecutivas


##📅 10. Aulas e Calendário
###📊 Modelo de aula
interface Aula {
  id: string;
  turmaId: string;

  data: Date;

  tema?: string;

  status:
    | "AGENDADA"
    | "LIBERADA"
    | "REALIZADA"
    | "CANCELADA"
    | "REMARCADA";

  createdAt: Date;
}

##📌 11. Regras das Aulas
🔹 Visualização

###Aluno pode ver:

calendário de aulas
próxima aula
horário
professor
turma
🔹 Liberação
aula disponível apenas 10 minutos antes
🔹 Status
agendada
liberada
realizada
cancelada
remarcada
🔹 Notificações
aula hoje
alteração de horário
cancelamento

##🧾 12. Relacionamento entre Módulos
###ALUNO
 ├── possui → MATRÍCULA
 ├── possui → PAGAMENTOS
 ├── possui → FREQUÊNCIA
 ├── participa → TURMA

###TURMA
 ├── pertence → CURSO
 ├── possui → AULAS

###PAGAMENTO
 ├── vinculado → ALUNO

###FREQUÊNCIA
 ├── vinculado → ALUNO + TURMA

##🔐 13. Regras de Segurança
apenas ADMIN altera dados
aluno só visualiza
responsável vê apenas seus alunos
professor apenas consulta
todas as alterações devem gerar log


##📊 14. Estados do Sistema
###📌 Pagamentos
carregando
pago
pendente
vencido
erro
###📌 Frequência
carregando
registrada
sem registro
erro
###📌 Aulas
carregando
agendada
liberada
cancelada

##🧠 15. Escalabilidade

###O módulo já suporta:

novos cursos
novas turmas
múltiplas matrículas
histórico completo
crescimento de dados

##✅ CONCLUSÃO

##Este módulo define:

✔ estrutura acadêmica completa
✔ controle financeiro
✔ controle de presença
✔ base para relatórios
✔ integração com notificações
✔ regras essenciais do sistema