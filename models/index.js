const { sequelize } = require('../lib/database');

// Importa tutti i modelli
const User = require('./User');
const League = require('./League');
const LeagueMember = require('./LeagueMember');
const Team = require('./Team');
const Player = require('./Player');
const PlayerStat = require('./PlayerStat');
const Gameweek = require('./Gameweek');
const RosterSlot = require('./RosterSlot');
const Lineup = require('./Lineup');
const Auction = require('./Auction');
const AuctionBid = require('./AuctionBid');
const Transfer = require('./Transfer');
const Score = require('./Score');
const Notification = require('./Notification');
const Article = require('./Article');
const Vote = require('./Vote');
const Match = require('./Match');

/**
 * Definisce tutte le relazioni tra i modelli
 */
function defineAssociations() {
  // User associations
  User.hasMany(League, { as: 'ownedLeagues', foreignKey: 'ownerId' });
  User.hasMany(LeagueMember, { as: 'leagueMemberships', foreignKey: 'userId' });
  User.hasMany(Team, { as: 'teams', foreignKey: 'userId' });
  User.hasMany(Article, { as: 'articles', foreignKey: 'authorId' });
  User.hasMany(Notification, { as: 'notifications', foreignKey: 'userId' });

  // League associations
  League.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });
  League.hasMany(LeagueMember, { as: 'members', foreignKey: 'leagueId' });
  League.hasMany(Team, { as: 'teams', foreignKey: 'leagueId' });
  League.hasMany(Auction, { as: 'auctions', foreignKey: 'leagueId' });
  League.hasMany(Transfer, { as: 'transfers', foreignKey: 'leagueId' });
  League.hasMany(Score, { as: 'scores', foreignKey: 'leagueId' });
  League.hasMany(Notification, { as: 'notifications', foreignKey: 'leagueId' });

  // LeagueMember associations
  LeagueMember.belongsTo(User, { as: 'user', foreignKey: 'userId' });
  LeagueMember.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });

  // Team associations
  Team.belongsTo(User, { as: 'owner', foreignKey: 'userId' });
  Team.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });
  Team.hasMany(RosterSlot, { as: 'rosterSlots', foreignKey: 'teamId' });
  Team.hasMany(Lineup, { as: 'lineups', foreignKey: 'teamId' });
  Team.hasMany(Score, { as: 'scores', foreignKey: 'teamId' });
  Team.hasMany(AuctionBid, { as: 'bids', foreignKey: 'teamId' });

  // Player associations
  Player.hasMany(PlayerStat, { as: 'stats', foreignKey: 'playerId' });
  Player.hasMany(RosterSlot, { as: 'rosterSlots', foreignKey: 'playerId' });
  Player.hasMany(Vote, { as: 'votes', foreignKey: 'playerId' });
  Player.hasMany(AuctionBid, { as: 'auctionBids', foreignKey: 'playerId' });

  // PlayerStat associations
  PlayerStat.belongsTo(Player, { as: 'player', foreignKey: 'playerId' });
  PlayerStat.belongsTo(Gameweek, { as: 'gameweek', foreignKey: 'gameweekId' });

  // Gameweek associations
  Gameweek.hasMany(PlayerStat, { as: 'playerStats', foreignKey: 'gameweekId' });
  Gameweek.hasMany(Lineup, { as: 'lineups', foreignKey: 'gameweekId' });
  Gameweek.hasMany(Score, { as: 'scores', foreignKey: 'gameweekId' });
  Gameweek.hasMany(Match, { as: 'matches', foreignKey: 'gameweekId' });

  // RosterSlot associations
  RosterSlot.belongsTo(Team, { as: 'team', foreignKey: 'teamId' });
  RosterSlot.belongsTo(Player, { as: 'player', foreignKey: 'playerId' });

  // Lineup associations
  Lineup.belongsTo(Team, { as: 'team', foreignKey: 'teamId' });
  Lineup.belongsTo(Gameweek, { as: 'gameweek', foreignKey: 'gameweekId' });

  // Auction associations
  Auction.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });
  Auction.hasMany(AuctionBid, { as: 'bids', foreignKey: 'auctionId' });

  // AuctionBid associations
  AuctionBid.belongsTo(Auction, { as: 'auction', foreignKey: 'auctionId' });
  AuctionBid.belongsTo(Player, { as: 'player', foreignKey: 'playerId' });
  AuctionBid.belongsTo(Team, { as: 'team', foreignKey: 'teamId' });

  // Transfer associations
  Transfer.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });
  Transfer.belongsTo(Team, { as: 'team', foreignKey: 'teamId' });

  // Score associations
  Score.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });
  Score.belongsTo(Team, { as: 'team', foreignKey: 'teamId' });
  Score.belongsTo(Gameweek, { as: 'gameweek', foreignKey: 'gameweekId' });

  // Notification associations
  Notification.belongsTo(User, { as: 'user', foreignKey: 'userId' });
  Notification.belongsTo(League, { as: 'league', foreignKey: 'leagueId' });

  // Article associations
  Article.belongsTo(User, { as: 'author', foreignKey: 'authorId' });

  // Vote associations
  Vote.belongsTo(Player, { as: 'player', foreignKey: 'playerId' });
  Vote.belongsTo(Gameweek, { as: 'gameweek', foreignKey: 'gameweekId' });

  // Match associations
  Match.belongsTo(Gameweek, { as: 'gameweek', foreignKey: 'gameweekId' });

  console.log('✅ Relazioni tra modelli definite con successo');
}

/**
 * Sincronizza tutti i modelli con il database
 * @param {boolean} force - Se true, ricrea tutte le tabelle
 */
async function syncAllModels(force = false) {
  try {
    await sequelize.sync({ force });
    console.log(
      `✅ Tutti i modelli sincronizzati${force ? ' (tabelle ricreate)' : ''}`
    );
    return true;
  } catch (error) {
    console.error('❌ Errore nella sincronizzazione dei modelli:', error);
    return false;
  }
}

/**
 * Chiude tutte le connessioni
 */
async function closeAllConnections() {
  try {
    await sequelize.close();
    console.log('✅ Tutte le connessioni chiuse');
  } catch (error) {
    console.error('❌ Errore nella chiusura delle connessioni:', error);
  }
}

module.exports = {
  sequelize,
  User,
  League,
  LeagueMember,
  Team,
  Player,
  PlayerStat,
  Gameweek,
  RosterSlot,
  Lineup,
  Auction,
  AuctionBid,
  Transfer,
  Score,
  Notification,
  Article,
  Vote,
  Match,
  defineAssociations,
  syncAllModels,
  closeAllConnections,
};
