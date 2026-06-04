import React, { useState } from 'react';
import { Target, Calendar, ArrowLeft, MoreVertical, Plus, CheckCircle2, Circle, ChevronRight, Play, BookOpen, AlertCircle, RefreshCw, Briefcase, GraduationCap, DollarSign, Heart, Activity, HeartHandshake, Users } from 'lucide-react';
import { Goal, Milestone } from '../types';

interface GoalsTabProps {
  goalsList: Goal[];
  onAddGoal: (goal: Goal) => void;
  onUpdateGoalProgress: (goalId: string, milestoneId: string, completed: boolean) => void;
  isAddingGoal: boolean;
  setIsAddingGoal: (val: boolean) => void;
}

export default function GoalsTab({
  goalsList,
  onAddGoal,
  onUpdateGoalProgress,
  isAddingGoal,
  setIsAddingGoal,
}: GoalsTabProps) {
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>('frontend-job');
  
  // Create Goal state variables
  const [objective, setObjective] = useState('');
  const [targetDate, setTargetDate] = useState('6 Months');
  const [priority, setPriority] = useState<'Low' | 'Med' | 'High'>('Med');
  const [pillar, setPillar] = useState<'Career' | 'Learning' | 'Finance' | 'Health' | 'Business' | 'Relationships'>('Career');
  
  // AI evaluation states
  const [aiLoading, setAiLoading] = useState(false);
  const [evaluated, setEvaluated] = useState(false);
  const [difficulty, setDifficulty] = useState<'Low' | 'Moderate' | 'High'>('Moderate');
  const [successChance, setSuccessChance] = useState(78);
  const [recTimeline, setRecTimeline] = useState('6 Months');
  const [aiInsight, setAiInsight] = useState('Click "Get AI Analysis" to evaluate success metrics under current operational database states.');

  const selectedGoal = goalsList.find(g => g.id === selectedGoalId) || goalsList[0];

  const handleGetAIAnalysis = async () => {
    if (!objective.trim()) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/coach/analyze-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ objective, timeline: targetDate, priority, pillar })
      });
      const data = await res.json();
      setDifficulty(data.difficulty);
      setSuccessChance(data.successChance);
      setRecTimeline(data.recTimeline);
      setAiInsight(data.insight);
      setEvaluated(true);
    } catch (err) {
      setAiInsight("[Fallback] Break this path into weekly sprints of 2 micro-milestones to counter current study saturation risks.");
      setEvaluated(true);
    } finally {
      setAiLoading(false);
    }
  };

  const handleInitializeGoal = () => {
    if (!objective.trim()) return;
    
    const newGoal: Goal = {
      id: `goal-${Date.now()}`,
      objective,
      targetDate: recTimeline,
      priority,
      pillar,
      difficulty,
      successChance,
      timelineMonths: parseInt(recTimeline) || 6,
      aiInsight,
      milestones: [
        {
          id: `m-seq-1`,
          number: '01',
          title: `Initialize ${objective}`,
          description: `Kickstart resources blueprint planning and set operational priorities.`,
          successImpact: 15,
          status: 'In Progress',
        },
        {
          id: `m-seq-2`,
          number: '02',
          title: `Execution Stage`,
          description: `Deliver optimal core integrations and validate skills variables.`,
          successImpact: 35,
          status: 'Upcoming',
        }
      ],
      completedMilestonesCount: 0,
      totalMilestonesCount: 2
    };

    onAddGoal(newGoal);
    setSelectedGoalId(newGoal.id);
    setIsAddingGoal(false);
    // Reset Form
    setObjective('');
    setEvaluated(false);
  };

  const pillarButtons = [
    { label: 'Career', icon: Briefcase, color: 'text-blue-600 border-blue-200 bg-blue-50/50' },
    { label: 'Learning', icon: GraduationCap, color: 'text-teal-600 border-teal-200 bg-teal-50/50' },
    { label: 'Finance', icon: DollarSign, color: 'text-sky-600 border-sky-200 bg-sky-50/50' },
    { label: 'Health', icon: Heart, color: 'text-emerald-600 border-emerald-200 bg-emerald-50/50' },
    { label: 'Business', icon: Activity, color: 'text-rose-600 border-rose-200 bg-rose-50/50' },
    { label: 'Relationships', icon: Users, color: 'text-purple-600 border-purple-200 bg-purple-50/50' },
  ];

  return (
    <div className="space-y-6 pb-24">
      
      {/* 1. Add Goal State Form (Mockup 4 style) */}
      {isAddingGoal ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setIsAddingGoal(false)}
              className="p-2 border border-slate-100 rounded-xl bg-white text-slate-700 shadow-sm hover:bg-slate-50 flex items-center gap-1 text-xs"
            >
              <ArrowLeft size={16} />
              <span>Back to active</span>
            </button>
            <h2 className="text-sm font-bold text-slate-800">Create New Goal</h2>
            <button className="p-2 text-slate-400"><MoreVertical size={18} /></button>
          </div>

          {/* Goal Header Central Pillar Graphic Preview */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mb-1">
              <Target size={20} />
            </div>
            <span className="text-2xs uppercase font-extrabold tracking-wider text-slate-400">System Blueprint Pillar Mapping</span>
          </div>

          {/* Goal Input form */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Goal Objective</label>
              <input 
                type="text" 
                placeholder="e.g. Get Software Engineer Job"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3.5 text-sm bg-white text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Target Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 text-slate-400 w-4.5 h-4.5" />
                <input 
                  type="text" 
                  placeholder="Select Deadline (e.g. 6 Months)"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm bg-white text-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Priority Level Segmented Control */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Priority Level</label>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl">
                {(['Low', 'Med', 'High'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setPriority(lvl)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all ${priority === lvl ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Life Pillar Chip Grid */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Life Pillar</label>
              <div className="grid grid-cols-2 gap-2">
                {pillarButtons.map((pill) => {
                  const Icon = pill.icon;
                  const active = pillar === pill.label;
                  return (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={() => setPillar(pill.label as any)}
                      className={`flex items-center gap-2 p-2.5 border text-xs font-semibold rounded-xl transition-all ${
                        active 
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm' 
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon size={14} className={active ? 'text-white' : 'text-slate-500'} />
                      <span>{pill.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Get AI analysis Button */}
            <button
              onClick={handleGetAIAnalysis}
              disabled={!objective.trim() || aiLoading}
              className="w-full bg-[#eceef0] hover:bg-slate-200 text-slate-800 font-semibold py-3 px-4 rounded-xl text-xs transition duration-250 flex items-center justify-center gap-2 border border-slate-200"
            >
              {aiLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                  <span>Computing LifeOS prediction matrices...</span>
                </>
              ) : (
                <>
                  <span>Evaluate with LifeOS AI Analysis</span>
                </>
              )}
            </button>
          </div>

          {/* AI Analysis Prediction Box (gorgeously matches Mockup 4) */}
          <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 border border-indigo-100 rounded-3xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-1">
              <span>✦</span> LifeOS AI Analysis
            </h3>

            <div className="space-y-3">
              {/* Difficulty slider indicator */}
              <div>
                <span className="text-2xs text-slate-400 font-bold uppercase block">Difficulty</span>
                <span className="text-sm font-bold text-slate-800 capitalize">{difficulty}</span>
                <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full bg-indigo-600`}
                    style={{ width: difficulty === 'Low' ? '30%' : difficulty === 'Moderate' ? '65%' : '95%' }}
                  ></div>
                </div>
              </div>

              {/* Success Chance bars */}
              <div>
                <span className="text-2xs text-slate-400 font-bold uppercase block">Success Chance</span>
                <span className="text-sm font-black text-slate-800">{successChance}%</span>
                <div className="flex gap-1.5 mt-1">
                  <div className={`h-1 flex-1 rounded-sm ${successChance >= 30 ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1 flex-1 rounded-sm ${successChance >= 60 ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1 flex-1 rounded-sm ${successChance >= 75 ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                  <div className={`h-1 flex-1 rounded-sm ${successChance >= 90 ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                </div>
              </div>

              {/* Recommended timeline */}
              <div>
                <span className="text-2xs text-slate-400 font-bold uppercase block">Rec. Timeline</span>
                <span className="text-sm font-bold text-slate-800">{recTimeline}</span>
                <p className="text-[10px] text-slate-500 mt-0.5">Based on current structural life metrics</p>
              </div>

              {/* AI Insight banner */}
              <div className="bg-white p-3.5 rounded-xl border border-indigo-100/60 text-xs text-indigo-950 font-light flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                <p>{aiInsight}</p>
              </div>
            </div>
          </div>

          {/* Core action button: Initialize Goal */}
          <button 
            type="button"
            onClick={handleInitializeGoal}
            disabled={!evaluated}
            className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 rounded-2xl text-white font-bold transition shadow-lg text-center"
          >
            Initialize Goal
          </button>
          <p className="text-center text-[10px] text-slate-500">
            Clicking initialize will sync this goal across all life modules and launch milestones tracking.
          </p>
        </div>
      ) : (

        // 2. Goal Detail View / Milestones board (Mockup 2 style)
        <div className="space-y-6">
          {/* Active Goals list selector */}
          <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Active Blueprints ({goalsList.length})</span>
              <button 
                onClick={() => setIsAddingGoal(true)}
                className="text-xs text-blue-600 font-bold flex items-center gap-1 hover:underline"
              >
                <Plus size={14} /> Add new
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto scrollbar-none py-1">
              {goalsList.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGoalId(g.id)}
                  className={`px-3 py-2 text-xs font-bold rounded-xl border shrink-0 transition-all ${
                    selectedGoalId === g.id 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  🎯 {g.objective}
                </button>
              ))}
            </div>
          </div>

          {/* Overall Completion Circular Progress bar (Mockup 2 header) */}
          <div className="text-center flex flex-col items-center py-4 relative">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="72" cy="72" r="58" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="72" 
                  cy="72" 
                  r="58" 
                  stroke="#0058be" 
                  strokeWidth="8" 
                  fill="transparent" 
                  strokeDasharray={2 * Math.PI * 58}
                  strokeDashoffset={2 * Math.PI * 58 * (1 - (selectedGoal.successChance / 100))}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-extrabold text-[#0058be]">{selectedGoal.successChance}%</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Complete</span>
              </div>
            </div>

            <div className="mt-4 space-y-1">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{selectedGoal.objective}</h2>
              <p className="text-slate-500 text-xs font-bold flex items-center justify-center gap-1">
                <span>⚐ Target: {selectedGoal.targetDate}</span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-500 uppercase text-3xs font-black bg-slate-100 px-1.5 py-0.5 rounded">Priority {selectedGoal.priority}</span>
              </p>
            </div>
          </div>

          {/* Milestones timeline list */}
          <div className="space-y-4">
            {selectedGoal.milestones.map((milestone) => {
              const completed = milestone.status === 'Completed';
              const progress = milestone.progress;
              const isUpcoming = milestone.status === 'Upcoming';

              return (
                <div 
                  key={milestone.id}
                  className={`border rounded-2xl p-4.5 shadow-sm transition-all relative overflow-hidden ${
                    isUpcoming 
                      ? 'bg-slate-50/50 border-slate-100 text-slate-500' 
                      : completed 
                        ? 'bg-white border-blue-200' 
                        : 'bg-white border-slate-200 ring-2 ring-purple-100'
                  }`}
                >
                  {/* Status Indicator chips */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-3xs font-black tracking-widest text-[#0058be] uppercase">
                        📓 Milestone {milestone.number}
                      </span>
                      <h3 className={`text-base font-bold text-slate-900 ${completed ? 'line-through text-slate-400' : ''}`}>
                        {milestone.title}
                      </h3>
                    </div>
                    {/* Impact Success badge */}
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-2xs font-extrabold rounded-full shrink-0">
                      +{milestone.successImpact}% Success
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-light mt-2 leading-relaxed">
                    {milestone.description}
                  </p>

                  {/* Progress section if present */}
                  {progress !== undefined && (
                    <div className="mt-4.5 space-y-1.5">
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-purple-600"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                        <span>Overall Stage Track</span>
                        <span>{progress}%</span>
                      </div>
                    </div>
                  )}

                  {/* Upcoming indicators */}
                  {milestone.upcomingTimeline && (
                    <div className="mt-3 text-xs font-semibold text-slate-400">
                      ⚐ Upcoming: {milestone.upcomingTimeline}
                    </div>
                  )}

                  {/* Action completion button */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => onUpdateGoalProgress(selectedGoal.id, milestone.id, !completed)}
                      className={`text-xs py-2 px-3.5 rounded-xl font-bold transition-all shadow-sm ${
                        completed 
                          ? 'bg-slate-100 text-slate-500 hover:bg-slate-200' 
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {completed ? 'Completed ✓' : 'Mark Completed'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Destination & Action overview stats */}
          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="bg-white border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Time Remaining</span>
              <span className="text-2xl font-black text-slate-800 block mt-1">64 Days</span>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Project Ready</span>
              <span className="text-2xl font-black text-slate-800 block mt-1">2 / 3 Modules</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
