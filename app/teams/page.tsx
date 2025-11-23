import Link from 'next/link';
import { teams } from '@/data/tournamentData';
import { Users, TrendingUp, Award } from 'lucide-react';

export default function TeamsPage() {
  return (
    <div className="container mx-auto px-4 py-12 animate-fadeIn">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-blue-100 p-4 rounded-full mb-4">
            <Users className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Participating Teams
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the {teams.length} competitive teams battling for the TSL 2024 championship
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teams.map((team, index) => (
            <Link
              key={team.id}
              href={`/teams/${team.id}`}
              className="card group animate-slideUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Team Color Banner */}
              <div 
                className="h-40 -m-6 mb-6 rounded-t-xl flex items-center justify-center relative overflow-hidden"
                style={{ 
                  background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.secondary})` 
                }}
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="text-center z-10">
                  <div className="text-6xl font-bold text-white mb-2">
                    {team.shortName}
                  </div>
                  <div className="text-white/80 text-sm font-medium">
                    Team {index + 1}
                  </div>
                </div>
              </div>

              {/* Team Info */}
              <h2 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                {team.name}
              </h2>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800">{team.players.length}</div>
                  <div className="text-xs text-gray-500">Players</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">{team.wins}</div>
                  <div className="text-xs text-gray-500">Wins</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Award className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{team.points}</div>
                  <div className="text-xs text-gray-500">Points</div>
                </div>
              </div>

              {/* View Details Button */}
              <div className="text-center pt-4 border-t">
                <span className="text-blue-600 font-semibold group-hover:text-blue-700 transition-colors">
                  View Team Details →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4 text-center">Tournament Format</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h4 className="font-bold text-lg mb-3 text-blue-600">League Stage</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Each team plays all other teams once</li>
                <li>• 2 points for a win</li>
                <li>• 1 point for a tie/no result</li>
                <li>• 0 points for a loss</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h4 className="font-bold text-lg mb-3 text-purple-600">Knockout Stage</h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Top 4 teams qualify for semi-finals</li>
                <li>• Winners advance to the final</li>
                <li>• Best of 7-over cricket action</li>
                <li>• Champion crowned!</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
