const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Gameweek per la gestione delle giornate di campionato
 */
const Gameweek = sequelize.define(
  'Gameweek',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    season: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: new Date().getFullYear(),
    },
    index: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 50,
      },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'Giornata',
    },
    startAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    deadlineAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('UPCOMING', 'LIVE', 'CLOSED', 'PROCESSING'),
      defaultValue: 'UPCOMING',
      allowNull: false,
    },
    isDoubleGameweek: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isBlankGameweek: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    matchesCount: {
      type: DataTypes.INTEGER,
      defaultValue: 10,
      validate: {
        min: 0,
        max: 20,
      },
    },
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        totalGoals: 0,
        totalAssists: 0,
        totalYellowCards: 0,
        totalRedCards: 0,
        totalCleanSheets: 0,
        averageRating: 0,
        highestScore: 0,
        lowestScore: 0,
        averageScore: 0,
      },
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSONB,
      defaultValue: {},
    },
  },
  {
    tableName: 'gameweeks',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['season', 'index'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['startAt'],
      },
      {
        fields: ['deadlineAt'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Gameweek.prototype.isActive = function () {
  const now = new Date();
  return now >= this.startAt && now <= this.endAt;
};

Gameweek.prototype.isDeadlinePassed = function () {
  const now = new Date();
  return now > this.deadlineAt;
};

Gameweek.prototype.getStatus = function () {
  const now = new Date();

  if (now < this.startAt) return 'UPCOMING';
  if (now >= this.startAt && now <= this.endAt) return 'LIVE';
  if (now > this.endAt) return 'CLOSED';

  return 'UNKNOWN';
};

Gameweek.prototype.updateStatus = function () {
  this.status = this.getStatus();
  return this.save();
};

Gameweek.prototype.getDuration = function () {
  return this.endAt - this.startAt;
};

Gameweek.prototype.getDaysUntilStart = function () {
  const now = new Date();
  const diffTime = this.startAt - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

Gameweek.prototype.getDaysUntilDeadline = function () {
  const now = new Date();
  const diffTime = this.deadlineAt - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Metodi di classe
 */
Gameweek.findCurrent = function () {
  const now = new Date();
  return this.findOne({
    where: {
      startAt: { [sequelize.Op.lte]: now },
      endAt: { [sequelize.Op.gte]: now },
    },
  });
};

Gameweek.findNext = function () {
  const now = new Date();
  return this.findOne({
    where: {
      startAt: { [sequelize.Op.gt]: now },
    },
    order: [['startAt', 'ASC']],
  });
};

Gameweek.findBySeason = function (season) {
  return this.findAll({
    where: { season },
    order: [['index', 'ASC']],
  });
};

Gameweek.findUpcoming = function (limit = 5) {
  const now = new Date();
  return this.findAll({
    where: {
      startAt: { [sequelize.Op.gt]: now },
    },
    order: [['startAt', 'ASC']],
    limit,
  });
};

Gameweek.findRecent = function (limit = 5) {
  const now = new Date();
  return this.findAll({
    where: {
      endAt: { [sequelize.Op.lt]: now },
    },
    order: [['endAt', 'DESC']],
    limit,
  });
};

Gameweek.createSeason = function (
  season,
  startDate,
  endDate,
  gameweeksCount = 38
) {
  const gameweeks = [];
  const gameweekDuration = (endDate - startDate) / gameweeksCount;

  for (let i = 1; i <= gameweeksCount; i++) {
    const gameweekStart = new Date(
      startDate.getTime() + (i - 1) * gameweekDuration
    );
    const gameweekEnd = new Date(gameweekStart.getTime() + gameweekDuration);
    const deadline = new Date(gameweekStart.getTime() - 24 * 60 * 60 * 1000); // 1 giorno prima

    gameweeks.push({
      season,
      index: i,
      name: `Giornata ${i}`,
      startAt: gameweekStart,
      endAt: gameweekEnd,
      deadlineAt: deadline,
      status: 'UPCOMING',
    });
  }

  return this.bulkCreate(gameweeks);
};

module.exports = Gameweek;
