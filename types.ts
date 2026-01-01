
export interface Team {
  id: string;
  name: string;
  flag: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  stadium: string;
  group: string;
  status: 'upcoming' | 'live' | 'finished';
  actualHomeScore?: number;
  actualAwayScore?: number;
}

export interface Prediction {
  matchId: string;
  homeScore: number;
  awayScore: number;
  pointsEarned?: number;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  totalPoints: number;
  predictions: Record<string, Prediction>;
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  avatar: string;
  points: number;
  exactScores: number;
}
