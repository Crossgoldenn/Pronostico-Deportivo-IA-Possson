import { Sport, Team, Match } from '../types';

export const AVAILABLE_SPORTS: Sport[] = [
  { id: 'Soccer', name: 'Fútbol', icon: '⚽', hasDraw: true },
  { id: 'Basketball', name: 'Baloncesto', icon: '🏀', hasDraw: false },
  { id: 'Baseball', name: 'Béisbol', icon: '⚾', hasDraw: false },
  { id: 'American Football', name: 'Fútbol Americano', icon: '🏈', hasDraw: false },
  { id: 'Tennis', name: 'Tenis', icon: '🎾', hasDraw: false },
];

export const MOCK_TEAMS: Record<string, Team[]> = {
  Soccer: [
    // --- LIGA MX (MÉXICO) ---
    { id: 'mx_1', name: 'Club América', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1680, avgGoalsScored: 2.0, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'D', 'W', 'L'] },
    { id: 'mx_2', name: 'Chivas Guadalajara', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1590, avgGoalsScored: 1.5, avgGoalsConceded: 1.2, recentForm: ['D', 'L', 'W', 'D', 'W'] },
    { id: 'mx_3', name: 'Cruz Azul', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1650, avgGoalsScored: 1.9, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'W', 'D', 'W'] },
    { id: 'mx_4', name: 'Tigres UANL', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1660, avgGoalsScored: 1.8, avgGoalsConceded: 1.1, recentForm: ['W', 'D', 'L', 'W', 'W'] },
    { id: 'mx_5', name: 'CF Monterrey (Rayados)', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1670, avgGoalsScored: 1.9, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'L', 'W', 'D'] },
    { id: 'mx_6', name: 'Pumas UNAM', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1570, avgGoalsScored: 1.5, avgGoalsConceded: 1.3, recentForm: ['L', 'W', 'D', 'W', 'L'] },
    { id: 'mx_7', name: 'CF Pachuca', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1620, avgGoalsScored: 1.7, avgGoalsConceded: 1.2, recentForm: ['W', 'L', 'W', 'W', 'D'] },
    { id: 'mx_8', name: 'Toluca FC', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1640, avgGoalsScored: 2.1, avgGoalsConceded: 1.3, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: 'mx_9', name: 'Santos Laguna', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1530, avgGoalsScored: 1.3, avgGoalsConceded: 1.6, recentForm: ['L', 'D', 'L', 'W', 'L'] },
    { id: 'mx_10', name: 'Club León', sport: 'Soccer', league: 'Liga MX', country: 'México', eloRating: 1560, avgGoalsScored: 1.4, avgGoalsConceded: 1.4, recentForm: ['D', 'W', 'L', 'D', 'W'] },

    // --- LA LIGA (ESPAÑA) ---
    { id: 'es_1', name: 'Real Madrid', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1950, avgGoalsScored: 2.4, avgGoalsConceded: 0.8, recentForm: ['W', 'D', 'W', 'W', 'W'] },
    { id: 'es_2', name: 'FC Barcelona', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1910, avgGoalsScored: 2.3, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: 'es_3', name: 'Atlético de Madrid', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1850, avgGoalsScored: 1.9, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'D', 'W', 'L'] },
    { id: 'es_4', name: 'Athletic Club Bilbao', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1790, avgGoalsScored: 1.7, avgGoalsConceded: 1.0, recentForm: ['W', 'D', 'W', 'L', 'W'] },
    { id: 'es_5', name: 'Real Sociedad', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1770, avgGoalsScored: 1.6, avgGoalsConceded: 1.1, recentForm: ['L', 'W', 'D', 'W', 'D'] },
    { id: 'es_6', name: 'Sevilla FC', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1720, avgGoalsScored: 1.4, avgGoalsConceded: 1.3, recentForm: ['D', 'L', 'W', 'D', 'L'] },
    { id: 'es_7', name: 'Villarreal CF', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1760, avgGoalsScored: 1.8, avgGoalsConceded: 1.4, recentForm: ['W', 'W', 'L', 'W', 'D'] },
    { id: 'es_8', name: 'Real Betis', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1750, avgGoalsScored: 1.5, avgGoalsConceded: 1.2, recentForm: ['D', 'W', 'W', 'L', 'D'] },
    { id: 'es_9', name: 'Girona FC', sport: 'Soccer', league: 'La Liga', country: 'España', eloRating: 1780, avgGoalsScored: 2.1, avgGoalsConceded: 1.3, recentForm: ['W', 'L', 'W', 'W', 'L'] },

    // --- PREMIER LEAGUE (INGLATERRA) ---
    { id: 'uk_1', name: 'Manchester City', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1940, avgGoalsScored: 2.5, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'W', 'D', 'L'] },
    { id: 'uk_2', name: 'Arsenal FC', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1910, avgGoalsScored: 2.2, avgGoalsConceded: 0.8, recentForm: ['W', 'W', 'D', 'W', 'W'] },
    { id: 'uk_3', name: 'Liverpool FC', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1920, avgGoalsScored: 2.3, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'W', 'W', 'D'] },
    { id: 'uk_4', name: 'Chelsea FC', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1800, avgGoalsScored: 1.8, avgGoalsConceded: 1.2, recentForm: ['D', 'W', 'L', 'W', 'D'] },
    { id: 'uk_5', name: 'Manchester United', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1770, avgGoalsScored: 1.6, avgGoalsConceded: 1.4, recentForm: ['L', 'W', 'D', 'L', 'W'] },
    { id: 'uk_6', name: 'Tottenham Hotspur', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1810, avgGoalsScored: 2.0, avgGoalsConceded: 1.5, recentForm: ['W', 'L', 'W', 'L', 'W'] },
    { id: 'uk_7', name: 'Aston Villa', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1820, avgGoalsScored: 2.0, avgGoalsConceded: 1.2, recentForm: ['W', 'W', 'L', 'D', 'W'] },
    { id: 'uk_8', name: 'Newcastle United', sport: 'Soccer', league: 'English Premier League', country: 'Inglaterra', eloRating: 1800, avgGoalsScored: 1.9, avgGoalsConceded: 1.3, recentForm: ['W', 'D', 'W', 'W', 'L'] },

    // --- SERIE A (ITALIA) ---
    { id: 'it_1', name: 'Inter Milan', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1880, avgGoalsScored: 2.2, avgGoalsConceded: 0.7, recentForm: ['W', 'W', 'D', 'W', 'W'] },
    { id: 'it_2', name: 'AC Milan', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1810, avgGoalsScored: 1.8, avgGoalsConceded: 1.1, recentForm: ['W', 'L', 'W', 'D', 'W'] },
    { id: 'it_3', name: 'Juventus FC', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1830, avgGoalsScored: 1.7, avgGoalsConceded: 0.8, recentForm: ['W', 'D', 'D', 'W', 'W'] },
    { id: 'it_4', name: 'SSC Napoli', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1820, avgGoalsScored: 1.9, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'W', 'L', 'D'] },
    { id: 'it_5', name: 'AS Roma', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1760, avgGoalsScored: 1.6, avgGoalsConceded: 1.2, recentForm: ['D', 'W', 'L', 'W', 'D'] },
    { id: 'it_6', name: 'Atalanta BC', sport: 'Soccer', league: 'Serie A', country: 'Italia', eloRating: 1840, avgGoalsScored: 2.1, avgGoalsConceded: 1.1, recentForm: ['W', 'W', 'W', 'D', 'L'] },

    // --- BUNDESLIGA (ALEMANIA) ---
    { id: 'de_1', name: 'Bayern Munich', sport: 'Soccer', league: 'Bundesliga', country: 'Alemania', eloRating: 1910, avgGoalsScored: 2.6, avgGoalsConceded: 1.1, recentForm: ['W', 'L', 'W', 'W', 'W'] },
    { id: 'de_2', name: 'Bayer Leverkusen', sport: 'Soccer', league: 'Bundesliga', country: 'Alemania', eloRating: 1900, avgGoalsScored: 2.5, avgGoalsConceded: 0.8, recentForm: ['W', 'W', 'W', 'D', 'W'] },
    { id: 'de_3', name: 'Borussia Dortmund', sport: 'Soccer', league: 'Bundesliga', country: 'Alemania', eloRating: 1830, avgGoalsScored: 2.0, avgGoalsConceded: 1.3, recentForm: ['W', 'W', 'L', 'D', 'W'] },
    { id: 'de_4', name: 'RB Leipzig', sport: 'Soccer', league: 'Bundesliga', country: 'Alemania', eloRating: 1820, avgGoalsScored: 2.1, avgGoalsConceded: 1.2, recentForm: ['W', 'D', 'W', 'W', 'L'] },

    // --- LIGUE 1 (FRANCIA) ---
    { id: 'fr_1', name: 'Paris Saint-Germain', sport: 'Soccer', league: 'Ligue 1', country: 'Francia', eloRating: 1880, avgGoalsScored: 2.5, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: 'fr_2', name: 'AS Monaco', sport: 'Soccer', league: 'Ligue 1', country: 'Francia', eloRating: 1780, avgGoalsScored: 1.9, avgGoalsConceded: 1.2, recentForm: ['W', 'D', 'W', 'W', 'L'] },
    { id: 'fr_3', name: 'Olympique de Marseille', sport: 'Soccer', league: 'Ligue 1', country: 'Francia', eloRating: 1750, avgGoalsScored: 1.7, avgGoalsConceded: 1.3, recentForm: ['L', 'W', 'D', 'W', 'W'] },

    // --- CONMEBOL / MLS ---
    { id: 'sa_1', name: 'Boca Juniors', sport: 'Soccer', league: 'Liga Argentina', country: 'Argentina', eloRating: 1680, avgGoalsScored: 1.6, avgGoalsConceded: 0.9, recentForm: ['W', 'W', 'D', 'L', 'W'] },
    { id: 'sa_2', name: 'River Plate', sport: 'Soccer', league: 'Liga Argentina', country: 'Argentina', eloRating: 1720, avgGoalsScored: 1.8, avgGoalsConceded: 0.8, recentForm: ['W', 'W', 'W', 'D', 'D'] },
    { id: 'sa_3', name: 'Flamengo', sport: 'Soccer', league: 'Brasileirão', country: 'Brasil', eloRating: 1740, avgGoalsScored: 1.9, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: 'sa_4', name: 'Palmeiras', sport: 'Soccer', league: 'Brasileirão', country: 'Brasil', eloRating: 1750, avgGoalsScored: 1.8, avgGoalsConceded: 0.8, recentForm: ['W', 'D', 'W', 'W', 'L'] },
    { id: 'us_1', name: 'Inter Miami CF', sport: 'Soccer', league: 'MLS', country: 'EE.UU.', eloRating: 1690, avgGoalsScored: 2.2, avgGoalsConceded: 1.4, recentForm: ['W', 'W', 'W', 'D', 'W'] },
    { id: 'us_2', name: 'LAFC (Los Angeles FC)', sport: 'Soccer', league: 'MLS', country: 'EE.UU.', eloRating: 1650, avgGoalsScored: 1.9, avgGoalsConceded: 1.2, recentForm: ['W', 'L', 'W', 'W', 'D'] }
  ],
  Basketball: [
    { id: '201', name: 'Los Angeles Lakers', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1720, avgGoalsScored: 114.5, avgGoalsConceded: 110.2, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: '202', name: 'Boston Celtics', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1840, avgGoalsScored: 120.0, avgGoalsConceded: 107.5, recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: '203', name: 'Golden State Warriors', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1690, avgGoalsScored: 115.2, avgGoalsConceded: 113.0, recentForm: ['L', 'W', 'W', 'L', 'W'] },
    { id: '204', name: 'Denver Nuggets', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1800, avgGoalsScored: 116.8, avgGoalsConceded: 109.4, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: '205', name: 'Milwaukee Bucks', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1760, avgGoalsScored: 118.2, avgGoalsConceded: 114.1, recentForm: ['W', 'L', 'W', 'W', 'L'] },
    { id: '206', name: 'Dallas Mavericks', sport: 'Basketball', league: 'NBA', country: 'EE.UU.', eloRating: 1750, avgGoalsScored: 116.0, avgGoalsConceded: 112.5, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '207', name: 'Real Madrid Baloncesto', sport: 'Basketball', league: 'EuroLeague', country: 'España', eloRating: 1780, avgGoalsScored: 89.5, avgGoalsConceded: 81.0, recentForm: ['W', 'W', 'W', 'W', 'L'] },
    { id: '208', name: 'FC Barcelona Basket', sport: 'Basketball', league: 'EuroLeague', country: 'España', eloRating: 1740, avgGoalsScored: 85.2, avgGoalsConceded: 80.1, recentForm: ['W', 'L', 'W', 'W', 'W'] }
  ],
  Baseball: [
    { id: '301', name: 'New York Yankees', sport: 'Baseball', league: 'MLB', country: 'EE.UU.', eloRating: 1710, avgGoalsScored: 5.3, avgGoalsConceded: 4.0, recentForm: ['W', 'L', 'W', 'W', 'L'] },
    { id: '302', name: 'Los Angeles Dodgers', sport: 'Baseball', league: 'MLB', country: 'EE.UU.', eloRating: 1780, avgGoalsScored: 5.9, avgGoalsConceded: 3.7, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '303', name: 'Houston Astros', sport: 'Baseball', league: 'MLB', country: 'EE.UU.', eloRating: 1720, avgGoalsScored: 5.1, avgGoalsConceded: 4.1, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: '304', name: 'Boston Red Sox', sport: 'Baseball', league: 'MLB', country: 'EE.UU.', eloRating: 1650, avgGoalsScored: 4.8, avgGoalsConceded: 4.5, recentForm: ['L', 'W', 'L', 'W', 'W'] },
    { id: '305', name: 'Atlanta Braves', sport: 'Baseball', league: 'MLB', country: 'EE.UU.', eloRating: 1730, avgGoalsScored: 5.4, avgGoalsConceded: 4.1, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '306', name: 'Diablos Rojos del México', sport: 'Baseball', league: 'LMB', country: 'México', eloRating: 1660, avgGoalsScored: 6.2, avgGoalsConceded: 4.3, recentForm: ['W', 'W', 'W', 'W', 'L'] },
    { id: '307', name: 'Sultanes de Monterrey', sport: 'Baseball', league: 'LMB', country: 'México', eloRating: 1620, avgGoalsScored: 5.6, avgGoalsConceded: 4.6, recentForm: ['W', 'L', 'W', 'W', 'L'] }
  ],
  'American Football': [
    { id: '401', name: 'Kansas City Chiefs', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1830, avgGoalsScored: 27.5, avgGoalsConceded: 17.8, recentForm: ['W', 'W', 'W', 'W', 'L'] },
    { id: '402', name: 'San Francisco 49ers', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1780, avgGoalsScored: 28.1, avgGoalsConceded: 18.5, recentForm: ['W', 'L', 'W', 'W', 'W'] },
    { id: '403', name: 'Dallas Cowboys', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1710, avgGoalsScored: 25.4, avgGoalsConceded: 21.0, recentForm: ['W', 'W', 'L', 'W', 'L'] },
    { id: '404', name: 'Philadelphia Eagles', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1760, avgGoalsScored: 26.2, avgGoalsConceded: 19.8, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '405', name: 'Baltimore Ravens', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1790, avgGoalsScored: 28.4, avgGoalsConceded: 18.2, recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: '406', name: 'Buffalo Bills', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1750, avgGoalsScored: 26.9, avgGoalsConceded: 20.1, recentForm: ['L', 'W', 'W', 'W', 'W'] },
    { id: '407', name: 'Detroit Lions', sport: 'American Football', league: 'NFL', country: 'EE.UU.', eloRating: 1740, avgGoalsScored: 27.2, avgGoalsConceded: 21.5, recentForm: ['W', 'W', 'L', 'W', 'W'] }
  ],
  Tennis: [
    { id: '501', name: 'Carlos Alcaraz', sport: 'Tennis', league: 'ATP Tour', country: 'España', eloRating: 2060, avgGoalsScored: 2.5, avgGoalsConceded: 0.8, recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: '502', name: 'Jannik Sinner', sport: 'Tennis', league: 'ATP Tour', country: 'Italia', eloRating: 2090, avgGoalsScored: 2.6, avgGoalsConceded: 0.7, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '503', name: 'Novak Djokovic', sport: 'Tennis', league: 'ATP Tour', country: 'Serbia', eloRating: 2030, avgGoalsScored: 2.4, avgGoalsConceded: 0.9, recentForm: ['W', 'L', 'W', 'W', 'W'] },
    { id: '504', name: 'Daniil Medvedev', sport: 'Tennis', league: 'ATP Tour', country: 'Mundo', eloRating: 1950, avgGoalsScored: 2.2, avgGoalsConceded: 1.1, recentForm: ['W', 'W', 'L', 'W', 'L'] },
    { id: '505', name: 'Alexander Zverev', sport: 'Tennis', league: 'ATP Tour', country: 'Alemania', eloRating: 1970, avgGoalsScored: 2.3, avgGoalsConceded: 1.0, recentForm: ['W', 'W', 'W', 'L', 'W'] },
    { id: '506', name: 'Iga Swiatek', sport: 'Tennis', league: 'WTA Tour', country: 'Polonia', eloRating: 2040, avgGoalsScored: 2.5, avgGoalsConceded: 0.6, recentForm: ['W', 'W', 'W', 'W', 'W'] },
    { id: '507', name: 'Aryna Sabalenka', sport: 'Tennis', league: 'WTA Tour', country: 'Mundo', eloRating: 2010, avgGoalsScored: 2.4, avgGoalsConceded: 0.8, recentForm: ['W', 'W', 'L', 'W', 'W'] },
    { id: '508', name: 'Coco Gauff', sport: 'Tennis', league: 'WTA Tour', country: 'EE.UU.', eloRating: 1930, avgGoalsScored: 2.1, avgGoalsConceded: 1.0, recentForm: ['W', 'L', 'W', 'W', 'W'] }
  ]
};

