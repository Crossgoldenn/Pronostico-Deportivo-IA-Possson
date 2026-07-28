export interface Sport {
  id: string;
  name: string;
  icon: string;
  hasDraw: boolean;
}

export interface Team {
  id: string;
  name: string;
  sport: string;
  badge?: string;
  country?: string;
  league?: string;
  recentForm?: string[]; // e.g. ["W", "W", "D", "L", "W"]
  eloRating: number;
  avgGoalsScored: number;
  avgGoalsConceded: number;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  sport: string;
  league: string;
  date: string;
  time?: string;
  stadium?: string;
}

export interface EloResult {
  homeRating: number;
  awayRating: number;
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  expectedScoreHome: number;
  expectedScoreAway: number;
}

export interface PoissonMatrixItem {
  homeGoals: number;
  awayGoals: number;
  probability: number; // percentage, e.g. 12.5
}

export interface PoissonResult {
  homeXG: number;
  awayXG: number;
  matrix: PoissonMatrixItem[];
  over15Prob: number;
  over25Prob: number;
  over35Prob: number;
  bttsProb: number; // Both Teams To Score
  mostLikelyScores: PoissonMatrixItem[];
  unitName?: string;
  statAbbr?: string;
  lineLabels?: {
    over15: string;
    over25: string;
    over35: string;
    btts: string;
  };
}

export interface MonteCarloResult {
  simulationsCount: number;
  homeWinPct: number;
  drawPct: number;
  awayWinPct: number;
  avgHomeGoals: number;
  avgAwayGoals: number;
  topSimulatedScores: { score: string; count: number; pct: number }[];
}

export interface PredictionResult {
  match: Match;
  elo: EloResult;
  poisson: PoissonResult;
  monteCarlo: MonteCarloResult;
  combinedProbabilities: {
    homeWin: number;
    draw: number;
    awayWin: number;
  };
  recommendedPick: {
    title: string;
    description: string;
    confidence: number;
    type: '1X2' | 'Over/Under' | 'BTTS' | 'Score';
  };
  alternativePicks: {
    title: string;
    description: string;
    confidence: number;
  }[];
  generatedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface RubricCheckItem {
  id: string;
  requirement: string;
  whereResolved: string;
  status: 'completed' | 'in_progress';
  notes: string;
}

export interface CommitStep {
  step: number;
  command: string;
  message: string;
  description: string;
  files: string[];
}

export interface CasinoLiveFixture {
  id: string;
  sport: string;
  league: string;
  homeTeam: Team;
  awayTeam: Team;
  matchDateIso: string;
  matchDateFormatted: string;
  matchTimeFormatted: string;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  gameClock?: string;
  bookmaker: string;
  odds: {
    homeWinDecimal: number;
    drawDecimal?: number;
    awayWinDecimal: number;
    homeWinAmerican: string;
    drawAmerican?: string;
    awayWinAmerican: string;
    impliedHomeProb: number;
    impliedAwayProb: number;
  };
}

export interface FBrefStandingItem {
  rank: number;
  team: string;
  matchesPlayed: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  xG: number;
  xGA: number;
  xGDiff: number;
  points: number;
  form: string[];
}

export interface FBrefTopScorer {
  rank: number;
  player: string;
  team: string;
  goals: number;
  assists: number;
  xG: number;
  shotsOnTarget: number;
  penalties: number;
}

export interface FBrefDataResponse {
  league: string;
  season: string;
  fbrefUrl: string;
  source: string;
  standings: FBrefStandingItem[];
  topScorers: FBrefTopScorer[];
  lastMatches: Array<{
    date: string;
    homeTeam: string;
    awayTeam: string;
    score: string;
    homeXG: number;
    awayXG: number;
  }>;
}

