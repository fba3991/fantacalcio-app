const mongoose = require('mongoose');

/**
 * Configurazione connessione MongoDB
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || process.env.DATABASE_URL,
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log(`✅ MongoDB connesso: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ Errore connessione MongoDB:', error.message);
    process.exit(1);
  }
};

/**
 * Test connessione database
 */
const testConnection = async () => {
  try {
    await mongoose.connection.db.admin().ping();
    console.log('✅ Connessione MongoDB attiva');
    return true;
  } catch (error) {
    console.error('❌ Errore test connessione:', error.message);
    return false;
  }
};

/**
 * Sincronizza database (per MongoDB non necessario)
 */
const syncDatabase = async () => {
  try {
    console.log('✅ Database MongoDB pronto');
    return true;
  } catch (error) {
    console.error('❌ Errore sincronizzazione:', error.message);
    return false;
  }
};

/**
 * Chiudi connessione database
 */
const closeConnection = async () => {
  try {
    await mongoose.connection.close();
    console.log('✅ Connessione MongoDB chiusa');
  } catch (error) {
    console.error('❌ Errore chiusura connessione:', error.message);
  }
};

module.exports = {
  connectDB,
  testConnection,
  syncDatabase,
  closeConnection,
  mongoose,
};
