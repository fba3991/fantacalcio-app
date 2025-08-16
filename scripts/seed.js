#!/usr/bin/env node

/**
 * Script per il seeding del database
 * Popola il database con dati di esempio per il demo
 */

require('dotenv').config();
const {
  User,
  League,
  LeagueMember,
  Team,
  Player,
  Gameweek,
  PlayerStat,
  Article,
  Score,
  defineAssociations,
  closeAllConnections,
} = require('../models');

/**
 * Crea utenti di esempio
 */
async function createUsers() {
  console.log('👥 Creazione utenti...');

  const users = await User.bulkCreate([
    {
      name: 'Admin User',
      email: 'admin@fantacalcio.it',
      passwordHash: 'admin123',
      isAdmin: true,
      isVerified: true,
    },
    {
      name: 'Mario Rossi',
      email: 'mario.rossi@email.com',
      passwordHash: 'password123',
      isVerified: true,
    },
    {
      name: 'Giuseppe Verdi',
      email: 'giuseppe.verdi@email.com',
      passwordHash: 'password123',
      isVerified: true,
    },
    {
      name: 'Antonio Bianchi',
      email: 'antonio.bianchi@email.com',
      passwordHash: 'password123',
      isVerified: true,
    },
    {
      name: 'Roberto Neri',
      email: 'roberto.neri@email.com',
      passwordHash: 'password123',
      isVerified: true,
    },
  ]);

  console.log(`✅ Creati ${users.length} utenti`);
  return users;
}

/**
 * Crea leghe di esempio
 */
async function createLeagues(users) {
  console.log('🏆 Creazione leghe...');

  const leagues = await League.bulkCreate([
    {
      name: 'Serie A Classic 2024',
      description: 'Lega Classic per la Serie A 2024/25',
      inviteCode: 'SERIEA24',
      ownerId: users[0].id,
      mode: 'CLASSIC',
      status: 'ACTIVE',
      season: 2024,
      maxTeams: 20,
      budget: 500,
      isPublic: true,
      tags: ['serie-a', 'classic', '2024'],
    },
    {
      name: 'Premier League Mantra',
      description: 'Lega Mantra per la Premier League',
      inviteCode: 'PREMIER25',
      ownerId: users[1].id,
      mode: 'MANTRA',
      status: 'ACTIVE',
      season: 2024,
      maxTeams: 16,
      budget: 600,
      isPublic: true,
      tags: ['premier-league', 'mantra', '2024'],
    },
    {
      name: 'Champions League Elite',
      description: 'Lega esclusiva per i migliori manager',
      inviteCode: 'CHAMPIONS',
      ownerId: users[2].id,
      mode: 'CLASSIC',
      status: 'ACTIVE',
      season: 2024,
      maxTeams: 32,
      budget: 800,
      isPublic: false,
      tags: ['champions-league', 'elite', '2024'],
    },
  ]);

  console.log(`✅ Create ${leagues.length} leghe`);
  return leagues;
}

/**
 * Crea membri delle leghe
 */
async function createLeagueMembers(users, leagues) {
  console.log('👥 Creazione membri delle leghe...');

  const members = [];

  // Lega 1: Serie A Classic
  members.push(
    await LeagueMember.create({
      leagueId: leagues[0].id,
      userId: users[0].id,
      role: 'OWNER',
    }),
    await LeagueMember.create({
      leagueId: leagues[0].id,
      userId: users[1].id,
      role: 'PLAYER',
    }),
    await LeagueMember.create({
      leagueId: leagues[0].id,
      userId: users[2].id,
      role: 'PLAYER',
    })
  );

  // Lega 2: Premier League Mantra
  members.push(
    await LeagueMember.create({
      leagueId: leagues[1].id,
      userId: users[1].id,
      role: 'OWNER',
    }),
    await LeagueMember.create({
      leagueId: leagues[1].id,
      userId: users[3].id,
      role: 'PLAYER',
    }),
    await LeagueMember.create({
      leagueId: leagues[1].id,
      userId: users[4].id,
      role: 'PLAYER',
    })
  );

  // Lega 3: Champions League Elite
  members.push(
    await LeagueMember.create({
      leagueId: leagues[2].id,
      userId: users[2].id,
      role: 'OWNER',
    }),
    await LeagueMember.create({
      leagueId: leagues[2].id,
      userId: users[0].id,
      role: 'ADMIN',
    })
  );

  console.log(`✅ Creati ${members.length} membri delle leghe`);
  return members;
}

