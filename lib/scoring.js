/**
 * Motore di calcolo punteggi per Fantacalcio
 * Supporta modalità Classic e Mantra con regole configurabili
 */

/**
 * Calcola i punteggi per un giocatore in modalità Classic
 * @param {Object} playerStats - Statistiche del giocatore
 * @param {Object} settings - Regole di punteggio della lega
 * @returns {Object} Punteggio totale e breakdown
 */
function calculateClassicScore(playerStats, settings = {}) {
  const defaultSettings = {
    goal: 3,
    assist: 1,
    yellowCard: -0.5,
    redCard: -1,
    penaltyScored: 3,
    penaltyMissed: -3,
    penaltySaved: 3,
    cleanSheet: 1,
    goalConceded: -0.5,
    save: 0.5,
    minutes: 0.1, // bonus per minuti giocati
  };

  const rules = { ...defaultSettings, ...settings };
  let total = 0;
  const breakdown = {};

  // Gol
  if (playerStats.goals > 0) {
    breakdown.goals = playerStats.goals * rules.goal;
    total += breakdown.goals;
  }

  // Assist
  if (playerStats.assists > 0) {
    breakdown.assists = playerStats.assists * rules.assist;
    total += breakdown.assists;
  }

  // Ammonizioni
  if (playerStats.yellow > 0) {
    breakdown.yellowCards = playerStats.yellow * rules.yellowCard;
    total += breakdown.yellowCards;
  }

  // Espulsioni
  if (playerStats.red > 0) {
    breakdown.redCards = playerStats.red * rules.redCard;
    total += breakdown.redCards;
  }

  // Rigori segnati
  if (playerStats.pensScored > 0) {
    breakdown.penaltiesScored = playerStats.pensScored * rules.penaltyScored;
    total += breakdown.penaltiesScored;
  }

  // Rigori sbagliati
  if (playerStats.pensMissed > 0) {
    breakdown.penaltiesMissed = playerStats.pensMissed * rules.penaltyMissed;
    total += breakdown.penaltiesMissed;
  }

  // Rigori parati (solo per portieri)
  if (playerStats.pensSaved > 0) {
    breakdown.penaltiesSaved = playerStats.pensSaved * rules.penaltySaved;
    total += breakdown.penaltiesSaved;
  }

  // Clean sheet (solo per portieri e difensori con almeno 60 minuti)
  if (playerStats.cleanSheet && playerStats.minutes >= 60) {
    breakdown.cleanSheet = rules.cleanSheet;
    total += breakdown.cleanSheet;
  }

  // Gol subiti (solo per portieri e difensori)
  if (playerStats.conceded > 1) {
    const extraGoals = playerStats.conceded - 1;
    breakdown.goalsConceded = extraGoals * rules.goalConceded;
    total += breakdown.goalsConceded;
  }

  // Parate (solo per portieri)
  if (playerStats.saves > 0) {
    breakdown.saves = playerStats.saves * rules.save;
    total += breakdown.saves;
  }

  // Bonus per minuti giocati
  if (playerStats.minutes > 0) {
    breakdown.minutesBonus =
      Math.floor(playerStats.minutes / 10) * rules.minutes;
    total += breakdown.minutesBonus;
  }

  // Rating bonus
  if (playerStats.rating >= 7.0) {
    breakdown.ratingBonus = 1;
    total += breakdown.ratingBonus;
  } else if (playerStats.rating >= 6.5) {
    breakdown.ratingBonus = 0.5;
    total += breakdown.ratingBonus;
  }

  return {
    total: Math.round(total * 100) / 100, // Arrotonda a 2 decimali
    breakdown,
  };
}

/**
 * Calcola i punteggi per un giocatore in modalità Mantra
 * @param {Object} playerStats - Statistiche del giocatore
 * @param {Array} playerRoles - Ruoli del giocatore
 * @param {Object} settings - Regole di punteggio della lega
 * @returns {Object} Punteggio totale e breakdown
 */
