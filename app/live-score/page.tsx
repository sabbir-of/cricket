'use client';

import { useState } from 'react';
import { matches, teams } from '@/data/tournamentData';
import { Activity, TrendingUp, Target, Zap } from 'lucide-react';

export default function LiveScorePage() {
  // In a real application, this would connect to a live scoring API
  const [selectedMatch, setSelectedMatch] = useState(matches[0]?.id || '');

  const currentMatch = matches.find(m => m.id === selectedMatch);
  const team1 = currentMatch ? teams.find(t => t.id === currentMatch.team1) : null;
  const team2 = currentMatch ? teams.find(t => t.id === currentMatch.team2) : null;

  // Sample live data (would come from API in production)
  const liveData = {
    currentOver: 4.3,
    lastBalls: ['1', '4', 'W', '0', '6', '2'],
    currentBatsmen: [
      { name: 'Player 1', runs: 24, balls: 18, fours: 2, sixes: 1, strikeRate: 133.33 },
      { name: 'Player 2', runs: 15, balls: 12, fours: 1, sixes: 1, strikeRate: 125.00 },
    ],
    currentBowler: {
      name: 'Bowler 1',
      overs: 2.3,
      runs: 18,
      wickets: 1,
      economy: 7.83,
    },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-red-100 p-4 rounded-full mb-4">
            <Activity className="w-12 h-12 text-red-600 animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Live Score
          </h1>
          <p className="text-xl text-gray-600">
            Follow the action ball-by-ball
          </p>
        </div>

        {/* Match Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Match
          </label>
          <select
            value={selectedMatch}
            onChange={(e) => setSelectedMatch(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors text-lg"
          >
            {matches.map(match => {
              const t1 = teams.find(t => t.id === match.team1);
              const t2 = teams.find(t => t.id === match.team2);
              return (
                <option key={match.id} value={match.id}>
                  {t1?.name} vs {t2?.name} - {new Date(match.date).toLocaleDateString()} {match.time}
                </option>
              );
            })}
          </select>
        </div>

        {currentMatch && team1 && team2 ? (
          <>
            {/* Live Match Card */}
            <div className="bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-xl shadow-2xl p-8 mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full flex items-center">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-2 animate-pulse"></div>
                  <span className="font-bold">LIVE - Over {liveData.currentOver}</span>
                </div>
              </div>

              {/* Teams Score */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Team 1 */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{team1.name}</h3>
                      <p className="text-white/80 text-sm">{team1.shortName}</p>
                    </div>
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg"
                      style={{ background: `linear-gradient(135deg, ${team1.colors.primary}, ${team1.colors.secondary})` }}
                    >
                      {team1.shortName}
                    </div>
                  </div>
                  {currentMatch.result ? (
                    <div className="text-4xl font-bold">
                      {currentMatch.result.score.team1.runs}/{currentMatch.result.score.team1.wickets}
                      <span className="text-xl ml-2 opacity-80">({currentMatch.result.score.team1.overs})</span>
                    </div>
                  ) : (
                    <div className="text-4xl font-bold">
                      0/0 <span className="text-xl ml-2 opacity-80">(0.0)</span>
                    </div>
                  )}
                </div>

                {/* Team 2 */}
                <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{team2.name}</h3>
                      <p className="text-white/80 text-sm">{team2.shortName}</p>
                    </div>
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg"
                      style={{ background: `linear-gradient(135deg, ${team2.colors.primary}, ${team2.colors.secondary})` }}
                    >
                      {team2.shortName}
                    </div>
                  </div>
                  {currentMatch.result ? (
                    <div className="text-4xl font-bold">
                      {currentMatch.result.score.team2.runs}/{currentMatch.result.score.team2.wickets}
                      <span className="text-xl ml-2 opacity-80">({currentMatch.result.score.team2.overs})</span>
                    </div>
                  ) : (
                    <div className="text-4xl font-bold">
                      Yet to bat
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Live Commentary */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Last Over */}
              <div className="md:col-span-2">
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-blue-600" />
                    Last Over
                  </h3>
                  <div className="flex gap-2">
                    {liveData.lastBalls.map((ball, index) => (
                      <div
                        key={index}
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                          ball === 'W' ? 'bg-red-500 text-white' :
                          ball === '6' ? 'bg-green-500 text-white' :
                          ball === '4' ? 'bg-blue-500 text-white' :
                          'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {ball}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Match Info */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">Match Info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Venue:</span>
                    <span className="font-semibold">{currentMatch.venue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Format:</span>
                    <span className="font-semibold">7 Overs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-red-600">● LIVE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Players */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Batsmen */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Current Batsmen
                </h3>
                <div className="space-y-4">
                  {liveData.currentBatsmen.map((batsman, index) => (
                    <div key={index} className="border-b pb-4 last:border-0">
                      <div className="flex justify-between mb-2">
                        <span className="font-bold">{batsman.name}</span>
                        <span className="text-2xl font-bold text-blue-600">{batsman.runs}*</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-sm text-gray-600">
                        <div><span className="font-semibold">{batsman.balls}</span> balls</div>
                        <div><span className="font-semibold">{batsman.fours}</span> 4s</div>
                        <div><span className="font-semibold">{batsman.sixes}</span> 6s</div>
                        <div><span className="font-semibold">{batsman.strikeRate}</span> SR</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bowler */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-orange-600" />
                  Current Bowler
                </h3>
                <div className="border-b pb-4">
                  <div className="flex justify-between mb-2">
                    <span className="font-bold">{liveData.currentBowler.name}</span>
                    <span className="text-2xl font-bold text-orange-600">
                      {liveData.currentBowler.wickets}/{liveData.currentBowler.runs}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm text-gray-600">
                    <div><span className="font-semibold">{liveData.currentBowler.overs}</span> overs</div>
                    <div><span className="font-semibold">{liveData.currentBowler.wickets}</span> wkts</div>
                    <div><span className="font-semibold">{liveData.currentBowler.economy}</span> econ</div>
                  </div>
                </div>
              </div>
            </div>

            {/* API Integration Note */}
            <div className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h4 className="font-bold text-lg mb-2 text-blue-900">📡 Live Score Integration</h4>
              <p className="text-gray-700 mb-3">
                This page is designed to integrate with live cricket scoring APIs such as:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• <strong>CricHeroes API</strong> - Popular cricket scoring platform</li>
                <li>• <strong>CricClubs API</strong> - Tournament management system</li>
                <li>• <strong>Custom WebSocket</strong> - Real-time score updates</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                Currently showing sample data. Connect your scoring system to see live updates!
              </p>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No live matches at the moment</p>
            <p className="text-gray-400 mt-2">Check back when matches begin!</p>
          </div>
        )}
      </div>
    </div>
  );
}
