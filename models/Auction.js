const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello Auction per la gestione delle aste
 */
const Auction = sequelize.define(
  'Auction',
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
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'players',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('IDLE', 'LIVE', 'ENDED', 'CANCELLED'),
      defaultValue: 'IDLE',
      allowNull: false,
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    endsAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    duration: {
      type: DataTypes.INTEGER, // durata in secondi
      defaultValue: 300, // 5 minuti
      validate: {
        min: 60,
        max: 3600,
      },
    },
    minBid: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
      },
    },
    currentBid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    currentBidderId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'teams',
        key: 'id',
      },
    },
    winnerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'teams',
        key: 'id',
      },
    },
    winningBid: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    // Configurazione dell'asta
    settings: {
      type: DataTypes.JSONB,
      defaultValue: {
        autoExtend: true,
        extendTime: 30, // secondi
        minBidIncrement: 1,
        maxBidsPerPlayer: 3,
        allowRetract: false,
        reservePrice: null,
      },
    },
    // Statistiche dell'asta
    stats: {
      type: DataTypes.JSONB,
      defaultValue: {
        totalBids: 0,
        uniqueBidders: 0,
        highestBid: 0,
        averageBid: 0,
        extensions: 0,
      },
    },
    // Metadati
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
    tableName: 'auctions',
    timestamps: true,
    indexes: [
      {
        fields: ['leagueId'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['playerId'],
      },
      {
        fields: ['endsAt'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
Auction.prototype.isLive = function () {
  return this.status === 'LIVE';
};

Auction.prototype.isEnded = function () {
  return this.status === 'ENDED';
};

Auction.prototype.isIdle = function () {
  return this.status === 'IDLE';
};

Auction.prototype.getTimeRemaining = function () {
  if (!this.endsAt || this.status !== 'LIVE') return 0;
  const now = new Date();
  const remaining = this.endsAt - now;
  return Math.max(0, Math.ceil(remaining / 1000));
};

Auction.prototype.shouldExtend = function () {
  if (!this.settings.autoExtend) return false;
  if (this.stats.extensions >= 3) return false; // Massimo 3 estensioni

  const timeRemaining = this.getTimeRemaining();
  return timeRemaining <= 10; // Estendi se rimangono meno di 10 secondi
};

Auction.prototype.extend = function (seconds = null) {
  const extendTime = seconds || this.settings.extendTime;
  this.endsAt = new Date(this.endsAt.getTime() + extendTime * 1000);
  this.stats.extensions += 1;
  return this.save();
};

Auction.prototype.start = function () {
  this.status = 'LIVE';
  this.startedAt = new Date();
  this.endsAt = new Date(Date.now() + this.duration * 1000);
  return this.save();
};

Auction.prototype.end = function () {
  this.status = 'ENDED';
  if (this.currentBidderId) {
    this.winnerId = this.currentBidderId;
    this.winningBid = this.currentBid;
  }
  return this.save();
};

Auction.prototype.cancel = function () {
  this.status = 'CANCELLED';
  return this.save();
};

Auction.prototype.placeBid = function (teamId, amount) {
  if (this.status !== 'LIVE') {
    throw new Error('Asta non attiva');
  }

  if (amount <= this.currentBid) {
    throw new Error('Offerta troppo bassa');
  }

  if (amount < this.minBid) {
    throw new Error('Offerta sotto il minimo richiesto');
  }

  // Aggiorna l'asta
  this.currentBid = amount;
  this.currentBidderId = teamId;
  this.stats.totalBids += 1;

  // Estendi se necessario
  if (this.shouldExtend()) {
    this.extend();
  }

  return this.save();
};

/**
 * Metodi di classe
 */
Auction.findByLeague = function (leagueId, status = null) {
  const where = { leagueId };
  if (status) where.status = status;

  return this.findAll({
    where,
    include: ['player', 'currentBidder', 'winner'],
    order: [['createdAt', 'DESC']],
  });
};

Auction.findLive = function (leagueId) {
  return this.findAll({
    where: { leagueId, status: 'LIVE' },
    include: ['player', 'currentBidder'],
    order: [['endsAt', 'ASC']],
  });
};

Auction.findUpcoming = function (leagueId) {
  return this.findAll({
    where: { leagueId, status: 'IDLE' },
    include: ['player'],
    order: [['createdAt', 'ASC']],
  });
};

Auction.findEnded = function (leagueId, limit = 20) {
  return this.findAll({
    where: { leagueId, status: 'ENDED' },
    include: ['player', 'winner'],
    order: [['endedAt', 'DESC']],
    limit,
  });
};

Auction.createForPlayer = function (leagueId, playerId, minBid, settings = {}) {
  return this.create({
    leagueId,
    playerId,
    minBid,
    settings: { ...this.rawAttributes.settings.defaultValue, ...settings },
  });
};

Auction.getActiveCount = function (leagueId) {
  return this.count({
    where: { leagueId, status: 'LIVE' },
  });
};

module.exports = Auction;
