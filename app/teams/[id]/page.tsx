import { teams } from '@/data/tournamentData';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, Award, TrendingUp } from 'lucide-react';

export async function generateStaticParams() {
  return teams.map((team) => ({
    id: team.id,
  }));
}

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  const team = teams.find(t => t.id === params.id);

  if (!team) {
    notFound();
  }

  const roleColors: { [key: string]: string } = {
    'Batsman': 'bg-blue-100 text-blue-700 border-blue-200',
    'Bowler': 'bg-red-100 text-red-700 border-red-200',
    'All-rounder': 'bg-green-100 text-green-700 border-green-200',
    'Wicketkeeper': 'bg-purple-100 text-purple-700 border-purple-200',
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Team Header */}
      <div 
        className="py-20 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.secondary})` 
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link 
            href="/teams" 
            className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Teams
          </Link>
          
          <div className="max-w-4xl">
            <div className="text-7xl font-bold text-white mb-4">{team.shortName}</div>
            <h1 className="text-5xl font-bold text-white mb-6">{team.name}</h1>
            
            <div className="flex flex-wrap gap-8 text-white">
              <div>
                <div className="text-4xl font-bold">{team.players.length}</div>
                <div className="text-white/80">Players</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{team.wins}</div>
                <div className="text-white/80">Wins</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{team.losses}</div>
                <div className="text-white/80">Losses</div>
              </div>
              <div>
                <div className="text-4xl font-bold">{team.points}</div>
                <div className="text-white/80">Points</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Content */}
      <div className="container mx-auto px-4 -mt-8 relative z-10">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{team.players.length}</div>
                <div className="text-gray-600 text-sm">Squad Size</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-green-100 p-3 rounded-full mr-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {team.wins + team.losses > 0 
                    ? `${((team.wins / (team.wins + team.losses)) * 100).toFixed(0)}%`
                    : 'N/A'}
                </div>
                <div className="text-gray-600 text-sm">Win Rate</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-3 rounded-full mr-4">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{team.points}</div>
                <div className="text-gray-600 text-sm">Total Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Squad Section */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center">
            <Users className="w-8 h-8 mr-3 text-blue-600" />
            Team Squad
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {team.players.map((player) => (
              <div 
                key={player.id}
                className="border-2 border-gray-100 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{player.name}</h3>
                    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border mt-2 ${roleColors[player.role]}`}>
                      {player.role}
                    </span>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-md">
                    {player.jerseyNumber}
                  </div>
                </div>
                
                {player.contact && (
                  <div className="text-sm text-gray-600 mt-3 pt-3 border-t">
                    📞 {player.contact}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Role Distribution */}
        <div className="mt-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6">Squad Composition</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper'].map((role) => {
              const count = team.players.filter(p => p.role === role).length;
              return (
                <div key={role} className="bg-white rounded-lg p-4 text-center shadow-md">
                  <div className="text-3xl font-bold text-blue-600">{count}</div>
                  <div className="text-sm text-gray-600 mt-1">{role}{count !== 1 ? 's' : ''}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
