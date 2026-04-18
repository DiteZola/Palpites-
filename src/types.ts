export type Sport = 'Futebol' | 'Basquete' | 'Tênis' | 'NFL' | 'MMA';

export interface League {
  id: string;
  name: string;
  sport: Sport;
  icon: string;
  volumeScore: number; // 0-100 (Banca/Volume de apostas)
  oddsStability: number; // 0-100 (Baixa variação/Estabilidade)
}

export interface Palpite {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  league: string;
  sport: Sport;
  date: string;
  time: string;
  tip: string;
  odds: number;
  confidence: number;
  analysis: string;
  forma: string;
  h2h: string;
  injuries: string;
  status?: 'hit' | 'miss' | 'pending';
  poissonModel?: string;
  expectedValue?: string;
  marketTrend?: 'up' | 'down' | 'stable';
  aiScore?: number;
  possession?: string;
  weatherFactor?: string;
  h2hDeep?: string;
  expectedGoals?: string;
  riskLevel?: 'Low' | 'Medium' | 'High';
  matchContext?: string;
  leagueVolume?: number;
  leagueStability?: number;
  recentPerformance?: {
    home: number; // 0-100 score
    away: number; // 0-100 score
    details: string; // Ex: "V V D V E"
  };
}

export interface EventDay {
  date: string;
  label: string;
  events: Palpite[];
}

export interface Stats {
  totalTips: number;
  accuracy: number;
  bestLeague: string;
  bestLeagueAccuracy: number;
}
