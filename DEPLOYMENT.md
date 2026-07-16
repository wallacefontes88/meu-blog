# 🚀 Guia de Deployment

## Opção 1: Local

```bash
# Clone
git clone https://github.com/wallacefontes88/meu-blog.git
cd meu-blog

# Instale e configure
npm install
npm run prisma:migrate

# Rode
npm run dev
```

## Opção 2: Docker

```bash
# Build
docker build -t meu-blog .

# Run
docker run -p 3000:3000 meu-blog
```

## Opção 3: Docker Compose

```bash
# Start
docker-compose up

# Stop
docker-compose down
```

## Opção 4: Vercel

1. Fazer fork/clone do repositório
2. Conectar com Vercel
3. Adicionar variáveis de ambiente
4. Deploy!

## Variáveis de Ambiente

```
DATABASE_URL=seu-banco-de-dados
NODE_ENV=production
PORT=3000
```

## Health Check

Acesse `http://seu-url/health` para verificar se a API está rodando.
