const { DataTypes } = require('sequelize');
const { sequelize } = require('../lib/database');

/**
 * Modello AuctionBid per la gestione delle offerte nelle aste
 */
const AuctionBid = sequelize.define(
  'AuctionBid',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    auctionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'auctions',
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
    teamId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'teams',
        key: 'id',
      },
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
      },
    },
    at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'OUTBID', 'WON', 'CANCELLED'),
      defaultValue: 'ACTIVE',
    },
    isRetracted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    retractedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    // Metadati dell'offerta
    metadata: {
      type: DataTypes.JSONB,
      defaultValue: {
        ipAddress: null,
        userAgent: null,
        sessionId: null,
        bidType: 'MANUAL', // MANUAL, AUTO, BOT
        autoBidSettings: null,
      },
    },
  },
  {
    tableName: 'auction_bids',
    timestamps: true,
    indexes: [
      {
        fields: ['auctionId'],
      },
      {
        fields: ['teamId'],
      },
      {
        fields: ['playerId'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['at'],
      },
    ],
  }
);

/**
 * Metodi di istanza
 */
AuctionBid.prototype.isActive = function () {
  return this.status === 'ACTIVE' && !this.isRetracted;
};

AuctionBid.prototype.isWinning = function () {
  return this.status === 'WON';
};

AuctionBid.prototype.isOutbid = function () {
  return this.status === 'OUTBID';
};

AuctionBid.prototype.retract = function () {
  if (this.status === 'WON') {
    throw new Error("Non puoi ritirare un'offerta vincente");
  }

  this.isRetracted = true;
  this.retractedAt = new Date();
  this.status = 'CANCELLED';
  return this.save();
};

AuctionBid.prototype.markAsOutbid = function () {
  this.status = 'OUTBID';
  return this.save();
};

AuctionBid.prototype.markAsWon = function () {
  this.status = 'WON';
  return this.save();
};

/**
 * Metodi di classe
 */
AuctionBid.findByAuction = function (auctionId) {
  return this.findAll({
    where: { auctionId, isRetracted: false },
    include: ['team'],
    order: [
      ['amount', 'DESC'],
      ['at', 'ASC'],
    ],
  });
};

AuctionBid.findByTeam = function (teamId, limit = 50) {
  return this.findAll({
    where: { teamId, isRetracted: false },
    include: ['auction', 'player'],
    order: [['at', 'DESC']],
    limit,
  });
};

AuctionBid.findWinning = function (auctionId) {
  return this.findOne({
    where: { auctionId, status: 'WON' },
    include: ['team', 'player'],
  });
};

AuctionBid.findHighest = function (auctionId) {
  return this.findOne({
    where: { auctionId, isRetracted: false },
    order: [['amount', 'DESC']],
  });
};

AuctionBid.getBidHistory = function (auctionId) {
  return this.findAll({
    where: { auctionId, isRetracted: false },
    include: ['team'],
    order: [['at', 'ASC']],
  });
};

AuctionBid.countByTeam = function (teamId, auctionId) {
  return this.count({
    where: { teamId, auctionId, isRetracted: false },
  });
};

AuctionBid.getTeamBidStats = function (teamId) {
  return this.findAll({
    attributes: [
      'teamId',
      [sequelize.fn('COUNT', sequelize.col('id')), 'totalBids'],
      [
        sequelize.fn(
          'COUNT',
          sequelize.literal("CASE WHEN status = 'WON' THEN 1 END")
        ),
        'wonBids',
      ],
      [
        sequelize.fn(
          'SUM',
          sequelize.literal("CASE WHEN status = 'WON' THEN amount ELSE 0 END")
        ),
        'totalSpent',
      ],
      [sequelize.fn('AVG', sequelize.col('amount')), 'averageBid'],
    ],
    where: { teamId, isRetracted: false },
    group: ['teamId'],
    raw: true,
  });
};

AuctionBid.createBid = function (
  auctionId,
  playerId,
  teamId,
  amount,
  metadata = {}
) {
  return this.create({
    auctionId,
    playerId,
    teamId,
    amount,
    metadata: { ...this.rawAttributes.metadata.defaultValue, ...metadata },
  });
};

module.exports = AuctionBid;
