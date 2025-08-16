const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello LeagueMember per la gestione dei membri delle leghe
 */
const LeagueMember = sequelize.define(
  'LeagueMember',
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
    role: {
      type: DataTypes.ENUM('OWNER', 'ADMIN', 'PLAYER'),
      defaultValue: 'PLAYER',
      allowNull: false,
    },
    joinedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    permissions: {
      type: DataTypes.JSONB,
      defaultValue: {
        canInvite: false,
        canKick: false,
        canEditSettings: false,
        canManageAuctions: false,
        canViewAllTeams: true,
        canEditScores: false,
      },
    },
    preferences: {
      type: DataTypes.JSONB,
      defaultValue: {
        notifications: {
          leagueUpdates: true,
          auctionAlerts: true,
          matchResults: true,
          weeklyReport: true,
        },
        privacy: {
          showEmail: false,
          showPhone: false,
        },
      },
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
      },
    },
  },
  {
    tableName: 'league_members',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['leagueId', 'userId'],
      },
      {
        fields: ['role'],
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
LeagueMember.prototype.isOwner = function () {
  return this.role === 'OWNER';
};

LeagueMember.prototype.isAdmin = function () {
  return this.role === 'ADMIN' || this.role === 'OWNER';
};

LeagueMember.prototype.hasPermission = function (permission) {
  if (this.isOwner()) return true;
  if (this.isAdmin() && permission !== 'canKick') return true;
  return this.permissions[permission] || false;
};

LeagueMember.prototype.updateStats = function (newStats) {
  this.stats = { ...this.stats, ...newStats };
  return this.save();
};

/**
 * Metodi di classe
 */
LeagueMember.findByLeagueAndUser = function (leagueId, userId) {
  return this.findOne({
    where: { leagueId, userId, isActive: true },
  });
};

LeagueMember.findAdmins = function (leagueId) {
  return this.findAll({
    where: {
      leagueId,
      role: { [sequelize.Op.in]: ['OWNER', 'ADMIN'] },
      isActive: true,
    },
    include: ['user'],
  });
};

LeagueMember.findActivePlayers = function (leagueId) {
  return this.findAll({
    where: { leagueId, isActive: true },
    include: ['user'],
    order: [['joinedAt', 'ASC']],
  });
};

LeagueMember.countByLeague = function (leagueId) {
  return this.count({
    where: { leagueId, isActive: true },
  });
};

module.exports = LeagueMember;
