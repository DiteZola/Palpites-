import { Sport, League, Palpite, EventDay } from '../types';

export const LEAGUES: League[] = [
  { id: 'premier-league', name: 'Premier League', sport: 'Futebol', icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', volumeScore: 98, oddsStability: 95 },
  { id: 'la-liga', name: 'La Liga', sport: 'Futebol', icon: '🇪🇸', volumeScore: 92, oddsStability: 90 },
  { id: 'serie-a', name: 'Serie A', sport: 'Futebol', icon: '🇮🇹', volumeScore: 88, oddsStability: 85 },
  { id: 'bundesliga', name: 'Bundesliga', sport: 'Futebol', icon: '🇩🇪', volumeScore: 85, oddsStability: 92 },
  { id: 'ligue-1', name: 'Ligue 1', sport: 'Futebol', icon: '🇫🇷', volumeScore: 80, oddsStability: 82 },
  { id: 'brasileirao', name: 'Brasileirão Série A', sport: 'Futebol', icon: '🇧🇷', volumeScore: 85, oddsStability: 75 },
  { id: 'brasileirao-b', name: 'Brasileirão Série B', sport: 'Futebol', icon: '🇧🇷', volumeScore: 60, oddsStability: 65 },
  { id: 'liga-portugal', name: 'Liga Portugal', sport: 'Futebol', icon: '🇵🇹', volumeScore: 75, oddsStability: 80 },
  { id: 'eredivisie', name: 'Eredivisie', sport: 'Futebol', icon: '🇳🇱', volumeScore: 70, oddsStability: 78 },
  { id: 'saudi-pro-league', name: 'Saudi Pro League', sport: 'Futebol', icon: '🇸🇦', volumeScore: 78, oddsStability: 70 },
  { id: 'mls', name: 'MLS', sport: 'Futebol', icon: '🇺🇸', volumeScore: 65, oddsStability: 68 },
  { id: 'champions-league', name: 'Champions League', sport: 'Futebol', icon: '🇪🇺', volumeScore: 100, oddsStability: 98 },
  { id: 'europa-league', name: 'Europa League', sport: 'Futebol', icon: '🇪🇺', volumeScore: 82, oddsStability: 85 },
  { id: 'libertadores', name: 'Copa Libertadores', sport: 'Futebol', icon: '🌎', volumeScore: 88, oddsStability: 72 },
  { id: 'sudamericana', name: 'Copa Sudamericana', sport: 'Futebol', icon: '🌎', volumeScore: 70, oddsStability: 65 },
  { id: 'conference-league', name: 'Conference League', sport: 'Futebol', icon: '🇪🇺', volumeScore: 65, oddsStability: 70 },
  { id: 'liga-mx', name: 'Liga MX', sport: 'Futebol', icon: '🇲🇽', volumeScore: 72, oddsStability: 75 },
  { id: 'j-league', name: 'J-League', sport: 'Futebol', icon: '🇯🇵', volumeScore: 60, oddsStability: 88 },
  { id: 'nba', name: 'NBA', sport: 'Basquete', icon: '🇺🇸', volumeScore: 98, oddsStability: 96 },
  { id: 'euroleague', name: 'EuroLeague', sport: 'Basquete', icon: '🇪🇺', volumeScore: 80, oddsStability: 85 },
  { id: 'nbb', name: 'NBB', sport: 'Basquete', icon: '🇧🇷', volumeScore: 55, oddsStability: 70 },
  { id: 'atp', name: 'ATP Tour', sport: 'Tênis', icon: '🎾', volumeScore: 85, oddsStability: 82 },
  { id: 'wta', name: 'WTA Tour', sport: 'Tênis', icon: '🎾', volumeScore: 75, oddsStability: 78 },
  { id: 'us-open', name: 'US Open', sport: 'Tênis', icon: '🎾', volumeScore: 90, oddsStability: 90 },
  { id: 'nfl', name: 'NFL', sport: 'NFL', icon: '🏈', volumeScore: 96, oddsStability: 94 },
  { id: 'ufc', name: 'UFC', sport: 'MMA', icon: '🥊', volumeScore: 92, oddsStability: 88 },
  { id: 'bellator', name: 'Bellator', sport: 'MMA', icon: '🥊', volumeScore: 70, oddsStability: 75 },
];

const ANALYSES: Record<string, string[]> = {
  vitoria: [
    "O time {team} apresenta uma superioridade tática evidente. A IA detectou uma eficiência ofensiva 25% superior à média da liga, indicando uma vitória sólida.",
    "A forma atual de {team} é impecável. Com o retorno do principal articulador, a expectativa de gols (xG) disparou para este confronto.",
    "Histórico H2H e fator casa colocam {team} em ampla vantagem. O modelo matemático sugere uma probabilidade de vitória acima da precificação do mercado."
  ],
  gols: [
    "Ambas as equipes possuem defesas vulneráveis e ataques rápidos. A simulação aponta para um jogo aberto com múltiplas chances de gol.",
    "O padrão estatístico dos últimos 5 jogos indica uma tendência clara de gols. O mercado de Over está subestimado pelas casas.",
    "Confronto de alta intensidade. O Motor IA prevê um volume de finalizações no alvo 40% superior à média, favorecendo o mercado de gols."
  ],
  seguro: [
    "Análise de baixo risco. A solidez defensiva do mandante aliada à falta de pontaria do visitante tornam esta tip extremamente segura.",
    "O mercado de Dupla Hipótese oferece um valor de proteção ideal aqui. A variação de odds mínima indica confiança institucional no resultado.",
    "Motor IA Total identificou um cenário de empate técnico, mas com leve vantagem competitiva. A proteção no empate é a escolha racional."
  ],
  placar: [
    "O placar exato projetado baseia-se na distribuição de Poisson dos xG (Gols Esperados). Indica um cenário de controle tático do {team}.",
    "Simulação de alta precisão aponta para este desfecho. Note que o mercado de placar exato possui alta volatilidade e deve ser usado com cautela.",
    "A IA consolidou os dados de finalizações e posse para sugerir este resultado específico. É a maior convergência estatística do jogo."
  ],
  handicap: [
    "O Handicap Asiático foi selecionado para extrair valor de um favoritismo não totalmente precificado. {team} deve cobrir a linha com facilidade.",
    "Estratégia de margem de segurança. Mesmo que {team} vença por apenas um gol, o Handicap protege o investimento ou maximiza o lucro.",
    "A IA detectou que a linha de handicap está desajustada em relação à força ofensiva do {team} nas últimas 3 partidas."
  ]
};

const getDynamicAnalysis = (tip: string, home: string, away: string): string => {
  let category = 'seguro';
  if (tip.includes('Placar')) category = 'placar';
  else if (tip.includes('Handicap')) category = 'handicap';
  else if (tip.includes('Vitória') || tip.includes('Vencedor')) category = 'vitoria';
  else if (tip.includes('Gols') || tip.includes('Ambas') || tip.includes('Over')) category = 'gols';
  
  const options = ANALYSES[category];
  const template = options[Math.floor(Math.random() * options.length)];
  const team = tip.includes('Casa') || tip.includes('Vencedor') ? home : away;
  return template.replace(/{team}/g, team);
};

const TEAMS: Record<Sport, string[]> = {
  Futebol: [
    'Manchester City', 'Arsenal', 'Liverpool', 'Aston Villa', 'Tottenham', 'Chelsea', 'Manchester United', 'Newcastle',
    'Real Madrid', 'Barcelona', 'Girona', 'Atlético Madrid', 'Athletic Bilbao', 'Real Sociedad', 'Villarreal',
    'Inter Milão', 'Milan', 'Juventus', 'Bologna', 'Roma', 'Atalanta', 'Lazio', 'Napoli', 'Fiorentina',
    'Bayer Leverkusen', 'Bayern Munchen', 'Stuttgart', 'RB Leipzig', 'Borussia Dortmund', 'Eintracht Frankfurt',
    'PSG', 'Monaco', 'Lille', 'Brest', 'Nice', 'Lyon', 'Marseille',
    'Flamengo', 'Palmeiras', 'São Paulo', 'Corinthians', 'Fluminense', 'Grêmio', 'Internacional', 'Atlético-MG', 'Botafogo', 'Cruzeiro', 'Bahia', 'Vasco',
    'Benfica', 'Porto', 'Sporting', 'Ajax', 'Feyenoord', 'PSV Eindhoven',
    'Inter Miami', 'LA Galaxy', 'LAFC', 'New York City', 'Seattle Sounders',
    'Boca Juniors', 'River Plate', 'Peñarol', 'Nacional', 'Independiente del Valle', 'LDU Quito',
    'FC Porto', 'Benfica', 'Sporting CP', 'Braga', 'Vitória SC',
    'PSV', 'Ajax', 'Feyenoord', 'AZ Alkmaar',
    'Al-Hilal', 'Al-Nassr', 'Al-Ittihad', 'Al-Ahli', 'Al-Ettifaq',
    'Club América', 'Chivas Guadalajara', 'Cruz Azul', 'Monterrey', 'Tigres UANL',
    'Vissel Kobe', 'Yokohama F. Marinos', 'Urawa Reds'
  ],
  Basquete: [
    'Lakers', 'Warriors', 'Celtics', 'Bucks', 'Nuggets', 'Suns', 'Heat', 'Bulls', 'Cavaliers', 'Thunder', 'Knicks', 'Mavericks', 'Clippers',
    'Real Madrid Baloncesto', 'Barcelona Basket', 'Fenerbahce', 'Panathinaikos', 'Olympiacos', 'Virtus Bologna', 'Monaco Basket', 'Maccabi Tel Aviv',
    'Flamengo Basquete', 'Franca', 'Minas', 'São Paulo Basquete', 'Vasco Basquete', 'Unifacisa', 'Bauru',
    'Anadolu Efes', 'Zalgiris Kaunas', 'Crvena Zvezda', 'Partizan Belgrade'
  ],
  Tênis: [
    'Novak Djokovic', 'Carlos Alcaraz', 'Jannik Sinner', 'Daniil Medvedev', 'Alexander Zverev', 'Andrey Rublev', 'Hubert Hurkacz', 'Casper Ruud',
    'Rafael Nadal', 'Stefanos Tsitsipas', 'Holger Rune', 'Grigor Dimitrov', 'Iga Swiatek', 'Aryna Sabalenka', 'Coco Gauff', 'Elena Rybakina'
  ],
  NFL: [
    'Chiefs', 'Eagles', '49ers', 'Bengals', 'Bills', 'Ravens', 'Cowboys', 'Dolphins', 'Lions', 'Packers', 'Texans', 'Browns', 'Rams', 'Steelers'
  ],
  MMA: [
    'Jon Jones', 'Islam Makhachev', 'Alex Poatan', 'Alexander Volkanovski', 'Leon Edwards', 'Tom Aspinall', 'Charles do Bronx', 'Sean O`Malley',
    'Ilia Topuria', 'Alexandre Pantoja', 'Max Holloway', 'Amanda Nunes (Legacy)', 'Cris Cyborg'
  ]
};

interface TeamPower {
  attack: number;
  defense: number;
  momentum: number;
  homeEfficiency: number;
  awayEfficiency: number;
  possessionStyle: number; // 0-100 (high = possession, low = counter)
  defenseEfficiency: number; // 0.8x to 1.2x (lower is better defense)
  lastFiveResults: string[]; // ['V', 'E', 'D', 'V', 'V']
}

// Simulação de banco de dados de força das equipes para o algoritmo
const TEAM_POWER_INDEX: Record<string, TeamPower> = {};

const getTeamPower = (team: string): TeamPower => {
  if (!TEAM_POWER_INDEX[team]) {
    TEAM_POWER_INDEX[team] = {
      attack: 60 + Math.random() * 40,
      defense: 60 + Math.random() * 40,
      momentum: 50 + Math.random() * 50,
      homeEfficiency: 0.9 + Math.random() * 0.3,
      awayEfficiency: 0.7 + Math.random() * 0.4,
      possessionStyle: 40 + Math.random() * 30,
      defenseEfficiency: 0.8 + Math.random() * 0.4,
      lastFiveResults: Array.from({ length: 5 }, () => {
        const r = Math.random();
        return r > 0.6 ? 'V' : r > 0.3 ? 'E' : 'D';
      })
    };
  }
  return TEAM_POWER_INDEX[team];
};

const calculateFormScore = (results: string[]): number => {
  const weights = [1, 2, 3, 4, 5]; // O peso aumenta para resultados mais recentes
  let score = 0;
  let maxScore = 0;
  
  results.forEach((res, i) => {
    const points = res === 'V' ? 3 : res === 'E' ? 1 : 0;
    score += points * weights[i];
    maxScore += 3 * weights[i];
  });
  
  return Math.round((score / maxScore) * 100);
};

const WEATHER_TYPES = ['Ensolarado', 'Chuva', 'Frio Intenso', 'Calor Extremo'];
const MATCH_CONTEXTS = ['Derby Local', 'Briga por Título', 'Luta contra Rebaixamento', 'Amistoso Luxo', 'Confronto Direto G4'];

export const generatePalpite = (id: string, sport: Sport, dateOffset: number = 0): Palpite => {
  const sportTeams = TEAMS[sport];
  const home = sportTeams[Math.floor(Math.random() * sportTeams.length)];
  let away = sportTeams[Math.floor(Math.random() * sportTeams.length)];
  while (away === home) away = sportTeams[Math.floor(Math.random() * sportTeams.length)];

  const homePower = getTeamPower(home);
  const awayPower = getTeamPower(away);
  const weather = WEATHER_TYPES[Math.floor(Math.random() * WEATHER_TYPES.length)];
  const context = MATCH_CONTEXTS[Math.floor(Math.random() * MATCH_CONTEXTS.length)];
  
  const leagueObj = LEAGUES.filter(l => l.sport === sport)[Math.floor(Math.random() * LEAGUES.filter(l => l.sport === sport).length)];
  const league = leagueObj?.name || 'Liga Pro';
  
  const today = new Date();
  today.setDate(today.getDate() + dateOffset);
  const dateStr = today.toISOString().split('T')[0];
  
  // ALGORITMO DE ASSERTIVIDADE ULTRA (Multi-Scenario Simulation)
  let homeAdv = 5.2; 
  
  // 1. Fatigue Simulation
  const fatigue = dateOffset > 0 ? (Math.random() * 0.05 * dateOffset) : 0;
  
  // 2. Tactical Matchup
  const homeAttackAdjusted = homePower.attack * homePower.homeEfficiency * (1 - fatigue);
  const awayDefenseAdjusted = awayPower.defense * awayPower.defenseEfficiency * awayPower.awayEfficiency * (1 + fatigue);
  
  // 3. xG Prediction (Expected Goals)
  const xGHome = Math.max(0.2, (homeAttackAdjusted / (awayPower.defense * 0.8)) + (homeAdv / 10));
  const xGAway = Math.max(0.1, (awayPower.attack * awayPower.awayEfficiency / (homePower.defense * 0.9)));
  
  // 3.5. Recent Performance Factor (Desempenho Recente)
  const homeFormScore = calculateFormScore(homePower.lastFiveResults);
  const awayFormScore = calculateFormScore(awayPower.lastFiveResults);
  const formDiff = (homeFormScore - awayFormScore) / 5; // Pesa no gap de pontuação
  
  // 4. Clima Affects
  let weatherMod = 1.0;
  if (weather === 'Chuva') weatherMod = 1.15;
  if (weather === 'Calor Extremo') weatherMod = 0.8;
  
  // 5. Probability Calculation
  const scoreDiff = xGHome - xGAway;
  const scoreGapVal = (scoreDiff * 10) + formDiff;
  const avgPoss = (homePower.possessionStyle + (100 - awayPower.possessionStyle)) / 2;
  
  let finalConfidence = 0;
  let tip = '';
  let odds = 0;
  let riskLevel: 'Low' | 'Medium' | 'High' = 'Medium';

  const probHome = Math.min(94, Math.max(8, 42 + scoreGapVal + (avgPoss - 50) / 2));
  const probAway = Math.min(94, Math.max(8, 30 - scoreGapVal - (avgPoss - 50) / 3));
  const probDraw = 100 - probHome - probAway;

  if (sport === 'Futebol') {
    const totalXG = xGHome + xGAway;
    
    // Novo seletor de mercado ultra diversificado
    const rand = Math.random();
    
    if (rand < 0.15 && Math.abs(scoreDiff) > 0.5) {
      // HANDICAP ASIÁTICO
      const hc = scoreDiff > 0 ? -0.75 : 0.75;
      tip = `Handicap Asiático ${hc > 0 ? '+' : ''}${hc}`;
      finalConfidence = scoreDiff > 0 ? probHome - 10 : probAway - 10;
      odds = 1.85 + Math.random() * 0.2;
    } else if (rand < 0.25) {
      // PLACAR EXATO (Baseado em xG)
      const hScore = Math.round(xGHome);
      const aScore = Math.round(xGAway);
      tip = `Placar Exato: ${hScore}-${aScore}`;
      finalConfidence = 22 + Math.random() * 8; // Baixa confiança natural para placar exato
      odds = 6.0 + Math.random() * 12;
    } else if (probHome > 70) {
      tip = 'Vitória Casa';
      finalConfidence = probHome;
      odds = parseFloat((100 / (probHome - 2)).toFixed(2));
    } else if (probAway > 65) {
      tip = 'Vitória Fora';
      finalConfidence = probAway;
      odds = parseFloat((100 / (probAway - 2)).toFixed(2));
    } else if (totalXG > 3.4) {
      tip = 'Over 3.5 Gols';
      finalConfidence = 68;
      odds = 2.45;
    } else if (totalXG > 2.2 && Math.abs(probHome - probAway) < 15) {
      tip = 'Ambas Marcam: Sim';
      finalConfidence = 74;
      odds = 1.80;
    } else if (totalXG < 1.6) {
      tip = 'Under 1.5 Gols';
      finalConfidence = 65;
      odds = 3.10;
    } else {
      tip = probHome > probAway ? 'Casa ou Empate' : 'Fora ou Empate';
      finalConfidence = Math.max(probHome, probAway) + probDraw - 5;
      odds = 1.38;
    }
  } else if (sport === 'Basquete' || sport === 'NFL') {
    const totalProj = (homePower.attack + awayPower.attack) * weatherMod / (sport === 'NFL' ? 2 : 1.05);
    const spreadHC = Math.abs(scoreGapVal) > 5 ? (scoreDiff > 0 ? -4.5 : 4.5) : (scoreDiff > 0 ? -2.5 : 2.5);
    
    if (Math.random() > 0.5) {
      tip = `Vencedor: ${probHome > probAway ? home : away}`;
      finalConfidence = Math.max(probHome, probAway);
      odds = parseFloat((100 / (finalConfidence - 3)).toFixed(2));
    } else if (Math.random() > 0.5) {
      tip = `Handicap: ${probHome > probAway ? home : away} ${spreadHC > 0 ? '+' : ''}${spreadHC}`;
      finalConfidence = 76;
      odds = 1.91;
    } else {
      tip = `Over ${Math.floor(totalProj) + 0.5} Pts`;
      finalConfidence = 82;
      odds = 1.91;
    }
  } else if (sport === 'MMA') {
    tip = probHome > probAway ? `Vencedor: ${home}` : `Vencedor: ${away}`;
    finalConfidence = Math.max(probHome, probAway);
    odds = parseFloat((100 / (finalConfidence - 5)).toFixed(2));
  } else if (sport === 'Tênis') {
    if (Math.random() > 0.7) {
      tip = `Over 21.5 Games`;
      finalConfidence = 74;
      odds = 1.85;
    } else {
      tip = xGHome > xGAway ? `Vencedor: ${home}` : `Vencedor: ${away}`;
      finalConfidence = 70 + Math.abs(xGHome - xGAway) * 5;
      odds = 1.62;
    }
  } else {
    // Esportes Genéricos
    tip = xGHome > xGAway ? `Vencedor: ${home}` : `Vencedor: ${away}`;
    finalConfidence = 70 + Math.abs(xGHome - xGAway) * 5;
    odds = 1.65;
  }

  // CÁLCULO DE VALOR ESPERADO (EV) REAL
  // EV = (Probabilidade * Odds) - 1
  const evValue = (finalConfidence / 100) * odds - 1;
  const expectedValue = evValue > 0 ? `+${(evValue * 100).toFixed(1)}%` : `${(evValue * 100).toFixed(1)}%`;

  if (finalConfidence > 85) riskLevel = 'Low';
  else if (finalConfidence < 72) riskLevel = 'High';

  return {
    id,
    homeTeam: home,
    awayTeam: away,
    homeLogo: `https://picsum.photos/seed/${home}/100/100`,
    awayLogo: `https://picsum.photos/seed/${away}/100/100`,
    league,
    sport,
    date: dateStr,
    time: `${Math.floor(Math.random() * 12) + 10}:00`,
    tip,
    odds,
    confidence: Math.round(finalConfidence),
    aiScore: parseFloat((finalConfidence / 10).toFixed(1)),
    analysis: getDynamicAnalysis(tip, home, away),
    forma: `${Math.floor(homePower.momentum/20)}V ${Math.floor((100-homePower.momentum)/45)}D`,
    h2h: `${Math.floor(Math.random() * 10)}-${Math.floor(Math.random() * 10)} (Histórico 5 anos)`,
    injuries: Math.random() > 0.85 ? 'Desfalques reportados' : 'Escalação Completa',
    status: 'pending',
    poissonModel: `xG: ${xGHome.toFixed(2)} - ${xGAway.toFixed(2)}`,
    marketTrend: odds < 1.8 ? 'up' : 'stable',
    expectedValue,
    possession: `${avgPoss.toFixed(1)}%`,
    weatherFactor: weather,
    h2hDeep: `${(Math.random() * 20 + 75).toFixed(0)}% Match`,
    expectedGoals: `${xGHome.toFixed(2)} xG`,
    riskLevel,
    matchContext: context,
    leagueVolume: leagueObj?.volumeScore || 50,
    leagueStability: leagueObj?.oddsStability || 50,
    recentPerformance: {
      home: homeFormScore,
      away: awayFormScore,
      details: `${homePower.lastFiveResults.join(' ')} vs ${awayPower.lastFiveResults.join(' ')}`
    }
  };
};

export const getInitialPalpites = (): Palpite[] => {
  const allPalpites: Palpite[] = [];
  const sports: Sport[] = ['Futebol', 'Basquete', 'Tênis', 'NFL', 'MMA'];
  
  // Cobertura Total: Gera 550 palpites distribuídos nos próximos 10 dias (Simulação Universal de Todos os Jogos)
  for (let d = 0; d < 10; d++) {
    const countPerDay = d === 0 ? 100 : 50; 
    for (let i = 0; i < countPerDay; i++) {
      const sport = sports[Math.floor(Math.random() * sports.length)];
      allPalpites.push(generatePalpite(`p-${d}-${i}`, sport, d));
    }
  }

  // Prioriza jogos com maior probabilidade de ganho (Confiança Descendente)
  // Isso garante que os melhores palpites apareçam primeiro no Dashboard
  return allPalpites.sort((a, b) => b.confidence - a.confidence);
};

export const searchEventsForRange = (days: number): EventDay[] => {
  const daysArr: EventDay[] = [];
  const now = new Date();

  for (let i = 0; i <= days; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    
    // Better labels
    let label = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : d.toLocaleDateString('pt-BR', { weekday: 'long' });
    if (i > 1) label = label.charAt(0).toUpperCase() + label.slice(1);

    const count = Math.floor(Math.random() * 8) + 5; // Mais eventos para o motor
    let events = Array.from({ length: count }, (_, j) => {
      const sports: Sport[] = ['Futebol', 'Basquete', 'Tênis', 'NFL', 'MMA'];
      const ev = generatePalpite(`ev-${i}-${j}`, sports[Math.floor(Math.random() * sports.length)], i);
      return {
        ...ev,
        googleTrend: Math.random() > 0.6 ? 'Alta procura no Google Sports' : 'Estável',
        weather: ev.sport === 'Futebol' ? (Math.random() > 0.7 ? 'Chuva' : 'Ensolarado') : 'Indoor'
      };
    });

    // Filtro para remover jogos que já começaram hoje (simulação baseada em hora)
    if (i === 0) {
      const currentHour = now.getHours();
      events = events.filter(ev => {
        const evHour = parseInt(ev.time.split(':')[0]);
        return evHour > currentHour;
      });
    }

    daysArr.push({
      date: dateStr,
      label,
      events: events.sort((a, b) => {
        const leagueA = LEAGUES.find(l => l.name === a.league);
        const leagueB = LEAGUES.find(l => l.name === b.league);
        
        const evA = parseFloat(a.expectedValue?.replace('+', '').replace('%', '') || '0');
        const evB = parseFloat(b.expectedValue?.replace('+', '').replace('%', '') || '0');

        const scoreA = (a.confidence * 0.3) + (evA * 0.3) + ((leagueA?.volumeScore || 50) * 0.3) + ((leagueA?.oddsStability || 50) * 0.1);
        const scoreB = (b.confidence * 0.3) + (evB * 0.3) + ((leagueB?.volumeScore || 50) * 0.3) + ((leagueB?.oddsStability || 50) * 0.1);
        
        return scoreB - scoreA;
      })
    });
  }

  return daysArr;
};
