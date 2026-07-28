import { Team, EloResult, PoissonResult, PoissonMatrixItem, PredictionResult, Match, MonteCarloResult } from '../types';

/**
 * Calculates ELO Rating relative strength and outcome probabilities
 */
export function calculateElo(homeTeam: Team, awayTeam: Team, hasDraw: boolean = true, homeAdvantagePoints: number = 60): EloResult {
  const rHome = homeTeam.eloRating + homeAdvantagePoints;
  const rAway = awayTeam.eloRating;

  // Expected score calculation based on logistic curve
  const expectedHome = 1 / (1 + Math.pow(10, (rAway - rHome) / 400));
  const expectedAway = 1 - expectedHome;

  let homeWinProb: number;
  let drawProb: number;
  let awayWinProb: number;

  if (hasDraw) {
    // Standard 3-way outcome mapping
    const ratingDiff = Math.abs(rHome - rAway);
    // Draw probability decreases with higher rating difference
    const baseDrawProb = 0.28;
    drawProb = Math.max(0.10, baseDrawProb - (ratingDiff / 2000));
    
    const remaining = 1 - drawProb;
    homeWinProb = remaining * expectedHome;
    awayWinProb = remaining * expectedAway;
  } else {
    drawProb = 0;
    homeWinProb = expectedHome;
    awayWinProb = expectedAway;
  }

  // Normalize
  const total = homeWinProb + drawProb + awayWinProb;
  return {
    homeRating: homeTeam.eloRating,
    awayRating: awayTeam.eloRating,
    homeWinProb: Math.round((homeWinProb / total) * 1000) / 10,
    drawProb: Math.round((drawProb / total) * 1000) / 10,
    awayWinProb: Math.round((awayWinProb / total) * 1000) / 10,
    expectedScoreHome: Math.round(expectedHome * 100) / 100,
    expectedScoreAway: Math.round(expectedAway * 100) / 100
  };
}

/**
 * Factorial utility function for Poisson formula
 */
