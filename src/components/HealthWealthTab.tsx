import React, { useState } from 'react';
import { Heart, Wallet, Plus, Moon, Award, GlassWater, Landmark, TrendingUp, RefreshCw, Smartphone } from 'lucide-react';

export default function HealthWealthTab() {
  // Setup highly responsive triggers for interactive metrics!
  const [waterCups, setWaterCups] = useState(3);
  const [exerciseDone, setExerciseDone] = useState(false);
  const [savingsAmount, setSavingsAmount] = useState(1150);
  const [income, setIncome] = useState(8500);
  const [expenses, setExpenses] = useState(4200);

  // Dynamic values
  const savingsRate = Math.round(((income - expenses) / income) * 100);

  return (
    <div className="space-y-6 pb-24">
      {/* 1. Dual Gauges: Health & Wealth Scores (Mockup 9 header) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Wellness & Wealth Sync</h3>
        <div className="grid grid-cols-2 gap-4">
          
          {/* Gauge 1: Health Score */}
          <div className="flex flex-col items-center p-3.5 bg-slate-50 rounded-2xl border border-slate-100 relative">
            <svg className="w-18 h-18 transform -rotate-90">
              <circle cx="36" cy="36" r="28" stroke="#e2e8f0" strokeWidth="5.5" fill="transparent" />
              <circle 
                cx="36" 
                cy="36" 
                r="28" 
                stroke="#10b981" 
                strokeWidth="5.5" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - 0.91)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-[28px] font-black text-lg text-emerald-800">91</div>
            <span className="text-xs font-bold text-slate-800 mt-2.5 flex items-center gap-1">
              <Heart size={12} className="text-emerald-500 fill-emerald-500" /> Health Rating
            </span>
          </div>

          {/* Gauge 2: Financial Score */}
          <div className="flex flex-col items-center p-3.5 bg-slate-50 rounded-2xl border border-slate-100 relative">
            <svg className="w-18 h-18 transform -rotate-90">
              <circle cx="36" cy="36" r="28" stroke="#e2e8f0" strokeWidth="5.5" fill="transparent" />
              <circle 
                cx="36" 
                cy="36" 
                r="28" 
                stroke="#3b82f6" 
                strokeWidth="5.5" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - 0.74)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-[28px] font-black text-lg text-blue-800">74</div>
            <span className="text-xs font-bold text-slate-800 mt-2.5 flex items-center gap-1">
              <Wallet size={12} className="text-blue-500 fill-blue-500" /> Capital Score
            </span>
          </div>
        </div>
      </div>

      {/* 2. Vital Signs Interactive Board */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Active Vital Signs</h3>

        <div className="space-y-4.5">
          {/* Sleep Widget */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100/40">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#eef2ff] text-indigo-500 rounded-lg">
                <Moon size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">7h 42m Deep Rest Sleep</span>
                <span className="text-[10px] text-slate-400">Restoration efficiency 84% • Balanced load state</span>
              </div>
            </div>
            <span className="text-2xs text-[#0058be] font-bold uppercase bg-blue-50 px-2 py-0.5 rounded">Steady</span>
          </div>

          {/* Hydration Widget */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
                  <GlassWater size={16} />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Hydration Target ({waterCups}/8 Cups)</span>
                  <span className="text-[10px] text-slate-400">Aim to counter dehydration fatigue stress</span>
                </div>
              </div>
              
              {/* Cup addition action */}
              <button 
                onClick={() => setWaterCups(prev => Math.min(prev + 1, 8))}
                className="p-1 text-blue-600 bg-white border border-blue-200 hover:bg-blue-50 rounded-lg shadow-sm transition"
              >
                <Plus size={16} />
              </button>
            </div>
            {/* Visual cup progress dots */}
            <div className="flex gap-1.5 pt-1.5 justify-center">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((cup) => (
                <div 
                  key={cup}
                  className={`h-2.5 flex-1 rounded-full border transition-all ${
                    cup <= waterCups 
                      ? 'bg-blue-500 border-blue-500' 
                      : 'bg-white border-slate-200'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          {/* Workout / Exercise active trigger */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100/40">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 text-emerald-500 rounded-lg">
                <Award size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">30m Aerobic HIIT Schedule</span>
                <span className="text-[10px] text-slate-400">Target heart rate: 124 BPM</span>
              </div>
            </div>
            <button 
              onClick={() => setExerciseDone(!exerciseDone)}
              className={`p-1 px-3 rounded-lg text-xs font-bold tracking-tight shadow-sm transition-all ${
                exerciseDone 
                  ? 'bg-slate-200 text-slate-600' 
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {exerciseDone ? 'Completed ✓' : 'Start'}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Wealth Management Panel */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Active Wealth Management</h3>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider block">Monthly Income</span>
              <div className="flex items-center border border-slate-200 rounded-xl px-2.5 py-1.5 bg-slate-50/50 text-xs">
                <span className="text-slate-400 mr-1">$</span>
                <input 
                  type="number" 
                  value={income}
                  onChange={(e) => setIncome(Number(e.target.value) || 0)}
                  className="w-full bg-transparent p-0 focus:outline-none focus:ring-0 font-bold text-slate-800"
                />
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider block">Monthly Expenses</span>
              <div className="flex items-center border border-slate-200 rounded-xl px-2.5 py-1.5 bg-slate-50/50 text-xs">
                <span className="text-slate-400 mr-1">$</span>
                <input 
                  type="number" 
                  value={expenses}
                  onChange={(e) => setExpenses(Number(e.target.value) || 0)}
                  className="w-full bg-transparent p-0 focus:outline-none focus:ring-0 font-bold text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Segmented meter */}
          <div className="space-y-1 pt-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-500">Savings Target KPI</span>
              <span className="text-emerald-600">{savingsRate}% Saved</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
              <div 
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(Math.max(savingsRate, 0), 100)}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-400 leading-normal">
              Based on inputs, dynamic surplus capacity stands at <span className="font-bold text-slate-800">${income - expenses}/month</span>. Ideal targets recommend a rate &gt;35%.
            </p>
          </div>

          {/* Transfer fund simulator */}
          <button 
            type="button"
            onClick={() => {
              setSavingsAmount(prev => prev + 250);
              alert("Transferred $250.00 from core deposits to High-Yield Storage module successfully!");
            }}
            className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 font-bold py-3 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Landmark size={14} className="text-indigo-600" />
            <span>Transfer $250 to emergency vault</span>
          </button>
        </div>
      </div>
    </div>
  );
}
