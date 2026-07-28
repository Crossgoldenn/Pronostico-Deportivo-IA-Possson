import React, { useState } from 'react';
import { Header } from './components/Header';
import { ApuestIATab } from './components/ApuestIATab';
import { PredictorTab } from './components/PredictorTab';
import { FBrefTab } from './components/FBrefTab';
import { AssistantTab } from './components/AssistantTab';
import { AlgorithmicTab } from './components/AlgorithmicTab';
import { PredictionResult } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'apuestia' | 'predictor' | 'fbref' | 'assistant' | 'algorithm'>('apuestia');
  const [selectedPrediction, setSelectedPrediction] = useState<PredictionResult | null>(null);
  const [assistantQuestion, setAssistantQuestion] = useState<string | undefined>(undefined);
  const [selectedTeamName, setSelectedTeamName] = useState<string | null>(null);

  const handleAskAssistant = (prediction: PredictionResult, question?: string) => {
    setSelectedPrediction(prediction);
    setAssistantQuestion(question);
    setActiveTab('assistant');
  };

  const handleSelectTeamFromFBref = (teamName: string) => {
    setSelectedTeamName(teamName);
    setAssistantQuestion(`Explicar las estadísticas de FBref y el pronóstico para ${teamName}`);
    setActiveTab('predictor');
  };

  const handleDirectAskAssistant = (question: string) => {
    setAssistantQuestion(question);
    setActiveTab('assistant');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-emerald-600 selection:text-white">
      
      {/* App Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'apuestia' && (
          <ApuestIATab
            onAskAssistant={handleDirectAskAssistant}
            onSelectMatchForPredictor={(_home, _away) => {
              setActiveTab('predictor');
            }}
          />
        )}

        {activeTab === 'predictor' && (
          <PredictorTab onAskAssistant={handleAskAssistant} preselectedTeamName={selectedTeamName} />
        )}

        {activeTab === 'fbref' && (
          <FBrefTab
            onSelectTeamForPredictor={handleSelectTeamFromFBref}
            onAskAssistant={(q) => {
              setAssistantQuestion(q);
              setActiveTab('assistant');
            }}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantTab
            currentPrediction={selectedPrediction}
            initialQuestion={assistantQuestion}
          />
        )}

        {activeTab === 'algorithm' && (
          <AlgorithmicTab />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            ⚡ <strong className="text-slate-700">ApuestIA</strong> • Selección con Ventaja, Pinnacle Sharp & FBref Feed
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Conexión Gemini AI • Criterio Kelly • Casas: Caliente.mx, Bet365, Codere, Pinnacle, DraftKings
          </p>
        </div>
      </footer>

    </div>
  );
}


