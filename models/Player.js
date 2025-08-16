const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Player per la gestione dei giocatori
 */
const Player = sequelize.define(
  'Player',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    externalId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [2, 100],
      },
    },
    surname: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [2, 100],
      },
    },
    fullName: {
      type: DataTypes.VIRTUAL,
      get() {
        return `${this.name} ${this.surname}`;
      },
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    nationality: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    height: {
      type: DataTypes.INTEGER, // in cm
      allowNull: true,
      validate: {
        min: 150,
        max: 220,
      },
    },
    weight: {
      type: DataTypes.INTEGER, // in kg
      allowNull: true,
      validate: {
        min: 50,
        max: 120,
      },
    },
    // Ruoli per modalità Classic
    rolesClassic: {
      type: DataTypes.ENUM('GK', 'DEF', 'MID', 'FWD'),
      allowNull: false,
    },
    // Ruoli per modalità Mantra
    rolesMantra: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
      validate: {
        isValidRoles(value) {
          const validRoles = [
            'DC',
            'DD',
            'DS',
            'TD',
            'TS',
            'M',
            'C',
            'T',
            'W',
            'A',
            'PC',
          ];
          if (value && value.length > 0) {
            const invalidRoles = value.filter(
              role => !validRoles.includes(role)
            );
            if (invalidRoles.length > 0) {
              throw new Error(
                `Ruoli Mantra non validi: ${invalidRoles.join(', ')}`
              );
            }
          }
        },
      },
    },
    // Squadra di appartenenza
    teamName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    teamCode: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    // Prezzi e valori
    priceBase: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
      validate: {
        min: 1,
        max: 100,
      },
    },
    priceCurrent: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
      validate: {
        min: 1,
        max: 100,
      },
    },
    // Statistiche e performance
    overallRating: {
      type: DataTypes.INTEGER,
      defaultValue: 70,
      validate: {
        min: 50,
        max: 100,
      },
    },
    potentialRating: {
      type: DataTypes.INTEGER,
      defaultValue: 70,
      validate: {
        min: 50,
        max: 100,
      },
    },
    // Statistiche della stagione corrente
    seasonStats: {
      type: DataTypes.JSONB,
      defaultValue: {
        appearances: 0,
        goals: 0,
        assists: 0,
        yellowCards: 0,
        redCards: 0,
        cleanSheets: 0,
        goalsConceded: 0,
        saves: 0,
        penaltiesScored: 0,
        penaltiesMissed: 0,
        penaltiesSaved: 0,
        minutes: 0,
        averageRating: 0,
      },
    },
    // Informazioni aggiuntive
    photoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    isInjured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    injuryDetails: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
  },
  {
    tableName: 'players',
    timestamps: true,
    indexes: [
      {
        fields: ['externalId'],
      },
      {
        fields: ['teamName'],
      },
      {
        fields: ['rolesClassic'],
      },
      {
        fields: ['isActive'],
      },
      {
        fields: ['priceCurrent'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Player.prototype.getDisplayName = function () {
  return `${this.name} ${this.surname}`;
};

Player.prototype.getRoles = function (mode = 'CLASSIC') {
  if (mode === 'MANTRA') {
    return this.rolesMantra || [];
  }
  return [this.rolesClassic];
};

Player.prototype.canPlayRole = function (role, mode = 'CLASSIC') {
  if (mode === 'MANTRA') {
    return this.rolesMantra.includes(role);
  }
  return this.rolesClassic === role;
};

Player.prototype.updateSeasonStats = function (newStats) {
  this.seasonStats = { ...this.seasonStats, ...newStats };
  return this.save();
};

Player.prototype.getForm = function () {
  // Calcola la forma basata sulle ultime partite
  const stats = this.seasonStats;
  if (!stats || stats.appearances === 0) return 'N/A';

  const avgRating = stats.averageRating || 0;
  if (avgRating >= 7.5) return '🔥';
  if (avgRating >= 7.0) return '⚡';
  if (avgRating >= 6.5) return '✅';
  if (avgRating >= 6.0) return '➖';
  return '❌';
};

/**
 * Metodi di classe
 */
Player.findByTeam = function (teamName) {
  return this.findAll({
    where: { teamName, isActive: true },
    order: [['overallRating', 'DESC']],
  });
};

Player.findByRole = function (role, mode = 'CLASSIC') {
  if (mode === 'MANTRA') {
    return this.findAll({
      where: {
        rolesMantra: { [sequelize.Op.contains]: [role] },
        isActive: true,
      },
      order: [['overallRating', 'DESC']],
    });
  }

  return this.findAll({
    where: { rolesClassic: role, isActive: true },
    order: [['overallRating', 'DESC']],
  });
};

Player.search = function (query, limit = 20) {
  return this.findAll({
    where: {
      [sequelize.Op.or]: [
        { name: { [sequelize.Op.iLike]: `%${query}%` } },
        { surname: { [sequelize.Op.iLike]: `%${query}%` } },
        { teamName: { [sequelize.Op.iLike]: `%${query}%` } },
      ],
      isActive: true,
    },
    order: [['overallRating', 'DESC']],
    limit,
  });
};

module.exports = Player;
