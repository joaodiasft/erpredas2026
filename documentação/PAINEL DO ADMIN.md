# 📘 PARTE 5 — PAINEL DO ADMIN

---

## 🎯 1. Objetivo do Painel Admin

O **Painel Administrativo** é o centro de controle do sistema **Redação Nota Mil Admin**.

É nele que o ADMIN realiza todas as operações do sistema, incluindo:

- gestão de alunos
- controle financeiro
- frequência
- turmas e cursos
- avisos e notificações
- relatórios
- auditoria

---

## 🧠 2. Perfil de Acesso

### 👤 ADMIN
- acesso total ao sistema
- responsável por todas as operações

### 👨‍🏫 PROFESSOR (modo restrito)
- acesso apenas de visualização
- limitado à própria turma

---

## 🖥️ 3. Estrutura Geral do Painel

### 📌 Layout padrão

- Sidebar (menu lateral)
- Header (topo)
- Conteúdo principal (dinâmico)
- Área de notificações (topo ou lateral)

---

## 📂 4. Menu do Painel Admin

### 📌 Estrutura principal

1. Dashboard
2. Alunos
3. Turmas
4. Cursos
5. Pagamentos
6. Frequência
7. Aulas
8. Redações
9. Avisos
10. Notificações
11. Relatórios
12. Auditoria
13. Configurações

---

## 📊 5. Dashboard (Tela Inicial)

### 🎯 Objetivo
Fornecer visão geral do sistema em tempo real.

---

### 📈 Indicadores exibidos

- total de alunos ativos
- alunos inadimplentes
- pagamentos vencendo hoje
- pagamentos atrasados
- frequência média
- faltas do dia
- entregas de redação do dia
- próximas aulas
- avisos ativos

---

### 📊 Componentes do dashboard

- cards de métricas
- gráficos (financeiro e frequência)
- lista de alertas
- lista de atividades recentes

---

## 🎓 6. Gestão de Alunos

### 🎯 Funcionalidades

- cadastrar aluno
- editar dados
- inativar aluno
- visualizar ficha completa
- histórico do aluno

---

### 📊 Campos do cadastro

- nome completo
- data de nascimento
- telefone
- email
- endereço
- responsável
- telefone do responsável
- turma
- curso
- modalidade
- status
- email de acesso
- senha
- matrícula (automática)

---

### 📌 Regras

- matrícula gerada automaticamente
- não permitir duplicidade
- não deletar aluno → apenas inativar

---

### 📄 Ficha do aluno

Deve exibir:

- dados pessoais
- cursos e turmas
- pagamentos
- frequência
- redações
- histórico

---

## 🏫 7. Gestão de Turmas

### 🎯 Funcionalidades

- criar turma
- editar turma
- vincular professor
- definir horários
- ativar/inativar

---

### 📊 Dados da turma

- nome (R1, R2…)
- curso
- modalidade
- dias da semana
- horário
- professor

---

## 📚 8. Gestão de Cursos

### 🎯 Funcionalidades

- criar curso
- editar curso
- ativar/inativar

---

### 📌 Cursos existentes

- Redação
- Exatas
- Matemática

---

## 💰 9. Gestão de Pagamentos

### 🎯 Funcionalidades

- lançar pagamento
- editar pagamento
- alterar status
- aplicar desconto/bolsa
- visualizar histórico

---

### 📊 Informações

- aluno
- valor
- vencimento
- status
- tipo
- observação

---

### 📌 Ações

- marcar como pago
- marcar como vencido
- negociar
- isentar

---

## 📊 10. Gestão de Frequência

### 🎯 Funcionalidades

- lançar presença por aula
- editar frequência
- visualizar histórico

---

### 📊 Status

- presente
- falta
- falta justificada
- atraso

---

## 📅 11. Gestão de Aulas

### 🎯 Funcionalidades

- cadastrar aula
- editar aula
- cancelar
- remarcar

---

### 📊 Dados

- turma
- data
- tema
- status

---

## 📝 12. Gestão de Redações

### 🎯 Funcionalidades

- registrar entrega
- marcar não entregue
- visualizar histórico

---

### 📊 Dados

- aluno
- turma
- tema
- data
- quantidade
- status

---

### 📌 Status

- entregue na recepção
- não entregue

---

## 📢 13. Gestão de Avisos

### 🎯 Funcionalidades

- criar aviso
- editar aviso
- excluir aviso
- definir público

---

### 📊 Tipos de aviso

- geral
- por curso
- por turma
- por aluno

---

### 📌 Recursos

- validade
- fixar aviso
- confirmação de leitura

---

## 🔔 14. Gestão de Notificações

### 🎯 Funcionalidades

- envio manual
- envio automático

---

### 📊 Tipos

- aula hoje
- alteração de aula
- pagamento
- frequência
- aviso
- redação

---

## 📊 15. Relatórios

### 🎯 Funcionalidades

- exportar dados (Excel/PDF)
- filtrar por período
- filtrar por turma

---

### 📊 Tipos de relatório

- financeiro
- frequência
- alunos
- turmas
- redações

---

## 🧾 16. Auditoria

### 🎯 Objetivo
Registrar todas as ações do sistema.

---

### 📊 Dados registrados

- usuário
- ação
- data
- antes/depois

---

## ⚙️ 17. Configurações

### 🎯 Funcionalidades

- parâmetros do sistema
- backup manual
- configuração de notificações

---

## 🔐 18. Segurança do Painel

- acesso restrito por login
- token adicional para admin
- MFA (futuro)
- logs completos
- proteção contra acesso indevido

---

## 🧠 19. Fluxo Operacional do Admin


Admin acessa →
Dashboard →
Gerencia alunos →
Controla pagamentos →
Lança frequência →
Registra redações →
Envia avisos →
Acompanha relatórios


##🧱 20. Componentes Reutilizáveis


tabelas
formulários
filtros
modais
badges de status
gráficos
cards

##🚦 21. Estados do Sistema
carregando
sucesso
erro
vazio
offline

##📈 22. Escalabilidade

Preparado para:

múltiplas unidades (futuro)
crescimento de usuários
novas funcionalidades

##✅ CONCLUSÃO

O painel admin será:

✔ completo
✔ centralizador
✔ seguro
✔ eficiente
✔ escalável