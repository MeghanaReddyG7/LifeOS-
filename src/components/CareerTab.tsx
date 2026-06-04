import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, ChevronRight, Zap, Target, BookOpenCheck } from 'lucide-react';

export default function CareerTab() {
  const [activeCourseId, setActiveCourseId] = useState<'aws' | 'ts'>('aws');
  const [awsProgress, setAwsProgress] = useState(68);
  const [expandedGap, setExpandedGap] = useState<string | null>(null);

  return (
    <div className="space-y-6 pb-24">
      {/* 1. Double Dial Indicators (Mockup 8 header) */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Competency & Readiness</h3>
        <div className="grid grid-cols-2 gap-4">
          
          {/* Dial 1: Learning Score */}
          <div className="flex flex-col items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 relative overflow-hidden">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle cx="40" cy="40" r="32" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
              <circle 
                cx="40" 
                cy="40" 
                r="32" 
                stroke="#0d9488" 
                strokeWidth="6" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 32}
                strokeDashoffset={2 * Math.PI * 32 * (1 - 0.68)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-[30px] flex flex-col items-center">
              <span className="text-xl font-extrabold text-teal-800">68</span>
            </div>
            <span className="text-xs font-bold text-slate-800 mt-2.5">Learning Score</span>
            <span className="text-3xs text-emerald-600 font-semibold mt-0.5">↗ +4.2%</span>
          </div>

          {/* Dial 2: Job Readiness */}
          <div className="flex flex-col items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 relative overflow-hidden">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle cx="40" cy="40" r="32" stroke="#e2e8f0" strokeWidth="6" fill="transparent" />
              <circle 
                cx="40" 
                cy="40" 
                r="32" 
                stroke="#2563eb" 
                strokeWidth="6" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 32}
                strokeDashoffset={2 * Math.PI * 32 * (1 - 0.92)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute top-[30px] flex flex-col items-center">
              <span className="text-xl font-extrabold text-blue-800">92</span>
            </div>
            <span className="text-xs font-bold text-slate-800 mt-2.5">Job Readiness</span>
            <span className="text-3xs text-emerald-600 font-semibold mt-0.5">↗ +1.8%</span>
          </div>
        </div>
      </div>

      {/* 2. Active Certification Progress Card (Mockup 8 style) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-3xs text-[#0058be] font-bold uppercase block tracking-widest">Active Bootcamp Certification</span>
            <h3 className="text-base font-bold text-slate-900">AWS Certified Solutions Architect</h3>
            <p className="text-xs text-slate-500 font-medium">Associate (C02) • Target: Week 12</p>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
            <Award size={20} className="stroke-[1.5]" />
          </div>
        </div>

        {/* Custom state-guided progress bars triggers! */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-semibold">Course Completion progress</span>
            <span className="text-slate-950 font-bold">{awsProgress}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-blue-600 transition-all duration-500"
              style={{ width: `${awsProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Action button: Clicking increase your metrics! */}
        <div className="flex gap-2.5 pt-1.5 justify-end">
          <button 
            type="button"
            onClick={() => setAwsProgress(Math.min(awsProgress + 4, 100))}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition duration-150"
          >
            Study Next Lesson (Resume)
          </button>
        </div>
      </div>

      {/* 3. Skill Tracker list */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Active Learning Pathways</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <GraduationCap size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-800 block">TypeScript Design Patterns</span>
                <span className="text-[10px] text-slate-400 font-light block">Not Started • Priority High</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setActiveCourseId('ts');
                alert("TypeScript Design Patterns pathway activated! Commencing first coding lab.");
              }}
              className="p-1 px-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
            >
              <span>Start</span>
              <BookOpenCheck size={12} className="text-indigo-600" />
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                <Zap size={18} />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-800 block">LeetCode Sprints</span>
                <span className="text-[10px] text-slate-400 font-light block">12 Day Streak • 14 Mediums solved</span>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-600 px-2 py-0.5 bg-amber-50 rounded">🔥 Active</span>
          </div>
        </div>
      </div>

      {/* Gap Analysis section */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Skill Gap Diagnostics</h3>
          <p className="text-2xs text-slate-400 mt-0.5">Based on 50 targeted remote frontend postings</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['GraphQL API specs', 'WCAG 2.1 Accessibility', 'Docker container isolation', 'System Testing (Jest/Playwright)'].map((gap) => (
            <button
              key={gap}
              onClick={() => setExpandedGap(expandedGap === gap ? null : gap)}
              className={`text-2xs font-bold px-3 py-1.5 rounded-full border transition-all ${
                expandedGap === gap 
                  ? 'bg-rose-50 text-rose-700 border-rose-200' 
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              ⚠ {gap}
            </button>
          ))}
        </div>

        {expandedGap && (
          <div className="p-3.5 bg-rose-50/35 border border-rose-100 rounded-xl text-xs text-slate-600 leading-relaxed font-light">
            <p className="font-bold text-rose-950 mb-0.5">Gap Mitigation Advice:</p>
            <p>Approximately 42% of targeted Senior opportunities require demonstrated competency in standard "{expandedGap}". Adding a corresponding micro-milestone to your dashboard goal will bolster matches success rate by up to 14%.</p>
          </div>
        )}
      </div>
    </div>
  );
}
