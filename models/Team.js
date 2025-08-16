const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Team per la gestione delle squadre degli utenti
 */
const Team = sequelize.define(
  'Team',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    leagueId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'leagues',
        key: 'id',
      },
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [3, 100],
      },
    },
    budget: {
      type: DataTypes.INTEGER,
      defaultValue: 500,
      validate: {
        min: 0,
      },
    },
    logoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    colors: {
      type: DataTypes.JSONB,
      defaultValue: {
        primary: '#3b82f6',
        secondary: '#1e40af',
        accent: '#f59e0b',
      },
    },
    formation: {
      type: DataTypes.STRING(20),
      defaultValue: '4-4-2',
      validate: {
        is: /^\d+-\d+-\d+$/,
      },
    },
    captainId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    viceCaptainId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        totalPoints: 0,
        averagePoints: 0,
        bestScore: 0,
        worstScore: 0,
        totalWins: 0,
        totalDraws: 0,
        totalLosses: 0,
        currentStreak: 0,
        bestStreak: 0,
        goalsScored: 0,
        goalsConceded: 0,
        cleanSheets: 0,
        transfersUsed: 0,
        transfersRemaining: 2,
      },
    },
    preferences: {
      type: DataTypes.JSONB,
      defaultValue: {
        autoSubstitution: true,
        captainSelection: 'MANUAL', // MANUAL, AUTO_BEST, AUTO_ROTATION
        formation: 'AUTO', // AUTO, MANUAL, SUGGESTED
        notifications: {
          lineupReminder: true,
          transferDeadline: true,
          auctionAlerts: true,
        },
      },
    },
  },
  {
    tableName: 'teams',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['leagueId', 'userId'],
      },
      {
        fields: ['name'],
      },
      {
        fields: ['isActive'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Team.prototype.getFormation = function () {
  if (!this.formation) return '4-4-2';
  return this.formation;
};

Team.prototype.updateStats = function (newStats) {
  this.stats = { ...this.stats, ...newStats };
  return this.save();
};

Team.prototype.canAffordPlayer = function (playerPrice) {
  return this.budget >= playerPrice;
};

Team.prototype.buyPlayer = function (playerPrice) {
  if (!this.canAffordPlayer(playerPrice)) {
    throw new Error('Budget insufficiente per acquistare questo giocatore');
  }
  this.budget -= playerPrice;
  return this.save();
};

Team.prototype.sellPlayer = function (playerPrice) {
  this.budget += playerPrice;
  return this.save();
};

Team.prototype.getRosterSize = function () {
  // Questo metodo dovrebbe essere implementato con una query per contare i roster slots
  return 0; // Placeholder
};

Team.prototype.isFormationValid = function () {
  // Questo metodo dovrebbe validare la formazione attuale
  return true; // Placeholder
};

/**
 * Metodi di classe
 */
Team.findByLeague = function (leagueId) {
  return this.findAll({
    where: { leagueId, isActive: true },
    include: ['owner'],
    order: [['stats.totalPoints', 'DESC']],
  });
};

Team.findByUser = function (userId) {
  return this.findAll({
    where: { userId, isActive: true },
    include: ['league'],
    order: [['createdAt', 'DESC']],
  });
};

Team.findByLeagueAndUser = function (leagueId, userId) {
  return this.findOne({
    where: { leagueId, userId, isActive: true },
    include: ['owner', 'league'],
  });
};

Team.getLeagueTable = function (leagueId) {
  return this.findAll({
    where: { leagueId, isActive: true },
    include: ['owner'],
    order: [
      ['stats.totalPoints', 'DESC'],
      ['stats.goalsScored', 'DESC'],
      ['stats.goalsConceded', 'ASC'],
      ['name', 'ASC'],
    ],
  });
};

module.exports = Team;
