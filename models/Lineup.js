const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Lineup per la gestione delle formazioni
 */
const Lineup = sequelize.define(
  'Lineup',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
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
    formationClassic: {
      type: DataTypes.STRING(20),
      allowNull: true,
      validate: {
        is: /^\d+-\d+-\d+$/,
      },
    },
    formationMantra: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    slotsJson: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    isConfirmed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    confirmedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'lineups',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['teamId', 'gameweekId'],
      },
      {
        fields: ['gameweekId'],
      },
      {
        fields: ['isConfirmed'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Lineup.prototype.confirm = function () {
  this.isConfirmed = true;
  this.confirmedAt = new Date();
  return this.save();
};

Lineup.prototype.unconfirm = function () {
  this.isConfirmed = false;
  this.confirmedAt = null;
  return this.save();
};

Lineup.prototype.getSlots = function () {
  return this.slotsJson || [];
};

Lineup.prototype.updateSlots = function (newSlots) {
  this.slotsJson = newSlots;
  return this.save();
};

/**
 * Metodi di classe
 */
Lineup.findByTeamAndGameweek = function (teamId, gameweekId) {
  return this.findOne({
    where: { teamId, gameweekId },
    include: ['team', 'gameweek'],
  });
};

Lineup.findByGameweek = function (gameweekId) {
  return this.findAll({
    where: { gameweekId },
    include: ['team'],
  });
};

module.exports = Lineup;
