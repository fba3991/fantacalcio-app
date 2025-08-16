const { Notification } = require('../models');

/**
 * Sistema di notifiche per Fantacalcio
 * Gestisce la creazione e invio di notifiche agli utenti
 */

class NotificationManager {
  constructor() {
    this.types = {
      // Notifiche leghe
      LEAGUE_INVITE: 'LEAGUE_INVITE',
      LEAGUE_JOIN: 'LEAGUE_JOIN',
      LEAGUE_UPDATE: 'LEAGUE_UPDATE',

      // Notifiche aste
      AUCTION_START: 'AUCTION_START',
      AUCTION_BID: 'AUCTION_BID',
      AUCTION_WON: 'AUCTION_WON',
      AUCTION_OUTBID: 'AUCTION_OUTBID',

      // Notifiche partite
      GAMEWEEK_START: 'GAMEWEEK_START',
      GAMEWEEK_DEADLINE: 'GAMEWEEK_DEADLINE',
      GAMEWEEK_END: 'GAMEWEEK_END',

      // Notifiche punteggi
      SCORE_UPDATE: 'SCORE_UPDATE',
      POSITION_CHANGE: 'POSITION_CHANGE',

      // Notifiche sistema
      SYSTEM_ANNOUNCEMENT: 'SYSTEM_ANNOUNCEMENT',
      MAINTENANCE: 'MAINTENANCE',

      // Notifiche social
      TEAM_COMMENT: 'TEAM_COMMENT',
      LEAGUE_MESSAGE: 'LEAGUE_MESSAGE',
    };
  }

  /**
   * Crea una nuova notifica
   */
  async createNotification(data) {
    try {
      const notification = await Notification.create({
        userId: data.userId,
        leagueId: data.leagueId || null,
        type: data.type,
        title: data.title,
        message: data.message,
        data: data.data || {},
        priority: data.priority || 'NORMAL',
      });

      console.log(`📧 Notifica creata per utente ${data.userId}: ${data.type}`);
      return notification;
    } catch (error) {
      console.error('❌ Errore nella creazione notifica:', error);
      throw error;
    }
  }

