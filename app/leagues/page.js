'use client';

import Link from 'next/link';

export default function LeaguesPage() {
  // Dati di esempio per le leghe
  const leagues = [
    {
      id: 1,
      name: 'Serie A Classic 2024',
      description: 'Lega Classic per la Serie A 2024/25',
      mode: 'CLASSIC',
      status: 'ACTIVE',
      members: 18,
      maxMembers: 20,
      budget: 500,
      inviteCode: 'SERIEA24',
      isPublic: true,
      owner: 'Admin User',
    },
    {
      id: 2,
      name: 'Premier League Mantra',
      description: 'Lega Mantra per la Premier League',
      mode: 'MANTRA',
      status: 'ACTIVE',
      members: 14,
      maxMembers: 16,
      budget: 600,
      inviteCode: 'PREMIER25',
      isPublic: true,
      owner: 'Mario Rossi',
    },
    {
      id: 3,
      name: 'Champions League Elite',
      description: 'Lega esclusiva per i migliori manager',
      mode: 'CLASSIC',
      status: 'ACTIVE',
      members: 28,
      maxMembers: 32,
      budget: 800,
      inviteCode: 'CHAMPIONS',
      isPublic: false,
      owner: 'Giuseppe Verdi',
    },
  ];

  const userLeagues = [
    {
      id: 1,
      name: 'Serie A Classic 2024',
      mode: 'CLASSIC',
      status: 'ACTIVE',
      position: 3,
      points: 245,
      nextMatch: '22 Agosto 20:45',
    },
    {
      id: 2,
      name: 'Premier League Mantra',
      mode: 'MANTRA',
      status: 'ACTIVE',
      position: 7,
      points: 189,
      nextMatch: '29 Agosto 15:00',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Le Mie Leghe
            </h1>
            <div className="flex space-x-4">
              <Link
                href="/leagues/create"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Crea Nuova Lega
              </Link>
              <Link
                href="/leagues/join"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Unisciti a una Lega
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Le mie leghe */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Le Mie Leghe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userLeagues.map(league => (
              <div
                key={league.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {league.name}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      league.mode === 'CLASSIC'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                    }`}
                  >
                    {league.mode}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Posizione:
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      #{league.position}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Punti:
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {league.points}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Prossima partita:
                    </span>
                    <span className="text-sm text-gray-900 dark:text-white">
                      {league.nextMatch}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link
                    href={`/leagues/${league.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Vai alla Lega
                  </Link>
                  <Link
                    href={`/leagues/${league.id}/team`}
                    className="flex-1 bg-green-600 text-white text-center py-2 px-4 rounded-lg hover:bg-green-700 text-sm"
                  >
                    La Mia Squadra
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leghe pubbliche */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Leghe Pubbliche
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leagues
              .filter(l => l.isPublic)
              .map(league => (
                <div
                  key={league.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {league.name}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        league.mode === 'CLASSIC'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                      }`}
                    >
                      {league.mode}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {league.description}
                  </p>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Membri:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {league.members}/{league.maxMembers}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Budget:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {league.budget}M
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Proprietario:
                      </span>
                      <span className="text-sm text-gray-900 dark:text-white">
                        {league.owner}
                      </span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link
                      href={`/leagues/${league.id}/join`}
                      className="flex-1 bg-green-600 text-white text-center py-2 px-4 rounded-lg hover:bg-green-700 text-sm"
                    >
                      Unisciti
                    </Link>
                    <Link
                      href={`/leagues/${league.id}`}
                      className="flex-1 bg-gray-600 text-white text-center py-2 px-4 rounded-lg hover:bg-gray-700 text-sm"
                    >
                      Dettagli
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Statistiche */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Statistiche Generali
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {userLeagues.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Le Mie Leghe
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {userLeagues.reduce((sum, l) => sum + l.points, 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Punti Totali
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {userLeagues.reduce((sum, l) => sum + l.position, 0) /
                  userLeagues.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Posizione Media
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                {leagues.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Leghe Totali
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
