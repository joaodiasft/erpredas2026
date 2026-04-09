# 📘 PARTE 7 — REDAÇÃO, AVISOS E NOTIFICAÇÕES

---

## 🎯 1. Objetivo do Módulo

Este módulo é responsável por:

- registrar entregas de redação
- gerenciar avisos institucionais
- controlar notificações automáticas e manuais

Ele conecta diretamente o **ADMIN** com o **ALUNO/RESPONSÁVEL**, sendo essencial para comunicação e acompanhamento.

---

## 📝 2. Redação (Controle de Entregas)

### 🎯 Objetivo
Registrar se o aluno entregou ou não a redação na recepção.

---

## 📊 Modelo de Redação

```ts
interface Redacao {
  id: string;

  alunoId: string;
  turmaId: string;

  tema: string;
  data: Date;

  quantidade?: number;

  status:
    | "ENTREGUE"
    | "NAO_ENTREGUE";

  createdAt: Date;
}


## 📌 Regras da Redação
🔹 Registro
feito apenas pelo ADMIN
não há envio pelo app no MVP
🔹 Status disponíveis
ENTREGUE → entregue na recepção
NAO_ENTREGUE → não entregue
🔹 Regras importantes
sempre registrar por aluno
associar à turma
registrar tema da redação
manter histórico completo
permitir visualização pelo aluno
🔹 Visualização (Aluno)

O aluno pode ver:

tema da redação
data
turma
status
🔹 Fluxo
Aluno entrega redação →
Admin registra no sistema →
Sistema salva histórico →
Aluno visualiza status no app


##📢 3. Avisos
###🎯 Objetivo

Comunicar informações importantes para alunos e responsáveis.

####📊 Modelo de Aviso
interface Aviso {
  id: string;

  titulo: string;
  conteudo: string;

  tipo:
    | "GERAL"
    | "CURSO"
    | "TURMA"
    | "ALUNO";

  cursoId?: string;
  turmaId?: string;
  alunoId?: string;

  prioridade?: "NORMAL" | "ALTA";

  fixado?: boolean;

  dataInicio: Date;
  dataFim?: Date;

  ativo: boolean;

  createdAt: Date;
}
####📌 Regras dos Avisos
🔹 Criação
somente ADMIN cria avisos
🔹 Tipos
Geral → todos usuários
Curso → alunos de um curso
Turma → alunos de uma turma
Aluno → aviso individual
🔹 Funcionalidades
definir validade (data início e fim)
fixar aviso
destacar avisos importantes
permitir múltiplos avisos ativos
🔹 Confirmação de leitura

Sistema deve permitir:

marcar aviso como lido
registrar quem visualizou
####📊 Modelo de leitura de aviso
interface AvisoLeitura {
  id: string;
  avisoId: string;
  userId: string;
  lido: boolean;
  dataLeitura?: Date;
}
🔹 Visualização (Aluno)

O aluno pode:

ver lista de avisos
ver avisos recentes na home
identificar avisos não lidos


##🔔 4. Notificações
###🎯 Objetivo

Alertar o usuário em tempo real sobre eventos importantes.

####📊 Modelo de Notificação
interface Notificacao {
  id: string;

  userId: string;

  titulo: string;
  mensagem: string;

  tipo:
    | "AULA"
    | "FINANCEIRO"
    | "FREQUENCIA"
    | "AVISO"
    | "REDACAO";

  lida: boolean;

  createdAt: Date;
}
####📌 Tipos de Notificação
🔹 Automáticas
aula hoje
alteração de aula
pagamento vencendo (7 dias antes)
pagamento atrasado
frequência baixa
aviso novo
redação pendente
🔹 Manuais
enviadas pelo ADMIN
podem ser:
gerais
por turma
por curso
por aluno


##📡 5. Envio de Notificações
🔹 Push Notification
envio via Expo Notifications
entrega direta no celular
🔹 In-App
armazenadas no sistema
exibidas na Central de Notificações
###📌 Central de Notificações

O app deve possuir uma tela específica:

lista de notificações
ordenadas por data
filtro por tipo (futuro)
status de leitura

##🔁 6. Regras de Notificação
toda notificação deve ser salva no banco
deve existir controle de leitura
evitar duplicação
garantir entrega confiável

###📌 Frequência de disparo
pagamento → 7 dias antes
aula → no mesmo dia
frequência → quando abaixo do limite
aviso → imediatamente

##⚙️ 7. Automações do Sistema
🔹 Exemplos
Se pagamento vence em 7 dias →
Enviar notificação

Se aluno faltar várias aulas →
Enviar alerta de frequência

Se admin criar aviso →
Enviar notificação

Se aula for alterada →
Notificar alunos da turma

##🔐 8. Segurança
notificações apenas para usuários autorizados
avisos filtrados por perfil
dados sensíveis não devem ser expostos

##🧱 9. Componentes Reutilizáveis
Card de aviso
Card de notificação
Badge de status
Lista de notificações
Indicador de não lido


##🚦 10. Estados do Sistema
###📌 Avisos
carregando
ativo
expirado
vazio
###📌 Notificações
carregando
não lida
lida
erro
###📌 Redação
carregando
entregue
não entregue
sem registro

##📈 11. Escalabilidade

Preparado para:

correção de redação no sistema (futuro)
anexos de arquivos
mensagens internas
automações avançadas

##✅ CONCLUSÃO

Este módulo garante:

✔ controle de redação
✔ comunicação eficiente
✔ notificações em tempo real
✔ engajamento do aluno
✔ base para evolução futura