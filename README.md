# Taronno Super League (TSL) Cricket Tournament Website

A modern, responsive website for the Taronno Super League 2024 cricket tournament. Built with Next.js, TypeScript, and Tailwind CSS.

## 🏏 Features

### Core Features
- **Homepage**: Tournament overview, start date, organizer info, and featured teams
- **Teams Section**: Complete list of all 6 participating teams with detailed profiles
- **Players Directory**: Searchable player database with filtering by role and team
- **Match Fixtures**: Complete schedule with upcoming and completed matches
- **Live Score**: Real-time match updates (ready for API integration)
- **Points Table**: Current tournament standings with win/loss records
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop

### Technical Features
- ⚡ Built with Next.js 14 (App Router)
- 💎 TypeScript for type safety
- 🎨 Tailwind CSS for modern styling
- 📱 Fully responsive design
- 🚀 Static export ready for easy deployment
- 🎯 SEO optimized
- ♿ Accessible design

## 📋 Tournament Details

- **Tournament Name**: Taronno Super League (TSL)
- **Season**: 2024
- **Start Date**: Friday, December 13, 2024 at 7:00 AM
- **Format**: 7-over matches
- **Teams**: 6 teams
- **Organizer**: JuboShomaj
- **Venue**: Taronno Cricket Ground

## 🏆 Participating Teams

1. **Setu Shari House (SSH)**
2. **SS Gadget (SSG)**
3. **Shafin Traders (ST)**
4. **Mokka Shuta Ghor (MSG)**
5. **Israt Telecom (IT)**
6. **Friends Zone (FZ)**

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**
```bash
npm install
# or
yarn install
```

2. **Run development server**
```bash
npm run dev
# or
yarn dev
```

3. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
tsl-cricket/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Homepage
│   ├── teams/               # Teams pages
│   │   ├── page.tsx         # All teams list
│   │   └── [id]/page.tsx    # Individual team detail
│   ├── players/             # Players page
│   ├── matches/             # Match fixtures
│   ├── live-score/          # Live score page
│   ├── points-table/        # Points table
│   └── globals.css          # Global styles
├── components/              # Reusable components
│   ├── Navigation.tsx       # Main navigation
│   └── Footer.tsx          # Footer component
├── data/                    # Data files
│   └── tournamentData.ts   # All teams, players, matches data
├── public/                  # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.js      # Tailwind CSS config
└── next.config.js          # Next.js config
```

## 🎨 Customization

### Updating Team Data

Edit `data/tournamentData.ts`:

```typescript
export const teams: Team[] = [
  {
    id: 'team1',
    name: 'Team Name',
    shortName: 'TN',
    colors: { primary: '#FF6B6B', secondary: '#4ECDC4' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      {
        id: 'p1',
        name: 'Player Name',
        role: 'All-rounder',
        jerseyNumber: 1,
        contact: '+880 1XXX-XXXXXX'
      }
    ]
  }
];
```

### Adding Matches

```typescript
export const matches: Match[] = [
  {
    id: 'match1',
    team1: 'team1',
    team2: 'team2',
    date: '2024-12-13',
    time: '09:00 AM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming', // 'upcoming' | 'live' | 'completed'
  }
];
```

### Updating Match Results

```typescript
{
  id: 'match1',
  // ... other properties
  status: 'completed',
  result: {
    winner: 'team1',
    score: {
      team1: { runs: 75, wickets: 3, overs: 7 },
      team2: { runs: 68, wickets: 6, overs: 7 }
    },
    manOfTheMatch: 'Player Name'
  }
}
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO
git push -u origin main
```

2. **Deploy on Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Click "Deploy"
- Your site will be live at `https://your-site.vercel.app`

### Deploy to Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Netlify**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `out` folder
- Your site will be live!

### Deploy to GitHub Pages

1. **Update `next.config.js`** (if needed for subdirectory)
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/your-repo-name', // Only if deploying to subdirectory
  images: { unoptimized: true },
}
```

2. **Build and export**
```bash
npm run build
```

3. **Deploy the `out` folder** to GitHub Pages

## 🔌 Live Score API Integration

The Live Score page is designed to integrate with cricket scoring APIs. Here are recommended options:

### Option 1: CricHeroes API
```typescript
// Example integration
const fetchLiveScore = async (matchId: string) => {
  const response = await fetch(`https://api.cric heroes.com/v1/matches/${matchId}`);
  return await response.json();
};
```

### Option 2: Custom WebSocket
```typescript
// Real-time updates
const ws = new WebSocket('wss://your-scoring-server.com');
ws.onmessage = (event) => {
  const liveData = JSON.parse(event.data);
  // Update UI with live data
};
```

### Option 3: Manual Update System
Use the included admin-friendly structure to update scores manually through the data file.

## 🎯 Features Roadmap

### Current Features ✅
- Tournament information display
- Team profiles and rosters
- Player directory with search
- Match schedule
- Live score interface
- Points table

### Future Enhancements 🚀
- [ ] Admin panel for score updates
- [ ] Real-time API integration
- [ ] Player statistics tracking
- [ ] Photo gallery
- [ ] Video highlights
- [ ] Social media integration
- [ ] Match predictions
- [ ] Fantasy league
- [ ] Mobile app version

## 🛠️ Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify/GitHub Pages

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is created for the Taronno Super League tournament organized by JuboShomaj.

## 👥 Contact

For questions or support:
- Email: info@tsl.com
- Tournament Organizer: JuboShomaj

## 🙏 Acknowledgments

- JuboShomaj for organizing the tournament
- All players and teams participating in TSL 2024
- Cricket community for their support

---

Built with ❤️ for Taronno Super League 2024
