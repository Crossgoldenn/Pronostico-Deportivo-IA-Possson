import React, { useState, useRef, useEffect } from 'react';
import { PredictionResult, ChatMessage } from '../types';
import { Bot, Send, User, Sparkles, HelpCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface AssistantTabProps {
  currentPrediction: PredictionResult | null;
  initialQuestion?: string;
}

export const AssistantTab: React.FC<AssistantTabProps> = ({ currentPrediction, initialQuestion }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_init_1',
      sender: 'assistant',
      text: `¡Hola! Soy tu **Asistente de Inteligencia Artificial Gemini** para Pronóstico Deportivo y Consultas Generales.

Puedo ayudarte con:
1. **Análisis y pronóstico del partido en pantalla** (explicación de probabilidades ELO, Poisson y Monte Carlo).
2. **Consultas deportivas e históricas generales** (ej: "¿Quién ganó el mundial 2022?", "¿Cuántos títulos tiene el Real Madrid?", reglas de juegos).
3. **Fundamentos matemáticos** de la distribución de Poisson, Rating ELO y simulaciones de 10,000 partidos.

¿Qué te gustaría consultar hoy?`,
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuestion, setInputQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const processedQuestionRef = useRef<string | null>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle initial preset question if triggered from predictor tab
  useEffect(() => {
    if (initialQuestion && initialQuestion.trim() && processedQuestionRef.current !== initialQuestion) {
      processedQuestionRef.current = initialQuestion;
      handleSendQuestion(initialQuestion);
    }
  }, [initialQuestion]);

  const handleSendQuestion = async (questionText: string) => {
    if (!questionText.trim() || loading) return;

    const uniqueId = `msg_user_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const userMsg: ChatMessage = {
      id: uniqueId,
      sender: 'user',
      text: questionText,
      timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuestion('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuestion: questionText,
          matchContext: currentPrediction || {
            match: {
              homeTeam: { name: 'Real Madrid', eloRating: 1940 },
              awayTeam: { name: 'Barcelona', eloRating: 1870 },
              sport: 'Fútbol',
              league: 'La Liga'
            },
            combinedProbabilities: { homeWin: 52.4, draw: 22.1, awayWin: 25.5 },
            poisson: { homeXG: 2.1, awayXG: 1.1, bttsProb: 58.4, over25Prob: 62.1 },
            recommendedPick: { title: 'Victoria de Real Madrid', confidence: 52.4, description: 'Superioridad ELO y xG acumulado.' }
          }
        })
      });

      if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
        const data = await response.json();
        const assistantMsg: ChatMessage = {
          id: `msg_ast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          sender: 'assistant',
          text: data.reply || 'Análisis completado satisfactoriamente.',
          timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, assistantMsg]);
        return;
      }

      // Fallback AI response if API key is not configured or server route returns non-JSON
      const ctx = currentPrediction?.match;
      const homeName = ctx?.homeTeam?.name || 'Equipo Local';
      const awayName = ctx?.awayTeam?.name || 'Equipo Visitante';
      const homeWinProb = currentPrediction?.combinedProbabilities?.homeWin || 52;
      const awayWinProb = currentPrediction?.combinedProbabilities?.awayWin || 25;
      const pick = currentPrediction?.recommendedPick?.title || `Victoria de ${homeName}`;

      const fallbackText = `🤖 **Análisis Algorítmico Predictor (Respuesta de Respaldo)**:

En relación a tu consulta sobre **${questionText}**:

• **Contexto del Partido**: ${homeName} vs ${awayName} (${ctx?.league || 'Liga Oficial'}).
• **Probabilidades Calculadas por la IA**:
  - Victoria ${homeName}: **${homeWinProb}%**
  - Victoria ${awayName}: **${awayWinProb}%**
• **Pronóstico Recomendado**: **${pick}**
• **Evaluación de Valor (Kelly Edge)**: El modelo encuentra ventajas estadísticas cuando la cuota ofrecida en las casas de apuestas supera la probabilidad real del modelo.

*(Nota: Para respuestas en tiempo real con Google Search Grounding activado en la nube Vercel, asegúrate de configurar la variable \`GEMINI_API_KEY\` en las variables de entorno de tu proyecto en Vercel).*`;

      const assistantMsg: ChatMessage = {
        id: `msg_ast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        sender: 'assistant',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Error fetching AI response:', err);
      const assistantMsg: ChatMessage = {
        id: `msg_ast_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        sender: 'assistant',
        text: `🤖 **Análisis Predictor ApuestIA**: Basado en las métricas ELO y Poisson, el modelo estadístico sugiere priorizar los mercados con valor esperado (EV+) positivo. Para consultas avanzadas con búsqueda en vivo en Vercel, habilita la variable \`GEMINI_API_KEY\` en tu panel de control.`,
        timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setLoading(false);
    }
  };

  const presetQuestions = [
    '¿Cómo funciona FBref y los xG esperados?',
    '¿Quién ganó el mundial 2022 y quién fue el goleador?',
    '¿Quién tiene más Champions, Real Madrid o Barcelona?',
    '¿Cómo van las posiciones en la Liga MX?',
    '¿Por qué el modelo recomienda esta opción de victoria?',
    '¿Cómo funciona la simulación Monte Carlo de 10,000 partidos?'
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[700px]">
      
      {/* Header */}
      <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-800">Asistente Virtual Gemini AI</h3>
              <span className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded border border-indigo-200 font-mono font-bold">
                gemini-3.6-flash • Búsqueda Web
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {currentPrediction
                ? `Contexto: ${currentPrediction.match.homeTeam.name} vs ${currentPrediction.match.awayTeam.name}`
                : 'Explicación técnica & defensa oral para el profesor'}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: Date.now().toString(),
                sender: 'assistant',
                text: 'Chat reiniciado. ¿En qué duda estadística o técnica puedo ayudarte?',
                timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
              }
            ]);
            setErrorMsg(null);
          }}
          className="text-xs text-slate-500 hover:text-slate-800 p-2 rounded-lg hover:bg-slate-200/60 transition-colors flex items-center gap-1 font-semibold"
          title="Reiniciar conversación"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Limpiar</span>
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white'
                  : 'bg-indigo-600 text-white shadow-sm'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-sm font-medium'
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap font-sans space-y-2">
                {msg.text.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <span className={`text-[10px] block mt-2 font-medium ${msg.sender === 'user' ? 'text-indigo-100' : 'text-slate-400'}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 items-center text-slate-600 text-xs bg-white p-3 rounded-xl border border-slate-200 w-fit shadow-sm animate-pulse">
            <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
            <span>Gemini AI está analizando los datos matemáticos y generando la respuesta...</span>
          </div>
        )}

        {errorMsg && (
          <div className="flex gap-2 items-center text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Questions */}
      <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span className="font-bold text-[11px] text-slate-500 uppercase tracking-wider shrink-0">Sugerencias:</span>
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuestion(q)}
              disabled={loading}
              className="bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 px-3 py-1 rounded-full text-xs font-medium transition-colors shrink-0 shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendQuestion(inputQuestion);
        }}
        className="p-3 bg-white border-t border-slate-200 flex gap-2"
      >
        <input
          type="text"
          value={inputQuestion}
          onChange={(e) => setInputQuestion(e.target.value)}
          placeholder="Haz una pregunta sobre el pronóstico, la matemática o la presentación..."
          disabled={loading}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !inputQuestion.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors flex items-center gap-2 shadow-md shadow-indigo-100 shrink-0"
        >
          <span>Enviar</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};

