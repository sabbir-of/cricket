import { teams } from '@/data/tournamentData';
import { Trophy, TrendingUp, Award } from 'lucide-react';

export default function PointsTablePage() {
  // Sort teams by points, then by wins
  const sortedTeams = [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.wins !== a.wins) return b.wins - a.wins;
    return a.losses - b.losses;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-yellow-100 p-4 rounded-full mb-4">
            <Trophy className="w-12 h-12 text-yellow-600" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Points Table
          </h1>
          <p className="text-xl text-gray-600">
            Current standings in TSL 2024
          </p>
        </div>

        {/* Points Table */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden mb-8">
          {/* Desktop View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <th className="px-6 py-4 text-left font-bold">Pos</th>
                  <th className="px-6 py-4 text-left font-bold">Team</th>
                  <th className="px-6 py-4 text-center font-bold">Played</th>
                  <th className="px-6 py-4 text-center font-bold">Won</th>
                  <th className="px-6 py-4 text-center font-bold">Lost</th>
                  <th className="px-6 py-4 text-center font-bold">NRR</th>
                  <th className="px-6 py-4 text-center font-bold">Points</th>
                </tr>
              </thead>
              <tbody>
                {sortedTeams.map((team, index) => {
                  const played = team.wins + team.losses;
                  const nrr = '+0.00'; // Would be calculated in real scenario
                  const isTopFour = index < 4;

                  return (
                    <tr 
                      key={team.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${
                        isTopFour ? 'bg-green-50' : ''
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                          isTopFour ? 'bg-green-500 text-white' :
                          'bg-gray-200 text-gray-700'
                        }`}>
                          {index + 1}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold shadow-md"
                            style={{ background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.secondary})` }}
                          >
                            {team.shortName}
                          </div>
                          <div>
                            <div className="font-bold text-gray-800">{team.name}</div>
                            <div className="text-sm text-gray-500">{team.shortName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold">{played}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                          {team.wins}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-semibold">
                          {team.losses}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold">{nrr}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-2xl font-bold text-blue-600">{team.points}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile View */}
          <div className="md:hidden">
            {sortedTeams.map((team, index) => {
              const played = team.wins + team.losses;
              const isTopFour = index < 4;

              return (
                <div 
                  key={team.id}
                  className={`p-4 border-b ${isTopFour ? 'bg-green-50' : ''}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                        isTopFour ? 'bg-green-500 text-white' :
                        'bg-gray-200 text-gray-700'
                      }`}>
                        {index + 1}
                      </div>
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md"
                        style={{ background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.secondary})` }}
                      >
                        {team.shortName}
                      </div>
                      <div>
                        <div className="font-bold">{team.name}</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{team.points}</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <div className="text-gray-600">Played</div>
                      <div className="font-bold">{played}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600">Won</div>
                      <div className="font-bold text-green-600">{team.wins}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-600">Lost</div>
                      <div className="font-bold text-red-600">{team.losses}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border-2 border-yellow-200">
            <div className="flex items-center mb-3">
              <Trophy className="w-8 h-8 text-yellow-600 mr-3" />
              <h3 className="font-bold text-lg">1st Place</h3>
            </div>
            <p className="text-sm text-gray-700">Tournament Champion - Direct to Finals</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center mb-3">
              <TrendingUp className="w-8 h-8 text-green-600 mr-3" />
              <h3 className="font-bold text-lg">Top 4</h3>
            </div>
            <p className="text-sm text-gray-700">Qualify for Semi-Finals</p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
            <div className="flex items-center mb-3">
              <Award className="w-8 h-8 text-blue-600 mr-3" />
              <h3 className="font-bold text-lg">Points System</h3>
            </div>
            <p className="text-sm text-gray-700">Win: 2 pts | Tie: 1 pt | Loss: 0 pts</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-4 text-center">Tournament Progress</h3>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">League Stage</span>
                <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  In Progress
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full" style={{ width: '30%' }}></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Matches Completed: 0</span>
                <span>Total Matches: 15</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
