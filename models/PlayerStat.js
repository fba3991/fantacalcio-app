const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello PlayerStat per le statistiche dei giocatori per giornata
 */
const PlayerStat = sequelize.define(
  'PlayerStat',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    gameweekId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'gameweeks',
        key: 'id',
      },
    },
    // Statistiche offensive
    goals: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    assists: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    shots: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    shotsOnTarget: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    // Statistiche difensive (portieri)
    saves: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    conceded: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    cleanSheet: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Rigori
    pensScored: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    pensMissed: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    pensSaved: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    // Cartellini
    yellow: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    red: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    // Altro
    minutes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 120,
      },
    },
    rating: {
      type: DataTypes.DECIMAL(3, 1),
      defaultValue: 6.0,
      validate: {
        min: 1.0,
        max: 10.0,
      },
    },
    // Statistiche avanzate
    passes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    passesCompleted: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    tackles: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    interceptions: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    fouls: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    foulsSuffered: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    // Statistiche specifiche per ruolo
    crosses: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    crossesCompleted: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    duels: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    duelsWon: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    // Metadati
    source: {
      type: DataTypes.STRING(50),
      defaultValue: 'MANUAL',
      validate: {
        isIn: [['MANUAL', 'API', 'SCRAPING', 'MOCK']],
      },
    },
    lastUpdated: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'player_stats',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['playerId', 'gameweekId'],
      },
      {
        fields: ['gameweekId'],
      },
      {
        fields: ['goals'],
      },
      {
        fields: ['assists'],
      },
      {
        fields: ['rating'],
      },
      {
        fields: ['source'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
PlayerStat.prototype.getPassAccuracy = function () {
  if (this.passes === 0) return 0;
  return Math.round((this.passesCompleted / this.passes) * 100);
};

PlayerStat.prototype.getCrossAccuracy = function () {
  if (this.crosses === 0) return 0;
  return Math.round((this.crossesCompleted / this.crosses) * 100);
};

PlayerStat.prototype.getDuelWinRate = function () {
  if (this.duels === 0) return 0;
  return Math.round((this.duelsWon / this.duels) * 100);
};

PlayerStat.prototype.getShotAccuracy = function () {
  if (this.shots === 0) return 0;
  return Math.round((this.shotsOnTarget / this.shots) * 100);
};

PlayerStat.prototype.isCleanSheet = function () {
  return this.cleanSheet && this.minutes >= 60;
};

PlayerStat.prototype.getPerformance = function () {
  if (this.rating >= 8.0) return 'EXCELLENT';
  if (this.rating >= 7.0) return 'GOOD';
  if (this.rating >= 6.0) return 'AVERAGE';
  if (this.rating >= 5.0) return 'POOR';
  return 'VERY_POOR';
};

PlayerStat.prototype.updateStats = function (newStats) {
  Object.assign(this, newStats);
  this.lastUpdated = new Date();
  return this.save();
};

/**
 * Metodi di classe
 */
PlayerStat.findByGameweek = function (gameweekId) {
  return this.findAll({
    where: { gameweekId },
    include: ['player'],
    order: [['rating', 'DESC']],
  });
};

PlayerStat.findByPlayer = function (playerId, limit = 10) {
  return this.findAll({
    where: { playerId },
    order: [['gameweekId', 'DESC']],
    limit,
  });
};

PlayerStat.findTopScorers = function (gameweekId, limit = 10) {
  return this.findAll({
    where: { gameweekId, goals: { [sequelize.Op.gt]: 0 } },
    include: ['player'],
    order: [
      ['goals', 'DESC'],
      ['assists', 'DESC'],
    ],
    limit,
  });
};

PlayerStat.findTopAssists = function (gameweekId, limit = 10) {
  return this.findAll({
    where: { gameweekId, assists: { [sequelize.Op.gt]: 0 } },
    include: ['player'],
    order: [
      ['assists', 'DESC'],
      ['goals', 'DESC'],
    ],
    limit,
  });
};

PlayerStat.findTopRated = function (gameweekId, limit = 10) {
  return this.findAll({
    where: { gameweekId, rating: { [sequelize.Op.gte]: 7.0 } },
    include: ['player'],
    order: [['rating', 'DESC']],
    limit,
  });
};

PlayerStat.findCleanSheets = function (gameweekId) {
  return this.findAll({
    where: {
      gameweekId,
      cleanSheet: true,
      minutes: { [sequelize.Op.gte]: 60 },
    },
    include: ['player'],
  });
};

PlayerStat.aggregateByPlayer = function (playerId, season) {
  return this.findAll({
    attributes: [
      'playerId',
      [sequelize.fn('SUM', sequelize.col('goals')), 'totalGoals'],
      [sequelize.fn('SUM', sequelize.col('assists')), 'totalAssists'],
      [sequelize.fn('SUM', sequelize.col('minutes')), 'totalMinutes'],
      [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'appearances'],
    ],
    where: { playerId },
    include: [
      {
        model: sequelize.models.Gameweek,
        where: { season },
        attributes: [],
      },
    ],
    group: ['playerId'],
    raw: true,
  });
};

module.exports = PlayerStat;