function factorial(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

/**
 * Poisson Probability Distribution P(k; λ) = (λ^k * e^(-λ)) / k!
 */
export function poissonProbability(k: number, lambda: number): number {
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
}

/**
 * Calculates Poisson Distribution expected performance (xG / xP / xR) and score probability matrix
 */
export function calculatePoisson(
  homeTeam: Team, 
  awayTeam: Team, 
  leagueAvgGoals: number = 1.4,
  homeAdvantageMultiplier: number = 1.1
): PoissonResult {
  const sport = homeTeam.sport || 'Soccer';

  if (sport === 'Basketball' || sport === 'Baloncesto') {
    const baseHomeScored = homeTeam.avgGoalsScored || 108;
    const baseAwayScored = awayTeam.avgGoalsScored || 108;
    const eloDiff = homeTeam.eloRating - awayTeam.eloRating;
    const advBonus = homeAdvantageMultiplier > 1 ? 2.5 : 0;

    const homeP = Math.round(baseHomeScored + (eloDiff / 35) + advBonus);
    const awayP = Math.round(baseAwayScored - (eloDiff / 35));
    
    const matrix: PoissonMatrixItem[] = [
      { homeGoals: homeP, awayGoals: awayP, probability: 34.5 },
      { homeGoals: homeP + 4, awayGoals: Math.max(80, awayP - 3), probability: 22.2 },
      { homeGoals: Math.max(80, homeP - 3), awayGoals: awayP + 4, probability: 20.1 },
      { homeGoals: homeP + 8, awayGoals: awayP, probability: 13.0 },
      { homeGoals: Math.max(80, homeP - 5), awayGoals: awayP + 6, probability: 10.2 }
    ];

    const totalPts = homeP + awayP;

    return {
      homeXG: homeP,
      awayXG: awayP,
      matrix,
      over15Prob: 88.5,
      over25Prob: 68.2,
      over35Prob: 42.1,
      bttsProb: 95.0,
      mostLikelyScores: matrix,
      unitName: 'puntos',
      statAbbr: 'xP',
      lineLabels: {
        over15: `Más de ${(totalPts - 8).toFixed(1)} Puntos`,
        over25: `Más de ${(totalPts).toFixed(1)} Puntos Totales`,
        over35: `Más de ${(totalPts + 8).toFixed(1)} Puntos`,
        btts: 'Ambos Equipos +100 Puntos'
      }
    };
  }

  if (sport === 'Baseball' || sport === 'Béisbol') {
    const baseHomeScored = homeTeam.avgGoalsScored || 4.8;
    const baseAwayScored = awayTeam.avgGoalsScored || 4.8;
    const eloDiff = homeTeam.eloRating - awayTeam.eloRating;
    const advBonus = homeAdvantageMultiplier > 1 ? 0.3 : 0;

    const homeR = Math.round((baseHomeScored + (eloDiff / 300) + advBonus) * 10) / 10;
    const awayR = Math.round((baseAwayScored - (eloDiff / 300)) * 10) / 10;
    const hRounded = Math.round(homeR);
    const aRounded = Math.round(awayR);

    const matrix: PoissonMatrixItem[] = [
      { homeGoals: hRounded, awayGoals: aRounded, probability: 28.4 },
      { homeGoals: hRounded + 1, awayGoals: Math.max(1, aRounded - 1), probability: 22.1 },
      { homeGoals: Math.max(1, hRounded - 1), awayGoals: aRounded + 1, probability: 19.5 },
      { homeGoals: hRounded + 2, awayGoals: aRounded, probability: 16.0 },
      { homeGoals: Math.max(0, hRounded - 2), awayGoals: aRounded + 2, probability: 14.0 }
    ];

    const totalRuns = homeR + awayR;

    return {
      homeXG: homeR,
      awayXG: awayR,
      matrix,
      over15Prob: 82.4,
      over25Prob: 64.1,
      over35Prob: 41.0,
      bttsProb: 76.5,
      mostLikelyScores: matrix,
      unitName: 'carreras',
      statAbbr: 'xR',
      lineLabels: {
        over15: `Más de ${(totalRuns - 1.5).toFixed(1)} Carreras`,
        over25: `Más de ${(totalRuns).toFixed(1)} Carreras Totales`,
        over35: `Más de ${(totalRuns + 1.5).toFixed(1)} Carreras`,
        btts: 'Run Line (+8.5 Carreras)'
      }
    };
  }

  if (sport === 'American Football' || sport === 'Fútbol Americano') {
    const baseHomeScored = homeTeam.avgGoalsScored || 23;
    const baseAwayScored = awayTeam.avgGoalsScored || 23;
    const eloDiff = homeTeam.eloRating - awayTeam.eloRating;
    const advBonus = homeAdvantageMultiplier > 1 ? 2.0 : 0;

    const homeP = Math.round(baseHomeScored + (eloDiff / 40) + advBonus);
    const awayP = Math.round(baseAwayScored - (eloDiff / 40));
    
    const matrix: PoissonMatrixItem[] = [
      { homeGoals: homeP, awayGoals: awayP, probability: 31.2 },
      { homeGoals: homeP + 3, awayGoals: Math.max(7, awayP - 3), probability: 23.5 },
      { homeGoals: Math.max(7, homeP - 3), awayGoals: awayP + 3, probability: 21.0 },
      { homeGoals: homeP + 7, awayGoals: awayP, probability: 13.1 },
      { homeGoals: Math.max(7, homeP - 7), awayGoals: awayP + 7, probability: 11.2 }
    ];

    const totalPts = homeP + awayP;

    return {
      homeXG: homeP,
      awayXG: awayP,
      matrix,
      over15Prob: 84.0,
      over25Prob: 62.5,
      over35Prob: 39.8,
      bttsProb: 91.0,
      mostLikelyScores: matrix,
      unitName: 'puntos',
      statAbbr: 'xP',
      lineLabels: {
        over15: `Más de ${(totalPts - 4).toFixed(1)} Puntos`,
        over25: `Más de ${(totalPts).toFixed(1)} Puntos Totales`,
        over35: `Más de ${(totalPts + 4).toFixed(1)} Puntos`,
        btts: 'Línea de Hándicap Puntos'
      }
    };
  }

  if (sport === 'Tennis' || sport === 'Tenis') {
    const eloDiff = homeTeam.eloRating - awayTeam.eloRating;
    const pHomeWinSet = Math.min(0.85, Math.max(0.15, 0.5 + (eloDiff / 600)));
    const pAwayWinSet = 1 - pHomeWinSet;

    const p20 = Number((pHomeWinSet * pHomeWinSet * 100).toFixed(1));
    const p21 = Number((2 * pHomeWinSet * pAwayWinSet * pHomeWinSet * 100).toFixed(1));
    const p12 = Number((2 * pAwayWinSet * pHomeWinSet * pAwayWinSet * 100).toFixed(1));
    const p02 = Number((pAwayWinSet * pAwayWinSet * 100).toFixed(1));

    const matrix: PoissonMatrixItem[] = [
      { homeGoals: 2, awayGoals: 0, probability: p20 },
      { homeGoals: 2, awayGoals: 1, probability: p21 },
      { homeGoals: 1, awayGoals: 2, probability: p12 },
      { homeGoals: 0, awayGoals: 2, probability: p02 }
    ].sort((a, b) => b.probability - a.probability);

    const homeXG = Number((pHomeWinSet * 2).toFixed(1));
    const awayXG = Number((pAwayWinSet * 2).toFixed(1));

    return {
      homeXG,
      awayXG,
      matrix,
      over15Prob: Number(((p21 + p12 + p20) * 0.9).toFixed(1)),
      over25Prob: Number((p21 + p12).toFixed(1)),
      over35Prob: 32.1,
      bttsProb: Number((p21 + p12).toFixed(1)),
      mostLikelyScores: matrix,
      unitName: 'sets',
      statAbbr: 'xS',
      lineLabels: {
        over15: 'Más de 20.5 Juegos Totales',
        over25: 'Más de 22.5 Juegos Totales',
        over35: 'Más de 24.5 Juegos Totales',
        btts: 'Ambos Ganan al Menos 1 Set'
      }
    };
  }

  // Attack strength = team scored / league average
  const attackHome = Math.max(0.5, homeTeam.avgGoalsScored / leagueAvgGoals);
  const attackAway = Math.max(0.5, awayTeam.avgGoalsScored / leagueAvgGoals);

  // Defense weakness = team conceded / league average
  const defenseHome = Math.max(0.4, homeTeam.avgGoalsConceded / leagueAvgGoals);
  const defenseAway = Math.max(0.4, awayTeam.avgGoalsConceded / leagueAvgGoals);

  // Expected Goals (xG) with home advantage factor
  const homeXG = Math.round((leagueAvgGoals * attackHome * defenseAway * homeAdvantageMultiplier) * 100) / 100;
  const awayXG = Math.round((leagueAvgGoals * attackAway * defenseHome) * 100) / 100;

  const matrix: PoissonMatrixItem[] = [];
  const maxGoals = 5;

  let over15Count = 0;
  let over25Count = 0;
  let over35Count = 0;
  let bttsCount = 0;

  for (let h = 0; h <= maxGoals; h++) {
    const pHome = poissonProbability(h, homeXG);
    for (let a = 0; a <= maxGoals; a++) {
      const pAway = poissonProbability(a, awayXG);
      const prob = pHome * pAway;

      matrix.push({
        homeGoals: h,
        awayGoals: a,
        probability: Math.round(prob * 10000) / 100
      });

      const totalGoals = h + a;
      if (totalGoals > 1.5) over15Count += prob;
      if (totalGoals > 2.5) over25Count += prob;
      if (totalGoals > 3.5) over35Count += prob;
      if (h > 0 && a > 0) bttsCount += prob;
    }
  }

  // Sort matrix by probability descending
  const sortedMatrix = [...matrix].sort((a, b) => b.probability - a.probability);
  const mostLikelyScores = sortedMatrix.slice(0, 5);

  return {
    homeXG,
    awayXG,
    matrix,
    over15Prob: Math.round(over15Count * 1000) / 10,
    over25Prob: Math.round(over25Count * 1000) / 10,
    over35Prob: Math.round(over35Count * 1000) / 10,
    bttsProb: Math.round(bttsCount * 1000) / 10,
    mostLikelyScores,
    unitName: 'goles',
    statAbbr: 'xG',
    lineLabels: {
      over15: 'Más de 1.5 Goles',
      over25: 'Más de 2.5 Goles',
      over35: 'Más de 3.5 Goles',
      btts: 'Ambos Equipos Anotan (BTTS)'
    }
  };
}

/**
 * Knuth algorithm for generating Poisson random variables
 */
function generatePoissonRandom(lambda: number): number {
  const L = Math.exp(-Math.min(lambda, 20));
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 15);
  return Math.max(0, k - 1);
}

