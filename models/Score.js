const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Score per la gestione dei punteggi delle squadre
 */
const Score = sequelize.define(
  'Score',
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
    teamId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'teams',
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
    total: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: -100,
        max: 200,
      },
    },
    // Breakdown dettagliato del punteggio
    breakdownJson: {
      type: DataTypes.JSONB,
      defaultValue: {
        starters: 0,
        substitutes: 0,
        captain: 0,
        viceCaptain: 0,
        formation: '',
        players: [],
      },
    },
    // Statistiche della giornata
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        goals: 0,
        assists: 0,
        cleanSheets: 0,
        yellowCards: 0,
        redCards: 0,
        penaltiesScored: 0,
        penaltiesMissed: 0,
        penaltiesSaved: 0,
        saves: 0,
        goalsConceded: 0,
        averageRating: 0,
        bestPlayer: null,
        worstPlayer: null,
      },
    },
    // Posizione in classifica
    position: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    // Differenza con la posizione precedente
    positionChange: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0,
    },
    // Metadati
    isCalculated: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    calculatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    calculationVersion: {
      type: DataTypes.STRING(20),
      defaultValue: '1.0',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'scores',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['leagueId', 'teamId', 'gameweekId'],
      },
      {
        fields: ['gameweekId'],
      },
      {
        fields: ['teamId'],
      },
      {
        fields: ['total'],
      },
      {
        fields: ['position'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Score.prototype.getBreakdown = function () {
  return this.breakdownJson || {};
};

Score.prototype.getStats = function () {
  return this.stats || {};
};

Score.prototype.updateBreakdown = function (newBreakdown) {
  this.breakdownJson = { ...this.getBreakdown(), ...newBreakdown };
  return this.save();
};

Score.prototype.updateStats = function (newStats) {
  this.stats = { ...this.getStats(), ...newStats };
  return this.save();
};

Score.prototype.markAsCalculated = function (version = '1.0') {
  this.isCalculated = true;
  this.calculatedAt = new Date();
  this.calculationVersion = version;
  return this.save();
};

Score.prototype.getFormation = function () {
  const breakdown = this.getBreakdown();
  return breakdown.formation || 'N/A';
};

Score.prototype.getBestPlayer = function () {
  const stats = this.getStats();
  return stats.bestPlayer;
};

Score.prototype.getWorstPlayer = function () {
  const stats = this.getStats();
  return stats.worstPlayer;
};

Score.prototype.getPlayerScores = function () {
  const breakdown = this.getBreakdown();
  return breakdown.players || [];
};

/**
 * Metodi di classe
 */
Score.findByGameweek = function (gameweekId, leagueId = null) {
  const where = { gameweekId };
  if (leagueId) where.leagueId = leagueId;

  return this.findAll({
    where,
    include: ['team', 'league'],
    order: [
      ['total', 'DESC'],
      ['position', 'ASC'],
    ],
  });
};

Score.findByTeam = function (teamId, limit = 20) {
  return this.findAll({
    where: { teamId },
    include: ['gameweek'],
    order: [['gameweekId', 'DESC']],
    limit,
  });
};

Score.findByLeague = function (leagueId, limit = null) {
  const options = {
    where: { leagueId },
    include: ['team', 'gameweek'],
    order: [
      ['gameweekId', 'DESC'],
      ['total', 'DESC'],
    ],
  };

  if (limit) options.limit = limit;

  return this.findAll(options);
};

Score.getLeagueTable = function (leagueId, gameweekId = null) {
  const where = { leagueId };
  if (gameweekId) where.gameweekId = gameweekId;

  return this.findAll({
    where,
    include: ['team'],
    order: [
      ['total', 'DESC'],
      ['position', 'ASC'],
    ],
  });
};

Score.getTeamHistory = function (teamId, season = null) {
  const include = ['gameweek'];
  const where = { teamId };

  if (season) {
    include[0] = {
      model: sequelize.models.Gameweek,
      where: { season },
    };
  }

  return this.findAll({
    where,
    include,
    order: [['gameweekId', 'ASC']],
  });
};

Score.getTopScores = function (leagueId, gameweekId = null, limit = 10) {
  const where = { leagueId };
  if (gameweekId) where.gameweekId = gameweekId;

  return this.findAll({
    where,
    include: ['team'],
    order: [['total', 'DESC']],
    limit,
  });
};

Score.getAverageScore = function (leagueId, gameweekId = null) {
  const where = { leagueId };
  if (gameweekId) where.gameweekId = gameweekId;

  return this.findOne({
    attributes: [
      [sequelize.fn('AVG', sequelize.col('total')), 'averageScore'],
      [sequelize.fn('MAX', sequelize.col('total')), 'highestScore'],
      [sequelize.fn('MIN', sequelize.col('total')), 'lowestScore'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'totalScores'],
    ],
    where,
    raw: true,
  });
};

Score.createScore = function (leagueId, teamId, gameweekId, total = 0) {
  return this.create({
    leagueId,
    teamId,
    gameweekId,
    total,
    breakdownJson: {},
    stats: {},
  });
};

module.exports = Score;
