# Use o Node.js como imagem base
FROM node:18-alpine

# Define o diretório de trabalho
WORKDIR /app

# Copia package.json e package-lock.json
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o código da aplicação
COPY . .

# Gera o Prisma Client
RUN npx prisma generate

# Compila o TypeScript
RUN npm run build

# Expõe a porta 3000
EXPOSE 3000

# Inicia a aplicação
CMD ["npm", "start"]
