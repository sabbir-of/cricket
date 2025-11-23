// Tournament Data for Taronno Super League (TSL)

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';
  jerseyNumber: number;
  contact?: string;
  stats?: {
    matches: number;
    runs: number;
    wickets: number;
    sixes: number;
    fours: number;
    strikeRate: number;
  };
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  players: Player[];
  colors: {
    primary: string;
    secondary: string;
  };
  wins: number;
  losses: number;
  points: number;
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
  date: string;
  time: string;
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  result?: {
    winner: string;
    score: {
      team1: { runs: number; wickets: number; overs: number };
      team2: { runs: number; wickets: number; overs: number };
    };
    manOfTheMatch?: string;
  };
}

// Teams and Players Data
export const teams: Team[] = [
  {
    id: 'team1',
    name: 'Setu Shari House',
    shortName: 'SSH',
    colors: { primary: '#FF6B6B', secondary: '#4ECDC4' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p1', name: 'Rafi', role: 'All-rounder', jerseyNumber: 1 },
      { id: 'p2', name: 'Nayem', role: 'Batsman', jerseyNumber: 2 },
      { id: 'p3', name: 'Shojib', role: 'Bowler', jerseyNumber: 3 },
      { id: 'p4', name: 'Sabbir', role: 'All-rounder', jerseyNumber: 4 },
      { id: 'p5', name: 'Diganto', role: 'Batsman', jerseyNumber: 5 },
      { id: 'p6', name: 'Siam', role: 'Wicketkeeper', jerseyNumber: 6 },
    ],
  },
  {
    id: 'team2',
    name: 'SS Gadget',
    shortName: 'SSG',
    colors: { primary: '#4ECDC4', secondary: '#FF6B6B' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p7', name: 'Emran', role: 'Batsman', jerseyNumber: 7 },
      { id: 'p8', name: 'Arif', role: 'All-rounder', jerseyNumber: 8 },
      { id: 'p9', name: 'Moshiur', role: 'Bowler', jerseyNumber: 9 },
      { id: 'p10', name: 'Ridan', role: 'Batsman', jerseyNumber: 10 },
      { id: 'p11', name: 'Mizan', role: 'All-rounder', jerseyNumber: 11 },
      { id: 'p12', name: 'Rabby', role: 'Wicketkeeper', jerseyNumber: 12 },
    ],
  },
  {
    id: 'team3',
    name: 'Shafin Traders',
    shortName: 'ST',
    colors: { primary: '#FFD93D', secondary: '#6BCB77' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p13', name: 'Arafat', role: 'Batsman', jerseyNumber: 13 },
      { id: 'p14', name: 'Deep', role: 'All-rounder', jerseyNumber: 14 },
      { id: 'p15', name: 'Rafi jr', role: 'Bowler', jerseyNumber: 15 },
      { id: 'p16', name: 'Asadulla', role: 'Batsman', jerseyNumber: 16 },
      { id: 'p17', name: 'Shohag', role: 'All-rounder', jerseyNumber: 17 },
      { id: 'p18', name: 'Robin', role: 'Wicketkeeper', jerseyNumber: 18 },
    ],
  },
  {
    id: 'team4',
    name: 'Mokka Shuta Ghor',
    shortName: 'MSG',
    colors: { primary: '#A388EE', secondary: '#FFB4B4' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p19', name: 'Ali', role: 'Batsman', jerseyNumber: 19 },
      { id: 'p20', name: 'Rejoan', role: 'All-rounder', jerseyNumber: 20 },
      { id: 'p21', name: 'Rubel', role: 'Bowler', jerseyNumber: 21 },
      { id: 'p22', name: 'Rakib Rayhan', role: 'Batsman', jerseyNumber: 22 },
      { id: 'p23', name: 'Torikul', role: 'All-rounder', jerseyNumber: 23 },
      { id: 'p24', name: 'Jihad', role: 'Wicketkeeper', jerseyNumber: 24 },
    ],
  },
  {
    id: 'team5',
    name: 'Israt Telecom',
    shortName: 'IT',
    colors: { primary: '#F76C6C', secondary: '#374785' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p25', name: 'Mehedi', role: 'Batsman', jerseyNumber: 25 },
      { id: 'p26', name: 'Imran', role: 'All-rounder', jerseyNumber: 26 },
      { id: 'p27', name: 'Rakib', role: 'Bowler', jerseyNumber: 27 },
      { id: 'p28', name: 'Niloy', role: 'Batsman', jerseyNumber: 28 },
      { id: 'p29', name: 'Shayed', role: 'All-rounder', jerseyNumber: 29 },
      { id: 'p30', name: 'Jony', role: 'Wicketkeeper', jerseyNumber: 30 },
    ],
  },
  {
    id: 'team6',
    name: 'Friends Zone',
    shortName: 'FZ',
    colors: { primary: '#24A19C', secondary: '#E65F5C' },
    wins: 0,
    losses: 0,
    points: 0,
    players: [
      { id: 'p31', name: 'Rifat', role: 'Batsman', jerseyNumber: 31 },
      { id: 'p32', name: 'Riyad', role: 'All-rounder', jerseyNumber: 32 },
      { id: 'p33', name: 'Shuvo jr', role: 'Bowler', jerseyNumber: 33 },
      { id: 'p34', name: 'Shuvo godi', role: 'Batsman', jerseyNumber: 34 },
      { id: 'p35', name: 'Jubayer', role: 'All-rounder', jerseyNumber: 35 },
      { id: 'p36', name: 'Shuvo boro', role: 'Wicketkeeper', jerseyNumber: 36 },
    ],
  },
];

