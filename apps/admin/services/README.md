# `services/`

Camada de **orquestração**: combina repositórios, validadores e regras de domínio.

- Um arquivo por agregado quando crescer (ex.: `aluno.service.ts`).
- Chamado por **Server Actions** ou **route handlers**, não diretamente por componentes.
