# 📘 PARTE 1 — DOCUMENTAÇÃO E APRESENTAÇÃO DO PROJETO

---

## 📌 1. Nome do Projeto

**Redação Nota Mil Admin**

### Observação

O nome exibido poderá variar conforme o perfil do usuário:

- **Aluno** → versão simplificada
- **Responsável** → visão de acompanhamento
- **Professor** → visão acadêmica
- **Admin** → painel completo de gestão

---

## 🎯 2. Objetivo do Sistema

O sistema **Redação Nota Mil Admin** tem como objetivo central digitalizar, organizar e otimizar toda a gestão acadêmica e financeira do curso, proporcionando:

- controle completo de alunos
- gestão de turmas e cursos
- acompanhamento financeiro detalhado
- monitoramento de frequência
- registro de entregas de redação
- comunicação eficiente por avisos e notificações
- experiência moderna e acessível via aplicativo

O sistema será focado principalmente em uso **mobile (aplicativo)**, com suporte complementar via **painel administrativo web**.

---

## 🧠 3. Proposta de Valor

O sistema foi projetado para resolver problemas reais do dia a dia do curso, como:

### 🔹 Organização

Centralizar todas as informações em um único sistema.

### 🔹 Controle

Permitir ao administrador controle total sobre alunos, pagamentos, frequência e turmas.

### 🔹 Comunicação

Facilitar a comunicação com alunos e responsáveis por meio de notificações e avisos.

### 🔹 Transparência

Permitir que alunos e responsáveis acompanhem:

- pagamentos
- frequência
- entregas
- aulas

### 🔹 Escalabilidade

Sistema preparado para crescer com novas funcionalidades no futuro.

---

## 👥 4. Público-Alvo

O sistema será utilizado por quatro perfis principais:

### 🎓 Alunos

- acompanham sua vida acadêmica
- consultam pagamentos, frequência e aulas
- recebem avisos e notificações

### 👨‍👩‍👧 Responsáveis

- acompanham alunos vinculados
- visualizam desempenho e situação financeira

### 👨‍🏫 Professores

- visualizam dados da própria turma
- acompanham frequência e alunos

### 🧑‍💼 Administrador (Admin)

- controle total do sistema
- responsável por toda operação

---

## 📱 5. Plataformas do Sistema

No repositório existem **três** aplicações (duas voltadas ao aluno/responsável, uma à gestão):

### 📲 Aplicativo Mobile

- **Plataforma:** Android e iOS (React Native + Expo)
- **Público:** alunos e responsáveis (mesmo login; perfis no backend)

**Funções principais (visão de produto):**

- visualizar aulas
- acompanhar pagamentos
- consultar frequência
- ver avisos
- receber notificações

**Estado atual no código:** tela inicial com dados reais (API); abas dedicadas (aulas, frequência, financeiro, avisos) ainda em **layout placeholder** até integração completa com as mesmas APIs do servidor.

### 🌐 Portal do aluno (Web)

- **Plataforma:** navegador (Next.js, app `apps/web`)
- **Público:** aluno (e coerente com login Supabase + cadastro no Prisma)

**Funções:** visão resumida (próxima aula, financeiro, redação, avisos) e perfil — alinhado ao consumo da API usada pelo mobile.

### 💻 Painel Administrativo (Web)

- **Plataforma:** navegador (PC, Next.js, app `apps/admin`)
- **Público:** admin (principal) e professor (acesso ao painel com permissões mais restritas no código)

**Funções:**

- cadastro e gestão de alunos
- controle financeiro
- frequência
- turmas
- avisos
- relatórios

---

## 🎨 6. Identidade Visual

### 🎯 Estilo do sistema

- jovem
- institucional
- premium
- organizado
- moderno

### 🎨 Paleta de cores

- rosa (cor principal)
- branco (fundo)
- preto (textos)
- cinza (detalhes)

### ✨ Experiência visual

- interface limpa e moderna
- uso de animações suaves
- tela de entrada com animação (branding do curso)

---

## 🚀 7. Escopo do Projeto

### 🔹 Versão inicial (MVP)

O **painel administrativo** cobre cadastros e operações acima com Prisma + server actions. O **aplicativo mobile** e o **portal web do aluno** entregam a experiência do aluno com autenticação Supabase e dados agregados na API; telas específicas por módulo no mobile podem ainda evoluir da home para listagens detalhadas.

Inclui (visão de produto / roadmap de entrega):

- cadastro de alunos
- cadastro de turmas
- controle de pagamentos
- controle de frequência
- visualização de aulas
- avisos
- notificações (modelo e painel admin; push no app como evolução)
- registro de entrega de redação
- painel administrativo
- aplicativo mobile
- portal web do aluno

### 🔹 Evolução futura

O sistema será atualizado com melhorias e novas funcionalidades, como:

- correção de redação dentro do sistema
- chat interno
- simulados
- área de materiais expandida
- gamificação
- ranking de alunos

---

## 🧱 8. Estrutura Geral do Sistema

O sistema será dividido em módulos:

### 📌 Módulos principais

- usuários (aluno, responsável, professor, admin)
- cursos e turmas
- pagamentos
- frequência
- aulas
- redação (entregas)
- avisos
- notificações
- relatórios
- segurança e auditoria

---

## 🔐 9. Segurança e Privacidade

O sistema terá alta prioridade em segurança, incluindo:

- proteção de dados de menores
- controle de acesso por perfil
- restrição de visualização (um aluno não vê outro)
- LGPD
- autenticação segura
- MFA para admin
- CAPTCHA
- sanitização de dados
- codificação segura

### 🧾 Auditoria completa

Registro de:

- ações realizadas
- usuário responsável
- data e hora
- alterações feitas

*(Itens como MFA, CAPTCHA e camadas extras são metas de endurecimento — implementar conforme prioridade.)*

---

## 📊 10. Diferenciais do Sistema

- sistema feito sob medida para curso de redação
- controle completo em um único lugar
- interface moderna e fácil de usar
- foco em mobile
- comunicação integrada
- escalável
- seguro
- estruturado para crescimento

---

## 🧭 11. Direcionamento Técnico

### 📲 Mobile

React Native + Expo

### 💻 Web

Next.js

### 🗄 Banco de dados

- PostgreSQL (ex.: Neon ou Supabase Postgres) — **fonte de verdade** para o Prisma
- Prisma ORM
- Supabase para **Auth** (e Storage quando utilizado)

### 🔐 Autenticação

Supabase Auth

### 🔔 Notificações

- Modelo e registro no painel admin; **Expo Notifications** previsto para push no app (integração incremental)

### ☁️ Armazenamento

Supabase Storage

---

## 📈 12. Visão de Crescimento

O sistema foi planejado para evoluir para:

- múltiplas unidades
- integração com pagamento automático
- sistema de desempenho do aluno
- inteligência de dados
- automações completas

---

## ✅ CONCLUSÃO

O **Redação Nota Mil Admin** será um sistema completo, moderno e estratégico, focado em:

- ✔ Organização
- ✔ Controle
- ✔ Comunicação
- ✔ Experiência do usuário
- ✔ Crescimento futuro