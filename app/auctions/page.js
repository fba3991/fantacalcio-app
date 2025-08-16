'use client';

import { useState } from 'react';

export default function AuctionsPage() {
  const [activeAuctions, setActiveAuctions] = useState([
    {
      id: 1,
      player: 'Erling Haaland',
      team: 'Manchester City',
      role: 'FWD',
      currentBid: 25,
      timeLeft: 45,
      bidders: 3,
      status: 'LIVE',
    },
    {
      id: 2,
      player: 'Kevin De Bruyne',
      team: 'Manchester City',
      role: 'MID',
      currentBid: 18,
      timeLeft: 120,
      bidders: 2,
      status: 'LIVE',
    },
  ]);

  const [upcomingAuctions] = useState([
    {
      id: 3,
      player: 'Virgil van Dijk',
      team: 'Liverpool',
      role: 'DEF',
      startTime: '20:30',
      estimatedValue: 12,
    },
    {
      id: 4,
      player: 'Kylian Mbappé',
      team: 'PSG',
      role: 'FWD',
      startTime: '21:00',
      estimatedValue: 24,
    },
  ]);

  const [myBids, setMyBids] = useState([
    {
      id: 1,
      player: 'Erling Haaland',
      amount: 25,
      status: 'LEADING',
      timeLeft: 45,
    },
    {
      id: 2,
      player: 'Kevin De Bruyne',
      amount: 18,
      status: 'OUTBID',
      timeLeft: 120,
    },
  ]);

  const placeBid = (auctionId, amount) => {
    setActiveAuctions(prev =>
      prev.map(auction =>
        auction.id === auctionId
          ? { ...auction, currentBid: amount, bidders: auction.bidders + 1 }
          : auction
      )
    );

    // Aggiungi il bid ai miei
    setMyBids(prev => [
      ...prev,
      {
        id: auctionId,
        player: activeAuctions.find(a => a.id === auctionId)?.player || '',
        amount,
        status: 'LEADING',
        timeLeft: activeAuctions.find(a => a.id === auctionId)?.timeLeft || 0,
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Aste Live
            </h1>
            <div className="flex space-x-4">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                Nuova Asta
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Cronologia
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Aste attive */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Aste Attive
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeAuctions.map(auction => (
              <div
                key={auction.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        auction.role === 'GK'
                          ? 'bg-red-500'
                          : auction.role === 'DEF'
                            ? 'bg-blue-500'
                            : auction.role === 'MID'
                              ? 'bg-green-500'
                              : 'bg-yellow-500'
                      }`}
                    >
                      {auction.role}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {auction.player}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {auction.team}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full dark:bg-red-900 dark:text-red-200">
                    LIVE
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Offerta attuale:
                    </span>
                    <span className="font-bold text-lg text-green-600 dark:text-green-400">
                      {auction.currentBid}M
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Tempo rimanente:
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {Math.floor(auction.timeLeft / 60)}:
                      {(auction.timeLeft % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Offerte:
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {auction.bidders}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => placeBid(auction.id, auction.currentBid + 1)}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Offri {auction.currentBid + 1}M
                  </button>
                  <button
                    onClick={() => placeBid(auction.id, auction.currentBid + 2)}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 font-medium"
                  >
                    Offri {auction.currentBid + 2}M
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prossime aste */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Prossime Aste
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingAuctions.map(auction => (
                  <div
                    key={auction.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                          auction.role === 'GK'
                            ? 'bg-red-500'
                            : auction.role === 'DEF'
                              ? 'bg-blue-500'
                              : auction.role === 'MID'
                                ? 'bg-green-500'
                                : 'bg-yellow-500'
                        }`}
                      >
                        {auction.role}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {auction.player}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {auction.team}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {auction.startTime}
                      </div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        ~{auction.estimatedValue}M
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* I miei bid */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                I Miei Bid
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {myBids.map(bid => (
                  <div
                    key={bid.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          bid.status === 'LEADING'
                            ? 'bg-green-500'
                            : 'bg-red-500'
                        }`}
                      ></div>
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {bid.player}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {bid.amount}M
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          bid.status === 'LEADING'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        }`}
                      >
                        {bid.status === 'LEADING' ? 'IN TESTA' : 'SOPRAFFATO'}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {Math.floor(bid.timeLeft / 60)}:
                        {(bid.timeLeft % 60).toString().padStart(2, '0')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistiche aste */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Statistiche Aste
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {activeAuctions.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Aste Attive
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {myBids.filter(b => b.status === 'LEADING').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Bid in Testa
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                {myBids.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Bid Totali
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                {upcomingAuctions.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                In Coda
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
