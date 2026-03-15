# Task Manager API

API REST simples para gerenciamento de tarefas usando Node.js e Express.

## Requisitos

- Node.js 18+ (recomendado)

## Como instalar dependências

```bash
cd task-manager-api
npm install
```

## Como rodar o servidor

```bash
node server.js
```

O servidor iniciará na porta 3000.

## Interface web

Após iniciar o servidor, acesse:

- `http://localhost:3000`

## Endpoints

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

## Exemplo de payload

```json
{
  "title": "Estudar Node.js",
  "description": "Ler documentação e praticar",
  "status": "pending"
}
```