/**
 * Crea squadre
 */
async function createTeams(users, leagues) {
  console.log('⚽ Creazione squadre...');

  const teams = await Team.bulkCreate([
    {
      leagueId: leagues[0].id,
      userId: users[0].id,
      name: 'Inter Forever',
      budget: 450,
      formation: '4-3-3',
      colors: { primary: '#000000', secondary: '#0066CC' },
    },
    {
      leagueId: leagues[0].id,
      userId: users[1].id,
      name: 'Milan Rossoneri',
      budget: 480,
      formation: '4-2-3-1',
      colors: { primary: '#FF0000', secondary: '#000000' },
    },
    {
      leagueId: leagues[0].id,
      userId: users[2].id,
      name: 'Juventus Bianconeri',
      budget: 520,
      formation: '3-5-2',
      colors: { primary: '#FFFFFF', secondary: '#000000' },
    },
    {
      leagueId: leagues[1].id,
      userId: users[1].id,
      name: 'Manchester United',
      budget: 580,
      formation: '4-4-2',
      colors: { primary: '#DA291C', secondary: '#000000' },
    },
    {
      leagueId: leagues[1].id,
      userId: users[3].id,
      name: 'Liverpool Reds',
      budget: 600,
      formation: '4-3-3',
      colors: { primary: '#C8102E', secondary: '#00A398' },
    },
    {
      leagueId: leagues[1].id,
      userId: users[4].id,
      name: 'Arsenal Gunners',
      budget: 550,
      formation: '4-2-3-1',
      colors: { primary: '#EF0107', secondary: '#063672' },
    },
  ]);

  console.log(`✅ Create ${teams.length} squadre`);
  return teams;
}

/**
 * Crea giocatori di esempio
 */