// Additional players from columns G-K (reserve players or distributed across teams)
export const additionalPlayers = [
  // Column G
  { name: 'Junayed', role: 'All-rounder' },
  { name: 'Jubayer junayed', role: 'Batsman' },
  { name: 'Sijan', role: 'Bowler' },
  { name: 'Bayozit', role: 'All-rounder' },
  { name: 'Abdullah', role: 'Batsman' },
  { name: 'Tamim', role: 'Wicketkeeper' },
  // Column H
  { name: 'Pizush', role: 'Batsman' },
  { name: 'Johirul', role: 'All-rounder' },
  { name: 'Porag', role: 'Bowler' },
  { name: 'Marufbillah', role: 'Batsman' },
  { name: 'Saiful', role: 'All-rounder' },
  { name: 'Shiplu', role: 'Wicketkeeper' },
  // Column I
  { name: 'Opu', role: 'Batsman' },
  { name: 'Orko', role: 'All-rounder' },
  { name: 'Jabed', role: 'Bowler' },
  { name: 'Shomir', role: 'Batsman' },
  { name: 'Naim Rayhan', role: 'All-rounder' },
  { name: 'Manik', role: 'Wicketkeeper' },
  // Column J
  { name: 'Nishad', role: 'Batsman' },
  { name: 'Junayed jr', role: 'All-rounder' },
  { name: 'Rayhan', role: 'Bowler' },
  { name: 'Habib', role: 'Batsman' },
  { name: 'Yeamin', role: 'All-rounder' },
  { name: 'Ashfaq', role: 'Wicketkeeper' },
  // Column K
  { name: 'Shehab', role: 'Batsman' },
  { name: 'Sanim', role: 'All-rounder' },
  { name: 'Arafat jr', role: 'Bowler' },
  { name: 'Sohrab', role: 'Batsman' },
  { name: 'Hasan', role: 'All-rounder' },
  { name: 'Yeasin', role: 'Wicketkeeper' },
];

// Match Schedule
export const matches: Match[] = [
  {
    id: 'match1',
    team1: 'team1',
    team2: 'team2',
    date: '2024-12-13',
    time: '09:00 AM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
  {
    id: 'match2',
    team1: 'team3',
    team2: 'team4',
    date: '2024-12-13',
    time: '11:00 AM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
  {
    id: 'match3',
    team1: 'team5',
    team2: 'team6',
    date: '2024-12-13',
    time: '01:00 PM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
  {
    id: 'match4',
    team1: 'team1',
    team2: 'team3',
    date: '2024-12-14',
    time: '09:00 AM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
  {
    id: 'match5',
    team1: 'team2',
    team2: 'team4',
    date: '2024-12-14',
    time: '11:00 AM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
  {
    id: 'match6',
    team1: 'team5',
    team2: 'team1',
    date: '2024-12-14',
    time: '01:00 PM',
    venue: 'Taronno Cricket Ground',
    status: 'upcoming',
  },
];

// Tournament Information
export const tournamentInfo = {
  name: 'Taronno Super League',
  shortName: 'TSL',
  season: '2024',
  startDate: '2024-12-13',
  startTime: '07:00 AM',
  organizer: 'JuboShomaj',
  format: '7-over matches',
  venue: 'Taronno Cricket Ground',
  description: 'Experience the thrill of cricket at its finest! The Taronno Super League brings together the best local talent in an action-packed tournament featuring 6 competitive teams battling it out in fast-paced 7-over matches.',
  rules: [
    '7 overs per innings',
    'Maximum 2 overs per bowler',
    '6 players per team on field',
    'No-ball and wide count as 2 runs',
    'Strategic timeout allowed',
  ],
};
