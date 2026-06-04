import React, { useState, useEffect } from 'react';
import { Home, Target, Sparkles, Award, Wallet, Activity, Bot, ShieldAlert, X, ChevronRight, CornerDownRight, Check, AlertTriangle } from 'lucide-react';
import { Goal, Milestone, Task, PillarMetric } from './types';
import { INITIAL_GOAL, INITIAL_TASLS, PILLAR_METRICS } from './data';

// Component imports
import WelcomeScreen from './components/WelcomeScreen';
import DashboardTab from './components/DashboardTab';
import GoalsTab from './components/GoalsTab';
import SimulatorTab from './components/SimulatorTab';
import CareerTab from './components/CareerTab';
import HealthWealthTab from './components/HealthWealthTab';
import InsightsTab from './components/InsightsTab';
import CoachModal from './components/CoachModal';

export default function App() {
  // Session Access state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('Alex');

  // Unified global data state structure
  const [goalsList, setGoalsList] = useState<Goal[]>([INITIAL_GOAL]);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASLS);
  const [pillars, setPillars] = useState<PillarMetric[]>(PILLAR_METRICS);

  // Active Navigation tracking (0 = Home/Dashboard, 1 = Goals, 2 = Simulator, 3 = Career, 4 = Health/Wealth, 5 = Insights)
  const [activeTab, setActiveTab] = useState(0);

  // Coach modal trigger states
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [coachPresetAction, setCoachPresetAction] = useState<'briefing' | 'trajectory' | null>(null);

  // Add Goal Form toggles
  const [isAddingGoal, setIsAddingGoal] = useState(false);

  // Emergency Modal toggle
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  // Handle logging in Alex
  const handleLogin = (name: string) => {
    setUserName(name);
    setIsLoggedIn(true);
  };

  // Synchronized state handlers: Toggle Task Completion status
  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextState = !t.completed;
        // Dynamically adjust related pillar metrics as system reaction!
        adjustPillarOnAction(t.pillar, nextState ? 3 : -3);
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  // Adjust specific pillar metric scores dynamically
  const adjustPillarOnAction = (pillarName: string, amount: number) => {
    setPillars(prev => prev.map(p => {
      if (p.name === pillarName) {
        return { ...p, score: Math.min(Math.max(p.score + amount, 0), 100) };
      }
      return p;
    }));
  };

  // Add new parsed goal blueprint to global store
  const handleAddGoal = (newGoal: Goal) => {
    setGoalsList(prev => [...prev, newGoal]);
    // Synthesize associated task
    const generatedTask: Task = {
      id: `task-gen-${Date.now()}`,
      title: `Finalize requirements for: ${newGoal.objective}`,
      pillar: newGoal.pillar,
      dueText: '3 Days',
      completed: false,
    };
    setTasks(prev => [generatedTask, ...prev]);
    // Boost Productivity pillar score
    adjustPillarOnAction('Productivity', 5);
  };

  // Update specific Milestone progress
  const handleUpdateGoalProgress = (goalId: string, milestoneId: string, completed: boolean) => {
    setGoalsList(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(m => {
          if (m.id === milestoneId) {
            return { ...m, status: (completed ? 'Completed' : 'In Progress') as any };
          }
          return m;
        });

        // Recompute completed metrics
        const completedCount = updatedMilestones.filter(m => m.status === 'Completed').length;
        const totalCount = updatedMilestones.length;
        const baseSuccessChance = Math.round((completedCount / totalCount) * 100);

        // Adjust Career / Learning scores dynamically
        adjustPillarOnAction(goal.pillar, completed ? 6 : -6);

        return {
          ...goal,
          milestones: updatedMilestones,
          completedMilestonesCount: completedCount,
          successChance: baseSuccessChance
        };
      }
      return goal;
    }));
  };

  // Quick Open Coach modal preset utilities
  const handleTriggerCoach = (action: 'briefing' | 'trajectory' | null) => {
    setCoachPresetAction(action);
    setIsCoachOpen(true);
  };

  if (!isLoggedIn) {
    return <WelcomeScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-slate-850 flex flex-col items-center select-none antialiased">
      <div className="w-full max-w-md bg-white min-h-screen border-x border-slate-100 flex flex-col justify-between shadow-2xl relative">
        
        {/* Scrollable Layout Context */}
        <div className="flex-1 overflow-y-auto px-5 pt-4">
          
          {/* UTC Clock and active telemetry */}
          <div className="pb-3 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-rose-500/10 mb-4">
            <span className="flex items-center gap-1 text-blue-600">
               🟢 System Online
            </span>
            <span>2026-06-04 04:52 UTC</span>
          </div>

          {/* Dynamic routers tabs content rendering */}
          {activeTab === 0 && (
            <DashboardTab 
              userName={userName}
              tasks={tasks}
              onToggleTask={handleToggleTask}
              pillars={pillars}
              onNavigateTab={(idx) => setActiveTab(idx)}
              onOpenCoach={handleTriggerCoach}
              onOpenAddGoal={() => {
                setActiveTab(1);
                setIsAddingGoal(true);
              }}
              onOpenEmergency={() => setEmergencyOpen(true)}
            />
          )}

          {activeTab === 1 && (
            <GoalsTab 
              goalsList={goalsList}
              onAddGoal={handleAddGoal}
              onUpdateGoalProgress={handleUpdateGoalProgress}
              isAddingGoal={isAddingGoal}
              setIsAddingGoal={setIsAddingGoal}
            />
          )}

          {activeTab === 2 && (
            <SimulatorTab />
          )}

          {activeTab === 3 && (
            <CareerTab />
          )}

          {activeTab === 4 && (
            <HealthWealthTab />
          )}

          {activeTab === 5 && (
            <InsightsTab />
          )}

        </div>

        {/* Floating AI Coach Circle Indicator */}
        {!isAddingGoal && (
          <button
            onClick={() => handleTriggerCoach(null)}
            className="fixed bottom-24 right-5 z-40 bg-gradient-to-tr from-indigo-600 to-purple-600 text-white p-3.5 rounded-full shadow-lg border border-indigo-400 hover:scale-[1.03] transition-all cursor-pointer"
            id="floating-ai-coach-bubble"
          >
            <Bot size={22} className="stroke-[1.5]" />
          </button>
        )}

        {/* Global Floating Sticky Navigation Bar - Polished Desktop-First/Mobile UI */}
        <div className="sticky bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100/80 p-3 pb-4 grid grid-cols-6 gap-1 shrink-0 z-40 shadow-xl">
          
          {/* Tab 0: Home */}
          <button 
            onClick={() => { setActiveTab(0); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 0 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Home size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Home</span>
          </button>

          {/* Tab 1: Goals */}
          <button 
            onClick={() => { setActiveTab(1); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 1 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Target size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Goals</span>
          </button>

          {/* Tab 2: Simulate */}
          <button 
            onClick={() => { setActiveTab(2); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 2 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Sparkles size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Simulate</span>
          </button>

          {/* Tab 3: Career */}
          <button 
            onClick={() => { setActiveTab(3); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 3 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Award size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Career</span>
          </button>

          {/* Tab 4: Health */}
          <button 
            onClick={() => { setActiveTab(4); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 4 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Activity size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Health</span>
          </button>

          {/* Tab 5: Insights */}
          <button 
            onClick={() => { setActiveTab(5); setIsAddingGoal(false); }}
            className={`flex flex-col items-center justify-center gap-1.5 py-1 transition-all ${activeTab === 5 ? 'text-blue-600 scale-[1.02]' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <ShieldAlert size={19} className="stroke-[1.75]" />
            <span className="text-[10px] font-bold">Insights</span>
          </button>
        </div>

        {/* Global AI Coach Modal Integration */}
        <CoachModal 
          isOpen={isCoachOpen}
          onClose={() => {
            setIsCoachOpen(false);
            setCoachPresetAction(null);
          }}
          presetAction={coachPresetAction}
          overallScore={78}
        />

        {/* Emergency Action Mitigator Modal */}
        {emergencyOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm bg-white rounded-3xl border border-rose-100 shadow-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-600">
                  <AlertTriangle className="w-5.5 h-5.5" />
                  <h3 className="font-extrabold text-slate-900 tracking-tight text-lg">Emergency Mitigation</h3>
                </div>
                <button 
                  onClick={() => setEmergencyOpen(false)}
                  className="p-1 text-slate-400 hover:bg-slate-50 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3.5">
                <div className="bg-rose-50 text-rose-800 text-xs p-3 rounded-2xl leading-relaxed border border-rose-100/50">
                  <span className="font-extrabold block mb-0.5">⚠️ Burnout Alert High (82%)</span>
                  Cumulative attention and target schedules are saturating cognitive metrics. Execute the mandatory REST protocol immediately.
                </div>

                <div className="space-y-2 text-xs text-slate-700">
                  <p className="font-bold text-slate-900">LifeOS Mitigation Action Steps:</p>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
                    <p>Shut down screen targets for a minimum of 6 hours.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
                    <p>Consume 1L water target buffer to offset screen cortisol levels.</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-4 h-4 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
                    <p>Decline optional social meetings. Activate restorative sleep profiles.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  setEmergencyOpen(false);
                  adjustPillarOnAction('Health', 8);
                  alert("Emergency Rest protocol committed. Micro-buffers scheduled successfully. Health rating boosted!");
                }}
                className="w-full bg-rose-600 hover:bg-rose-700 font-bold text-white py-3 px-4 rounded-2xl shadow text-xs transition duration-150"
              >
                Execute Safe Rest Protocol (+8 Health)
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
