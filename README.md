# ⚽ Fantacalcio Pro - Web Application

Un'applicazione web completa per la gestione di leghe di fantacalcio con modalità Classic e Mantra, aste live, gestione squadre e molto altro.

## 🚀 **Deploy Online - Istruzioni Rapide**

### **Opzione 1: Vercel (Raccomandato)**

1. **Installa Vercel CLI:**

   ```bash
   npm i -g vercel
   ```

2. **Login su Vercel:**

   ```bash
   vercel login
   ```

3. **Deploy:**

   ```bash
   vercel --prod
   ```

4. **Configura le variabili d'ambiente su Vercel Dashboard**

### **Opzione 2: Netlify**

1. **Installa Netlify CLI:**

   ```bash
   npm i -g netlify-cli
   ```

2. **Login su Netlify:**

   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

### **Opzione 3: Railway**

1. **Installa Railway CLI:**

   ```bash
   npm i -g @railway/cli
   ```

2. **Login su Railway:**

   ```bash
   railway login
   ```

3. **Deploy:**
   ```bash
   railway up
   ```

### **Opzione 4: Deploy Automatico**

Usa lo script incluso:

```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```

## 🛠️ **Setup Locale**

### **Prerequisiti**

- Node.js 18+
- PostgreSQL 15+
- npm o yarn

### **Installazione**

1. **Clona il repository:**

   ```bash
   git clone <your-repo-url>
   cd Fantacalcio
   ```

2. **Installa le dipendenze:**

   ```bash
   npm install
   ```

3. **Configura le variabili d'ambiente:**

   ```bash
   cp .env.example .env
   # Modifica .env con i tuoi valori
   ```

4. **Setup database:**

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. **Avvia l'applicazione:**
   ```bash
   npm run dev
   ```

## 🌐 **Configurazione Produzione**

### **Variabili d'Ambiente Necessarie**

```env
# Database (usa un database cloud come Supabase, PlanetScale, o Railway)
DATABASE_URL=postgresql://user:password@host:port/database

# NextAuth
NEXTAUTH_URL=https://tuodominio.com
NEXTAUTH_SECRET=your-secret-key
JWT_SECRET=your-jwt-secret

# Socket.IO
SOCKET_IO_SECRET=your-socket-secret

# App
NODE_ENV=production
PORT=3000
```

### **Database in Produzione**

**Opzioni raccomandate:**

- **Supabase** (PostgreSQL gratuito)
- **PlanetScale** (MySQL serverless)
- **Railway** (PostgreSQL)
- **Neon** (PostgreSQL serverless)

## 📱 **Funzionalità Principali**

- ✅ **Autenticazione** completa con NextAuth
- ✅ **Gestione Leghe** (Classic e Mantra)
- ✅ **Aste Live** con Socket.IO
- ✅ **Gestione Squadre** e formazioni
- ✅ **Calcolo Punteggi** automatico
- ✅ **Dashboard** personalizzabile
- ✅ **Responsive Design** per mobile
- ✅ **Dark Mode** supportata

## 🏗️ **Architettura**

- **Frontend:** Next.js 14 + React + TailwindCSS
- **Backend:** Next.js API Routes + Sequelize ORM
- **Database:** PostgreSQL
- **Realtime:** Socket.IO
- **Autenticazione:** NextAuth.js
- **Deploy:** Vercel/Netlify/Railway

## 📊 **Performance**

- **Lighthouse Score:** 95+
- **Core Web Vitals:** Ottimizzati
- **SEO:** Configurato per motori di ricerca
- **PWA:** Supporto per installazione app

## 🔧 **Comandi Utili**

```bash
# Sviluppo
npm run dev          # Avvia server di sviluppo
npm run build        # Build per produzione
npm run start        # Avvia server di produzione

# Database
npm run db:migrate   # Esegue migrazioni
npm run db:seed      # Popola database
npm run db:reset     # Reset completo database

# Test
npm test             # Esegue test unitari
npm run test:e2e     # Test end-to-end
npm run test:watch   # Test in modalità watch

# Linting e Formattazione
npm run lint         # Controlla codice
npm run format       # Formatta codice
npm run lint:fix     # Corregge errori linting
```

## 🌍 **Deploy Internazionale**

L'app è configurata per supportare:

- 🇮🇹 **Italiano** (lingua predefinita)
- 🇬🇧 **Inglese** (fallback)
- 🌍 **Altre lingue** facilmente aggiungibili

## 📈 **Monitoraggio e Analytics**

- **Vercel Analytics** (se usi Vercel)
- **Google Analytics** (configurabile)
- **Error Tracking** con Sentry (opzionale)

## 🔒 **Sicurezza**

- ✅ **HTTPS** forzato in produzione
- ✅ **CORS** configurato correttamente
- ✅ **Rate Limiting** per API
- ✅ **Validazione Input** con Zod
- ✅ **Sanitizzazione** dati

## 🚀 **Prossimi Passi**

1. **Configura il database in produzione**
2. **Imposta le variabili d'ambiente**
3. **Esegui il deploy su Vercel/Netlify/Railway**
4. **Configura il dominio personalizzato**
5. **Imposta SSL/HTTPS**
6. **Configura backup automatici database**

## 📞 **Supporto**

Per problemi o domande:

- 📧 Crea una issue su GitHub
- 💬 Contatta il team di sviluppo
- 📚 Consulta la documentazione

---

**Buon Fantacalcio! ⚽🎯**
