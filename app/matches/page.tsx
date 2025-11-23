import { matches, teams } from '@/data/tournamentData';
import { Calendar, MapPin, Clock, Trophy } from 'lucide-react';

export default function MatchesPage() {
  const upcomingMatches = matches.filter(m => m.status === 'upcoming');
  const completedMatches = matches.filter(m => m.status === 'completed');
  const liveMatches = matches.filter(m => m.status === 'live');

  const getTeam = (teamId: string) => teams.find(t => t.id === teamId);

  const MatchCard = ({ match }: { match: typeof matches[0] }) => {
    const team1 = getTeam(match.team1);
    const team2 = getTeam(match.team2);

    if (!team1 || !team2) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
        {/* Status Banner */}
        <div className={`px-6 py-2 text-center text-sm font-bold text-white ${
          match.status === 'live' ? 'bg-red-600 animate-pulse' :
          match.status === 'completed' ? 'bg-green-600' :
          'bg-blue-600'
        }`}>
          {match.status === 'live' ? '🔴 LIVE NOW' :
           match.status === 'completed' ? '✓ COMPLETED' :
           'UPCOMING'}
        </div>

        {/* Match Info */}
        <div className="p-6">
          {/* Date & Time */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-blue-600" />
              {new Date(match.date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-blue-600" />
              {match.time}
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-blue-600" />
              {match.venue}
            </div>
          </div>

          {/* Teams */}
          <div className="space-y-4">
            {/* Team 1 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div 
                  className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md"
                  style={{ background: `linear-gradient(135deg, ${team1.colors.primary}, ${team1.colors.secondary})` }}
                >
                  {team1.shortName}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{team1.name}</h3>
                  <p className="text-sm text-gray-500">{team1.shortName}</p>
                </div>
              </div>
              {match.result && (
                <div className="text-right">
                  <div className="text-2xl font-bold">
                    {match.result.score.team1.runs}/{match.result.score.team1.wickets}
                  </div>
                  <div className="text-xs text-gray-500">
                    ({match.result.score.team1.overs} overs)
                  </div>
                </div>
              )}
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center">
              <div className="bg-gray-100 px-4 py-1 rounded-full text-sm font-bold text-gray-600">
                VS
              </div>
            </div>

            {/* Team 2 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div 
                  className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md"
                  style={{ background: `linear-gradient(135deg, ${team2.colors.primary}, ${team2.colors.secondary})` }}
                >
                  {team2.shortName}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{team2.name}</h3>
                  <p className="text-sm text-gray-500">{team2.shortName}</p>
                </div>
              </div>
              {match.result && (
                <div className="text-right">
                  <div className="text-2xl font-bold">
                    {match.result.score.team2.runs}/{match.result.score.team2.wickets}
                  </div>
                  <div className="text-xs text-gray-500">
                    ({match.result.score.team2.overs} overs)
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Result */}
          {match.result && (
            <div className="mt-6 pt-6 border-t">
              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Winner</div>
                    <div className="font-bold text-lg text-green-700">
                      {getTeam(match.result.winner)?.name}
                    </div>
                  </div>
                  {match.result.manOfTheMatch && (
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-1">Man of the Match</div>
                      <div className="font-bold text-green-700 flex items-center">
                        <Trophy className="w-4 h-4 mr-1" />
                        {match.result.manOfTheMatch}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Live Button */}
          {match.status === 'live' && (
            <div className="mt-4">
              <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
                Watch Live →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-blue-100 p-4 rounded-full mb-4">
            <Calendar className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Match Schedule
          </h1>
          <p className="text-xl text-gray-600">
            Complete fixture list for TSL 2024
          </p>
        </div>

        {/* Live Matches */}
        {liveMatches.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <span className="w-3 h-3 bg-red-600 rounded-full mr-3 animate-pulse"></span>
              Live Now
            </h2>
            <div className="grid gap-6">
              {liveMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Matches */}
        {upcomingMatches.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-blue-600">Upcoming Matches</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {upcomingMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        )}

        {/* Completed Matches */}
        {completedMatches.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-6 text-green-600">Completed Matches</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {completedMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        )}

        {/* No Matches */}
        {matches.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">Match schedule will be updated soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
