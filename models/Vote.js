const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Vote per la gestione dei voti dei giocatori
 */
const Vote = sequelize.define(
  'Vote',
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
    rating: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: false,
      validate: {
        min: 1.0,
        max: 10.0,
      },
    },
    assists: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    goals: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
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
    motm: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'votes',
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
        fields: ['rating'],
      },
    ],
  }
);

module.exports = Vote;
