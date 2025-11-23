'use client';

import { useState } from 'react';
import { teams } from '@/data/tournamentData';
import { Search, User, Filter } from 'lucide-react';

export default function PlayersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedTeam, setSelectedTeam] = useState('All');

  const allPlayers = teams.flatMap(team => 
    team.players.map(player => ({
      ...player,
      teamId: team.id,
      teamName: team.name,
      teamShortName: team.shortName,
      teamColors: team.colors
    }))
  );

  const filteredPlayers = allPlayers.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'All' || player.role === selectedRole;
    const matchesTeam = selectedTeam === 'All' || player.teamId === selectedTeam;
    return matchesSearch && matchesRole && matchesTeam;
  });

  const roles = ['All', 'Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper'];
  
  const roleColors: { [key: string]: string } = {
    'Batsman': 'bg-blue-100 text-blue-700 border-blue-200',
    'Bowler': 'bg-red-100 text-red-700 border-red-200',
    'All-rounder': 'bg-green-100 text-green-700 border-green-200',
    'Wicketkeeper': 'bg-purple-100 text-purple-700 border-purple-200',
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-blue-100 p-4 rounded-full mb-4">
            <User className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            All Players
          </h1>
          <p className="text-xl text-gray-600">
            {allPlayers.length} talented cricketers competing in TSL 2024
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-gray-600 mr-2" />
            <h3 className="text-lg font-semibold">Filter Players</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Role Filter */}
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              {roles.map(role => (
                <option key={role} value={role}>{role === 'All' ? 'All Roles' : role}</option>
              ))}
            </select>

            {/* Team Filter */}
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
            >
              <option value="All">All Teams</option>
              {teams.map(team => (
                <option key={team.id} value={team.id}>{team.name}</option>
              ))}
            </select>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredPlayers.length} of {allPlayers.length} players
          </div>
        </div>

        {/* Players Grid */}
        {filteredPlayers.length === 0 ? (
          <div className="text-center py-16">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No players found matching your criteria</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlayers.map((player) => (
              <div 
                key={player.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                {/* Team Color Header */}
                <div 
                  className="h-24 flex items-center justify-between px-6 relative"
                  style={{ 
                    background: `linear-gradient(135deg, ${player.teamColors.primary}, ${player.teamColors.secondary})` 
                  }}
                >
                  <div className="text-white">
                    <div className="text-sm font-medium opacity-90">{player.teamName}</div>
                    <div className="text-2xl font-bold">{player.teamShortName}</div>
                  </div>
                  <div className="bg-white text-gray-800 w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-lg">
                    {player.jerseyNumber}
                  </div>
                </div>

                {/* Player Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {player.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full border ${roleColors[player.role]}`}>
                      {player.role}
                    </span>
                    <span className="text-sm text-gray-500">
                      #{player.jerseyNumber}
                    </span>
                  </div>

                  {player.contact && (
                    <div className="mt-4 pt-4 border-t text-sm text-gray-600">
                      📞 {player.contact}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats Summary */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Player Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {roles.slice(1).map(role => {
              const count = allPlayers.filter(p => p.role === role).length;
              const percentage = ((count / allPlayers.length) * 100).toFixed(1);
              return (
                <div key={role} className="bg-white rounded-lg p-6 text-center shadow-md">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{count}</div>
                  <div className="text-sm text-gray-600 mb-1">{role}{count !== 1 ? 's' : ''}</div>
                  <div className="text-xs text-gray-500">{percentage}%</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
