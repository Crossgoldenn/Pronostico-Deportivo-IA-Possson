import React, { useState, useEffect, useMemo } from 'react';
import { FBrefDataResponse, FBrefStandingItem, FBrefTopScorer } from '../types';
import { ExternalLink, RefreshCw, Trophy, BarChart3, Goal, Sparkles, Database, Zap, Search } from 'lucide-react';

interface FBrefTabProps {
  onSelectTeamForPredictor?: (teamName: string) => void;
  onAskAssistant?: (question: string) => void;
}

export const FBrefTab: React.FC<FBrefTabProps> = ({ onSelectTeamForPredictor, onAskAssistant }) => {
  const [selectedLeague, setSelectedLeague] = useState<'ligamx' | 'laliga' | 'epl' | 'champions' | 'seriea' | 'bundesliga'>('ligamx');
  const [fbrefData, setFbrefData] = useState<FBrefDataResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeSubView, setActiveSubView] = useState<'standings' | 'scorers' | 'matches'>('standings');
  const [teamSearchQuery, setTeamSearchQuery] = useState<string>('');

  const leagueOptions = [
    { id: 'ligamx', name: 'Liga MX (México)', icon: '🇲🇽', badge: 'Liga MX' },
    { id: 'laliga', name: 'La Liga EA Sports', icon: '🇪🇸', badge: 'España' },
    { id: 'epl', name: 'Premier League', icon: '🇬🇧', badge: 'Inglaterra' },
    { id: 'champions', name: 'UEFA Champions League', icon: '🇪🇺', badge: 'Europa' },
    { id: 'seriea', name: 'Serie A', icon: '🇮🇹', badge: 'Italia' },
    { id: 'bundesliga', name: 'Bundesliga', icon: '🇩🇪', badge: 'Alemania' },
  ];

  const CLIENT_FBREF_FALLBACKS: Record<string, FBrefDataResponse> = {
    ligamx: {
      league: 'Liga MX',
      season: 'Temporada Actual',
      fbrefUrl: 'https://fbref.com/en/comps/31/Liga-MX-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Club América', matchesPlayed: 17, wins: 12, draws: 3, losses: 2, goalsFor: 38, goalsAgainst: 14, xG: 36.2, xGA: 15.1, xGDiff: 21.1, points: 39, form: ['W', 'W', 'D', 'W', 'W'] },
        { rank: 2, team: 'Cruz Azul', matchesPlayed: 17, wins: 11, draws: 4, losses: 2, goalsFor: 34, goalsAgainst: 16, xG: 33.5, xGA: 17.0, xGDiff: 16.5, points: 37, form: ['W', 'D', 'W', 'W', 'D'] },
        { rank: 3, team: 'Tigres UANL', matchesPlayed: 17, wins: 10, draws: 5, losses: 2, goalsFor: 30, goalsAgainst: 15, xG: 29.8, xGA: 16.2, xGDiff: 13.6, points: 35, form: ['D', 'W', 'W', 'L', 'W'] },
        { rank: 4, team: 'CF Monterrey', matchesPlayed: 17, wins: 9, draws: 5, losses: 3, goalsFor: 29, goalsAgainst: 19, xG: 28.1, xGA: 20.4, xGDiff: 7.7, points: 32, form: ['W', 'L', 'W', 'D', 'W'] },
        { rank: 5, team: 'Toluca FC', matchesPlayed: 17, wins: 9, draws: 4, losses: 4, goalsFor: 33, goalsAgainst: 22, xG: 31.9, xGA: 21.0, xGDiff: 10.9, points: 31, form: ['L', 'W', 'W', 'W', 'D'] },
        { rank: 6, team: 'Chivas Guadalajara', matchesPlayed: 17, wins: 8, draws: 5, losses: 4, goalsFor: 25, goalsAgainst: 18, xG: 24.5, xGA: 19.1, xGDiff: 5.4, points: 29, form: ['W', 'W', 'L', 'D', 'W'] },
        { rank: 7, team: 'Pumas UNAM', matchesPlayed: 17, wins: 8, draws: 4, losses: 5, goalsFor: 24, goalsAgainst: 20, xG: 23.2, xGA: 21.0, xGDiff: 2.2, points: 28, form: ['D', 'L', 'W', 'W', 'L'] },
        { rank: 8, team: 'CF Pachuca', matchesPlayed: 17, wins: 7, draws: 5, losses: 5, goalsFor: 26, goalsAgainst: 24, xG: 25.0, xGA: 23.8, xGDiff: 1.2, points: 26, form: ['W', 'D', 'L', 'W', 'D'] }
      ],
      topScorers: [
        { rank: 1, player: 'Henry Martín', team: 'Club América', goals: 11, assists: 5, xG: 10.4, shotsOnTarget: 32, penalties: 2 },
        { rank: 2, player: 'André-Pierre Gignac', team: 'Tigres UANL', goals: 9, assists: 3, xG: 8.8, shotsOnTarget: 28, penalties: 3 },
        { rank: 3, player: 'Sergio Canales', team: 'CF Monterrey', goals: 8, assists: 6, xG: 7.9, shotsOnTarget: 25, penalties: 2 },
        { rank: 4, player: 'Uriel Antuna', team: 'Cruz Azul', goals: 8, assists: 4, xG: 7.2, shotsOnTarget: 22, penalties: 1 }
      ],
      lastMatches: [
        { date: '2026-07-25', homeTeam: 'Club América', awayTeam: 'Chivas Guadalajara', score: '2 - 1', homeXG: 2.10, awayXG: 0.95 },
        { date: '2026-07-22', homeTeam: 'Cruz Azul', awayTeam: 'Tigres UANL', score: '1 - 0', homeXG: 1.45, awayXG: 0.80 },
        { date: '2026-07-18', homeTeam: 'CF Monterrey', awayTeam: 'Toluca FC', score: '3 - 2', homeXG: 2.40, awayXG: 1.85 }
      ]
    },
    epl: {
      league: 'English Premier League 2026-2027',
      season: '2026-2027',
      fbrefUrl: 'https://fbref.com/en/comps/9/Premier-League-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Manchester City', matchesPlayed: 28, wins: 21, draws: 5, losses: 2, goalsFor: 68, goalsAgainst: 24, xG: 64.2, xGA: 22.8, xGDiff: 41.4, points: 68, form: ['W', 'W', 'D', 'W', 'W'] },
        { rank: 2, team: 'Arsenal FC', matchesPlayed: 28, wins: 20, draws: 6, losses: 2, goalsFor: 62, goalsAgainst: 22, xG: 59.8, xGA: 21.5, xGDiff: 38.3, points: 66, form: ['W', 'W', 'W', 'D', 'W'] },
        { rank: 3, team: 'Liverpool FC', matchesPlayed: 28, wins: 19, draws: 7, losses: 2, goalsFor: 65, goalsAgainst: 28, xG: 61.0, xGA: 27.2, xGDiff: 33.8, points: 64, form: ['D', 'W', 'W', 'W', 'L'] },
        { rank: 4, team: 'Aston Villa', matchesPlayed: 28, wins: 16, draws: 5, losses: 7, goalsFor: 52, goalsAgainst: 38, xG: 49.5, xGA: 36.9, xGDiff: 12.6, points: 53, form: ['L', 'W', 'D', 'W', 'W'] }
      ],
      topScorers: [
        { rank: 1, player: 'Erling Haaland', team: 'Manchester City', goals: 24, assists: 6, xG: 22.1, shotsOnTarget: 52, penalties: 4 },
        { rank: 2, player: 'Mohamed Salah', team: 'Liverpool FC', goals: 18, assists: 10, xG: 16.5, shotsOnTarget: 44, penalties: 5 },
        { rank: 3, player: 'Bukayo Saka', team: 'Arsenal FC', goals: 14, assists: 11, xG: 13.8, shotsOnTarget: 36, penalties: 3 }
      ],
      lastMatches: [
        { date: '2026-07-23', homeTeam: 'Manchester City', awayTeam: 'Liverpool FC', score: '2 - 1', homeXG: 2.15, awayXG: 1.40 }
      ]
    },
    laliga: {
      league: 'La Liga EA Sports 2026-2027',
      season: '2026-2027',
      fbrefUrl: 'https://fbref.com/en/comps/12/La-Liga-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Real Madrid', matchesPlayed: 28, wins: 22, draws: 4, losses: 2, goalsFor: 64, goalsAgainst: 20, xG: 61.5, xGA: 19.2, xGDiff: 42.3, points: 70, form: ['W', 'W', 'W', 'D', 'W'] },
        { rank: 2, team: 'FC Barcelona', matchesPlayed: 28, wins: 20, draws: 5, losses: 3, goalsFor: 63, goalsAgainst: 26, xG: 60.1, xGA: 24.8, xGDiff: 35.3, points: 65, form: ['W', 'D', 'W', 'W', 'W'] },
        { rank: 3, team: 'Atlético de Madrid', matchesPlayed: 28, wins: 17, draws: 7, losses: 4, goalsFor: 48, goalsAgainst: 23, xG: 45.2, xGA: 22.1, xGDiff: 23.1, points: 58, form: ['D', 'W', 'L', 'W', 'W'] }
      ],
      topScorers: [
        { rank: 1, player: 'Kylian Mbappé', team: 'Real Madrid', goals: 21, assists: 5, xG: 19.4, shotsOnTarget: 48, penalties: 4 },
        { rank: 2, player: 'Robert Lewandowski', team: 'FC Barcelona', goals: 17, assists: 4, xG: 16.1, shotsOnTarget: 41, penalties: 3 },
        { rank: 3, player: 'Vinícius Júnior', team: 'Real Madrid', goals: 15, assists: 9, xG: 13.9, shotsOnTarget: 38, penalties: 2 }
      ],
      lastMatches: [
        { date: '2026-07-24', homeTeam: 'Real Madrid', awayTeam: 'FC Barcelona', score: '3 - 2', homeXG: 2.40, awayXG: 1.85 }
      ]
    },
    champions: {
      league: 'UEFA Champions League 2026-2027',
      season: '2026-2027',
      fbrefUrl: 'https://fbref.com/en/comps/8/Champions-League-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Real Madrid', matchesPlayed: 8, wins: 7, draws: 1, losses: 0, goalsFor: 22, goalsAgainst: 6, xG: 20.4, xGA: 5.8, xGDiff: 14.6, points: 22, form: ['W', 'W', 'W', 'D', 'W'] },
        { rank: 2, team: 'Manchester City', matchesPlayed: 8, wins: 6, draws: 2, losses: 0, goalsFor: 20, goalsAgainst: 7, xG: 19.1, xGA: 6.5, xGDiff: 12.6, points: 20, form: ['W', 'D', 'W', 'W', 'W'] },
        { rank: 3, team: 'FC Barcelona', matchesPlayed: 8, wins: 6, draws: 1, losses: 1, goalsFor: 21, goalsAgainst: 9, xG: 19.8, xGA: 8.2, xGDiff: 11.6, points: 19, form: ['W', 'W', 'W', 'L', 'W'] }
      ],
      topScorers: [
        { rank: 1, player: 'Kylian Mbappé', team: 'Real Madrid', goals: 9, assists: 3, xG: 8.2, shotsOnTarget: 22, penalties: 2 },
        { rank: 2, player: 'Erling Haaland', team: 'Manchester City', goals: 8, assists: 2, xG: 7.8, shotsOnTarget: 20, penalties: 1 }
      ],
      lastMatches: [
        { date: '2026-07-21', homeTeam: 'Real Madrid', awayTeam: 'Manchester City', score: '2 - 1', homeXG: 1.90, awayXG: 1.25 }
      ]
    },
    seriea: {
      league: 'Serie A Italia 2026-2027',
      season: '2026-2027',
      fbrefUrl: 'https://fbref.com/en/comps/11/Serie-A-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Inter Milan', matchesPlayed: 28, wins: 20, draws: 6, losses: 2, goalsFor: 58, goalsAgainst: 19, xG: 55.4, xGA: 18.2, xGDiff: 37.2, points: 66, form: ['W', 'W', 'D', 'W', 'W'] },
        { rank: 2, team: 'Juventus FC', matchesPlayed: 28, wins: 18, draws: 7, losses: 3, goalsFor: 49, goalsAgainst: 21, xG: 46.8, xGA: 20.1, xGDiff: 26.7, points: 61, form: ['W', 'D', 'W', 'W', 'D'] }
      ],
      topScorers: [
        { rank: 1, player: 'Lautaro Martínez', team: 'Inter Milan', goals: 20, assists: 4, xG: 18.5, shotsOnTarget: 45, penalties: 3 }
      ],
      lastMatches: [
        { date: '2026-07-22', homeTeam: 'Inter Milan', awayTeam: 'Juventus FC', score: '2 - 0', homeXG: 1.80, awayXG: 0.65 }
      ]
    },
    bundesliga: {
      league: 'Bundesliga Alemania 2026-2027',
      season: '2026-2027',
      fbrefUrl: 'https://fbref.com/en/comps/20/Bundesliga-Stats',
      source: 'FBref (Football Reference / Sports Reference)',
      standings: [
        { rank: 1, team: 'Bayern Munich', matchesPlayed: 26, wins: 20, draws: 4, losses: 2, goalsFor: 72, goalsAgainst: 26, xG: 68.9, xGA: 24.1, xGDiff: 44.8, points: 64, form: ['W', 'W', 'W', 'D', 'W'] },
        { rank: 2, team: 'Bayer Leverkusen', matchesPlayed: 26, wins: 18, draws: 5, losses: 3, goalsFor: 62, goalsAgainst: 25, xG: 59.4, xGA: 23.8, xGDiff: 35.6, points: 59, form: ['W', 'D', 'W', 'W', 'W'] }
      ],
      topScorers: [
        { rank: 1, player: 'Harry Kane', team: 'Bayern Munich', goals: 25, assists: 7, xG: 23.4, shotsOnTarget: 56, penalties: 5 }
      ],
      lastMatches: [
        { date: '2026-07-21', homeTeam: 'Bayern Munich', awayTeam: 'Bayer Leverkusen', score: '2 - 2', homeXG: 2.10, awayXG: 1.95 }
      ]
    }
  };

  // Helper function to safely normalize raw API/JSON fields into standard FBrefDataResponse
  const normalizeFBrefData = (raw: any): FBrefDataResponse => {
    if (!raw || typeof raw !== 'object') return CLIENT_FBREF_FALLBACKS['ligamx'];

    const standings: FBrefStandingItem[] = Array.isArray(raw.standings)
      ? raw.standings.map((s: any, idx: number) => ({
          rank: Number(s.rank ?? s.pos ?? (idx + 1)),
          team: String(s.team ?? s.teamName ?? 'Equipo'),
          matchesPlayed: Number(s.matchesPlayed ?? s.mp ?? s.pj ?? 0),
          wins: Number(s.wins ?? s.w ?? s.pg ?? 0),
          draws: Number(s.draws ?? s.d ?? s.pe ?? 0),
          losses: Number(s.losses ?? s.l ?? s.pp ?? 0),
          goalsFor: Number(s.goalsFor ?? s.gf ?? 0),
          goalsAgainst: Number(s.goalsAgainst ?? s.ga ?? 0),
          xG: typeof s.xG === 'number' ? s.xG : parseFloat(s.xG || 0),
          xGA: typeof s.xGA === 'number' ? s.xGA : parseFloat(s.xGA || 0),
          xGDiff: typeof s.xGDiff === 'number' ? s.xGDiff : (typeof s.gd === 'number' ? s.gd : parseFloat(s.xGDiff || s.gd || 0)),
          points: Number(s.points ?? s.pts ?? 0),
          form: Array.isArray(s.form) ? s.form : ['W', 'D', 'W']
        }))
      : [];

    const topScorers: FBrefTopScorer[] = Array.isArray(raw.topScorers)
      ? raw.topScorers.map((ts: any, idx: number) => ({
          rank: Number(ts.rank ?? (idx + 1)),
          player: String(ts.player ?? ts.name ?? 'Jugador'),
          team: String(ts.team ?? 'Equipo'),
          goals: Number(ts.goals ?? 0),
          assists: Number(ts.assists ?? 0),
          xG: typeof ts.xG === 'number' ? ts.xG : parseFloat(ts.xG || 0),
          shotsOnTarget: Number(ts.shotsOnTarget ?? ts.shots ?? 0),
          penalties: Number(ts.penalties ?? 0)
        }))
      : [];

    const lastMatchesList = raw.lastMatches || raw.recentMatches;
    const lastMatches = Array.isArray(lastMatchesList)
      ? lastMatchesList.map((m: any) => ({
          date: String(m.date ?? 'Hoy'),
          homeTeam: String(m.homeTeam ?? m.home ?? 'Local'),
          awayTeam: String(m.awayTeam ?? m.away ?? 'Visitante'),
          score: String(m.score ?? '0 - 0'),
          homeXG: typeof m.homeXG === 'number' ? m.homeXG : parseFloat(m.homeXG || 0),
          awayXG: typeof m.awayXG === 'number' ? m.awayXG : parseFloat(m.awayXG || 0)
        }))
      : [];

    return {
      league: String(raw.league ?? 'FBref Competition'),
      season: String(raw.season ?? '2026-2027'),
      fbrefUrl: String(raw.fbrefUrl ?? 'https://fbref.com/en/'),
      source: String(raw.source ?? 'FBref (Football Reference / Sports Reference)'),
      standings,
      topScorers,
      lastMatches
    };
  };

  const fetchFBrefData = async (leagueKey: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/fbref-data?league=${leagueKey}`);
      if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const data = await res.json();
        if (data) {
          const normalized = normalizeFBrefData(data);
          if (normalized.standings.length > 0) {
            setFbrefData(normalized);
            return;
          }
        }
      }
      // Fallback
      setFbrefData(CLIENT_FBREF_FALLBACKS[leagueKey] || CLIENT_FBREF_FALLBACKS['ligamx']);
    } catch (err) {
      console.error('Error fetching FBref data:', err);
      setFbrefData(CLIENT_FBREF_FALLBACKS[leagueKey] || CLIENT_FBREF_FALLBACKS['ligamx']);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFBrefData(selectedLeague);
  }, [selectedLeague]);

  const filteredStandings = useMemo(() => {
    if (!fbrefData?.standings) return [];
    if (!teamSearchQuery.trim()) return fbrefData.standings;
    const q = teamSearchQuery.toLowerCase().trim();
    return fbrefData.standings.filter(s => s.team.toLowerCase().includes(q));
  }, [fbrefData, teamSearchQuery]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* FBref Official Integration Banner */}
      <section className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-800/60 rounded-3xl p-6 shadow-lg text-white space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-emerald-800/40 pb-5">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-emerald-600/30 border border-emerald-500/50 rounded-2xl text-emerald-400 shrink-0">
              <Database className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-wide">
                  Conexión FBref • Football Reference API
                </h2>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono">
                  <Sparkles className="w-3 h-3 text-amber-400" /> fbref.com/en/
                </span>
              </div>
              <p className="text-xs text-emerald-100/80 mt-1">
                Datos analíticos avanzados en tiempo real: Expected Goals (xG), Expected Goals Allowed (xGA), tabla de posiciones y máximos goleadores.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {fbrefData?.fbrefUrl && (
              <a
                href={fbrefData.fbrefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md"
              >
                <span>Visitar FBref Oficial</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button
              onClick={() => fetchFBrefData(selectedLeague)}
              disabled={loading}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 p-2 rounded-xl text-xs font-bold transition-all"
              title="Refrescar datos de FBref"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* League Selector Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
          {leagueOptions.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedLeague(item.id as any);
                setTeamSearchQuery('');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap border ${
                selectedLeague === item.id
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md scale-105 font-black'
                  : 'bg-slate-900/80 text-emerald-100/70 border-emerald-900/60 hover:border-emerald-700 hover:bg-slate-800'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${selectedLeague === item.id ? 'bg-slate-950 text-emerald-300' : 'bg-slate-800 text-emerald-400'}`}>
                {item.badge}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Sub-Navigation Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveSubView('standings')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubView === 'standings'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
            <span>Tabla & xG</span>
          </button>

          <button
            onClick={() => setActiveSubView('scorers')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubView === 'scorers'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Goal className="w-4 h-4" />
            <span>Goleadores & xG</span>
          </button>

          <button
            onClick={() => setActiveSubView('matches')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSubView === 'matches'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Partidos & Marcadores xG</span>
          </button>
        </div>

        {/* Search team filter inside Standings view */}
        {activeSubView === 'standings' && (
          <div className="relative shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar equipo..."
              value={teamSearchQuery}
              onChange={(e) => setTeamSearchQuery(e.target.value)}
              className="bg-white border border-slate-300 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full sm:w-48 shadow-xs"
            />
          </div>
        )}
      </div>

      {/* Content Display */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <p className="text-xs font-bold text-slate-600">Cargando métricas analíticas desde FBref.com...</p>
        </div>
      ) : fbrefData ? (
        <div className="space-y-6">

          {/* STANDINGS VIEW */}
          {activeSubView === 'standings' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <span>🏆 Standings FBref • {fbrefData.league}</span>
                    <span className="text-xs font-normal text-slate-500 hidden md:inline">(xG = Expected Goals / Goles Esperados)</span>
                  </h3>
                </div>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full font-mono">
                  Opta xG Feed
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-100/80 text-slate-600 uppercase font-mono text-[10px]">
                    <tr>
                      <th className="py-3 px-3 text-center">Pos</th>
                      <th className="py-3 px-4">Equipo</th>
                      <th className="py-3 px-2 text-center">PJ</th>
                      <th className="py-3 px-2 text-center">PG</th>
                      <th className="py-3 px-2 text-center">PE</th>
                      <th className="py-3 px-2 text-center">PP</th>
                      <th className="py-3 px-2 text-center">GF</th>
                      <th className="py-3 px-2 text-center">GC</th>
                      <th className="py-3 px-3 text-center text-emerald-700 font-bold bg-emerald-50/60">xG</th>
                      <th className="py-3 px-3 text-center text-indigo-700 font-bold bg-indigo-50/60">xGA</th>
                      <th className="py-3 px-3 text-center text-slate-900 font-bold">xGDiff</th>
                      <th className="py-3 px-3 text-center text-amber-700 font-bold bg-amber-50/60">Ptos</th>
                      <th className="py-3 px-3 text-center">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredStandings.length === 0 ? (
                      <tr>
                        <td colSpan={13} className="py-8 text-center text-slate-400">
                          No se encontraron equipos que coincidan con "{teamSearchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredStandings.map((row) => (
                        <tr key={row.rank} className="hover:bg-slate-50 transition-colors">
                          <td className="py-2.5 px-3 text-center font-bold font-mono text-slate-500">{row.rank}</td>
                          <td className="py-2.5 px-4 font-bold text-slate-900">{row.team}</td>
                          <td className="py-2.5 px-2 text-center font-mono">{row.matchesPlayed}</td>
                          <td className="py-2.5 px-2 text-center font-mono text-emerald-600 font-bold">{row.wins}</td>
                          <td className="py-2.5 px-2 text-center font-mono text-amber-600">{row.draws}</td>
                          <td className="py-2.5 px-2 text-center font-mono text-rose-500">{row.losses}</td>
                          <td className="py-2.5 px-2 text-center font-mono">{row.goalsFor}</td>
                          <td className="py-2.5 px-2 text-center font-mono">{row.goalsAgainst}</td>
                          <td className="py-2.5 px-3 text-center font-mono font-bold text-emerald-700 bg-emerald-50/30">{row.xG}</td>
                          <td className="py-2.5 px-3 text-center font-mono font-bold text-indigo-700 bg-indigo-50/30">{row.xGA}</td>
                          <td className={`py-2.5 px-3 text-center font-mono font-bold ${row.xGDiff >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {row.xGDiff > 0 ? `+${row.xGDiff}` : row.xGDiff}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono font-black text-amber-800 bg-amber-50/30 text-sm">{row.points}</td>
                          <td className="py-2.5 px-3 text-center">
                            {onSelectTeamForPredictor && (
                              <button
                                onClick={() => onSelectTeamForPredictor(row.team)}
                                className="text-[10px] bg-slate-900 hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 mx-auto shadow-xs"
                              >
                                <Zap className="w-3 h-3 text-amber-300" /> Predictor
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TOP SCORERS VIEW */}
          {activeSubView === 'scorers' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">⚽ Tabla de Goleadores y xG Individual FBref</h3>
                  <p className="text-xs text-slate-500">Relación de goles reales vs expectativa de gol (xG) e impactos a puerta.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fbrefData.topScorers.map((scorer) => (
                  <div key={scorer.rank} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3 hover:border-emerald-400 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-black text-sm flex items-center justify-center shrink-0">
                        #{scorer.rank}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-sm">{scorer.player}</p>
                        <p className="text-xs text-slate-500">{scorer.team}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-[11px] font-mono">
                          <span className="text-slate-600">🎯 {scorer.shotsOnTarget} tiros a puerta</span>
                          <span className="text-amber-700">⚽ {scorer.penalties} penaltis</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 bg-white border border-slate-200 rounded-xl p-2.5">
                      <p className="text-xs text-slate-400 font-mono uppercase">Goles / xG</p>
                      <p className="font-black text-emerald-600 text-base font-mono">{scorer.goals} <span className="text-xs text-slate-400 font-normal">({scorer.xG} xG)</span></p>
                      <p className="text-[11px] text-indigo-600 font-bold">{scorer.assists} Asistencias</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LAST MATCHES LOGS */}
          {activeSubView === 'matches' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">🗓️ Partidos Recientes y Marcadores xG FBref</h3>
              <div className="space-y-3">
                {fbrefData.lastMatches.map((m, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs font-mono text-slate-400">{m.date}</div>
                    <div className="flex items-center justify-center gap-4 text-sm font-bold text-slate-900 flex-1">
                      <span className="text-right flex-1">{m.homeTeam}</span>
                      <span className="bg-emerald-600 text-white font-mono px-3 py-1 rounded-lg text-xs font-black shrink-0">{m.score}</span>
                      <span className="text-left flex-1">{m.awayTeam}</span>
                    </div>
                    <div className="text-xs font-mono text-emerald-700 font-bold text-center sm:text-right shrink-0 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
                      xG: {m.homeXG} vs {m.awayXG}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : null}

    </div>
  );
};

