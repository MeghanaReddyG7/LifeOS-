import React, { useState } from 'react';
import { ShieldCheck, TrendingUp, AlertOctagon, Check, ArrowRight, CornerDownRight, Play, Info, Award, HelpCircle } from 'lucide-react';

export default function InsightsTab() {
  // Setup interactive states to simulate risk mitigations!
  const [burnoutActive, setBurnoutActive] = useState(true);
  const [scholarshipApplied, setScholarshipApplied] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  return (
    <div className="space-y-6 pb-24">
      {/* 1. LifeOS Resilience Header Banner (Mockup 5 style) */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2.5 items-center">
            <div className="p-2 bg-blue-500/20 text-blue-300 rounded-xl">
              <ShieldCheck size={20} />
            </div>
            <div>
              <span className="text-3xs text-indigo-300 uppercase font-black block tracking-widest">Resilience Matrix</span>
              <h2 className="text-xl font-bold tracking-tight text-white mt-0.5">LifeOS Resilience Index</h2>
            </div>
          </div>
          {/* Circular dial */}
          <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-full flex items-center justify-center font-black text-lg border-2 border-white/15 shadow">
            {burnoutActive ? '84%' : '96%'}
          </div>
        </div>

        <p className="text-xs text-slate-300 font-light leading-relaxed">
          Your systemic index evaluates overall capacity, buffer states, and career output risks. 
          {burnoutActive 
            ? " ⚠ High Burnout risk observed. Proceeding with risk mitigations is advised." 
            : " Check completed! Your system is operates within optimal buffer pathways."
          }
        </p>
      </div>

      {/* 2. Opportunities Section (Mockup 5 style) */}
      <div className="space-y-3">
        <span className="text-2xs text-slate-400 font-bold uppercase tracking-wider block">High-Impact Opportunities</span>
        <div className="space-y-3">
          
          {/* Opportunity Card 1 */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4.5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-3xs text-[#0058be] font-bold uppercase block">Professional Position</span>
                <h3 className="text-base font-bold text-slate-900">Frontend Developer (Remote)</h3>
                <p className="text-xs text-slate-500">Global Tech Org • Match Probability: 94%</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-2xs font-extrabold rounded-full">
                +8% Life Score Potential
              </span>
            </div>

            {/* Action panel toggle inside card */}
            <div className="flex gap-2.5 pt-2">
              <button 
                onClick={() => setExpandedCard(expandedCard === 'opp1' ? null : 'opp1')}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl text-xs transition text-center"
              >
                View Requirements
              </button>
              <button 
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-xl text-xs transition shadow-sm text-center"
              >
                Quick Apply
              </button>
            </div>

            {expandedCard === 'opp1' && (
              <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-2 border border-slate-100 transition-all">
                <p className="font-bold text-slate-800">Job Qualifications Map:</p>
                <div className="space-y-1">
                  <p className="flex items-center gap-1">✓ Active GitHub portfolio demonstration</p>
                  <p className="flex items-center gap-1">✓ Advanced React & state-management skills</p>
                  <p className="flex items-center gap-1">✓ AWS Solution architect basics (Recommended)</p>
                </div>
              </div>
            )}
          </div>

          {/* Opportunity Card 2 */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4.5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-3xs text-[#0058be] font-bold uppercase block">Academy Grants</span>
                <h3 className="text-base font-bold text-slate-900">Global Tech Scholarship</h3>
                <p className="text-xs text-slate-500">Venture Capital Fund • Match Probability: 88%</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-2xs font-extrabold rounded-full">
                {scholarshipApplied ? 'Applied' : 'Active'}
              </span>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button 
                onClick={() => setExpandedCard(expandedCard === 'opp2' ? null : 'opp2')}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl text-xs transition text-center"
              >
                Analyze Target Matrix
              </button>
              <button 
                onClick={() => setScholarshipApplied(true)}
                disabled={scholarshipApplied}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold py-2 px-3 rounded-xl text-xs transition shadow-sm text-center"
              >
                {scholarshipApplied ? 'Request Sent' : 'Fast Application'}
              </button>
            </div>

            {expandedCard === 'opp2' && (
              <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1 border border-slate-100">
                <p className="font-bold text-slate-800">Operational Value Projection:</p>
                <p>Securing this fund raises your Learning Score to 91% and lowers Financial load variables by up to 14%.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Systemic Risks & Alerts Section (Mockup 7 style) */}
      <div className="space-y-3">
        <span className="text-2xs text-slate-400 font-bold uppercase tracking-wider block">Systemic Alerts & Risks</span>
        <div className="space-y-3">
          
          {/* Risk Card 1: Burnout */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4.5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${burnoutActive ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-400'}`}>
                  <AlertOctagon size={20} className="stroke-[1.5]" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-slate-800">Burnout Risk</h4>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-2xs font-extrabold uppercase ${burnoutActive ? 'text-rose-600' : 'text-slate-400'}`}>
                      {burnoutActive ? 'Critical Alert' : 'Resolved'}
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-2xs text-slate-500 font-light">Status probability: {burnoutActive ? '82%' : '14%'}</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-light leading-relaxed">
              Excessive study volumes and mock schedules are triggering mental overload states.
            </p>

            <div className="pt-2 flex justify-end">
              <button 
                onClick={() => setBurnoutActive(!burnoutActive)}
                className={`py-2 px-4 rounded-xl text-xs font-bold transition shadow-sm ${
                  burnoutActive 
                    ? 'bg-rose-600 text-white hover:bg-rose-700' 
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {burnoutActive ? 'Execute Mandatory Rest' : 'Rest Active ✓'}
              </button>
            </div>
          </div>

          {/* Risk Card 2: Skill Obsolescence */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4.5 shadow-sm space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl shrink-0 mt-0.5">
                <AlertOctagon size={20} />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-sm font-bold text-slate-800">Skill Obsolescence</h4>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xs text-amber-600 font-extrabold uppercase">Medium Attention</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span className="text-2xs text-slate-500 font-light">Status probability: 45%</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-light">
              Current portfolio states lacks deep demonstration of modern design patterns.
            </p>
            <div className="pt-1 flex justify-end">
              <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-4 rounded-xl text-xs font-bold transition">
                Enroll in React course
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Sprints Checklist */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Recommended Actions by Pillar</h3>
        
        <div className="space-y-3.5 text-xs text-slate-700 leading-relaxed font-light">
          <div className="flex items-start gap-2.5">
            <CornerDownRight size={14} className="text-blue-500 mt-0.5 shrink-0" />
            <p><span className="font-bold text-slate-800 uppercase text-3xs bg-slate-100 px-1.5 py-0.5 rounded mr-1">Career</span> Focus on TypeScript Design Patterns. (+12% Job readiness)</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CornerDownRight size={14} className="text-blue-500 mt-0.5 shrink-0" />
            <p><span className="font-bold text-slate-800 uppercase text-3xs bg-slate-100 px-1.5 py-0.5 rounded mr-1">Wealth</span> Limit dining expenditures by 15%. (+22% savings buffer)</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CornerDownRight size={14} className="text-blue-500 mt-0.5 shrink-0" />
            <p><span className="font-bold text-slate-800 uppercase text-3xs bg-slate-100 px-1.5 py-0.5 rounded mr-1">Wellness</span> Consume at least 2.5L water daily to counter screens stress factors.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