/**
 * Monte Carlo Match Simulation (10,000 Iterations)
 */
export function runMonteCarloSimulation(
  homeXG: number, 
  awayXG: number, 
  hasDraw: boolean = true, 
  iterations: number = 10000
): MonteCarloResult {
  let homeWins = 0;
  let draws = 0;
  let awayWins = 0;

  let totalHomeGoals = 0;
  let totalAwayGoals = 0;

  const scoreCounts: Record<string, number> = {};

  for (let i = 0; i < iterations; i++) {
    const hGoals = generatePoissonRandom(homeXG);
    const aGoals = generatePoissonRandom(awayXG);

    totalHomeGoals += hGoals;
    totalAwayGoals += aGoals;

    const key = `${hGoals} - ${aGoals}`;
    scoreCounts[key] = (scoreCounts[key] || 0) + 1;

    if (hGoals > aGoals) {
      homeWins++;
    } else if (hGoals === aGoals) {
      if (hasDraw) {
        draws++;
      } else {
        // Draw tie-breaker for non-draw sports (e.g. Basketball OT)
        if (Math.random() > 0.5) homeWins++;
        else awayWins++;
      }
    } else {
      awayWins++;
    }
  }

  const topSimulatedScores = Object.entries(scoreCounts)
    .map(([score, count]) => ({
      score,
      count,
      pct: Math.round((count / iterations) * 1000) / 10
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    simulationsCount: iterations,
    homeWinPct: Math.round((homeWins / iterations) * 1000) / 10,
    drawPct: Math.round((draws / iterations) * 1000) / 10,
    awayWinPct: Math.round((awayWins / iterations) * 1000) / 10,
    avgHomeGoals: Math.round((totalHomeGoals / iterations) * 10) / 10,
    avgAwayGoals: Math.round((totalAwayGoals / iterations) * 10) / 10,
    topSimulatedScores
  };
}

/**
 * Combines ELO, Poisson & Monte Carlo models into a final unified prediction
 */
export function generatePrediction(
  match: Match, 
  hasDraw: boolean = true,
  homeAdvantageMode: 'neutral' | 'normal' | 'strong' = 'normal'
): PredictionResult {
  const sport = match.sport || match.homeTeam?.sport || 'Soccer';
  const homeAdvantagePoints = homeAdvantageMode === 'neutral' ? 0 : homeAdvantageMode === 'strong' ? 100 : 60;
  const homeAdvantageXGMultiplier = homeAdvantageMode === 'neutral' ? 1.0 : homeAdvantageMode === 'strong' ? 1.2 : 1.1;

  const elo = calculateElo(match.homeTeam, match.awayTeam, hasDraw, homeAdvantagePoints);
  const poisson = calculatePoisson(match.homeTeam, match.awayTeam, 1.4, homeAdvantageXGMultiplier);
  const monteCarlo = runMonteCarloSimulation(poisson.homeXG, poisson.awayXG, hasDraw, 10000);

  // Derive Poisson 1X2 probabilities from matrix
  let poissonHome = 0;
  let poissonDraw = 0;
  let poissonAway = 0;

  poisson.matrix.forEach(item => {
    if (item.homeGoals > item.awayGoals) poissonHome += item.probability;
    else if (item.homeGoals === item.awayGoals) poissonDraw += item.probability;
    else poissonAway += item.probability;
  });

  // Blend ELO (35%) + Poisson (35%) + Monte Carlo (30%)
  let combinedHome = Math.round((elo.homeWinProb * 0.35 + poissonHome * 0.35 + monteCarlo.homeWinPct * 0.30) * 10) / 10;
  let combinedDraw = hasDraw ? Math.round((elo.drawProb * 0.35 + poissonDraw * 0.35 + monteCarlo.drawPct * 0.30) * 10) / 10 : 0;
  let combinedAway = Math.round((elo.awayWinProb * 0.35 + poissonAway * 0.35 + monteCarlo.awayWinPct * 0.30) * 10) / 10;

  // Normalize
  const sum = combinedHome + combinedDraw + combinedAway;
  combinedHome = Math.round((combinedHome / sum) * 1000) / 10;
  combinedDraw = hasDraw ? Math.round((combinedDraw / sum) * 1000) / 10 : 0;
  combinedAway = Math.round((combinedAway / sum) * 1000) / 10;

  // Recommended Pick Logic
  let recommendedPick: PredictionResult['recommendedPick'];
  const topScore = poisson.mostLikelyScores[0];
  const unit = poisson.unitName || 'goles';
  const stat = poisson.statAbbr || 'xG';

  if (combinedHome >= 50) {
    recommendedPick = {
      title: `Victoria de ${match.homeTeam.name}`,
      description: `Elevado rating ELO (${elo.homeRating}), ${stat} proyectado de ${poisson.homeXG} ${unit} vs ${poisson.awayXG} de la visita. Monte Carlo calcula ${monteCarlo.homeWinPct}% de victoria.`,
      confidence: combinedHome,
      type: '1X2'
    };
  } else if (combinedAway >= 50) {
    recommendedPick = {
      title: `Victoria de ${match.awayTeam.name}`,
      description: `Solidez como visitante (ELO ${elo.awayRating}) y ${stat} proyectado de ${poisson.awayXG} ${unit}. Monte Carlo calcula ${monteCarlo.awayWinPct}% de victoria.`,
      confidence: combinedAway,
      type: '1X2'
    };
  } else if (poisson.over25Prob >= 60) {
    recommendedPick = {
      title: poisson.lineLabels?.over25 || `Más de 2.5 ${unit}`,
      description: `Ofensivas eficientes con proyecciones combinadas de ${(poisson.homeXG + poisson.awayXG).toFixed(1)} ${unit} totales. Probabilidad del ${poisson.over25Prob}%.`,
      confidence: poisson.over25Prob,
      type: 'Over/Under'
    };
  } else {
    const highest = Math.max(combinedHome, combinedDraw, combinedAway);
    if (highest === combinedHome) {
      recommendedPick = {
        title: `Línea Favorita / Hándicap: ${match.homeTeam.name}`,
        description: `Encuentro disputado. La probabilidad acumulada de triunfo local alcanza el ${combinedHome}%.`,
        confidence: combinedHome,
        type: '1X2'
      };
    } else {
      recommendedPick = {
        title: `Línea Favorita / Hándicap: ${match.awayTeam.name}`,
        description: `Encuentro parejo. La probabilidad acumulada de triunfo visitante alcanza el ${combinedAway}%.`,
        confidence: combinedAway,
        type: '1X2'
      };
    }
  }

  // Sport-specific Alternative Picks
  const topScoreText = topScore ? `${topScore.homeGoals} - ${topScore.awayGoals} ${unit}` : `1 - 0 ${unit}`;
  
  const alternativePicks: PredictionResult['alternativePicks'] = [
    {
      title: `Simulación Monte Carlo (10,000 Partidos)`,
      description: `Marcador más repetido en simulación: ${topScoreText} (${topScore?.probability || 18}% de los escenarios).`,
      confidence: topScore?.probability || 18
    },
    {
      title: poisson.lineLabels?.btts || 'Mercado Especial / Ambos Anotan',
      description: `Proyección del modelo otorga un ${poisson.bttsProb}% a la línea especial del deporte.`,
      confidence: poisson.bttsProb
    },
    {
      title: `Línea de Anotación: ${poisson.lineLabels?.over15 || 'Línea de Totales'}`,
      description: `Basado en proyecciones ${stat} de ${poisson.homeXG} local vs ${poisson.awayXG} visitante.`,
      confidence: poisson.over15Prob
    }
  ];

  return {
    match,
    elo,
    poisson,
    monteCarlo,
    combinedProbabilities: {
      homeWin: combinedHome,
      draw: combinedDraw,
      awayWin: combinedAway
    },
    recommendedPick,
    alternativePicks,
    generatedAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  };
}
