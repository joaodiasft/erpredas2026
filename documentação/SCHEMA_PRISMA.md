# Schema Prisma — Redação Nota Mil Admin

Fonte: `prisma/schema.prisma` (PostgreSQL, compatível com Supabase Auth). Este documento resume modelos, relacionamentos, índices e evoluções sugeridas.

---

## 1. Visão geral dos modelos

### `User`

Conta única de login; `role` define o papel (`ADMIN`, `PROFESSOR`, `ALUNO`, `RESPONSAVEL`). Opcionalmente `supabaseUserId` liga a `auth.users`. Um usuário tem no máximo **um** perfil de negócio entre `Aluno`, `Professor` e `Responsavel`.

### `Professor`

Perfil **somente** ligado a turmas (`Turma.professorId`). Separa o papel acadêmico do `User` e atende à regra “professor só se relaciona com turmas”. Um professor ativo sem turmas é válido.

### `Responsavel`

Um responsável pode acompanhar **vários** alunos via `Aluno.responsavelId`.

### `Aluno`

Dados cadastrais e `matricula` única (pode ser gerada automaticamente, ex.: `R0001` — ver `gerarProximaMatricula`). Regra de negócio: **até 2 cursos** simultâneos com matrícula `ATIVA` em **cursos distintos** — validar na aplicação (não há constraint SQL de “máx. 2”).

### `Curso` / `Turma`

Curso agrega turmas. `Turma` referencia `Professor` opcionalmente; modalidade, dias e horários em campos simples (`diasSemana` como texto — padronizar códigos na app).

### `Matricula`

Vínculo aluno + turma + curso (redundância controlada: `cursoId` deve coincidir com `turma.cursoId` na criação). Campo opcional `codigo` para número automático de contrato (ex.: `MAT-2026-00001`). Status via enum `StatusMatricula`.

### `Aula` / `Frequencia` / `Pagamento` / `Redacao`

- **Aula:** ocorrência por turma e data.
- **Frequencia:** um registro por `(aluno, turma, data)` — `@@unique` evita duplicidade.
- **Pagamento:** valores em `Decimal(12,2)`; índices em vencimento e status para filtros financeiros.
- **Redacao:** entrega por aluno/turma/tema/data.

### `Aviso` / `AvisoLeitura`

- **Aviso:** escopo por `TipoAviso` — `GERAL` sem FKs; `CURSO`, `TURMA` ou `ALUNO` com FK opcional. Validar combinações na aplicação (ex.: GERAL com `cursoId` nulo).
- **AvisoLeitura:** controle de leitura por `User` e aviso (`@@unique([avisoId, userId])`).

### `Notificacao`

Registro in-app por destinatário (`userId`), tipo `TipoNotificacao`; não substitui push (Expo) — pode ser alimentada por jobs futuros.

### `AuditLog`

Trilha de auditoria: `action`, `entity`, `oldValue` / `newValue` (JSON), `userId`, `role`, IP e user agent. Imutável (sem `updatedAt`).

---

## 2. Índices e constraints relevantes

| Área | Detalhe |
|------|---------|
| Login / listagem | `User`: `@@index([role, ativo])` |
| Matrículas | `Matricula`: `[alunoId]`, `[turmaId]`, `[alunoId, cursoId]` para checagem “2 cursos” |
| Frequência | `@@unique([alunoId, turmaId, data])` |
| Turma | `@@index([professorId])`, `@@index([cursoId])` |
| Pagamento | índices em `alunoId`, `dataVencimento`, `status` |
| Aviso | `[tipo, ativo]`, `[dataInicio, dataFim]` para janelas ativas |
| Auditoria | `[userId, createdAt]`, `[entity, createdAt]` |

**Constraints de negócio** (aplicação ou migrações SQL futuras):

- Máximo 2 matrículas `ATIVA` por aluno em `cursoId` distintos.
- `Matricula.cursoId` = `Turma.cursoId` da turma vinculada.

---

## 3. Melhorias futuras sugeridas

1. **Trigger ou job** para gerar `Matricula.codigo` sequencial por ano.
2. **Partial index** PostgreSQL em matrículas só `ATIVA` para reforçar regras de carga.
3. **Tabela `Unidade`** se o produto evoluir multi-unidade.
4. **`Redacao`:** nota, feedback do professor, anexo (Storage).
5. **`Notificacao`:** canal (push, e-mail), idempotência, `readAt`.
6. **RLS (Supabase)** espelhando políticas alinhadas ao Prisma, se parte do dado for exposta via API direta.
7. **Enum `DiaSemana`** para substituir strings livres em `Turma.diasSemana`.

---

## 4. Comandos úteis

```bash
pnpm db:generate
pnpm db:push        # dev: sincroniza schema
pnpm db:seed
```

Após alterar relações (ex.: `Professor`), rode `db push` ou migração em ambientes compartilhados.

### Migração a partir de turmas com `professorId` → `User`

Versões antigas apontavam `Turma.professorId` para `User.id`. Agora o FK referencia `Professor.id`. Em bases já populadas, limpe ou migre manualmente: crie registros em `Professor` para cada user `PROFESSOR` e atualize `Turma.professorId` para o `Professor.id` correspondente (ou truncar dados de dev e rodar `db push` + `seed`).