  /**
   * Crea notifica di invito a lega
   */
  async notifyLeagueInvite(userId, leagueId, leagueName, inviterName) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.LEAGUE_INVITE,
      title: 'Invito a Lega',
      message: `${inviterName} ti ha invitato a unirti alla lega "${leagueName}"`,
      data: {
        leagueName,
        inviterName,
        action: 'JOIN_LEAGUE',
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di nuovo membro in lega
   */
  async notifyLeagueJoin(userId, leagueId, leagueName, newMemberName) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.LEAGUE_JOIN,
      title: 'Nuovo Membro',
      message: `${newMemberName} si è unito alla lega "${leagueName}"`,
      data: {
        leagueName,
        newMemberName,
      },
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di inizio asta
   */
  async notifyAuctionStart(userId, leagueId, playerName, leagueName) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.AUCTION_START,
      title: 'Asta Iniziata',
      message: `L'asta per ${playerName} è iniziata nella lega "${leagueName}"`,
      data: {
        playerName,
        leagueName,
        action: 'JOIN_AUCTION',
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di nuova offerta
   */
  async notifyAuctionBid(userId, leagueId, playerName, bidAmount, bidderName) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.AUCTION_BID,
      title: 'Nuova Offerta',
      message: `${bidderName} ha offerto ${bidAmount} crediti per ${playerName}`,
      data: {
        playerName,
        bidAmount,
        bidderName,
        action: 'VIEW_AUCTION',
      },
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di asta vinta
   */
  async notifyAuctionWon(userId, leagueId, playerName, finalAmount) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.AUCTION_WON,
      title: 'Asta Vinta!',
      message: `Hai vinto l'asta per ${playerName} con ${finalAmount} crediti!`,
      data: {
        playerName,
        finalAmount,
        action: 'VIEW_PLAYER',
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di offerta superata
   */
  async notifyAuctionOutbid(
    userId,
    leagueId,
    playerName,
    newAmount,
    bidderName
  ) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.AUCTION_OUTBID,
      title: 'Offerta Superata',
      message: `${bidderName} ha superato la tua offerta per ${playerName} con ${newAmount} crediti`,
      data: {
        playerName,
        newAmount,
        bidderName,
        action: 'REBID',
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di inizio giornata
   */
  async notifyGameweekStart(userId, leagueId, gameweekName, deadline) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.GAMEWEEK_START,
      title: 'Giornata Iniziata',
      message: `${gameweekName} è iniziata! Ricorda di confermare la formazione entro ${deadline}`,
      data: {
        gameweekName,
        deadline,
        action: 'SET_LINEUP',
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di scadenza formazione
   */
  async notifyGameweekDeadline(userId, leagueId, gameweekName, timeLeft) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.GAMEWEEK_DEADLINE,
      title: 'Scadenza Formazione',
      message: `Mancano ${timeLeft} alla scadenza per ${gameweekName}. Conferma la tua formazione!`,
      data: {
        gameweekName,
        timeLeft,
        action: 'SET_LINEUP',
      },
      priority: 'URGENT',
    });
  }

  /**
   * Crea notifica di fine giornata
   */
  async notifyGameweekEnd(userId, leagueId, gameweekName, score) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.GAMEWEEK_END,
      title: 'Giornata Terminata',
      message: `${gameweekName} è terminata! Hai totalizzato ${score} punti`,
      data: {
        gameweekName,
        score,
        action: 'VIEW_SCORES',
      },
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di aggiornamento punteggi
   */
  async notifyScoreUpdate(userId, leagueId, gameweekName, newScore, position) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.SCORE_UPDATE,
      title: 'Punteggi Aggiornati',
      message: `I punteggi di ${gameweekName} sono stati aggiornati. Sei in ${position}ª posizione con ${newScore} punti`,
      data: {
        gameweekName,
        newScore,
        position,
        action: 'VIEW_TABLE',
      },
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di cambio posizione
   */
  async notifyPositionChange(
    userId,
    leagueId,
    oldPosition,
    newPosition,
    direction
  ) {
    const directionText = direction === 'up' ? 'salito' : 'sceso';

    return this.createNotification({
      userId,
      leagueId,
      type: this.types.POSITION_CHANGE,
      title: 'Cambio Posizione',
      message: `Hai ${directionText} dalla ${oldPosition}ª alla ${newPosition}ª posizione!`,
      data: {
        oldPosition,
        newPosition,
        direction,
        action: 'VIEW_TABLE',
      },
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di sistema
   */
  async notifySystemAnnouncement(userId, title, message, data = {}) {
    return this.createNotification({
      userId,
      leagueId: null,
      type: this.types.SYSTEM_ANNOUNCEMENT,
      title,
      message,
      data,
      priority: 'NORMAL',
    });
  }

  /**
   * Crea notifica di manutenzione
   */
  async notifyMaintenance(userId, startTime, endTime, reason) {
    return this.createNotification({
      userId,
      leagueId: null,
      type: this.types.MAINTENANCE,
      title: 'Manutenzione Programmata',
      message: `Manutenzione programmata dalle ${startTime} alle ${endTime}. ${reason}`,
      data: {
        startTime,
        endTime,
        reason,
      },
      priority: 'HIGH',
    });
  }

  /**
   * Crea notifica di commento su squadra
   */
  async notifyTeamComment(userId, leagueId, commenterName, teamName, comment) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.TEAM_COMMENT,
      title: 'Nuovo Commento',
      message: `${commenterName} ha commentato la tua squadra "${teamName}": "${comment}"`,
      data: {
        commenterName,
        teamName,
        comment,
        action: 'VIEW_COMMENT',
      },
      priority: 'LOW',
    });
  }

  /**
   * Crea notifica di messaggio in lega
   */
  async notifyLeagueMessage(userId, leagueId, senderName, leagueName, message) {
    return this.createNotification({
      userId,
      leagueId,
      type: this.types.LEAGUE_MESSAGE,
      title: 'Nuovo Messaggio',
      message: `${senderName} ha inviato un messaggio nella lega "${leagueName}": "${message}"`,
      data: {
        senderName,
        leagueName,
        message,
        action: 'VIEW_MESSAGE',
      },
      priority: 'LOW',
    });
  }

  /**
   * Invia notifica a tutti i membri di una lega
   */
  async notifyLeagueMembers(leagueId, type, title, message, data = {}) {
    try {
      const { LeagueMember } = require('../models');

      const members = await LeagueMember.findAll({
        where: { leagueId, isActive: true },
      });

      const notifications = [];

      for (const member of members) {
        const notification = await this.createNotification({
          userId: member.userId,
          leagueId,
          type,
          title,
          message,
          data,
          priority: data.priority || 'NORMAL',
        });

        notifications.push(notification);
      }

      console.log(
        `📧 Inviate ${notifications.length} notifiche ai membri della lega ${leagueId}`
      );
      return notifications;
    } catch (error) {
      console.error(
        "❌ Errore nell'invio notifiche ai membri della lega:",
        error
      );
      throw error;
    }
  }

  /**
   * Invia notifica a tutti gli utenti
   */
  async notifyAllUsers(type, title, message, data = {}) {
    try {
      const { User } = require('../models');

      const users = await User.findAll({
        where: { isActive: true },
      });

      const notifications = [];

      for (const user of users) {
        const notification = await this.createNotification({
          userId: user.id,
          leagueId: null,
          type,
          title,
          message,
          data,
          priority: data.priority || 'NORMAL',
        });

        notifications.push(notification);
      }

      console.log(
        `📧 Inviate ${notifications.length} notifiche a tutti gli utenti`
      );
      return notifications;
    } catch (error) {
      console.error(
        "❌ Errore nell'invio notifiche a tutti gli utenti:",
        error
      );
      throw error;
    }
  }

  /**
   * Marca notifica come letta
   */
  async markAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findOne({
        where: { id: notificationId, userId },
      });

      if (!notification) {
        throw new Error('Notifica non trovata');
      }

      notification.isRead = true;
      notification.readAt = new Date();
      await notification.save();

      return notification;
    } catch (error) {
      console.error('❌ Errore nel marcare notifica come letta:', error);
      throw error;
    }
  }

