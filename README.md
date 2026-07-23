# 🚀 Meu Blog API

API REST para gerenciamento de posts, construída com **Express.js**, **TypeScript**, **Prisma ORM** e **SQLite**, utilizando arquitetura em camadas baseada em **Domain-Driven Design (DDD)**.

---

# ✨ Recursos

- ✅ Criar posts
- ✅ Publicar posts
- ✅ Adicionar revisões
- ✅ Arquivar posts
- ✅ Buscar posts
- ✅ Health Check
- ✅ Arquitetura DDD
- ✅ Domain Events
- ✅ Result Pattern
- ✅ Prisma ORM
- ✅ TypeScript

---

# 🛠 Tecnologias

- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- Domain-Driven Design (DDD)

---

# 📁 Estrutura

```
src/
 ├── domain/
 ├── application/
 ├── infrastructure/
 ├── presentation/
 └── app.ts

prisma/
 └── schema.prisma
```

---

# ⚙ Instalação

Clone o projeto

```bash
git clone https://github.com/wallacefontes88/meu-blog.git
```

Entre na pasta

```bash
cd meu-blog
```

Instale as dependências

```bash
npm install
```

Configure o banco

```bash
npm run prisma:migrate
```

Execute

```bash
npm run dev
```

Servidor

```
http://localhost:3000
```

---

# 🔑 Variáveis de Ambiente

Crie um arquivo `.env`

```env
DATABASE_URL="file:./dev.db"

PORT=3000

NODE_ENV=development
```

---

# 📚 Endpoints

## Health

```
GET /health
```

Resposta

```json
{
  "status":"ok"
}
```

---

## Criar Post

```
POST /posts
```

Body

```json
{
  "postId":"post-1",
  "authorId":"auth-1",
  "title":"Meu Primeiro Post",
  "slug":"meu-primeiro-post",
  "blocks":[
      "Olá Mundo!"
  ]
}
```

Resposta

**201 Created**

---

## Buscar Post

```
GET /posts/{id}
```

Resposta

```json
{
  "id":"post-1",
  "title":"Meu Primeiro Post",
  "status":"draft"
}
```

---

## Publicar

```
POST /posts/{id}/publish
```

---

## Revisão

```
POST /posts/{id}/revisions
```

---

## Arquivar

```
POST /posts/{id}/archive
```

---

# 📦 Scripts

```bash
npm run dev

npm run build

npm start

npm run prisma:migrate

npm run prisma:studio
```

---

# 📊 Arquitetura

```
Cliente

↓

Express Routes

↓

Controllers

↓

Use Cases

↓

Domain

↓

Repository (Prisma)

↓

SQLite
```

---

# 🚀 Roadmap

- Autenticação JWT
- Refresh Token
- Swagger
- Docker
- PostgreSQL
- Testes Unitários
- Testes de Integração
- GitHub Actions
- Deploy Automático
- Logs estruturados
- Cache Redis

---

# 📄 Licença

ISC

---

# 👤 Autor

**Wallace Fontes**

GitHub

https://github.com/wallacefontes88