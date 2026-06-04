import React, { useState } from 'react';
import { Sparkles, Sliders, Play, TrendingUp, AlertTriangle, Cpu, Zap, Star } from 'lucide-react';
import { FORECAST_SCENARIOS } from '../data';

export default function SimulatorTab() {
  const [selectedScenarioId, setSelectedScenarioId] = useState('s-current');
  const [timeframe, setTimeframe] = useState<'6m' | '1y' | '5y'>('1y');
  
  // Custom interactive state factors to simulate habits!
  const [restDayCommitted, setRestDayCommitted] = useState(false);
  const [mockPracticeTriggered, setMockPracticeTriggered] = useState(false);
  const [savingsCommitted, setSavingsCommitted] = useState(false);

  const activeScenario = FORECAST_SCENARIOS.find(s => s.id === selectedScenarioId) || FORECAST_SCENARIOS[0];

  // Dynamically compute score adjustments based on commits!
  let simulatedScore = activeScenario.score;
  let simulatedIncome = activeScenario.incomeProjection;
  let simulatedHealth = activeScenario.healthScore;

  if (restDayCommitted) {
    simulatedScore += 4;
    simulatedHealth += 12;
  }
  if (mockPracticeTriggered) {
    simulatedScore += 5;
    simulatedIncome = Math.round(simulatedIncome * 1.08);
  }
  if (savingsCommitted) {
    simulatedScore += 3;
  }

  // Timeframe adjustments
  if (timeframe === '6m') {
    simulatedIncome = Math.round(simulatedIncome * 0.5);
  } else if (timeframe === '5y') {
    simulatedIncome = Math.round(simulatedIncome * 5.2);
  }

  const formatIncome = (cash: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(cash);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header and timeframe selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            Future Simulator <Sparkles className="w-4.5 h-4.5 text-blue-600" />
          </h2>
          <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">Predict future path outcomes</p>
        </div>
        
        {/* Timeframe selector (segmented) */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {(['6m', '1y', '5y'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                timeframe === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
              }`}
            >
              {t === '6m' ? '6 Months' : t === '1y' ? '1 Year' : '5 Years'}
            </button>
          ))}
        </div>
      </div>

      {/* Path selection cards (Scenario A, B, C) */}
      <div className="space-y-3">
        <span className="text-2xs text-slate-400 font-bold uppercase tracking-wider block">Available Pathways</span>
        <div className="grid grid-cols-3 gap-2">
          {FORECAST_SCENARIOS.map((scenario) => {
            const active = scenario.id === selectedScenarioId;
            return (
              <button
                key={scenario.id}
                onClick={() => setSelectedScenarioId(scenario.id)}
                className={`p-3 text-left border rounded-2xl flex flex-col justify-between h-28 transition-all ${
                  active 
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-100' 
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div>
                  <span className="text-[10px] text-slate-500 block">Scenario</span>
                  <span className="text-xs font-bold text-slate-800 line-clamp-1">{scenario.name}</span>
                </div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-xl font-black ${active ? 'text-blue-700' : 'text-slate-700'}`}>{scenario.score}</span>
                  <span className="text-4xs text-slate-400 font-bold uppercase">Score</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Projected Outcomes Dials card */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu size={16} className="text-[#3b82f6] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Live Forecast Engine</span>
          </div>
          <span className="text-[10px] uppercase font-bold text-indigo-300">Resilience: 84%</span>
        </div>

        <div className="space-y-3.5">
          <div>
            <span className="text-3xs text-slate-400 font-bold uppercase tracking-wider block">Target Career Growth</span>
            <span className="text-lg font-bold text-white tracking-tight">{activeScenario.careerGrowth}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1.5">
            <div>
              <span className="text-3xs text-slate-400 font-bold uppercase tracking-wider block">Target Income ({timeframe})</span>
              <span className="text-xl font-extrabold text-emerald-400">{formatIncome(simulatedIncome)}</span>
            </div>
            <div>
              <span className="text-3xs text-slate-400 font-bold uppercase tracking-wider block">Overall Life Score</span>
              <span className="text-xl font-extrabold text-blue-400">{simulatedScore} / 100</span>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-white/5 flex items-center gap-2 text-xs text-slate-300 font-light">
          <TrendingUp size={14} className="text-emerald-400 shrink-0" />
          <span>{activeScenario.description}</span>
        </div>
      </div>

      {/* Habits System Simulator (Interactive Switches toggle!) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Sync Optimization Habits</h3>
        
        <div className="space-y-3">
          {/* Habit Item 1 */}
          <div 
            onClick={() => setRestDayCommitted(!restDayCommitted)}
            className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
              restDayCommitted ? 'border-emerald-500 bg-emerald-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/20'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Commit to Weekly Rest Day</span>
              <span className="text-[10px] text-emerald-600 font-medium">+12 Health Index, +4 Life Score</span>
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${restDayCommitted ? 'bg-emerald-500' : 'bg-slate-200'}`}>
              <div className={`bg-white w-4 h-4 rounded-full shadow transition-transform ${restDayCommitted ? 'translate-x-4' : ''}`}></div>
            </div>
          </div>

          {/* Habit Item 2 */}
          <div 
            onClick={() => setMockPracticeTriggered(!mockPracticeTriggered)}
            className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
              mockPracticeTriggered ? 'border-emerald-500 bg-emerald-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/20'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Practice Daily Mock Interviews</span>
              <span className="text-[10px] text-emerald-600 font-medium">+8% Projected Income, +5 Life Score</span>
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${mockPracticeTriggered ? 'bg-emerald-500' : 'bg-slate-200'}`}>
              <div className={`bg-white w-4 h-4 rounded-full shadow transition-transform ${mockPracticeTriggered ? 'translate-x-4' : ''}`}></div>
            </div>
          </div>

          {/* Habit Item 3 */}
          <div 
            onClick={() => setSavingsCommitted(!savingsCommitted)}
            className={`p-3 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
              savingsCommitted ? 'border-emerald-500 bg-emerald-50/20' : 'border-slate-100 hover:border-slate-200 bg-slate-50/20'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800 block">Implement 46% Monthly Savings</span>
              <span className="text-[10px] text-emerald-600 font-medium">+3 Overall Score Improvement</span>
            </div>
            <div className={`w-10 h-6 rounded-full p-1 transition-colors ${savingsCommitted ? 'bg-emerald-500' : 'bg-slate-200'}`}>
              <div className={`bg-white w-4 h-4 rounded-full shadow transition-transform ${savingsCommitted ? 'translate-x-4' : ''}`}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Cognitive Load Simulation (Beautiful Custom SVG bento bars) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Cognitive Load Analysis</h3>
          <p className="text-[10px] text-slate-400 mt-0.5">Real-time attention and focus buffer diagnostics</p>
        </div>

        {/* Custom SVG Bento block columns */}
        <div className="space-y-3.5">
          {/* Mental Stress */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1">🧠 Mental Stress</span>
              <span className="text-rose-500">{restDayCommitted ? '45%' : '82%'}</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-md overflow-hidden relative">
              <div 
                className={`h-full rounded-md transition-all duration-500 ${restDayCommitted ? 'bg-amber-400' : 'bg-rose-500'}`}
                style={{ width: restDayCommitted ? '45%' : '82%' }}
              ></div>
            </div>
          </div>

          {/* Leisure Gap */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1">⛵ Leisure Gap</span>
              <span className="text-indigo-600">{restDayCommitted ? '85%' : '32%'}</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-md overflow-hidden relative">
              <div 
                className="h-full rounded-md bg-indigo-500 transition-all duration-500"
                style={{ width: restDayCommitted ? '85%' : '32%' }}
              ></div>
            </div>
          </div>

          {/* Focus Buffer */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1">⚡ Focus Buffer</span>
              <span className="text-amber-600">{mockPracticeTriggered ? '90%' : '65%'}</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-md overflow-hidden relative">
              <div 
                className="h-full rounded-md bg-amber-500 transition-all duration-500"
                style={{ width: mockPracticeTriggered ? '90%' : '65%' }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-600 leading-relaxed font-light">
          {restDayCommitted 
            ? "✓ System Alert Clean: Rest allocation satisfied. Recommended focus buffer is active and operating with clear resilience buffers." 
            : "⚠ Attention Required: Cognitive load exceeds peak stress values. Recommend adding weekly rest buffers to protect overall progress outcomes and counter burnout."
          }
        </div>
      </div>
    </div>
  );
}
