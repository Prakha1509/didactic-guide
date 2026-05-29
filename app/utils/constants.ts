export const MATCH_CONFIG = {
  OVERS_PER_INNINGS: 16,
  INNINGS_COUNT: 4,
  BALLS_PER_OVER: 6,
  TEAMS: 2,
};

export const SCORING = {
  RUNS: [0, 1, 2, 4],
  WICKET: 'WICKET',
  WIDE: 'WIDE',
  NO_BALL: 'NO_BALL',
};

export const MATCH_STATUS = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  PAUSED: 'PAUSED',
};

export const INNINGS_STATUS = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
};

export const SCREENS = {
  HOME: 'Home',
  MATCH_SETUP: 'MatchSetup',
  LIVE_SCORING: 'LiveScoring',
  SCOREBOARD: 'Scoreboard',
  BATTER_STATS: 'BatterStats',
  BOWLER_STATS: 'BowlerStats',
  ORANGE_CAP: 'OrangeCap',
  PURPLE_CAP: 'PurpleCap',
  MATCH_HISTORY: 'MatchHistory',
  MATCH_RESULT: 'MatchResult',
};

export const COLLECTIONS = {
  MATCHES: 'matches',
  INNINGS: 'innings',
  TEAMS: 'teams',
  PLAYERS: 'players',
  SCORECARDS: 'scorecards',
  ORANGE_CAP: 'orange_cap',
  PURPLE_CAP: 'purple_cap',
};