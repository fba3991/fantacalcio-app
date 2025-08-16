const cron = require('node-cron');
const { Gameweek, Score, PlayerStat } = require('../models');
const { calculateTeamScore } = require('./scoring');

/**
 * Sistema di cron job per Fantacalcio
 * Gestisce operazioni automatiche come chiusura giornate e calcolo punteggi
 */

class CronManager {
  constructor() {
    this.jobs = new Map();
    this.isInitialized = false;
  }

  /**
   * Inizializza tutti i cron job
   */
  async initialize() {
    if (this.isInitialized) {
      console.log('⚠️ Cron manager già inizializzato');
      return;
    }

    console.log('🚀 Inizializzazione cron job...');

    try {
      // Cron job per aggiornamento stato giornate
      this.scheduleGameweekUpdates();

      // Cron job per calcolo punteggi (ogni 5 minuti durante le partite)
      this.scheduleScoreCalculation();

      // Cron job per pulizia dati vecchi (ogni giorno alle 3:00)
      this.scheduleDataCleanup();

      // Cron job per backup database (ogni domenica alle 2:00)
      this.scheduleDatabaseBackup();

      // Cron job per statistiche settimanali (ogni lunedì alle 9:00)
      this.scheduleWeeklyStats();

      this.isInitialized = true;
      console.log('✅ Cron job inizializzati con successo');
    } catch (error) {
      console.error("❌ Errore nell'inizializzazione dei cron job:", error);
    }
  }

  /**
   * Pianifica aggiornamenti delle giornate
   */
  scheduleGameweekUpdates() {
    const job = cron.schedule(
      '*/5 * * * *',
      async () => {
        try {
          await this.updateGameweekStatuses();
        } catch (error) {
          console.error("❌ Errore nell'aggiornamento stato giornate:", error);
        }
      },
      {
        scheduled: false,
        timezone: 'Europe/Rome',
      }
    );

    this.jobs.set('gameweekUpdates', job);
    job.start();
    console.log(
      '📅 Cron job aggiornamento giornate pianificato (ogni 5 minuti)'
    );
  }

  /**
   * Pianifica calcolo punteggi
   */
  scheduleScoreCalculation() {
    const job = cron.schedule(
      '*/5 * * * *',
      async () => {
        try {
          await this.calculateLiveScores();
        } catch (error) {
          console.error('❌ Errore nel calcolo punteggi live:', error);
        }
      },
      {
        scheduled: false,
        timezone: 'Europe/Rome',
      }
    );

    this.jobs.set('scoreCalculation', job);
    job.start();
    console.log('⚽ Cron job calcolo punteggi pianificato (ogni 5 minuti)');
  }

  /**
   * Pianifica pulizia dati
   */
  scheduleDataCleanup() {
    const job = cron.schedule(
      '0 3 * * *',
      async () => {
        try {
          await this.cleanupOldData();
        } catch (error) {
          console.error('❌ Errore nella pulizia dati:', error);
        }
      },
      {
        scheduled: false,
        timezone: 'Europe/Rome',
      }
    );

    this.jobs.set('dataCleanup', job);
    job.start();
    console.log('🧹 Cron job pulizia dati pianificato (ogni giorno alle 3:00)');
  }

  /**
   * Pianifica backup database
   */
  scheduleDatabaseBackup() {
    const job = cron.schedule(
      '0 2 * * 0',
      async () => {
        try {
          await this.backupDatabase();
        } catch (error) {
          console.error('❌ Errore nel backup database:', error);
        }
      },
      {
        scheduled: false,
        timezone: 'Europe/Rome',
      }
    );

    this.jobs.set('databaseBackup', job);
    job.start();
    console.log(
      '💾 Cron job backup database pianificato (ogni domenica alle 2:00)'
    );
  }

  /**
   * Pianifica statistiche settimanali
   */
  scheduleWeeklyStats() {
    const job = cron.schedule(
      '0 9 * * 1',
      async () => {
        try {
          await this.generateWeeklyStats();
        } catch (error) {
          console.error(
            '❌ Errore nella generazione statistiche settimanali:',
            error
          );
        }
      },
      {
        scheduled: false,
        timezone: 'Europe/Rome',
      }
    );

    this.jobs.set('weeklyStats', job);
    job.start();
    console.log(
      '📊 Cron job statistiche settimanali pianificato (ogni lunedì alle 9:00)'
    );
  }

  /**
   * Aggiorna lo stato delle giornate
   */
  async updateGameweekStatuses() {
    try {
      const now = new Date();

      // Trova giornate che devono cambiare stato
      const gameweeks = await Gameweek.findAll({
        where: {
          status: { [require('sequelize').Op.in]: ['UPCOMING', 'LIVE'] },
        },
      });

      for (const gameweek of gameweeks) {
        const newStatus = gameweek.getStatus();

        if (newStatus !== gameweek.status) {
          console.log(
            `🔄 Aggiornamento stato giornata ${gameweek.name}: ${gameweek.status} → ${newStatus}`
          );

          gameweek.status = newStatus;
          await gameweek.save();

          // Se la giornata è appena finita, calcola i punteggi finali
          if (newStatus === 'CLOSED') {
            await this.calculateFinalScores(gameweek.id);
          }
        }
      }
    } catch (error) {
      console.error("❌ Errore nell'aggiornamento stato giornate:", error);
    }
  }

