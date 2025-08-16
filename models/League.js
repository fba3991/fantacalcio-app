const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello League per la gestione delle leghe
 */
const League = sequelize.define(
  'League',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [3, 100],
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    inviteCode: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      validate: {
        len: [6, 20],
      },
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    timezone: {
      type: DataTypes.STRING(50),
      defaultValue: 'Europe/Rome',
      validate: {
        isIn: [['Europe/Rome', 'Europe/London', 'Europe/Paris', 'UTC']],
      },
    },
    mode: {
      type: DataTypes.ENUM('CLASSIC', 'MANTRA'),
      defaultValue: 'CLASSIC',
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('DRAFT', 'ACTIVE', 'FINISHED'),
      defaultValue: 'DRAFT',
      allowNull: false,
    },
    season: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: new Date().getFullYear(),
    },
    maxTeams: {
      type: DataTypes.INTEGER,
      defaultValue: 20,
      validate: {
        min: 2,
        max: 50,
      },
    },
    budget: {
      type: DataTypes.INTEGER,
      defaultValue: 500,
      validate: {
        min: 100,
        max: 1000,
      },
    },
    settingsJson: {
      type: DataTypes.JSONB,
      defaultValue: {
        // Regole Classic
        classic: {
          formation: {
            minDefenders: 3,
            minMidfielders: 3,
            minForwards: 1,
            maxGoalkeepers: 1,
          },
          scoring: {
            goal: 3,
            assist: 1,
            yellowCard: -0.5,
            redCard: -1,
            penaltyScored: 3,
            penaltyMissed: -3,
            penaltySaved: 3,
            cleanSheet: 1,
            goalConceded: -0.5,
          },
        },
        // Regole Mantra
        mantra: {
          roles: ['DC', 'DD', 'DS', 'TD', 'TS', 'M', 'C', 'T', 'W', 'A', 'PC'],
          formation: {
            minDefenders: 3,
            minMidfielders: 3,
            minForwards: 1,
          },
          scoring: {
            goal: 3,
            assist: 1,
            yellowCard: -0.5,
            redCard: -1,
            penaltyScored: 3,
            penaltyMissed: -3,
            penaltySaved: 3,
            cleanSheet: 1,
            goalConceded: -0.5,
          },
        },
        // Regole generali
        general: {
          lineupDeadline: 'KICKOFF', // KICKOFF, GAMEWEEK_START
          auction: {
            minBidIncrement: 1,
            autoExtend: true,
            extendTime: 30, // secondi
            maxBidsPerPlayer: 3,
          },
          transfers: {
            maxPerWeek: 2,
            maxPerSeason: 50,
          },
        },
      },
    },
    coverUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
  },
  {
    tableName: 'leagues',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['inviteCode'],
      },
      {
        fields: ['mode'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['season'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
League.prototype.isOwner = function (userId) {
  return this.ownerId === userId;
};

League.prototype.canJoin = function () {
  return this.status === 'DRAFT' && this.memberCount < this.maxTeams;
};

League.prototype.getSettings = function () {
  return this.settingsJson || {};
};

League.prototype.updateSettings = function (newSettings) {
  this.settingsJson = { ...this.getSettings(), ...newSettings };
  return this.save();
};

/**
 * Metodi di classe
 */
League.generateInviteCode = function () {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

League.findByInviteCode = function (inviteCode) {
  return this.findOne({ where: { inviteCode: inviteCode.toUpperCase() } });
};

League.findPublic = function () {
  return this.findAll({
    where: { isPublic: true, status: 'ACTIVE' },
    order: [['createdAt', 'DESC']],
    limit: 20,
  });
};

module.exports = League;
