const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello RosterSlot per la gestione della rosa delle squadre
 */
const RosterSlot = sequelize.define(
  'RosterSlot',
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
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    acquiredAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    releasedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    acquisitionCost: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    releaseValue: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    // Metadati
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'roster_slots',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['teamId', 'playerId'],
      },
      {
        fields: ['teamId'],
      },
      {
        fields: ['playerId'],
      },
      {
        fields: ['active'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
RosterSlot.prototype.isActive = function () {
  return this.active && !this.releasedAt;
};

RosterSlot.prototype.release = function (releaseValue = null) {
  this.active = false;
  this.releasedAt = new Date();
  if (releaseValue !== null) {
    this.releaseValue = releaseValue;
  }
  return this.save();
};

RosterSlot.prototype.reactivate = function () {
  this.active = true;
  this.releasedAt = null;
  return this.save();
};

/**
 * Metodi di classe
 */
RosterSlot.findByTeam = function (teamId, activeOnly = true) {
  const where = { teamId };
  if (activeOnly) where.active = true;

  return this.findAll({
    where,
    include: ['player'],
    order: [['acquiredAt', 'ASC']],
  });
};

RosterSlot.findByPlayer = function (playerId) {
  return this.findAll({
    where: { playerId },
    include: ['team'],
  });
};

RosterSlot.findActiveByTeam = function (teamId) {
  return this.findAll({
    where: { teamId, active: true },
    include: ['player'],
    order: [['acquiredAt', 'ASC']],
  });
};

RosterSlot.countByTeam = function (teamId, activeOnly = true) {
  const where = { teamId };
  if (activeOnly) where.active = true;

  return this.count({ where });
};

module.exports = RosterSlot;
