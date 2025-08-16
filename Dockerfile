FROM node:18-alpine

WORKDIR /app

# Copia package files
COPY package*.json ./

# Installa dipendenze
RUN npm ci --only=production

# Copia il resto del codice
COPY . .

# Crea utente non-root
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Cambia ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

# Build dell'app
RUN npm run build

# Esponi la porta
EXPOSE 3000

# Comando di avvio
CMD ["npm", "start"]
