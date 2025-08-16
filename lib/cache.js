/**
 * Sistema di cache per Fantacalcio
 * Gestisce la cache in memoria per migliorare le performance
 */

class CacheManager {
  constructor() {
    this.cache = new Map();
    this.ttl = new Map(); // Time To Live per ogni chiave
    this.defaultTTL = 5 * 60 * 1000; // 5 minuti di default
    this.maxSize = 1000; // Massimo numero di elementi in cache
    this.cleanupInterval = 60 * 1000; // Pulizia ogni minuto

    // Avvia pulizia automatica
    this.startCleanup();
  }

  /**
   * Imposta un valore in cache
   */
  set(key, value, ttl = this.defaultTTL) {
    try {
      // Rimuovi elementi vecchi se la cache è piena
      if (this.cache.size >= this.maxSize) {
        this.evictOldest();
      }

      const expiry = Date.now() + ttl;

      this.cache.set(key, value);
      this.ttl.set(key, expiry);

      return true;
    } catch (error) {
      console.error("❌ Errore nell'impostazione cache:", error);
      return false;
    }
  }

  /**
   * Ottiene un valore dalla cache
   */
  get(key) {
    try {
      if (!this.cache.has(key)) {
        return null;
      }

      const expiry = this.ttl.get(key);

      // Controlla se è scaduto
      if (Date.now() > expiry) {
        this.delete(key);
        return null;
      }

      return this.cache.get(key);
    } catch (error) {
      console.error('❌ Errore nel recupero dalla cache:', error);
      return null;
    }
  }

  /**
   * Controlla se una chiave esiste in cache
   */
  has(key) {
    try {
      if (!this.cache.has(key)) {
        return false;
      }

      const expiry = this.ttl.get(key);

      // Controlla se è scaduto
      if (Date.now() > expiry) {
        this.delete(key);
        return false;
      }

      return true;
    } catch (error) {
      console.error('❌ Errore nel controllo esistenza cache:', error);
      return false;
    }
  }

  /**
   * Elimina una chiave dalla cache
   */
  delete(key) {
    try {
      this.cache.delete(key);
      this.ttl.delete(key);
      return true;
    } catch (error) {
      console.error("❌ Errore nell'eliminazione dalla cache:", error);
      return false;
    }
  }

  /**
   * Svuota completamente la cache
   */
  clear() {
    try {
      this.cache.clear();
      this.ttl.clear();
      console.log('🧹 Cache svuotata completamente');
      return true;
    } catch (error) {
      console.error('❌ Errore nello svuotamento cache:', error);
      return false;
    }
  }

  /**
   * Ottiene le dimensioni della cache
   */
  size() {
    return this.cache.size;
  }

  /**
   * Ottiene statistiche della cache
   */
  getStats() {
    const now = Date.now();
    let expired = 0;
    let valid = 0;

    for (const [key, expiry] of this.ttl) {
      if (now > expiry) {
        expired++;
      } else {
        valid++;
      }
    }

    return {
      total: this.cache.size,
      valid,
      expired,
      maxSize: this.maxSize,
      usagePercentage: Math.round((this.cache.size / this.maxSize) * 100),
    };
  }

  /**
   * Rimuove gli elementi più vecchi quando la cache è piena
   */
  evictOldest() {
    try {
      let oldestKey = null;
      let oldestExpiry = Infinity;

      // Trova la chiave più vecchia
      for (const [key, expiry] of this.ttl) {
        if (expiry < oldestExpiry) {
          oldestExpiry = expiry;
          oldestKey = key;
        }
      }

      if (oldestKey) {
        this.delete(oldestKey);
        console.log(
          `🗑️ Rimosso elemento più vecchio dalla cache: ${oldestKey}`
        );
      }
    } catch (error) {
      console.error('❌ Errore nella rimozione elemento più vecchio:', error);
    }
  }

  /**
   * Rimuove tutti gli elementi scaduti
   */
  cleanup() {
    try {
      const now = Date.now();
      let removed = 0;

      for (const [key, expiry] of this.ttl) {
        if (now > expiry) {
          this.delete(key);
          removed++;
        }
      }

      if (removed > 0) {
        console.log(`🧹 Rimossi ${removed} elementi scaduti dalla cache`);
      }

      return removed;
    } catch (error) {
      console.error('❌ Errore nella pulizia cache:', error);
      return 0;
    }
  }

  /**
   * Avvia la pulizia automatica
   */
  startCleanup() {
    setInterval(() => {
      this.cleanup();
    }, this.cleanupInterval);
  }

