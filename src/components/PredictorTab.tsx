import React, { useState, useEffect } from 'react';
import { Sport, Team, Match, PredictionResult, CasinoLiveFixture } from '../types';
import { AVAILABLE_SPORTS, searchTeams, getNextMatchForTeam, MOCK_TEAMS } from '../services/sportsData';
import { generatePrediction } from '../services/eloPoisson';
import { Search, Trophy, TrendingUp, Shield, Calendar, MapPin, Zap, ArrowRightLeft, Bot, Check, BarChart2, Dices, Building2, Radio, Coins, Clock, RefreshCw, Sparkles, ExternalLink } from 'lucide-react';

interface PredictorTabProps {
  onAskAssistant: (match: PredictionResult, question?: string) => void;
  preselectedTeamName?: string | null;
}

export const PredictorTab: React.FC<PredictorTabProps> = ({ onAskAssistant, preselectedTeamName }) => {
  const [selectedSport, setSelectedSport] = useState<Sport>(AVAILABLE_SPORTS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [teams, setTeams] = useState<Team[]>([]);
  const [loadingTeams, setLoadingTeams] = useState(false);
  
  const [homeTeam, setHomeTeam] = useState<Team | null>(null);
  const [awayTeam, setAwayTeam] = useState<Team | null>(null);
  const [homeAdvantageMode, setHomeAdvantageMode] = useState<'neutral' | 'normal' | 'strong'>('normal');

  useEffect(() => {
    if (preselectedTeamName) {
      setSearchQuery(preselectedTeamName);
      searchTeams(selectedSport.id, preselectedTeamName).then(res => {
        if (res && res.length > 0) {
          setTeams(res);
          setHomeTeam(res[0]);
          if (res.length > 1) {
            setAwayTeam(res[1]);
          }
        }
      });
    }
  }, [preselectedTeamName, selectedSport.id]);

  const [currentMatch, setCurrentMatch] = useState<Match | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  // Casino Live Feed State
  const [liveFixtures, setLiveFixtures] = useState<CasinoLiveFixture[]>([]);
  const [loadingLive, setLoadingLive] = useState(false);
  const [oddsApiKey, setOddsApiKey] = useState('6ea7c4c0cdcf50e7630edf8cfeab75f4');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  const fetchLiveFixtures = async () => {
    setLoadingLive(true);
    try {
      const url = `/api/live-fixtures?sport=${encodeURIComponent(selectedSport.id)}${oddsApiKey ? `&apiKey=${encodeURIComponent(oddsApiKey)}` : ''}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.fixtures && Array.isArray(data.fixtures)) {
          setLiveFixtures(data.fixtures);
        }
      }
    } catch (e) {
      console.warn('Error fetching live fixtures:', e);
    } finally {
      setLoadingLive(false);
    }
  };

  useEffect(() => {
    fetchLiveFixtures();
  }, [selectedSport]);

  const isCustomFixtureSelectedRef = React.useRef(false);

  const handleSelectLiveFixture = (fixture: CasinoLiveFixture) => {
    isCustomFixtureSelectedRef.current = true;

    const foundSport = AVAILABLE_SPORTS.find(s => s.id === fixture.sport || s.name === fixture.sport) || selectedSport;
    if (foundSport.id !== selectedSport.id) {
      setSelectedSport(foundSport);
    }

    let h = { ...fixture.homeTeam };
    let a = { ...fixture.awayTeam };

    // Ensure home and away teams are NOT identical
    if (h.id === a.id || h.name === a.name) {
      a = { ...a, id: `${a.id}_away`, name: `${a.name} (Rival)` };
    }

    // Ensure teams list has both h and a
    setTeams(prevTeams => {
      const updated = [...prevTeams];
      if (!updated.some(t => t.id === h.id)) updated.unshift(h);
      if (!updated.some(t => t.id === a.id)) updated.unshift(a);
      return updated;
    });

    setHomeTeam(h);
    setAwayTeam(a);

    const customMatch: Match = {
      id: fixture.id,
      homeTeam: h,
      awayTeam: a,
      sport: fixture.sport,
      league: fixture.league,
      date: fixture.matchDateFormatted,
      time: fixture.matchTimeFormatted,
      stadium: `Estadio / Arena de ${h.name}`
    };

    setCurrentMatch(customMatch);
    const pred = generatePrediction(customMatch, foundSport.hasDraw, homeAdvantageMode);
    setPrediction(pred);

    // Scroll smoothly to predictor section
    setTimeout(() => {
      const elem = document.getElementById('predictor-section');
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Load initial teams list on sport change
  useEffect(() => {
    async function load() {
      setLoadingTeams(true);
      const res = await searchTeams(selectedSport.id, searchQuery);
      setLoadingTeams(false);

      if (!isCustomFixtureSelectedRef.current) {
        setTeams(res);
        if (res.length >= 2) {
          setHomeTeam(res[0]);
          setAwayTeam(res[1].id !== res[0].id ? res[1] : res.find(t => t.id !== res[0].id) || res[1]);
        } else if (res.length === 1) {
          setHomeTeam(res[0]);
          const fallback = MOCK_TEAMS[selectedSport.id]?.find(t => t.id !== res[0].id) || {
            id: `fallback_${selectedSport.id}`,
            name: `${res[0].name} Rival`,
            sport: selectedSport.id,
            eloRating: 1650,
            avgGoalsScored: 1.5,
            avgGoalsConceded: 1.2
          };
          setAwayTeam(fallback);
        }
      } else {
        // Append loaded search results to existing custom teams
        setTeams(prev => {
          const merged = [...prev];
          for (const item of res) {
            if (!merged.some(m => m.id === item.id)) merged.push(item);
          }
          return merged;
        });
      }
      isCustomFixtureSelectedRef.current = false;
    }
    load();
  }, [selectedSport]);

  // Handle live search
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingTeams(true);
    const res = await searchTeams(selectedSport.id, searchQuery);
    setTeams(res);
    setLoadingTeams(false);

    if (res.length >= 2) {
      setHomeTeam(res[0]);
      setAwayTeam(res[1].id !== res[0].id ? res[1] : res.find(t => t.id !== res[0].id) || res[1]);
    }
  };

  // Swap Home and Away teams
  const handleSwapTeams = () => {
    if (homeTeam && awayTeam) {
      const temp = homeTeam;
      setHomeTeam(awayTeam);
      setAwayTeam(temp);
    }
  };

  // Re-calculate prediction whenever home/away teams or advantage mode change
  useEffect(() => {
    if (homeTeam && awayTeam && homeTeam.id !== awayTeam.id) {
      let matchToUse: Match;
      if (currentMatch && currentMatch.homeTeam.id === homeTeam.id && currentMatch.awayTeam.id === awayTeam.id) {
        matchToUse = { ...currentMatch, homeTeam, awayTeam };
      } else {
        matchToUse = getNextMatchForTeam(homeTeam, awayTeam);
      }
      setCurrentMatch(matchToUse);
      const pred = generatePrediction(matchToUse, selectedSport.hasDraw, homeAdvantageMode);
      setPrediction(pred);
    }
  }, [homeTeam, awayTeam, selectedSport, homeAdvantageMode]);

  return (
    <div className="space-y-8">
      
      {/* Sport Selector Tabs */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
          1. Selecciona el Deporte
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {AVAILABLE_SPORTS.map((sport) => (
            <button
              key={sport.id}
              onClick={() => {
                setSelectedSport(sport);
                setSearchQuery('');
              }}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${
                selectedSport.id === sport.id
                  ? 'bg-indigo-50 border-indigo-600 text-indigo-950 font-semibold shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span className="text-2xl">{sport.icon}</span>
              <div>
                <p className="font-bold text-sm text-slate-800">{sport.name}</p>
                <p className="text-[11px] text-slate-500">
                  {sport.hasDraw ? '3 Resultados (1X2)' : '2 Resultados (Sin Empate)'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Casino Live Odds & Fixtures Connector Feed */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-800/50 rounded-2xl p-5 sm:p-6 shadow-md text-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-800/40 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600/30 border border-indigo-500/40 rounded-xl text-amber-400">
              <Coins className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-white text-sm sm:text-base">
                  Conexión Casino / Casas de Apuestas en Vivo (Caliente, Bet365, Codere)
                </h2>
                <span className="flex items-center gap-1 text-[10px] bg-red-500/20 text-red-300 border border-red-500/40 font-bold px-2 py-0.5 rounded-full animate-pulse">
                  <Radio className="w-3 h-3" /> EN VIVO Y HOY
                </span>
              </div>
              <p className="text-xs text-indigo-200/80 mt-0.5">
                Partidos actuales con fechas y horas en tiempo real, cuotas de casino y probabilidades de casa de apuestas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowApiKeyInput(!showApiKeyInput)}
              className="text-xs text-emerald-300 hover:text-white bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/50 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 font-mono font-bold"
            >
              ⚡ {showApiKeyInput ? 'Ocultar API Key' : 'API Conectada (TheOddsAPI)'}
            </button>
            <button
              onClick={fetchLiveFixtures}
              disabled={loadingLive}
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1"
              title="Actualizar partidos de casino"
            >
              <RefreshCw className={`w-4 h-4 ${loadingLive ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Optional External Sportsbook API Key Field */}
        {showApiKeyInput && (
          <div className="bg-indigo-950/80 border border-indigo-700/50 rounded-xl p-3.5 space-y-2">
            <label className="text-xs font-bold text-indigo-200 block">
              Ingresa tu API Key de TheOddsAPI (Opcional para cuotas globales en vivo):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={oddsApiKey}
                onChange={(e) => setOddsApiKey(e.target.value)}
                placeholder="Ej. a1b2c3d4e5f6..."
                className="flex-1 bg-slate-900 border border-indigo-700/60 rounded-xl px-3 py-1.5 text-xs text-white placeholder-indigo-400 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={fetchLiveFixtures}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-1.5 rounded-xl text-xs transition-colors"
              >
                Conectar API
              </button>
            </div>
            <p className="text-[11px] text-indigo-300/80">
              * Si no se proporciona una API Key externa, la plataforma genera automáticamente el feed en vivo con timestamps actualizados de la fecha de hoy, cuotas implícitas y formato decimal/americano.
            </p>
          </div>
        )}

        {/* Live Fixtures Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {liveFixtures.map((fixture) => (
            <div
              key={fixture.id}
              className="bg-slate-900/90 border border-indigo-800/40 hover:border-indigo-500/60 rounded-2xl p-4 transition-all hover:bg-slate-800/90 space-y-3 relative group"
            >
              <div className="flex items-center justify-between text-xs border-b border-indigo-900/60 pb-2">
                <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <span>{fixture.league}</span> • <span className="text-amber-400 font-mono">{fixture.bookmaker}</span>
                </span>
                <span className={`font-mono font-bold px-2 py-0.5 rounded text-[10px] ${
                  fixture.status === 'LIVE' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-indigo-900/60 text-indigo-200'
                }`}>
                  {fixture.status === 'LIVE' ? `🔴 EN VIVO (${fixture.gameClock})` : `📅 ${fixture.matchTimeFormatted}`}
                </span>
              </div>

              {/* Match Teams */}
              <div className="flex items-center justify-between py-1">
                <div className="space-y-1">
                  <p className="font-black text-sm text-white flex items-center gap-2">
                    <span className="text-emerald-400 text-xs">🏠</span> {fixture.homeTeam.name}
                  </p>
                  <p className="font-black text-sm text-white flex items-center gap-2">
                    <span className="text-indigo-400 text-xs">✈️</span> {fixture.awayTeam.name}
                  </p>
                </div>
                <div className="text-right text-[11px] text-indigo-200/80 font-mono">
                  <p>{fixture.matchDateFormatted}</p>
                  <p className="text-amber-300 font-bold">{fixture.matchTimeFormatted}</p>
                </div>
              </div>

              {/* Odds Grid */}
              <div className="bg-indigo-950/60 border border-indigo-800/40 rounded-xl p-2.5 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <p className="text-[10px] text-indigo-300 uppercase font-bold">Local (1)</p>
                  <p className="font-mono font-bold text-emerald-400 text-sm">{fixture.odds.homeWinDecimal}</p>
                  <p className="text-[9px] text-slate-400 font-mono">{fixture.odds.homeWinAmerican}</p>
                </div>
                {fixture.odds.drawDecimal ? (
                  <div>
                    <p className="text-[10px] text-indigo-300 uppercase font-bold">Empate (X)</p>
                    <p className="font-mono font-bold text-amber-300 text-sm">{fixture.odds.drawDecimal}</p>
                    <p className="text-[9px] text-slate-400 font-mono">{fixture.odds.drawAmerican}</p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center text-[10px] text-slate-500">
                    S/N
                  </div>
                )}
                <div>
                  <p className="text-[10px] text-indigo-300 uppercase font-bold">Visita (2)</p>
                  <p className="font-mono font-bold text-indigo-400 text-sm">{fixture.odds.awayWinDecimal}</p>
                  <p className="text-[9px] text-slate-400 font-mono">{fixture.odds.awayWinAmerican}</p>
                </div>
              </div>

              {/* Load Button */}
              <button
                onClick={() => handleSelectLiveFixture(fixture)}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>⚡ Cargar Partido al Predictor</span>
              </button>
            </div>
          ))}
        </div>

        {/* Empty state when no live fixtures exist for the sport */}
        {!loadingLive && liveFixtures.length === 0 && (
          <div className="bg-slate-900/80 border border-indigo-800/40 rounded-2xl p-6 text-center space-y-3">
            <Radio className="w-8 h-8 text-indigo-400 mx-auto animate-pulse" />
            <p className="text-sm font-bold text-white">
              No hay encuentros oficiales en vivo ni próximos partidos reportados en este momento para {selectedSport.name}.
            </p>
            <p className="text-xs text-indigo-200/80 max-w-lg mx-auto">
              {selectedSport.id === 'Tennis'
                ? 'Para Tenis, utiliza la calculadora de posibilidades H2H en la sección inferior buscando o seleccionando los tenistas deseados.'
                : 'Utiliza la sección de asignación de equipos a continuación para seleccionar contendientes y realizar simulaciones personalizadas.'}
            </p>
          </div>
        )}
      </section>

      {/* Explicit Home vs Away Selector & Swap Section */}
      <section id="predictor-section" className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              2. Asignación de Equipo Local y Visitante
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Selecciona explícitamente qué equipo juega de local y cuál de visitante, o usa el botón para intercambiarlos al instante.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar cualquier equipo (ej. Cruz Azul, América, Real Madrid)..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors shadow-sm shadow-indigo-200 shrink-0"
            >
              Buscar
            </button>
          </form>
        </div>

        {/* Selected Teams Cards + Swap Button */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          
          {/* Home Team Selector Card */}
          <div className="bg-emerald-50/70 border-2 border-emerald-300 rounded-2xl p-4 space-y-3 relative">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-emerald-800 tracking-wider bg-emerald-200/80 px-2.5 py-0.5 rounded-full border border-emerald-300">
                🏠 EQUIPO LOCAL
              </span>
              <span className="text-xs font-mono font-bold text-emerald-700">ELO {homeTeam?.eloRating}</span>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500">Seleccionar Equipo Local:</label>
              <select
                value={homeTeam?.id || ''}
                onChange={(e) => {
                  const selected = teams.find(t => t.id === e.target.value);
                  if (selected) {
                    setHomeTeam(selected);
                    if (awayTeam?.id === selected.id) {
                      const alternative = teams.find(t => t.id !== selected.id);
                      if (alternative) setAwayTeam(alternative);
                    }
                  }
                }}
                className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {teams.map((t) => (
                  <option key={t.id} value={t.id} disabled={t.id === awayTeam?.id}>
                    {t.name} ({t.league} - ELO {t.eloRating}) {t.id === awayTeam?.id ? ' - (Ya en Visitante)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {homeTeam && (
              <div className="pt-1 flex items-center justify-between text-xs text-emerald-900 font-medium">
                <span>Promedio ({prediction?.poisson.unitName || 'anotaciones'}): <strong className="font-mono">{homeTeam.avgGoalsScored}</strong></span>
                <span>Racha: <strong className="font-mono">{homeTeam.recentForm?.join('-')}</strong></span>
              </div>
            )}
          </div>

          {/* Swap Button */}
          <div className="flex justify-center my-1 md:my-0">
            <button
              type="button"
              onClick={handleSwapTeams}
              className="bg-slate-900 hover:bg-indigo-600 text-white font-bold p-3.5 rounded-2xl shadow-md transition-all hover:scale-105 active:scale-95 flex items-center gap-2 text-xs"
              title="Intercambiar Local y Visitante"
            >
              <ArrowRightLeft className="w-5 h-5 text-indigo-200" />
              <span className="md:hidden">Intercambiar Local / Visitante</span>
            </button>
          </div>

          {/* Away Team Selector Card */}
          <div className="bg-indigo-50/70 border-2 border-indigo-300 rounded-2xl p-4 space-y-3 relative">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase text-indigo-800 tracking-wider bg-indigo-200/80 px-2.5 py-0.5 rounded-full border border-indigo-300">
                ✈️ EQUIPO VISITANTE
              </span>
              <span className="text-xs font-mono font-bold text-indigo-700">ELO {awayTeam?.eloRating}</span>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500">Seleccionar Equipo Visitante:</label>
              <select
                value={awayTeam?.id || ''}
                onChange={(e) => {
                  const selected = teams.find(t => t.id === e.target.value);
                  if (selected) {
                    setAwayTeam(selected);
                    if (homeTeam?.id === selected.id) {
                      const alternative = teams.find(t => t.id !== selected.id);
                      if (alternative) setHomeTeam(alternative);
                    }
                  }
                }}
                className="w-full bg-white border border-indigo-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {teams.map((t) => (
                  <option key={t.id} value={t.id} disabled={t.id === homeTeam?.id}>
                    {t.name} ({t.league} - ELO {t.eloRating}) {t.id === homeTeam?.id ? ' - (Ya en Local)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {awayTeam && (
              <div className="pt-1 flex items-center justify-between text-xs text-indigo-900 font-medium">
                <span>Promedio ({prediction?.poisson.unitName || 'anotaciones'}): <strong className="font-mono">{awayTeam.avgGoalsScored}</strong></span>
                <span>Racha: <strong className="font-mono">{awayTeam.recentForm?.join('-')}</strong></span>
              </div>
            )}
          </div>

        </div>

        {/* Home Advantage Modifier Setting */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-600" />
            <span className="text-xs font-bold text-slate-700">Factor de Ventaja por Localía (Cancha):</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setHomeAdvantageMode('neutral')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                homeAdvantageMode === 'neutral'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Cancha Neutral (0 ELO)
            </button>
            <button
              onClick={() => setHomeAdvantageMode('normal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                homeAdvantageMode === 'normal'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Localía Normal (+60 ELO)
            </button>
            <button
              onClick={() => setHomeAdvantageMode('strong')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                homeAdvantageMode === 'strong'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Estadio Histórico (+100 ELO)
            </button>
          </div>
        </div>

      </section>

      {/* Match Prediction Analysis Dashboard */}
      {prediction && currentMatch && (
        <div className="space-y-6">

          {/* Match Banner Header */}
          <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
              <div>
                <span className="text-xs text-indigo-200 font-mono uppercase tracking-wider font-bold flex items-center gap-2">
                  <span>{currentMatch.league}</span> • <span>Próximo Encuentro</span>
                </span>
                <div className="flex items-center gap-3 mt-1">
                  <h2 className="text-2xl font-black text-white">
                    {currentMatch.homeTeam.name} <span className="text-emerald-300 text-sm font-bold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-400/30">LOCAL</span> 
                    <span className="text-indigo-200 font-normal mx-1">vs</span> 
                    {currentMatch.awayTeam.name} <span className="text-indigo-200 text-sm font-bold bg-indigo-500/20 px-2 py-0.5 rounded border border-indigo-400/30">VISITANTE</span>
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-indigo-100">
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-indigo-200" />
                  <span>{currentMatch.date}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-indigo-200" />
                  <span>{currentMatch.stadium}</span>
                </div>
              </div>
            </div>

            {/* Recommended Bet Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span className="text-xs font-bold uppercase text-amber-200 tracking-wider">Pronóstico Estadístico Ensemble</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {prediction.recommendedPick.title}
                </h3>
                <p className="text-xs text-indigo-100 max-w-2xl">
                  {prediction.recommendedPick.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="bg-white/10 border border-white/20 px-4 py-2 rounded-xl text-center backdrop-blur-sm">
                  <p className="text-[10px] text-indigo-200 uppercase font-bold">Confianza</p>
                  <p className="text-2xl font-black text-white">{prediction.recommendedPick.confidence}%</p>
                </div>

                <button
                  onClick={() => onAskAssistant(prediction, `Analiza el partido ${currentMatch.homeTeam.name} (Local) vs ${currentMatch.awayTeam.name} (Visitante) y explícame las razones clave del pronóstico "${prediction.recommendedPick.title}".`)}
                  className="bg-white hover:bg-slate-100 text-indigo-700 font-bold px-4 py-3 rounded-xl text-xs transition-all flex items-center gap-2 shadow-xl shrink-0"
                >
                  <Bot className="w-4 h-4" />
                  <span>Consultar a Gemini AI en Vivo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Combined Probability Gauges & Meters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Home Win Meter */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-emerald-700 uppercase">Victoria Local ({currentMatch.homeTeam.name})</span>
                <span className="text-xl font-black text-slate-800">{prediction.combinedProbabilities.homeWin}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200 p-0.5">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${prediction.combinedProbabilities.homeWin}%` }}
                ></div>
              </div>
              <div className="mt-3 grid grid-cols-3 text-[10px] text-slate-500 font-medium text-center divide-x divide-slate-100">
                <div>ELO: <strong>{prediction.elo.homeWinProb}%</strong></div>
                <div>Poisson: <strong>{prediction.poisson.homeXG} xG</strong></div>
                <div>Monte Carlo: <strong>{prediction.monteCarlo.homeWinPct}%</strong></div>
              </div>
            </div>

            {/* Draw Meter (if applicable) */}
            {selectedSport.hasDraw ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-700 uppercase">Empate (X)</span>
                  <span className="text-xl font-black text-slate-800">{prediction.combinedProbabilities.draw}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200 p-0.5">
                  <div
                    className="bg-amber-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${prediction.combinedProbabilities.draw}%` }}
                  ></div>
                </div>
                <div className="mt-3 grid grid-cols-3 text-[10px] text-slate-500 font-medium text-center divide-x divide-slate-100">
                  <div>ELO: <strong>{prediction.elo.drawProb}%</strong></div>
                  <div>Poisson: <strong>Matriz</strong></div>
                  <div>Monte Carlo: <strong>{prediction.monteCarlo.drawPct}%</strong></div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-center text-center text-slate-400 text-xs font-medium">
                Este deporte no admite empate (2 Resultados).
              </div>
            )}

            {/* Away Win Meter */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-indigo-700 uppercase">Victoria Visitante ({currentMatch.awayTeam.name})</span>
                <span className="text-xl font-black text-slate-800">{prediction.combinedProbabilities.awayWin}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200 p-0.5">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${prediction.combinedProbabilities.awayWin}%` }}
                ></div>
              </div>
              <div className="mt-3 grid grid-cols-3 text-[10px] text-slate-500 font-medium text-center divide-x divide-slate-100">
                <div>ELO: <strong>{prediction.elo.awayWinProb}%</strong></div>
                <div>Poisson: <strong>{prediction.poisson.awayXG} xG</strong></div>
                <div>Monte Carlo: <strong>{prediction.monteCarlo.awayWinPct}%</strong></div>
              </div>
            </div>

          </div>

          {/* Monte Carlo Simulation Breakdown Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm text-white space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Dices className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-sm">Simulación Estocástica Monte Carlo (10,000 Partidos)</h3>
              </div>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-500/30 font-mono font-bold">
                10,000 Iteraciones
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              El motor simuló 10,000 partidos virtuales independientes basados en la distribución discreta de Poisson para determinar la frecuencia real de cada marcador posible.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400">Victorias Local</span>
                <p className="text-lg font-black text-emerald-400 font-mono mt-0.5">{prediction.monteCarlo.homeWinPct}%</p>
              </div>
              {selectedSport.hasDraw && (
                <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Empates Simulados</span>
                  <p className="text-lg font-black text-amber-400 font-mono mt-0.5">{prediction.monteCarlo.drawPct}%</p>
                </div>
              )}
              <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400">Victorias Visitante</span>
                <p className="text-lg font-black text-indigo-400 font-mono mt-0.5">{prediction.monteCarlo.awayWinPct}%</p>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 p-3 rounded-xl">
                <span className="text-[10px] uppercase font-bold text-slate-400">Marcador Más Repetido</span>
                <p className="text-lg font-black text-amber-300 font-mono mt-0.5">
                  {prediction.monteCarlo.topSimulatedScores[0]?.score || '1-1'}
                </p>
              </div>
            </div>
          </div>

          {/* Model Breakdown Grid: Poisson Matrix & Markets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Poisson Matrix: Most Likely Exact Scores */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-slate-800 text-sm">Marcadores Exactos Más Probables (Poisson)</h3>
                </div>
                <span className="text-[10px] text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 font-mono font-bold">
                  P(k; λ)
                </span>
              </div>

              <div className="space-y-2.5">
                {prediction.poisson.mostLikelyScores.map((score, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center font-mono">
                        #{idx + 1}
                      </span>
                      <span className="font-mono text-base font-bold text-slate-800">
                        {score.homeGoals} - {score.awayGoals}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-24 sm:w-32 bg-slate-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-indigo-600 h-full rounded-full"
                          style={{ width: `${Math.min(100, score.probability * 5)}%` }}
                        ></div>
                      </div>
                      <span className="font-mono font-bold text-xs text-indigo-600 w-12 text-right">
                        {score.probability}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Betting Markets Derived from Poisson / Sport Metrics */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-bold text-slate-800 text-sm">Mercados Derivados ({prediction.poisson.unitName || 'Anotaciones'})</h3>
                </div>
                <span className="text-[10px] text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 font-bold">
                  {prediction.poisson.statAbbr || 'xG'} Total: {(prediction.poisson.homeXG + prediction.poisson.awayXG).toFixed(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{prediction.poisson.lineLabels?.over15 || 'Línea de Totales'}</p>
                  <p className="text-xl font-bold text-slate-800 mt-1 font-mono">{prediction.poisson.over15Prob}%</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Probabilidad del Modelo</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{prediction.poisson.lineLabels?.over25 || 'Línea Estándar'}</p>
                  <p className="text-xl font-bold text-slate-800 mt-1 font-mono">{prediction.poisson.over25Prob}%</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Línea de Mercado</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{prediction.poisson.lineLabels?.over35 || 'Línea Alta'}</p>
                  <p className="text-xl font-bold text-slate-800 mt-1 font-mono">{prediction.poisson.over35Prob}%</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Línea Superior</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">{prediction.poisson.lineLabels?.btts || 'Mercado Especial'}</p>
                  <p className="text-xl font-bold text-slate-800 mt-1 font-mono">{prediction.poisson.bttsProb}%</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Propuesta Especial</p>
                </div>

              </div>

              {/* Alternative Value Bets List */}
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                <p className="text-xs font-bold text-slate-600">Alternativas de Valor:</p>
                {prediction.alternativePicks.map((pick, i) => (
                  <div key={i} className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-700 font-medium">{pick.title}</span>
                    <span className="font-mono font-bold text-indigo-600">{pick.confidence}%</span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

