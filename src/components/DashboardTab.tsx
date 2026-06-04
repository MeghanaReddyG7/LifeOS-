import React from 'react';
import { Sparkles, Bot, Target, HelpCircle, FileText, AlertTriangle, CheckSquare, Square, Heart, Moon, Plus, Bell, ChevronRight } from 'lucide-react';
import { Task, PillarMetric } from '../types';

interface DashboardTabProps {
  userName: string;
  tasks: Task[];
  onToggleTask: (id: string) => void;
  pillars: PillarMetric[];
  onNavigateTab: (tabIndex: number) => void;
  onOpenCoach: (action: 'briefing' | 'trajectory' | null) => void;
  onOpenAddGoal: () => void;
  onOpenEmergency: () => void;
}

export default function DashboardTab({
  userName,
  tasks,
  onToggleTask,
  pillars,
  onNavigateTab,
  onOpenCoach,
  onOpenAddGoal,
  onOpenEmergency,
}: DashboardTabProps) {
  return (
    <div className="space-y-6 pb-24">
      {/* Header Profile Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" 
              alt="Alex Avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 font-sans">LifeOS</h2>
            <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">Operational Core</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white hover:bg-slate-50 text-slate-600 rounded-xl border border-slate-100 shadow-sm relative">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* AI Life Coach Card */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 rounded-2xl p-5 relative overflow-hidden shadow-sm">
        <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-28 h-28 bg-blue-100/40 rounded-full blur-xl"></div>
        <div className="flex items-start gap-4">
          <div className="p-2.5 bg-blue-600 text-white rounded-xl shadow-md shrink-0">
            <Bot size={22} className="stroke-[1.5]" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-wider text-blue-700 uppercase">AI Life Coach</span>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Good morning, {userName}.</h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Your Job Readiness increased from <span className="font-bold text-blue-700">62%</span> to <span className="font-bold text-indigo-700">68%</span> this week. You're making significant strides in professional development.
            </p>
          </div>
        </div>
        
        {/* Actions inside coach */}
        <div className="flex gap-2.5 pt-4">
          <button 
            onClick={() => onOpenCoach('trajectory')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2.5 px-3 rounded-xl shadow transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span>Analyze Trajectory</span>
          </button>
          <button 
            onClick={() => onOpenCoach('briefing')}
            className="flex-1 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-200 transition-colors shadow-sm text-center"
          >
            Daily Briefing
          </button>
        </div>
      </div>

      {/* Overall Life Score Gauge */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Overall Life Score</h3>
        <div className="flex items-center justify-between gap-6">
          
          {/* SVG Circular Dial */}
          <div className="relative flex items-center justify-center shrink-0">
            <svg className="w-28 h-28 transform -rotate-90">
              {/* Outer track */}
              <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
              {/* Dynamic bar */}
              <circle 
                cx="56" 
                cy="56" 
                r="48" 
                stroke="#0284c7" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray={2 * Math.PI * 48}
                strokeDashoffset={2 * Math.PI * 48 * (1 - 0.78)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900">78</span>
              <span className="text-[10px] text-slate-400 font-medium">/ 100</span>
            </div>
          </div>

          <div className="flex-1 space-y-3.5">
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Weekly Change</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-emerald-600 text-lg font-bold">↗ +3.4%</span>
                <span className="text-[11px] text-slate-400 font-light">optimizations</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Peer Rank</p>
              <p className="text-base font-bold text-slate-800 mt-0.5">Top 12% global</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pillar Performance */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Pillar Performance</h3>
          <button 
            onClick={() => onNavigateTab(5)} // Direct link to insights/Risks
            className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline"
          >
            <span>Detailed Insights</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {pillars.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">{item.name}</span>
                <span className="font-bold text-slate-900">{item.score}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Command Center Bento Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">Quick Command Center</h3>
        <div className="grid grid-cols-2 gap-3">
          {/* Target: Goals */}
          <button 
            onClick={() => onNavigateTab(1)}
            className="bg-white border border-slate-100 hover:border-blue-100 p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center gap-2 group transition-all"
          >
            <div className="p-3 bg-blue-50 group-hover:bg-blue-100 text-blue-600 rounded-xl transition-colors">
              <Target size={20} className="stroke-[1.5]" />
            </div>
            <span className="text-xs font-bold text-slate-800">Goals</span>
          </button>

          {/* Sparkles: Future Simulator */}
          <button 
            onClick={() => onNavigateTab(2)}
            className="bg-white border border-slate-100 hover:border-indigo-100 p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center gap-2 group transition-all"
          >
            <div className="p-3 bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 rounded-xl transition-colors">
              <Sparkles size={20} className="stroke-[1.5]" />
            </div>
            <span className="text-xs font-bold text-slate-800">Future Simulator</span>
          </button>

          {/* Doc: Tasks */}
          <button 
            onClick={() => {
              const element = document.getElementById('priority-focus-header');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white border border-slate-100 hover:border-slate-300 p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center gap-2 group transition-all"
          >
            <div className="p-3 bg-slate-50 group-hover:bg-slate-200 text-slate-600 rounded-xl transition-colors">
              <FileText size={20} className="stroke-[1.5]" />
            </div>
            <span className="text-xs font-bold text-slate-800">Tasks</span>
          </button>

          {/* Cross: Emergency alert mitigator */}
          <button 
            onClick={onOpenEmergency}
            className="bg-rose-50 border border-rose-100 hover:border-rose-200 p-4 rounded-2xl shadow-sm text-center flex flex-col items-center justify-center gap-2 group transition-all"
          >
            <div className="p-3 bg-rose-100 text-rose-600 rounded-xl">
              <AlertTriangle size={20} className="stroke-[1.5]" />
            </div>
            <span className="text-xs font-bold text-rose-800">Emergency</span>
          </button>
        </div>
      </div>

      {/* Priority Focus */}
      <div id="priority-focus-header" className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Priority Focus</h3>
          <span className="px-2.5 py-0.5 bg-purple-100 text-purple-700 text-2xs font-bold rounded-full">
            {tasks.filter(t => !t.completed).length} Remaining
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => onToggleTask(task.id)}
              className="py-3 flex items-start gap-3 cursor-pointer group select-none"
            >
              <div className="mt-0.5 text-slate-400 group-hover:text-blue-500 transition-colors shrink-0">
                {task.completed ? (
                  <CheckSquare size={18} className="text-blue-600 fill-blue-50" />
                ) : (
                  <Square size={18} />
                )}
              </div>
              <div className="flex-1 space-y-0.5">
                <p className={`text-xs font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  {task.title}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400 font-medium uppercase">{task.pillar}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span className="text-[10px] text-rose-500 font-medium">{task.dueText}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Sync (Blue visual card) */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart size={18} className="text-blue-200 fill-blue-200" />
            <h3 className="text-sm font-bold tracking-tight">Health Sync</h3>
          </div>
          <span className="text-[10px] text-blue-200 uppercase font-light">Resting heart rate</span>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <span className="text-11px text-blue-200 block uppercase">Resting HR</span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-3xl font-extrabold tracking-tight">62</span>
              <span className="text-xs text-blue-200 font-light">BPM</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-2xs text-blue-200 block uppercase"><Moon size={12} className="inline mr-1" /> Sleep quality</span>
            <span className="text-sm font-bold block mt-0.5">7h 42m</span>
          </div>
        </div>

        {/* Dynamic visual graph bar chart */}
        <div className="grid grid-cols-5 items-end gap-2 h-14 pt-2">
          <div className="bg-white/20 h-[30%] rounded-md hover:bg-white/45 transition-all"></div>
          <div className="bg-white/20 h-[40%] rounded-md hover:bg-white/45 transition-all"></div>
          <div className="bg-white/20 h-[45%] rounded-md hover:bg-white/45 transition-all"></div>
          <div className="bg-white/80 h-[85%] rounded-md hover:bg-white/45 transition-all"></div>
          <div className="bg-white/40 h-[35%] rounded-md hover:bg-white/45 transition-all"></div>
        </div>
      </div>

      {/* FAB button floating */}
      <button 
        onClick={onOpenAddGoal}
        className="fixed bottom-20 right-6 z-40 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white p-4.5 rounded-full shadow-2xl transition-all border-none"
      >
        <Plus size={22} className="stroke-[2]" />
      </button>
    </div>
  );
}
