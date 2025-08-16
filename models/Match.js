const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Match per la gestione delle partite
 */
const Match = sequelize.define(
  'Match',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    gameweekId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'gameweeks',
        key: 'id',
      },
    },
    homeTeam: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    awayTeam: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    kickoffAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(
        'SCHEDULED',
        'LIVE',
        'FINISHED',
        'POSTPONED',
        'CANCELLED'
      ),
      defaultValue: 'SCHEDULED',
    },
    resultJson: {
      type: DataTypes.JSONB,
      defaultValue: {
        homeGoals: 0,
        awayGoals: 0,
        homePenalties: 0,
        awayPenalties: 0,
        homeYellowCards: 0,
        awayYellowCards: 0,
        homeRedCards: 0,
        awayRedCards: 0,
        homePossession: 50,
        awayPossession: 50,
        homeShots: 0,
        awayShots: 0,
        homeShotsOnTarget: 0,
        awayShotsOnTarget: 0,
        homeCorners: 0,
        awayCorners: 0,
        homeFouls: 0,
        awayFouls: 0,
      },
    },
    highlights: {
      type: DataTypes.JSONB,
      defaultValue: [],
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'matches',
    timestamps: true,
    indexes: [
      {
        fields: ['gameweekId'],
      },
      {
        fields: ['kickoffAt'],
      },
      {
        fields: ['status'],
      },
    ],
  }
);

module.exports = Match;
