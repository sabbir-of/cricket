import Link from 'next/link';
import { Calendar, Trophy, Users, Target, Clock, MapPin } from 'lucide-react';
import { tournamentInfo, teams } from '@/data/tournamentData';

export default function Home() {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-[url('/cricket-pattern.svg')] opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <div className="bg-white/10 backdrop-blur-lg rounded-full p-4 border-4 border-white/20">
                <Trophy className="w-20 h-20 text-yellow-400" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-4 animate-slideUp">
              {tournamentInfo.name}
            </h1>
            <p className="text-2xl md:text-3xl mb-2 text-blue-200">
              {tournamentInfo.season}
            </p>
            <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
              {tournamentInfo.description}
            </p>

            {/* Tournament Start Info */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-white/20 inline-block">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Calendar className="w-6 h-6 text-yellow-400" />
                <h3 className="text-2xl font-bold">Tournament Kicks Off!</h3>
              </div>
              <p className="text-3xl font-bold text-yellow-400">
                Friday, December 13, 2024
              </p>
              <p className="text-xl text-gray-200 mt-2">
                <Clock className="inline w-5 h-5 mr-2" />
                First Match: 7:00 AM
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/live-score" className="btn-primary">
                View Live Scores
              </Link>
              <Link href="/teams" className="btn-secondary">
                Explore Teams
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full">
            <path fill="#f9fafb" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-blue-600 mb-2">{teams.length}</h3>
              <p className="text-gray-600 font-medium">Teams</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-purple-600 mb-2">7</h3>
              <p className="text-gray-600 font-medium">Overs Format</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-green-600 mb-2">15+</h3>
              <p className="text-gray-600 font-medium">Matches</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-br from-red-500 to-red-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-red-600 mb-2">60+</h3>
              <p className="text-gray-600 font-medium">Players</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tournament Info */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Tournament Information</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Format Card */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold">Match Format</h3>
              </div>
              <p className="text-gray-600 mb-4">{tournamentInfo.format}</p>
              <ul className="space-y-2">
                {tournamentInfo.rules.map((rule, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-gray-700">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Organizer Card */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 p-3 rounded-full mr-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold">Organized By</h3>
              </div>
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-xl mb-4">
                <h4 className="text-3xl font-bold mb-2">{tournamentInfo.organizer}</h4>
                <p className="text-purple-100">Bringing communities together through sports</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-3 text-purple-600" />
                  <span><strong>Venue:</strong> {tournamentInfo.venue}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-5 h-5 mr-3 text-purple-600" />
                  <span><strong>Starts:</strong> December 13, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Teams */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Participating Teams</h2>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {teams.map((team) => (
              <Link
                key={team.id}
                href={`/teams/${team.id}`}
                className="card group"
              >
                <div 
                  className="h-32 rounded-lg mb-4 flex items-center justify-center text-white text-4xl font-bold"
                  style={{ 
                    background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.secondary})` 
                  }}
                >
                  {team.shortName}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                  {team.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {team.players.length} Players • {team.wins}W - {team.losses}L
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/teams" className="btn-primary">
              View All Teams
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Trophy className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Don't Miss the Action!
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Follow live scores, player statistics, and match highlights throughout the tournament.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/live-score" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
              Live Scores
            </Link>
            <Link href="/matches" className="bg-transparent border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all">
              View Fixtures
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
