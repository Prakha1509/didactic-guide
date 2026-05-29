export interface Team {
  id: string;
  name: string;
  players: Player[];
  totalRuns: number;
  totalWickets: number;
}

export interface Player {
  id: string;
  name: string;
  role: 'batter' | 'bowler' | 'allrounder';
  jerseyNumber?: number;
}

export interface Innings {
  id: string;
  matchId: string;
  inningsNumber: number;
  teamId: string;
  teamName: string;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  totalRuns: number;
  totalWickets: number;
  oversCompleted: number;
  ballsInCurrentOver: number;
  currentBatterIndex: number;
  currentBowlerIndex: number;
  scorecards: Scorecard[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Scorecard {
  id: string;
  inningsId: string;
  playerId: string;
  playerName: string;
  runs: number;
  ballsFaced: number;
  fours: number;
  sixes: number;
  isOut: boolean;
  outType?: string;
  bowledBy?: string;
  type: 'batter' | 'bowler';
  createdAt: Date;
  updatedAt: Date;
}

export interface BatterScorecard extends Scorecard {
  strikeRate: number;
}

export interface BowlerScorecard extends Scorecard {
  overs: number;
  runsConceded: number;
  wicketsTaken: number;
  economy: number;
}

export interface Match {
  id: string;
  teamA: Team;
  teamB: Team;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  innings: Innings[];
  tossWinner: string;
  tossDecision: 'bat' | 'bowl';
  result?: {
    winner: string;
    winType: 'runs' | 'wickets';
    margin: number;
    summary: string;
  };
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface LeaderboardEntry {
  id: string;
  playerId: string;
  playerName: string;
  teamId: string;
  teamName: string;
  totalRuns?: number;
  totalWickets?: number;
  matchesPlayed: number;
  averageRuns?: number;
  economy?: number;
}

export interface OrangeCap extends LeaderboardEntry {
  totalRuns: number;
  averageRuns: number;
}

export interface PurpleCap extends LeaderboardEntry {
  totalWickets: number;
  economy: number;
}