  /**
   * Ferma la pulizia automatica
   */
  stopCleanup() {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer);
      this.cleanupTimer = null;
    }
  }

  /**
   * Metodi di utilità per tipi di dati comuni
   */

  /**
   * Cache per le classifiche delle leghe
   */
  async getLeagueTable(leagueId, gameweekId = null) {
    const key = `league_table_${leagueId}_${gameweekId || 'current'}`;

    let table = this.get(key);

    if (!table) {
      // Recupera dal database
      const { Score } = require('../models');
      table = await Score.getLeagueTable(leagueId, gameweekId);

      // Cache per 2 minuti
      this.set(key, table, 2 * 60 * 1000);
    }

    return table;
  }

  /**
   * Cache per le statistiche dei giocatori
   */
  async getPlayerStats(playerId, season = null) {
    const key = `player_stats_${playerId}_${season || 'current'}`;

    let stats = this.get(key);

    if (!stats) {
      // Recupera dal database
      const { PlayerStat } = require('../models');
      stats = await PlayerStat.aggregateByPlayer(playerId, season);

      // Cache per 5 minuti
      this.set(key, stats, 5 * 60 * 1000);
    }

    return stats;
  }

  /**
   * Cache per le giornate
   */
  async getGameweeks(season = null) {
    const key = `gameweeks_${season || 'current'}`;

    let gameweeks = this.get(key);

    if (!gameweeks) {
      // Recupera dal database
      const { Gameweek } = require('../models');
      gameweeks = await Gameweek.findBySeason(season);

      // Cache per 10 minuti
      this.set(key, gameweeks, 10 * 60 * 1000);
    }

    return gameweeks;
  }

  /**
   * Cache per gli articoli
   */
  async getArticles(type = null, limit = 20) {
    const key = `articles_${type || 'all'}_${limit}`;

    let articles = this.get(key);

    if (!articles) {
      // Recupera dal database
      const { Article } = require('../models');

      if (type) {
        articles = await Article.findByType(type, limit);
      } else {
        articles = await Article.findPublished(limit);
      }

      // Cache per 15 minuti
      this.set(key, articles, 15 * 60 * 1000);
    }

    return articles;
  }

  /**
   * Cache per i giocatori
   */
  async getPlayers(filters = {}) {
    const key = `players_${JSON.stringify(filters)}`;

    let players = this.get(key);

    if (!players) {
      // Recupera dal database
      const { Player } = require('../models');

      if (filters.team) {
        players = await Player.findByTeam(filters.team);
      } else if (filters.role) {
        players = await Player.findByRole(filters.role, filters.mode);
      } else if (filters.search) {
        players = await Player.search(filters.search, filters.limit);
      } else {
        players = await Player.findAll({
          where: { isActive: true },
          limit: filters.limit || 50,
        });
      }

      // Cache per 5 minuti
      this.set(key, players, 5 * 60 * 1000);
    }

    return players;
  }

  /**
   * Invalida cache per una lega specifica
   */
  invalidateLeague(leagueId) {
    try {
      const keysToDelete = [];

      for (const key of this.cache.keys()) {
        if (key.includes(`league_${leagueId}`)) {
          keysToDelete.push(key);
        }
      }

      keysToDelete.forEach(key => this.delete(key));

      if (keysToDelete.length > 0) {
        console.log(
          `🔄 Invalidata cache per lega ${leagueId}: ${keysToDelete.length} chiavi`
        );
      }

      return keysToDelete.length;
    } catch (error) {
      console.error("❌ Errore nell'invalidazione cache lega:", error);
      return 0;
    }
  }

  /**
   * Invalida cache per un giocatore specifico
   */
  invalidatePlayer(playerId) {
    try {
      const keysToDelete = [];

      for (const key of this.cache.keys()) {
        if (key.includes(`player_${playerId}`)) {
          keysToDelete.push(key);
        }
      }

      keysToDelete.forEach(key => this.delete(key));

      if (keysToDelete.length > 0) {
        console.log(
          `🔄 Invalidata cache per giocatore ${playerId}: ${keysToDelete.length} chiavi`
        );
      }

      return keysToDelete.length;
    } catch (error) {
      console.error("❌ Errore nell'invalidazione cache giocatore:", error);
      return 0;
    }
  }

  /**
   * Invalida cache per una giornata specifica
   */
  invalidateGameweek(gameweekId) {
    try {
      const keysToDelete = [];

      for (const key of this.cache.keys()) {
        if (key.includes(`gameweek_${gameweekId}`)) {
          keysToDelete.push(key);
        }
      }

      keysToDelete.forEach(key => this.delete(key));

      if (keysToDelete.length > 0) {
        console.log(
          `🔄 Invalidata cache per giornata ${gameweekId}: ${keysToDelete.length} chiavi`
        );
      }

      return keysToDelete.length;
    } catch (error) {
      console.error("❌ Errore nell'invalidazione cache giornata:", error);
      return 0;
    }
  }

  /**
   * Invalida tutta la cache
   */
  invalidateAll() {
    try {
      const count = this.cache.size;
      this.clear();
      console.log(`🔄 Invalidata tutta la cache: ${count} elementi`);
      return count;
    } catch (error) {
      console.error("❌ Errore nell'invalidazione completa cache:", error);
      return 0;
    }
  }
}

// Esporta istanza singleton
const cacheManager = new CacheManager();

module.exports = cacheManager;
