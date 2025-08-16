#!/usr/bin/env node

/**
 * Script per configurare il database di produzione
 * Usa Supabase (gratuito) per PostgreSQL
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Configurazione Database di Produzione');
console.log('=====================================\n');

// Controlla se .env esiste
const envPath = path.join(process.cwd(), '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ File .env non trovato. Creo .env.example...');
  execSync('cp .env.example .env', { stdio: 'inherit' });
}

console.log('📋 Istruzioni per configurare il database:');
console.log('\n1. Vai su https://supabase.com');
console.log('2. Crea un account gratuito');
console.log('3. Crea un nuovo progetto');
console.log('4. Copia le credenziali del database');
console.log('\n5. Modifica il file .env con:');
console.log('\n# Database Supabase');
console.log(
  'DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres'
);
console.log('DB_HOST=db.[project-ref].supabase.co');
console.log('DB_PORT=5432');
console.log('DB_NAME=postgres');
console.log('DB_USER=postgres');
console.log('DB_PASSWORD=[password]');
console.log('\n# NextAuth (produzione)');
console.log(
  'NEXTAUTH_URL=https://fantacalcio-g28srnlk5-fba3991s-projects.vercel.app'
);
console.log('NEXTAUTH_SECRET=[genera-un-secret-casuale]');
console.log('JWT_SECRET=[genera-un-secret-casuale]');
console.log('\n# Socket.IO');
console.log('SOCKET_IO_SECRET=[genera-un-secret-casuale]');
console.log('\n# App');
console.log('NODE_ENV=production');

console.log('\n6. Dopo aver configurato .env, esegui:');
console.log('   npm run db:migrate');
console.log('   npm run db:seed');

console.log('\n7. Configura le variabili su Vercel Dashboard');
console.log(
  '   https://vercel.com/fba3991s-projects/fantacalcio-app/settings/environment-variables'
);

console.log('\n🎯 La tua app è già online su:');
console.log('   https://fantacalcio-g28srnlk5-fba3991s-projects.vercel.app');

console.log('\n📱 Testa subito la tua app!');
