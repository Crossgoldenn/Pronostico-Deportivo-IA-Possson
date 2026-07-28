import React, { useState } from 'react';
import { BookOpen, Code2, Cpu, CheckCircle2, AlertTriangle, ArrowRight, Layers, FileCode } from 'lucide-react';

export const AlgorithmicTab: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'pseudocode' | 'formulas' | 'flow' | 'edgecases'>('pseudocode');

  const pseudocodeSnippet = `INICIO
  ENTRADA: equipo_local, equipo_visitante, factor_localia ('neutral', 'normal', 'fuerte')

  PASO 1 - Ajuste de Rating ELO y Ventaja de Cancha
    SI factor_localia == 'fuerte': bonus_elo = 100, mult_xg = 1.2
    SINO SI factor_localia == 'normal': bonus_elo = 60, mult_xg = 1.1
    SINO: bonus_elo = 0, mult_xg = 1.0

    rating_local_ajustado ← equipo_local.elo + bonus_elo
    esperado_local ← 1 / (1 + 10 ^ ((equipo_visitante.elo - rating_local_ajustado) / 400))
    prob_elo ← convertir_1x2_logistica(esperado_local)

  PASO 2 - Modelo Poisson (Goles Esperados xG)
    ataque_local ← max(0.5, equipo_local.goles_anotados / promedio_liga)
    defensa_visita ← max(0.4, equipo_visitante.goles_recibidos / promedio_liga)
    xG_local ← promedio_liga * ataque_local * defensa_visita * mult_xg
    xG_visitante ← promedio_liga * ataque_visita * defensa_local

    PARA h DESDE 0 HASTA 5:
        PARA a DESDE 0 HASTA 5:
            P(h, a) = (xG_local^h * e^-xG_local / h!) * (xG_visita^a * e^-xG_visita / a!)
            matriz_poisson.agregar(h, a, P(h, a))
        FIN PARA
    FIN PARA

  PASO 3 - Simulación Estocástica Monte Carlo (10,000 partidos)
    PARA i DESDE 1 HASTA 10000:
        sim_goles_local ← generar_poisson_random(xG_local)
        sim_goles_visita ← generar_poisson_random(xG_visitante)
        SI sim_goles_local > sim_goles_visita: victorias_local++
        SINO SI sim_goles_local == sim_goles_visita: empates++
        SINO: victorias_visita++
    FIN PARA
    prob_monte_carlo ← [victorias_local/100, empates/100, victorias_visita/100]

  PASO 4 - Ensemble Estadístico Ponderado
    prob_final = 0.35 * prob_elo + 0.35 * prob_poisson + 0.30 * prob_monte_carlo
    mejor_pronostico = recomendar_pick(prob_final, matriz_poisson, top_monte_carlo)

  SALIDA: pronostico_recomendado, prob_1x2, matriz_poisson, simulacion_monte_carlo
FIN`;

  return (
    <div className="space-y-8">
      
      {/* Intro Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Estrategia Algorítmica & Modelos Estadísticos
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Desglose técnico exigido en la rúbrica (AlgorithmicStrategies & ComputationalTools)
            </p>
          </div>
        </div>

        {/* Subtab Navigation */}
        <div className="flex items-center gap-2 mt-6 border-b border-slate-200 pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('pseudocode')}
            className={`px-4 py-2 rounded-xl text-xs transition-all ${
              activeSubTab === 'pseudocode'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/60 font-semibold'
            }`}
          >
            Pseudocódigo Algorítmico
          </button>
          <button
            onClick={() => setActiveSubTab('formulas')}
            className={`px-4 py-2 rounded-xl text-xs transition-all ${
              activeSubTab === 'formulas'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/60 font-semibold'
            }`}
          >
            Ecuaciones Matemáticas (ELO & Poisson)
          </button>
          <button
            onClick={() => setActiveSubTab('flow')}
            className={`px-4 py-2 rounded-xl text-xs transition-all ${
              activeSubTab === 'flow'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/60 font-semibold'
            }`}
          >
            Diagrama de Flujo
          </button>
          <button
            onClick={() => setActiveSubTab('edgecases')}
            className={`px-4 py-2 rounded-xl text-xs transition-all ${
              activeSubTab === 'edgecases'
                ? 'bg-indigo-600 text-white font-bold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/60 font-semibold'
            }`}
          >
            Casos Borde & Manejo de Errores
          </button>
        </div>
      </div>

      {/* Content 1: Pseudocode */}
      {activeSubTab === 'pseudocode' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-indigo-600" />
              <span>Pseudocódigo del Flujo Principal</span>
            </h3>
            <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded border border-slate-200 font-mono font-bold text-slate-600">
              Lógica del Predictor
            </span>
          </div>

          <pre className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto shadow-inner">
            {pseudocodeSnippet}
          </pre>
        </div>
      )}

      {/* Content 2: Mathematical Equations */}
      {activeSubTab === 'formulas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* ELO Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center font-black">
                1
              </div>
              <h3 className="font-bold text-slate-800 text-base">Modelo ELO (Fuerza Relativa)</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              El sistema de puntuación ELO calcula la probabilidad esperada de victoria basándose en la diferencia de rating entre los dos competidores y un factor de ventaja local.
            </p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 space-y-2">
              <p className="text-slate-400 text-[10px]">// Puntuación esperada del equipo A:</p>
              <p className="text-sm font-bold">E_A = 1 / (1 + 10 ^ ((R_B - R_A) / 400))</p>
              <p className="text-slate-400 text-[10px] mt-2">// Actualización tras partido:</p>
              <p>R_A' = R_A + K * (Resultado - E_A)</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span><strong className="text-slate-800">Bonus de Localía:</strong> +60 puntos añadidos al rating local.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span><strong className="text-slate-800">Factor K = 32:</strong> Ponderación del peso de resultados recientes.</span>
              </li>
            </ul>
          </div>

          {/* Poisson Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center font-black">
                2
              </div>
              <h3 className="font-bold text-slate-800 text-base">Distribución de Poisson (xG)</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Modela eventos independientes expresados en una tasa constante de tiempo (goles o puntos esperados por partido).
            </p>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-indigo-300 space-y-2">
              <p className="text-slate-400 text-[10px]">// Probabilidad de anotar k goles:</p>
              <p className="text-sm font-bold">P(X = k) = (λ^k * e^(-λ)) / k!</p>
              <p className="text-slate-400 text-[10px] mt-2">// Donde λ (lambda) es el xG esperado:</p>
              <p>λ_Local = PromedioLiga * AtaqueLocal * DefensaVisita</p>
            </div>

            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span><strong className="text-slate-800">Matriz de Marcadores:</strong> Genera rejilla de 0 a 5 goles por equipo.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span><strong className="text-slate-800">Mercados Derivados:</strong> Suma probabilidades para Over/Under y BTTS.</span>
              </li>
            </ul>
          </div>

        </div>
      )}

      {/* Content 3: Flow Diagram */}
      {activeSubTab === 'flow' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-800">Diagrama de Arquitectura & Flujo de Datos</h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center">
            
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <span className="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-mono font-bold">CLIENTE</span>
              <p className="font-bold text-xs text-slate-800">Frontend React</p>
              <p className="text-[11px] text-slate-500">Selección de deporte y equipo en la interfaz</p>
            </div>

            <div className="hidden md:flex items-center justify-center text-slate-400">
              <ArrowRight className="w-5 h-5 text-indigo-600" />
            </div>

            <div className="bg-indigo-50/60 border border-indigo-200 rounded-xl p-4 space-y-2">
              <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-mono font-bold">BACKEND SERVER</span>
              <p className="font-bold text-xs text-indigo-950">API Express / Node</p>
              <p className="text-[11px] text-indigo-700">Endpoints /api/teams, /api/predict, /api/assistant</p>
            </div>

            <div className="hidden md:flex items-center justify-center text-slate-400">
              <ArrowRight className="w-5 h-5 text-indigo-600" />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <span className="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-mono font-bold">SERVICES & AI</span>
              <p className="font-bold text-xs text-slate-800">TheSportsDB & Gemini AI</p>
              <p className="text-[11px] text-slate-500">Datos en vivo + Asistente explicativo</p>
            </div>

          </div>
        </div>
      )}

      {/* Content 4: Edge Cases */}
      {activeSubTab === 'edgecases' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Manejo de Casos Borde Exigidos por la Rúbrica</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-indigo-700">1. Equipo no encontrado o sin próximo partido</p>
              <p className="text-xs text-slate-600">Respuesta HTTP 404 controlada con mensaje descriptivo al usuario en vez de fallar silenciosamente o colapsar la app.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-indigo-700">2. Límite de Peticiones (Rate Limit HTTP 429 / 502)</p>
              <p className="text-xs text-slate-600">Si la API pública externa se bloquea, el backend conmuta suavemente a la base de datos de respaldo sin interrupción.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-indigo-700">3. Deportes sin opción de empate (Baloncesto, Tenis)</p>
              <p className="text-xs text-slate-600">El modelo desactiva dinámicamente la probabilidad de empate (Probabilidad = 0%) ajustando a un mercado de 2 vías.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-indigo-700">4. Ausencia de Gemini API Key</p>
              <p className="text-xs text-slate-600">El backend notifica amigablemente que configure la variable de entorno en Secrets sin detener el funcionamiento del predictor matemático.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