/**
 * Searches teams from backend API or local fallback with dynamic creation for custom names
 */
export async function searchTeams(sport: string, query: string): Promise<Team[]> {
  try {
    const res = await fetch(`/api/teams?sport=${encodeURIComponent(sport)}&query=${encodeURIComponent(query)}`);
    if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
      const data = await res.json();
      if (Array.isArray(data.teams) && data.teams.length > 0) {
        return data.teams;
      }
    }
  } catch (e) {
    console.warn('API fallback to local teams search:', e);
  }

  // Fallback local search
  const list = MOCK_TEAMS[sport] || MOCK_TEAMS['Soccer'];
  if (!query.trim()) return list;

  const filtered = list.filter(t => t.name.toLowerCase().includes(query.toLowerCase()));
  if (filtered.length > 0) return filtered;

  // Dynamic team fallback if user typed a custom search query
  const cleanName = query.trim();
  const hash = cleanName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  return [
    {
      id: `custom_${cleanName.toLowerCase().replace(/\s+/g, '_')}_${hash}`,
      name: cleanName,
      sport: sport,
      league: sport === 'Basketball' ? 'NBA / Liga Pro' : sport === 'Baseball' ? 'MLB / Liga Mayor' : sport === 'American Football' ? 'NFL' : sport === 'Tennis' ? 'ATP / WTA Tour' : 'Liga Profesional',
      country: 'Internacional',
      eloRating: 1620 + (hash % 200),
      avgGoalsScored: sport === 'Basketball' ? 108.5 : sport === 'American Football' ? 24.2 : sport === 'Baseball' ? 4.8 : sport === 'Tennis' ? 2.3 : 1.8,
      avgGoalsConceded: sport === 'Basketball' ? 104.0 : sport === 'American Football' ? 21.0 : sport === 'Baseball' ? 4.1 : sport === 'Tennis' ? 0.9 : 1.1,
      recentForm: ['W', 'W', 'D', 'L', 'W']
    },
    ...list
  ];
}

/**
 * Generates or fetches the next fixture for a team
 */
export function getNextMatchForTeam(team: Team, selectedOpponent?: Team): Match {
  const sportList = MOCK_TEAMS[team.sport] || MOCK_TEAMS['Soccer'];
  let opponent = selectedOpponent;

  if (!opponent || opponent.id === team.id) {
    opponent = sportList.find(t => t.id !== team.id) || {
      id: '999',
      name: 'Rival Genérico',
      sport: team.sport,
      league: team.league || 'Liga Principal',
      country: team.country || 'Global',
      eloRating: 1650,
      avgGoalsScored: team.sport === 'Basketball' ? 105 : 1.5,
      avgGoalsConceded: team.sport === 'Basketball' ? 102 : 1.4,
      recentForm: ['D', 'W', 'L', 'W', 'L']
    };
  }

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 3);

  return {
    id: `m_${team.id}_${opponent.id}`,
    homeTeam: team,
    awayTeam: opponent,
    sport: team.sport,
    league: team.league || 'Liga Profesional',
    date: futureDate.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    time: '20:00',
    stadium: team.sport === 'Tennis' ? `Cancha Central - Tour ${team.league}` : `Estadio de ${team.name}`
  };
}
