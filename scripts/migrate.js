#!/usr/bin/env node

/**
 * Script per la migrazione del database
 * Crea tutte le tabelle e le relazioni
 */

require('dotenv').config();
const {
  defineAssociations,
  syncAllModels,
  closeAllConnections,
} = require('../models');

async function migrate() {
  console.log('🚀 Avvio migrazione database...');

  try {
    // Definisce le relazioni tra i modelli
    console.log('📋 Definizione relazioni tra modelli...');
    defineAssociations();

    // Sincronizza tutti i modelli con il database
    console.log('🔄 Sincronizzazione modelli con database...');
    await syncAllModels(false); // false = non ricrea le tabelle esistenti

    console.log('✅ Migrazione completata con successo!');
  } catch (error) {
    console.error('❌ Errore durante la migrazione:', error);
    process.exit(1);
  } finally {
    // Chiude le connessioni
    await closeAllConnections();
  }
}

// Esegue la migrazione se lo script è chiamato direttamente
if (require.main === module) {
  migrate();
}

module.exports = { migrate };