async function createPlayers() {
  console.log('👤 Creazione giocatori...');

  const players = await Player.bulkCreate([
    // Portieri
    {
      name: 'Gianluigi',
      surname: 'Donnarumma',
      rolesClassic: 'GK',
      rolesMantra: ['PC'],
      teamName: 'PSG',
      priceBase: 15,
      priceCurrent: 15,
      overallRating: 87,
      seasonStats: {
        appearances: 25,
        saves: 89,
        cleanSheets: 12,
        goalsConceded: 18,
        averageRating: 7.2,
      },
    },
    {
      name: 'Alisson',
      surname: 'Becker',
      rolesClassic: 'GK',
      rolesMantra: ['PC'],
      teamName: 'Liverpool',
      priceBase: 14,
      priceCurrent: 14,
      overallRating: 88,
      seasonStats: {
        appearances: 28,
        saves: 76,
        cleanSheets: 10,
        goalsConceded: 25,
        averageRating: 7.1,
      },
    },
    // Difensori
    {
      name: 'Virgil',
      surname: 'van Dijk',
      rolesClassic: 'DEF',
      rolesMantra: ['DC'],
      teamName: 'Liverpool',
      priceBase: 12,
      priceCurrent: 12,
      overallRating: 89,
      seasonStats: {
        appearances: 30,
        goals: 3,
        assists: 1,
        cleanSheets: 8,
        averageRating: 7.4,
      },
    },
    {
      name: 'Ruben',
      surname: 'Dias',
      rolesClassic: 'DEF',
      rolesMantra: ['DC'],
      teamName: 'Manchester City',
      priceBase: 11,
      priceCurrent: 11,
      overallRating: 87,
      seasonStats: {
        appearances: 26,
        goals: 2,
        assists: 0,
        cleanSheets: 9,
        averageRating: 7.3,
      },
    },
    // Centrocampisti
    {
      name: 'Kevin',
      surname: 'De Bruyne',
      rolesClassic: 'MID',
      rolesMantra: ['C', 'T'],
      teamName: 'Manchester City',
      priceBase: 18,
      priceCurrent: 18,
      overallRating: 91,
      seasonStats: {
        appearances: 22,
        goals: 8,
        assists: 15,
        averageRating: 8.1,
      },
    },
    {
      name: 'Luka',
      surname: 'Modric',
      rolesClassic: 'MID',
      rolesMantra: ['C', 'M'],
      teamName: 'Real Madrid',
      priceBase: 16,
      priceCurrent: 16,
      overallRating: 88,
      seasonStats: {
        appearances: 24,
        goals: 4,
        assists: 8,
        averageRating: 7.6,
      },
    },
    // Attaccanti
    {
      name: 'Erling',
      surname: 'Haaland',
      rolesClassic: 'FWD',
      rolesMantra: ['A', 'PC'],
      teamName: 'Manchester City',
      priceBase: 25,
      priceCurrent: 25,
      overallRating: 91,
      seasonStats: {
        appearances: 26,
        goals: 28,
        assists: 5,
        averageRating: 8.3,
      },
    },
    {
      name: 'Kylian',
      surname: 'Mbappé',
      rolesClassic: 'FWD',
      rolesMantra: ['A', 'W'],
      teamName: 'PSG',
      priceBase: 24,
      priceCurrent: 24,
      overallRating: 91,
      seasonStats: {
        appearances: 25,
        goals: 22,
        assists: 7,
        averageRating: 8.0,
      },
    },
  ]);

  console.log(`✅ Creati ${players.length} giocatori`);
  return players;
}

/**
 * Crea giornate di campionato
 */
async function createGameweeks() {
  console.log('📅 Creazione giornate...');

  const currentDate = new Date();
  const gameweeks = [];

  for (let i = 1; i <= 5; i++) {
    const startDate = new Date(currentDate);
    startDate.setDate(startDate.getDate() + i * 7);

    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 2);

    const deadlineDate = new Date(startDate);
    deadlineDate.setHours(deadlineDate.getHours() - 2);

    gameweeks.push({
      season: 2024,
      index: i,
      name: `Giornata ${i}`,
      startAt: startDate,
      endAt: endDate,
      deadlineAt: deadlineDate,
      status: i === 1 ? 'LIVE' : 'UPCOMING',
      matchesCount: 10,
    });
  }

  const createdGameweeks = await Gameweek.bulkCreate(gameweeks);
  console.log(`✅ Create ${createdGameweeks.length} giornate`);
  return createdGameweeks;
}

/**
 * Crea statistiche dei giocatori
 */
async function createPlayerStats(players, gameweeks) {
  console.log('📊 Creazione statistiche giocatori...');

  const stats = [];

  for (const player of players) {
    for (const gameweek of gameweeks.slice(0, 2)) {
      // Solo prime 2 giornate
      const isGoalkeeper = player.rolesClassic === 'GK';
      const isDefender = player.rolesClassic === 'DEF';

      stats.push({
        playerId: player.id,
        gameweekId: gameweek.id,
        goals: isGoalkeeper ? 0 : Math.floor(Math.random() * 2),
        assists: Math.floor(Math.random() * 2),
        yellow: Math.floor(Math.random() * 2),
        red: Math.random() > 0.9 ? 1 : 0,
        pensScored: Math.random() > 0.8 ? 1 : 0,
        pensMissed: Math.random() > 0.95 ? 1 : 0,
        pensSaved: isGoalkeeper && Math.random() > 0.7 ? 1 : 0,
        cleanSheet: (isGoalkeeper || isDefender) && Math.random() > 0.6,
        conceded: isGoalkeeper ? Math.floor(Math.random() * 3) : 0,
        saves: isGoalkeeper ? Math.floor(Math.random() * 8) : 0,
        minutes: Math.floor(Math.random() * 30) + 60,
        rating: 6.0 + Math.random() * 2.5,
        source: 'MOCK',
      });
    }
  }

  const createdStats = await PlayerStat.bulkCreate(stats);
  console.log(`✅ Create ${createdStats.length} statistiche giocatori`);
  return createdStats;
}

