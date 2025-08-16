#!/usr/bin/env node

/**
 * Script per configurare MongoDB per Fantacalcio
 */

console.log('🍃 Configurazione MongoDB per Fantacalcio');
console.log('========================================\n');

console.log('📋 Istruzioni per configurare MongoDB:');
console.log('\n1. Vai su https://cloud.mongodb.com');
console.log('2. Accedi al tuo account');
console.log('3. Crea un nuovo cluster (gratuito)');
console.log('4. Crea un utente database');
console.log('5. Ottieni la stringa di connessione');
console.log('\n6. Modifica il file .env con:');
console.log('\n# Database MongoDB');
console.log(
  'MONGODB_URI=mongodb+srv://[username]:[password]@[cluster].mongodb.net/fantacalcio?retryWrites=true&w=majority'
);
console.log(
  'DATABASE_URL=mongodb+srv://[username]:[password]@[cluster].mongodb.net/fantacalcio?retryWrites=true&w=majority'
);
console.log('\n# NextAuth (produzione)');
console.log(
  'NEXTAUTH_URL=https://fantacalcio-g28srnlk5-fba3991s-projects.vercel.app'
);
console.log(
  'NEXTAUTH_SECRET=3cd7cd924145e6d26fcb2d1bdd26f18f776515f595f04fae78e7ce86faebfd72'
);
console.log(
  'JWT_SECRET=e3b12310808dc35512e18f3ff219548a98972220c338d3f3c01111d29633939e'
);
console.log('\n# Socket.IO');
console.log(
  'SOCKET_IO_SECRET=9d2c2785bc3307e2f99ace1d24ebe58286543204aff2cb3f42df62d4723fa1c3'
);
console.log('\n# App');
console.log('NODE_ENV=production');

console.log('\n7. Dopo aver configurato .env, esegui:');
console.log('   npm run dev  # Per testare localmente');
console.log('   npm run build  # Per build di produzione');

console.log('\n8. Configura le variabili su Vercel Dashboard');
console.log(
  '   https://vercel.com/fba3991s-projects/fantacalcio-app/settings/environment-variables'
);

console.log('\n🎯 La tua app è già online su:');
console.log('   https://fantacalcio-g28srnlk5-fba3991s-projects.vercel.app');

console.log('\n🍃 MongoDB è perfetto per Fantacalcio!');
console.log('   - Schema flessibile per le regole delle leghe');
console.log('   - Performance eccellenti per le query');
console.log('   - Scalabilità automatica');
console.log('   - Backup automatici');

console.log('\n📱 Testa subito la tua app!');