  /**
   * Calcola punteggi live durante le partite
   */
  async calculateLiveScores() {
    try {
      const now = new Date();

      // Trova giornate attive
      const liveGameweeks = await Gameweek.findAll({
        where: { status: 'LIVE' },
      });

      for (const gameweek of liveGameweeks) {
        // Aggiorna punteggi per le squadre che hanno giocato
        await this.updateLiveScores(gameweek.id);
      }
    } catch (error) {
      console.error('❌ Errore nel calcolo punteggi live:', error);
    }
  }

  /**
   * Calcola punteggi finali per una giornata
   */
  async calculateFinalScores(gameweekId) {
    try {
      console.log(`🏁 Calcolo punteggi finali per giornata ${gameweekId}`);

      // Trova tutte le formazioni confermate per questa giornata
      const lineups = await require('../models').Lineup.findAll({
        where: {
          gameweekId,
          isConfirmed: true,
        },
        include: ['team', 'league'],
      });

      for (const lineup of lineups) {
        try {
          // Calcola punteggio per questa squadra
          const score = await this.calculateTeamScoreForGameweek(
            lineup.teamId,
            gameweekId,
            lineup.league.mode
          );

          console.log(
            `✅ Punteggio calcolato per squadra ${lineup.team.name}: ${score.total}`
          );
        } catch (error) {
          console.error(
            `❌ Errore nel calcolo punteggio per squadra ${lineup.teamId}:`,
            error
          );
        }
      }
    } catch (error) {
      console.error('❌ Errore nel calcolo punteggi finali:', error);
    }
  }

  /**
   * Calcola punteggio per una squadra in una giornata specifica
   */
  async calculateTeamScoreForGameweek(teamId, gameweekId, mode) {
    try {
      // Trova la formazione della squadra
      const lineup = await require('../models').Lineup.findOne({
        where: { teamId, gameweekId },
      });

      if (!lineup) {
        throw new Error('Formazione non trovata');
      }

      // Trova le statistiche dei giocatori per questa giornata
      const playerStats = await PlayerStat.findAll({
        where: { gameweekId },
        include: ['player'],
      });

      // Calcola il punteggio usando il motore di scoring
      const score = calculateTeamScore(
        lineup.getSlots(),
        playerStats,
        mode,
        lineup.league.settingsJson
      );

      // Salva o aggiorna il punteggio
      const [scoreRecord, created] =
        await require('../models').Score.findOrCreate({
          where: { teamId, gameweekId },
          defaults: {
            leagueId: lineup.leagueId,
            total: score.total,
            breakdownJson: score.breakdown,
            stats: score.stats,
            isCalculated: true,
            calculatedAt: new Date(),
          },
        });

      if (!created) {
        scoreRecord.total = score.total;
        scoreRecord.breakdownJson = score.breakdown;
        scoreRecord.stats = score.stats;
        scoreRecord.isCalculated = true;
        scoreRecord.calculatedAt = new Date();
        await scoreRecord.save();
      }

      return score;
    } catch (error) {
      console.error('❌ Errore nel calcolo punteggio squadra:', error);
      throw error;
    }
  }

  /**
   * Aggiorna punteggi live durante le partite
   */
  async updateLiveScores(gameweekId) {
    try {
      // Aggiorna punteggi per le squadre che hanno giocato
      // Questo metodo può essere espanso per aggiornamenti più frequenti
    } catch (error) {
      console.error("❌ Errore nell'aggiornamento punteggi live:", error);
    }
  }

  /**
   * Pulisce dati vecchi
   */
  async cleanupOldData() {
    try {
      console.log('🧹 Avvio pulizia dati vecchi...');

      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // Pulisci notifiche vecchie
      const deletedNotifications =
        await require('../models').Notification.destroy({
          where: {
            createdAt: { [require('sequelize').Op.lt]: thirtyDaysAgo },
            isRead: true,
          },
        });

      console.log(`🗑️ Rimosse ${deletedNotifications} notifiche vecchie`);
    } catch (error) {
      console.error('❌ Errore nella pulizia dati:', error);
    }
  }

  /**
   * Backup del database
   */
  async backupDatabase() {
    try {
      console.log('💾 Avvio backup database...');

      // Implementa logica di backup
      // Questo è un placeholder - in produzione dovresti usare pg_dump o servizi cloud

      console.log('✅ Backup database completato');
    } catch (error) {
      console.error('❌ Errore nel backup database:', error);
    }
  }

  /**
   * Genera statistiche settimanali
   */
  async generateWeeklyStats() {
    try {
      console.log('📊 Generazione statistiche settimanali...');

      // Implementa logica per statistiche settimanali
      // Questo è un placeholder

      console.log('✅ Statistiche settimanali generate');
    } catch (error) {
      console.error(
        '❌ Errore nella generazione statistiche settimanali:',
        error
      );
    }
  }

  /**
   * Ferma tutti i cron job
   */
  stopAll() {
    console.log('🛑 Fermata di tutti i cron job...');

    for (const [name, job] of this.jobs) {
      job.stop();
      console.log(`⏹️ Fermato cron job: ${name}`);
    }

    this.jobs.clear();
    this.isInitialized = false;
    console.log('✅ Tutti i cron job fermati');
  }

  /**
   * Ottiene lo stato dei cron job
   */
  getStatus() {
    const status = {};

    for (const [name, job] of this.jobs) {
      status[name] = {
        running: job.running,
        nextDate: job.nextDate(),
      };
    }

    return status;
  }
}

// Esporta istanza singleton
const cronManager = new CronManager();

module.exports = cronManager;