/**
 * Crea articoli di esempio
 */
async function createArticles(users) {
  console.log('📰 Creazione articoli...');

  const articles = await Article.bulkCreate([
    {
      slug: 'serie-a-2024-preview',
      title: 'Serie A 2024/25: Anteprima e pronostici',
      subtitle: "Tutto quello che c'è da sapere sulla nuova stagione",
      excerpt:
        'La Serie A 2024/25 si annuncia ricca di sorprese. Ecco la nostra analisi completa.',
      bodyMD: `# Serie A 2024/25: Anteprima e pronostici

La nuova stagione della Serie A si annuncia ricca di sorprese e novità. Dopo un mercato estivo movimentato, molte squadre hanno rafforzato le proprie rose.

## Le favorite per lo Scudetto

- **Inter**: Campione in carica, ha mantenuto la base vincente
- **Milan**: Ha fatto importanti acquisti per tornare competitivo
- **Juventus**: Vuole riscattarsi dopo la scorsa stagione

## Le rivelazioni

- **Atalanta**: Continua a sfornare giovani talenti
- **Fiorentina**: Ha fatto un mercato intelligente
- **Bologna**: Vuole confermare i progressi dello scorso anno

La stagione promette di essere emozionante!`,
      authorId: users[0].id,
      type: 'ANALYSIS',
      status: 'PUBLISHED',
      publishedAt: new Date(),
      tags: ['serie-a', 'anteprima', '2024', 'analisi'],
      isFeatured: true,
    },
    {
      slug: 'guida-fantacalcio-classic',
      title: 'Guida completa al Fantacalcio Classic',
      subtitle: 'Tutto quello che devi sapere per iniziare',
      excerpt:
        'Una guida completa per principianti e esperti del Fantacalcio Classic.',
      bodyMD: `# Guida completa al Fantacalcio Classic

Il Fantacalcio Classic è la modalità più tradizionale e amata dai giocatori italiani.

## Come funziona

Il sistema di punteggio Classic assegna:
- **3 punti** per ogni gol
- **1 punto** per ogni assist
- **-0.5 punti** per ogni ammonizione
- **-1 punto** per ogni espulsione
- **+1 punto** per clean sheet (portieri e difensori)

## Formazioni consentite

- **Portieri**: 1
- **Difensori**: minimo 3
- **Centrocampisti**: minimo 3
- **Attaccanti**: minimo 1

## Consigli per principianti

1. **Studia le statistiche** dei giocatori
2. **Monitora le formazioni** titolari
3. **Gestisci il budget** con attenzione
4. **Fai attenzione ai calendari** delle partite

Buona fortuna!`,
      authorId: users[0].id,
      type: 'GUIDE',
      status: 'PUBLISHED',
      publishedAt: new Date(),
      tags: ['guida', 'fantacalcio', 'classic', 'tutorial'],
      isFeatured: true,
    },
    {
      slug: 'pagelle-giornata-1',
      title: 'Pagelle Giornata 1: I protagonisti e i flop',
      subtitle: 'Analisi delle performance della prima giornata',
      excerpt:
        'Chi ha brillato e chi ha deluso nella prima giornata di campionato.',
      bodyMD: `# Pagelle Giornata 1: I protagonisti e i flop

La prima giornata di campionato ci ha regalato grandi emozioni e alcune sorprese.

## I protagonisti

### Erling Haaland (Manchester City) - 8.5
Doppietta e assist in una partita dominante. Haaland è tornato al suo livello migliore.

### Kevin De Bruyne (Manchester City) - 8.0
Regista perfetto, ha orchestrato il gioco del City con classe e precisione.

### Virgil van Dijk (Liverpool) - 7.5
Difesa solida e leadership esemplare. Ha guidato la retroguardia dei Reds.

## I flop

### Romelu Lukaku (Roma) - 4.5
Opportunità sprecate e gioco poco incisivo. Deve fare di più.

### Dusan Vlahovic (Juventus) - 5.0
Presenza anonima, ha faticato a entrare nella partita.

La giornata ha confermato che la Serie A sarà ancora una volta molto competitiva!`,
      authorId: users[1].id,
      type: 'PAGELLE',
      status: 'PUBLISHED',
      publishedAt: new Date(),
      tags: ['pagelle', 'giornata-1', 'serie-a', 'analisi'],
      isFeatured: false,
    },
  ]);

  console.log(`✅ Creati ${articles.length} articoli`);
  return articles;
}

