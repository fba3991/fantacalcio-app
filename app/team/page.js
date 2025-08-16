'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function TeamPage() {
  const [selectedFormation, setSelectedFormation] = useState('4-4-2');

  // Dati di esempio per la squadra
  const team = {
    name: 'Inter Forever',
    budget: 450,
    formation: '4-4-2',
    totalValue: 520,
    league: 'Serie A Classic 2024',
  };

  const players = [
    {
      id: 1,
      name: 'Gianluigi Donnarumma',
      role: 'GK',
      team: 'PSG',
      value: 15,
      rating: 87,
      isStarter: true,
      isCaptain: false,
      isViceCaptain: false,
    },
    {
      id: 2,
      name: 'Virgil van Dijk',
      role: 'DEF',
      team: 'Liverpool',
      value: 12,
      rating: 89,
      isStarter: true,
      isCaptain: true,
      isViceCaptain: false,
    },
    {
      id: 3,
      name: 'Ruben Dias',
      role: 'DEF',
      team: 'Manchester City',
      value: 11,
      rating: 87,
      isStarter: true,
      isCaptain: false,
      isViceCaptain: false,
    },
    {
      id: 4,
      name: 'Kevin De Bruyne',
      role: 'MID',
      team: 'Manchester City',
      value: 18,
      rating: 91,
      isStarter: true,
      isCaptain: false,
      isViceCaptain: true,
    },
    {
      id: 5,
      name: 'Luka Modric',
      role: 'MID',
      team: 'Real Madrid',
      value: 16,
      rating: 88,
      isStarter: true,
      isCaptain: false,
      isViceCaptain: false,
    },
    {
      id: 6,
      name: 'Erling Haaland',
      role: 'FWD',
      team: 'Manchester City',
      value: 25,
      rating: 91,
      isStarter: true,
      isCaptain: false,
      isViceCaptain: false,
    },
    {
      id: 7,
      name: 'Kylian Mbappé',
      role: 'FWD',
      team: 'PSG',
      value: 24,
      rating: 91,
      isStarter: false,
      isCaptain: false,
      isViceCaptain: false,
    },
  ];

  const formations = ['4-4-2', '4-3-3', '3-5-2', '4-2-3-1', '5-3-2'];

  const starters = players.filter(p => p.isStarter);
  const substitutes = players.filter(p => !p.isStarter);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {team.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">{team.league}</p>
            </div>
            <div className="flex space-x-4">
              <Link
                href="/lineup"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Imposta Formazione
              </Link>
              <Link
                href="/transfers"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Trasferimenti
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistiche squadra */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {team.budget}M
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Budget Disponibile
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {team.totalValue}M
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Valore Squadra
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {players.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Giocatori
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                {Math.round(
                  players.reduce((sum, p) => sum + p.rating, 0) / players.length
                )}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Rating Medio
              </div>
            </div>
          </div>
        </div>

        {/* Selezione formazione */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Formazione
          </h3>
          <div className="flex space-x-2">
            {formations.map(formation => (
              <button
                key={formation}
                onClick={() => setSelectedFormation(formation)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  selectedFormation === formation
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {formation}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Titolari */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Titolari ({starters.length}/11)
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {starters.map(player => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                          player.role === 'GK'
                            ? 'bg-red-500'
                            : player.role === 'DEF'
                              ? 'bg-blue-500'
                              : player.role === 'MID'
                                ? 'bg-green-500'
                                : 'bg-yellow-500'
                        }`}
                      >
                        {player.role}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {player.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {player.team} • {player.rating} rating
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {player.isCaptain && (
                        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full dark:bg-yellow-900 dark:text-yellow-200">
                          C
                        </span>
                      )}
                      {player.isViceCaptain && (
                        <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-full dark:bg-orange-900 dark:text-orange-200">
                          VC
                        </span>
                      )}
                      <div className="text-right">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {player.value}M
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Panchina */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Panchina ({substitutes.length})
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {substitutes.map(player => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                          player.role === 'GK'
                            ? 'bg-red-500'
                            : player.role === 'DEF'
                              ? 'bg-blue-500'
                              : player.role === 'MID'
                                ? 'bg-green-500'
                                : 'bg-yellow-500'
                        }`}
                      >
                        {player.role}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {player.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {player.team} • {player.rating} rating
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-gray-900 dark:text-white">
                        {player.value}M
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Azioni */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Azioni
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/lineup"
              className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
            >
              <svg
                className="w-6 h-6 text-green-600 dark:text-green-400 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span className="font-medium text-gray-900 dark:text-white">
                Imposta Formazione
              </span>
            </Link>

            <Link
              href="/transfers"
              className="flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
            >
              <svg
                className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
              <span className="font-medium text-gray-900 dark:text-white">
                Gestisci Trasferimenti
              </span>
            </Link>

            <Link
              href="/auctions"
              className="flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
              <svg
                className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <span className="font-medium text-gray-900 dark:text-white">
                Partecipa alle Aste
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
