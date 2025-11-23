import { Trophy, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold">TSL 2024</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Taronno Super League - Bangladesh's premier 7-over cricket tournament bringing communities together through sports.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/teams" className="text-gray-400 hover:text-blue-400 transition-colors">Teams</a></li>
              <li><a href="/players" className="text-gray-400 hover:text-blue-400 transition-colors">Players</a></li>
              <li><a href="/matches" className="text-gray-400 hover:text-blue-400 transition-colors">Fixtures</a></li>
              <li><a href="/live-score" className="text-gray-400 hover:text-blue-400 transition-colors">Live Score</a></li>
            </ul>
          </div>

          {/* Tournament Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Tournament</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Start: Dec 13, 2024</li>
              <li>Format: 7-over matches</li>
              <li>Teams: 6</li>
              <li>Venue: Taronno Ground</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>info@tsl.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+880 1XXX-XXXXXX</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Taronno Super League. Organized by <span className="font-semibold text-blue-400">JuboShomaj</span></p>
          <p className="mt-2">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
