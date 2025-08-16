const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Transfer per la gestione dei trasferimenti
 */
const Transfer = sequelize.define(
  'Transfer',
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
    type: {
      type: DataTypes.ENUM('BID', 'WAIVER', 'TRADE', 'FREE_AGENT'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'),
      defaultValue: 'PENDING',
    },
    payloadJson: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    processedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'transfers',
    timestamps: true,
    indexes: [
      {
        fields: ['leagueId'],
      },
      {
        fields: ['teamId'],
      },
      {
        fields: ['type'],
      },
      {
        fields: ['status'],
      },
    ],
  }
);

module.exports = Transfer;