function calculateMantraScore(playerStats, playerRoles = [], settings = {}) {
  const defaultSettings = {
    goal: 3,
    assist: 1,
    yellowCard: -0.5,
    redCard: -1,
    penaltyScored: 3,
    penaltyMissed: -3,
    penaltySaved: 3,
    cleanSheet: 1,
    goalConceded: -0.5,
    save: 0.5,
    minutes: 0.1,
    // Modificatori per ruolo Mantra
    roleModifiers: {
      DC: { cleanSheet: 1.5, goalConceded: -0.75 }, // Difensore centrale
      DD: { cleanSheet: 1.2, goalConceded: -0.6 }, // Difensore destro
      DS: { cleanSheet: 1.2, goalConceded: -0.6 }, // Difensore sinistro
      TD: { cleanSheet: 1.0, goalConceded: -0.5 }, // Terzino destro
      TS: { cleanSheet: 1.0, goalConceded: -0.5 }, // Terzino sinistro
      M: { assist: 1.5, goal: 3.5 }, // Mediano
      C: { assist: 2.0, goal: 4.0 }, // Centrocampista
      T: { assist: 1.8, goal: 3.8 }, // Trequartista
      W: { assist: 1.3, goal: 3.3 }, // Ala
      A: { goal: 4.0, assist: 1.2 }, // Attaccante
      PC: { goal: 4.5, assist: 1.0 }, // Puro attaccante
    },
  };

  const rules = { ...defaultSettings, ...settings };
  let total = 0;
  const breakdown = {};

  // Applica modificatori per ruolo
  let effectiveRules = { ...rules };
  if (playerRoles.length > 0) {
    const primaryRole = playerRoles[0];
    if (rules.roleModifiers && rules.roleModifiers[primaryRole]) {
      effectiveRules = {
        ...effectiveRules,
        ...rules.roleModifiers[primaryRole],
      };
    }
  }

  // Calcola punteggio base (stesso algoritmo di Classic)
  const baseScore = calculateClassicScore(playerStats, effectiveRules);
  total = baseScore.total;
  breakdown.base = baseScore.breakdown;

  // Bonus specifici per Mantra
  if (playerRoles.includes('PC') && playerStats.goals >= 2) {
    const hatTrickBonus = 2;
    breakdown.hatTrickBonus = hatTrickBonus;
    total += hatTrickBonus;
  }

  if (playerRoles.includes('M') && playerStats.cleanSheet) {
    const medianoBonus = 0.5;
    breakdown.medianoBonus = medianoBonus;
    total += medianoBonus;
  }

  // Bonus per ruoli multipli
  if (playerRoles.length > 1) {
    const versatilityBonus = 0.3;
    breakdown.versatilityBonus = versatilityBonus;
    total += versatilityBonus;
  }

  return {
    total: Math.round(total * 100) / 100,
    breakdown: {
      ...breakdown,
      roles: playerRoles,
    },
  };
}

/**
 * Calcola i punteggi per una squadra
 * @param {Array} lineup - Formazione della squadra
 * @param {Array} playerStats - Statistiche dei giocatori
 * @param {string} mode - Modalità di gioco (CLASSIC o MANTRA)
 * @param {Object} settings - Regole di punteggio
 * @returns {Object} Punteggio totale della squadra
 */
function calculateTeamScore(
  lineup,
  playerStats,
  mode = 'CLASSIC',
  settings = {}
) {
  let totalScore = 0;
  const playerScores = [];
  const breakdown = {
    starters: 0,
    substitutes: 0,
    captain: 0,
    viceCaptain: 0,
  };

  for (const slot of lineup) {
    const stats = playerStats.find(s => s.playerId === slot.playerId);
    if (!stats) continue;

    let score;
    if (mode === 'MANTRA') {
      const player = slot.player; // Assumiamo che il giocatore sia popolato
      score = calculateMantraScore(stats, player.rolesMantra, settings);
    } else {
      score = calculateClassicScore(stats, settings);
    }

    // Applica modificatori per posizione
    if (slot.isCaptain) {
      score.total *= 2;
      breakdown.captain = score.total;
    } else if (slot.isViceCaptain) {
      score.total *= 1.5;
      breakdown.viceCaptain = score.total;
    }

    // Applica modificatori per titolare/panchina
    if (slot.isStarter) {
      breakdown.starters += score.total;
    } else {
      breakdown.substitutes += score.total;
    }

    totalScore += score.total;
    playerScores.push({
      playerId: slot.playerId,
      score: score.total,
      breakdown: score.breakdown,
      position: slot.isStarter ? 'starter' : 'substitute',
    });
  }

  return {
    total: Math.round(totalScore * 100) / 100,
    breakdown,
    playerScores,
  };
}

