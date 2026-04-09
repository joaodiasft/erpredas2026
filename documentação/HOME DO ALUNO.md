# 📘 PARTE 3 — HOME DO ALUNO

---

## 🎯 1. Objetivo da Home do Aluno

A **Home do Aluno** será a tela principal do aplicativo mobile.  
Ela deve oferecer uma visão rápida, clara e organizada da vida acadêmica e financeira do aluno dentro do curso **Redação Nota Mil**.

Essa tela precisa ser:

- intuitiva
- moderna
- leve
- bonita
- rápida de entender
- funcional no dia a dia

A proposta é que, ao entrar no app, o aluno consiga visualizar imediatamente as informações mais importantes sem precisar navegar por muitas telas.

---

## 🧠 2. Finalidade da Tela

A Home do Aluno terá como missão principal concentrar os principais resumos do sistema em um único lugar, permitindo acesso rápido a:

- próxima aula
- situação financeira
- frequência
- avisos recentes
- status da redação
- notificações recentes

---

## 👤 3. Perfil que utilizará esta tela

Esta tela será usada principalmente por:

- aluno

No futuro, a mesma base visual poderá inspirar uma versão adaptada para:

- responsável

---

## 📱 4. Estrutura Geral da Home

A Home do Aluno será composta por uma estrutura vertical com rolagem, organizada em blocos visuais.

### Ordem sugerida dos blocos na tela

1. Cabeçalho com saudação
2. Card da próxima aula
3. Card de situação financeira
4. Card de frequência
5. Card de redação
6. Card de avisos recentes
7. Card de notificações recentes
8. Atalhos rápidos
9. Menu de navegação inferior

---

## 🪄 5. Experiência Visual Desejada

A interface deve seguir a identidade do curso:

- cor principal: rosa
- fundo predominante: branco
- textos: preto
- detalhes e divisórias: cinza

### Sensação visual esperada
- premium
- jovem
- institucional
- organizada
- confiável

### Regras visuais
- cards com cantos arredondados
- ícones claros
- pouco excesso de informação por bloco
- espaçamento confortável
- animações suaves na entrada
- indicadores visuais de status

---

## ✨ 6. Animação de Entrada

Ao abrir o aplicativo e entrar no sistema, deve existir uma animação leve e elegante.

### Objetivo da animação
- reforçar identidade da marca
- passar sensação de sistema moderno
- melhorar a experiência inicial do usuário

### Sugestão de comportamento
- logo do curso surge suavemente
- nome do sistema aparece com fade-in
- conteúdo da Home entra em sequência com animação curta
- tempo total curto, sem atrapalhar a usabilidade

### Regras
- não deve ser pesada
- não deve atrasar o carregamento
- deve poder ser ignorada automaticamente após poucos segundos

---

## 👋 7. Cabeçalho da Home

O topo da Home deve conter uma saudação personalizada.

### Informações exibidas
- saudação dinâmica
- nome do aluno
- turma atual
- curso(s) matriculado(s)

### Exemplo de estrutura textual
- Bom dia, Martha
- Turma: R1
- Curso: Redação

### Elementos opcionais
- foto/avatar do aluno
- botão para abrir perfil
- botão para central de notificações

---

## 🧾 8. Card: Próxima Aula

Esse é um dos cards mais importantes da Home.

### Objetivo
Mostrar ao aluno a aula mais próxima disponível.

### Informações exibidas
- nome do curso
- turma
- data da aula
- horário
- professor
- modalidade
- status da aula

### Regras
- a aula só deve aparecer como liberada **10 minutos antes**
- antes disso, mostrar status como:
  - agendada
  - disponível em breve
- se não houver aula próxima, mostrar mensagem amigável

### Possíveis status
- Aula hoje
- Aula liberada
- Aula agendada
- Aula remarcada
- Aula cancelada

### Ação do card
Ao tocar no card, o aluno poderá abrir a tela completa de aulas.

---

## 💰 9. Card: Situação Financeira

### Objetivo
Permitir ao aluno acompanhar rapidamente sua situação financeira no curso.

### Informações exibidas
- mensalidade atual
- próximo vencimento
- status do pagamento
- existência de atraso
- resumo do histórico recente

### Status visuais
- Pago
- Pendente
- Vencendo em breve
- Atrasado
- Negociado
- Isento

### Regras
- exibir o dado mais relevante primeiro
- destacar vencimento próximo
- destacar atraso com sinal visual
- permitir abertura da tela completa do financeiro

### Ação do card
Ao tocar, abrir detalhes financeiros.

---

## 📊 10. Card: Frequência

### Objetivo
Mostrar rapidamente ao aluno sua frequência atual.

### Informações exibidas
- percentual de presença
- total de presenças
- total de faltas
- faltas justificadas
- atrasos, se houver

### Regras
- usar indicador visual de percentual
- destacar quando a frequência estiver baixa
- exibir linguagem simples

### Exemplos de destaque
- Frequência excelente
- Atenção à frequência
- Frequência baixa