  /**
   * Marca tutte le notifiche di un utente come lette
   */
  async markAllAsRead(userId) {
    try {
      const result = await Notification.update(
        {
          isRead: true,
          readAt: new Date(),
        },
        {
          where: { userId, isRead: false },
        }
      );

      console.log(
        `✅ Marcare ${result[0]} notifiche come lette per utente ${userId}`
      );
      return result;
    } catch (error) {
      console.error(
        '❌ Errore nel marcare tutte le notifiche come lette:',
        error
      );
      throw error;
    }
  }

  /**
   * Elimina notifiche vecchie
   */
  async cleanupOldNotifications(daysOld = 30) {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysOld);

      const result = await Notification.destroy({
        where: {
          createdAt: { [require('sequelize').Op.lt]: cutoffDate },
          isRead: true,
        },
      });

      console.log(
        `🗑️ Rimosse ${result} notifiche vecchie (più di ${daysOld} giorni)`
      );
      return result;
    } catch (error) {
      console.error('❌ Errore nella pulizia notifiche vecchie:', error);
      throw error;
    }
  }

  /**
   * Ottiene statistiche delle notifiche
   */
  async getNotificationStats(userId) {
    try {
      const total = await Notification.count({ where: { userId } });
      const unread = await Notification.count({
        where: { userId, isRead: false },
      });
      const read = total - unread;

      return {
        total,
        unread,
        read,
        readPercentage: total > 0 ? Math.round((read / total) * 100) : 0,
      };
    } catch (error) {
      console.error('❌ Errore nel calcolo statistiche notifiche:', error);
      throw error;
    }
  }
}

// Esporta istanza singleton
const notificationManager = new NotificationManager();

module.exports = notificationManager;
