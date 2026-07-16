# 📝 Meu Blog - API com Express, Prisma e TypeScript

Uma aplicação de blog com arquitetura de domínio, desenvolvida com Express, Prisma e TypeScript.

## 🚀 Setup Rápido

### 1. Clone o repositório

```bash
git clone https://github.com/wallacefontes88/meu-blog.git
cd meu-blog
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o banco de dados

```bash
npm run prisma:migrate
```

### 4. Inicie o servidor

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 📚 Endpoints da API

### Criar um Post

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "postId": "post-1",
    "authorId": "auth-1",
    "title": "Meu Primeiro Post",
    "slug": "meu-primeiro-post",
    "blocks": ["Olá mundo!"]
  }'
```

### Publicar um Post

```bash
curl -X POST http://localhost:3000/posts/post-1/publish
```

### Adicionar Revisão

```bash
curl -X POST http://localhost:3000/posts/post-1/revisions \
  -H "Content-Type: application/json" \
  -d '{
    "revisionId": "rev-1",
    "authorId": "auth-1",
    "title": "Título Atualizado",
    "slug": "titulo-atualizado",
    "blocks": ["Conteúdo atualizado"]
  }'
```

### Arquivar um Post

```bash
curl -X POST http://localhost:3000/posts/post-1/archive
```

### Buscar um Post

```bash
curl http://localhost:3000/posts/post-1
```

### Health Check

```bash
curl http://localhost:3000/health
```

## 📁 Estrutura do Projeto

```
meu-blog/
├── src/
│   ├── domain/              # Modelos de domínio
│   │   ├── Result.ts
│   │   ├── BlogPost.ts
│   │   ├── Revision.ts
│   │   ├── DomainEvent.ts
│   │   ├── BlogPostId.ts
│   │   ├── RevisionId.ts
│   │   ├── AuthorId.ts
│   │   ├── Slug.ts
│   │   ├── Status.ts
│   │   └── Block.ts
│   ├── application/         # Use Cases
│   │   ├── CreatePost.ts
│   │   ├── PublishPost.ts
│   │   ├── AddRevision.ts
│   │   └── ArchivePost.ts
│   ├── infrastructure/      # Implementações
│   │   ├── PrismaRepository.ts
│   │   └── SimpleEventBus.ts
│   ├── presentation/        # Rotas e Controllers
│   │   └── routes.ts
│   └── app.ts              # Entrada da aplicação
├── prisma/
│   └── schema.prisma       # Schema do banco de dados
├── dist/                    # Código compilado
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia o servidor em modo desenvolvimento
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Inicia o servidor em produção
- `npm run prisma:migrate` - Executa as migrações do banco de dados
- `npm run prisma:studio` - Abre o Prisma Studio para visualizar dados

## 📋 Funcionalidades

✅ Criar posts em rascunho
✅ Publicar posts
✅ Adicionar revisões aos posts
✅ Arquivar posts
✅ Recuperar informações de posts
✅ Arquitetura em camadas (Domain-Driven Design)
✅ Tratamento de erros com Result type
✅ Domain Events para comunicação entre agregados

## 🔧 Tecnologias

- **Express** - Framework web
- **Prisma** - ORM para Node.js
- **TypeScript** - Linguagem tipada
- **SQLite** - Banco de dados (desenvolvimento)

## 📝 Licença

ISC

## 👤 Autor

wallacefontes88