/**
 * Crea punteggi di esempio
 */
async function createScores(teams, gameweeks) {
  console.log('📊 Creazione punteggi...');

  const scores = [];

  for (const team of teams) {
    for (const gameweek of gameweeks.slice(0, 2)) {
      // Solo prime 2 giornate
      const total = Math.floor(Math.random() * 80) + 40; // Punteggio tra 40 e 120

      scores.push({
        leagueId: team.leagueId,
        teamId: team.id,
        gameweekId: gameweek.id,
        total,
        breakdownJson: {
          starters: total * 0.8,
          substitutes: total * 0.2,
          captain: total * 0.1,
          viceCaptain: total * 0.05,
          formation: team.formation,
        },
        stats: {
          goals: Math.floor(Math.random() * 4),
          assists: Math.floor(Math.random() * 3),
          cleanSheets: Math.random() > 0.5 ? 1 : 0,
          yellowCards: Math.floor(Math.random() * 3),
          redCards: Math.random() > 0.8 ? 1 : 0,
        },
        isCalculated: true,
        calculatedAt: new Date(),
      });
    }
  }

  const createdScores = await Score.bulkCreate(scores);
  console.log(`✅ Creati ${createdScores.length} punteggi`);
  return createdScores;
}

/**
 * Funzione principale di seeding
 */
async function seed() {
  console.log('🌱 Avvio seeding database...');

  try {
    // Definisce le relazioni tra i modelli
    console.log('📋 Definizione relazioni tra modelli...');
    defineAssociations();

    // Crea i dati in ordine
    const users = await createUsers();
    const leagues = await createLeagues(users);
    const members = await createLeagueMembers(users, leagues);
    const teams = await createTeams(users, leagues);
    const players = await createPlayers();
    const gameweeks = await createGameweeks();
    const playerStats = await createPlayerStats(players, gameweeks);
    const articles = await createArticles(users);
    const scores = await createScores(teams, gameweeks);

    console.log('\n🎉 Seeding completato con successo!');
    console.log(`📊 Database popolato con:`);
    console.log(`   - ${users.length} utenti`);
    console.log(`   - ${leagues.length} leghe`);
    console.log(`   - ${teams.length} squadre`);
    console.log(`   - ${players.length} giocatori`);
    console.log(`   - ${gameweeks.length} giornate`);
    console.log(`   - ${playerStats.length} statistiche`);
    console.log(`   - ${articles.length} articoli`);
    console.log(`   - ${scores.length} punteggi`);
  } catch (error) {
    console.error('❌ Errore durante il seeding:', error);
    process.exit(1);
  } finally {
    // Chiude le connessioni
    await closeAllConnections();
  }
}

// Esegue il seeding se lo script è chiamato direttamente
if (require.main === module) {
  seed();
}

module.exports = { seed };