/**
 * Valida una formazione per le regole della lega
 * @param {Array} lineup - Formazione da validare
 * @param {string} mode - Modalità di gioco
 * @param {Object} settings - Regole della lega
 * @returns {Object} Risultato della validazione
 */
function validateFormation(lineup, mode = 'CLASSIC', settings = {}) {
  const errors = [];
  const warnings = [];

  if (mode === 'CLASSIC') {
    const { formation } = settings.classic || {};
    if (formation) {
      const starters = lineup.filter(s => s.isStarter);

      // Conta giocatori per ruolo
      const counts = {
        GK: starters.filter(s => s.player.rolesClassic === 'GK').length,
        DEF: starters.filter(s => s.player.rolesClassic === 'DEF').length,
        MID: starters.filter(s => s.player.rolesClassic === 'MID').length,
        FWD: starters.filter(s => s.player.rolesClassic === 'FWD').length,
      };

      // Validazioni
      if (counts.GK < formation.minDefenders) {
        errors.push(
          `Numero insufficiente di portieri: ${counts.GK}/${formation.minDefenders}`
        );
      }
      if (counts.DEF < formation.minDefenders) {
        errors.push(
          `Numero insufficiente di difensori: ${counts.DEF}/${formation.minDefenders}`
        );
      }
      if (counts.MID < formation.minMidfielders) {
        errors.push(
          `Numero insufficiente di centrocampisti: ${counts.MID}/${formation.minMidfielders}`
        );
      }
      if (counts.FWD < formation.minForwards) {
        errors.push(
          `Numero insufficiente di attaccanti: ${counts.FWD}/${formation.minForwards}`
        );
      }
      if (counts.GK > formation.maxGoalkeepers) {
        errors.push(
          `Troppi portieri: ${counts.GK}/${formation.maxGoalkeepers}`
        );
      }
    }
  } else if (mode === 'MANTRA') {
    const { formation } = settings.mantra || {};
    if (formation) {
      const starters = lineup.filter(s => s.isStarter);

      // Conta giocatori per ruolo Mantra
      const roleCounts = {};
      starters.forEach(slot => {
        slot.player.rolesMantra.forEach(role => {
          roleCounts[role] = (roleCounts[role] || 0) + 1;
        });
      });

      // Validazioni specifiche per Mantra
      if (roleCounts.DC < formation.minDefenders) {
        errors.push(
          `Numero insufficiente di difensori: ${roleCounts.DC || 0}/${formation.minDefenders}`
        );
      }
      if (roleCounts.M < formation.minMidfielders) {
        errors.push(
          `Numero insufficiente di mediani: ${roleCounts.M || 0}/${formation.minMidfielders}`
        );
      }
      if (roleCounts.A < formation.minForwards) {
        errors.push(
          `Numero insufficiente di attaccanti: ${roleCounts.A || 0}/${formation.minForwards}`
        );
      }
    }
  }

  // Validazioni generali
  const starters = lineup.filter(s => s.isStarter);
  const substitutes = lineup.filter(s => !s.isStarter);

  if (starters.length !== 11) {
    errors.push(
      `Formazione titolare deve avere esattamente 11 giocatori: ${starters.length}`
    );
  }

  if (substitutes.length > 7) {
    errors.push(
      `Panchina può avere massimo 7 giocatori: ${substitutes.length}`
    );
  }

  // Verifica duplicati
  const playerIds = lineup.map(s => s.playerId);
  const uniqueIds = new Set(playerIds);
  if (playerIds.length !== uniqueIds.size) {
    errors.push('Giocatori duplicati nella formazione');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

module.exports = {
  calculateClassicScore,
  calculateMantraScore,
  calculateTeamScore,
  validateFormation,
};