### Ação do card
Ao tocar, abrir histórico completo de frequência.

---

## 📝 11. Card: Redação

### Objetivo
Mostrar ao aluno se a redação foi registrada como entregue ou não entregue.

### Informações exibidas
- tema da redação
- data
- turma
- quantidade, se aplicável
- status da entrega

### Status permitidos no MVP
- Entregue na recepção
- Não entregue

### Regras
- sempre mostrar a redação mais recente ou pendente
- permitir acesso ao histórico de entregas
- exibir status em destaque

### Ação do card
Ao tocar, abrir tela de histórico de redações registradas.

---

## 📢 12. Card: Avisos Recentes

### Objetivo
Manter o aluno informado sobre comunicados importantes.

### Informações exibidas
- título do aviso
- resumo curto
- data
- prioridade, se houver

### Regras
- exibir os avisos mais recentes
- destacar avisos fixados
- mostrar aviso lido e não lido
- respeitar validade do aviso

### Possíveis categorias de aviso
- Geral
- Curso
- Turma
- Individual
- Financeiro
- Acadêmico

### Ação do card
Ao tocar, abrir mural completo de avisos.

---

## 🔔 13. Card: Notificações Recentes

### Objetivo
Exibir as notificações mais recentes do aluno.

### Informações exibidas
- título da notificação
- resumo
- data/hora
- status de leitura

### Regras
- mostrar as notificações mais recentes
- destacar novas notificações
- permitir acesso à central completa de notificações

### Exemplos de notificações
- Aula hoje
- Alteração de horário
- Novo aviso
- Pagamento vencendo
- Entrega pendente
- Frequência baixa

### Ação do card
Ao tocar, abrir a Central de Notificações.

---

## ⚡ 14. Atalhos Rápidos

A Home deve conter uma área de ações rápidas para facilitar a navegação.

### Sugestão de atalhos
- Aulas
- Financeiro
- Frequência
- Redações
- Avisos
- Perfil

### Regras
- atalhos visuais com ícones
- navegação rápida
- layout simples e fácil de entender

---

## 🧭 15. Navegação Principal do App

O aplicativo deverá usar navegação inferior com abas.

### Abas recomendadas
1. Início
2. Aulas
3. Frequência
4. Financeiro
5. Avisos
6. Perfil

### Observação
Se futuramente a área de redação crescer, ela pode virar uma aba própria.

---

## 📡 16. Comportamento Offline da Home

Como o sistema terá suporte parcial offline, a Home deve conseguir exibir algumas informações já carregadas anteriormente.

### Informações que podem funcionar offline
- última aula carregada
- avisos já baixados
- calendário recente
- perfil básico

### Regras
- exibir aviso visual quando estiver offline
- sincronizar automaticamente quando a internet voltar
- atualizar os cards ao reconectar

---

## 🧱 17. Componentes Visuais Reutilizáveis da Home

A tela deverá ser construída com componentes reutilizáveis para manter padrão visual e facilitar manutenção.

### Componentes sugeridos
- Header de saudação
- Card padrão
- Badge de status
- Lista curta de avisos
- Lista curta de notificações
- Botão de atalho
- Indicador de percentual
- Empty state
- Skeleton de carregamento
- Banner de offline

---

## 🚦 18. Estados da Interface

A Home precisa prever diferentes estados de uso.

### Estados principais
- carregando
- carregado com sucesso
- sem dados
- erro ao carregar
- offline
- sincronizando

### Regras
- usar skeleton loading ao buscar dados
- mostrar mensagens amigáveis quando não houver conteúdo
- evitar tela vazia
- ter fallback visual para falhas de rede

---

## 🧠 19. Regras de UX da Home

### Diretrizes
- priorizar leitura rápida
- evitar excesso de texto
- sempre destacar o que é mais urgente
- usar linguagem simples
- deixar ações principais acessíveis com poucos toques
- manter consistência entre cores, ícones e estados

### Prioridades visuais
1. próxima aula
2. situação financeira
3. frequência
4. redação
5. avisos
6. notificações

---

## 🔐 20. Regras de Segurança na Home

Mesmo sendo uma tela visual, a Home deve respeitar regras de acesso e privacidade.

### Regras
- aluno só vê os próprios dados
- nenhuma informação de outro aluno pode aparecer
- dados sensíveis devem ser filtrados
- informações exibidas devem respeitar autenticação válida
- sessão expirada deve redirecionar para login

---

## 📈 21. Escalabilidade da Home

A Home deve ser preparada para crescer no futuro sem precisar ser redesenhada do zero.

### Expansões possíveis
- ranking
- desempenho por módulo
- simulados
- materiais em destaque
- progresso no curso
- metas de frequência
- painel de evolução

---

## ✅ 22. Conclusão

A Home do Aluno será o centro da experiência do aplicativo, reunindo as informações mais importantes do sistema em uma interface:

- clara
- elegante
- funcional
- responsiva
- preparada para evolução futura

Ela deve equilibrar:
- design premium
- organização escolar
- rapidez de uso
- clareza nas informações

---