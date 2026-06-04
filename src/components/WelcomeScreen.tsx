import React from 'react';
import { Target, TrendingUp, Zap, Sparkles, LogIn, ChevronRight, GraduationCap, Briefcase, Heart, Wallet, Users, MessageSquare } from 'lucide-react';

interface WelcomeScreenProps {
  onLogin: (name: string) => void;
}

export default function WelcomeScreen({ onLogin }: WelcomeScreenProps) {
  const pillars = [
    { name: 'Career', icon: Briefcase, color: '#2563eb', x: 250, y: 70, progress: 82 },
    { name: 'Learning', icon: GraduationCap, color: '#0d9488', x: 100, y: 150, progress: 68 },
    { name: 'Health', icon: Heart, color: '#10b981', x: 100, y: 290, progress: 91 },
    { name: 'Relationships', icon: Users, color: '#8b5cf6', x: 250, y: 370, progress: 59 },
    { name: 'Business', icon: MessageSquare, color: '#ec4899', x: 400, y: 290, progress: 45 },
    { name: 'Finance', icon: Wallet, color: '#0ea5e9', x: 400, y: 150, progress: 74 },
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] flex flex-col items-center justify-center py-10 px-4 select-none">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden p-6 space-y-8">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          {/* Logo segment */}
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg relative overflow-hidden">
              <div className="absolute inset-0.5 bg-white rounded-[10px] flex items-center justify-center">
                <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">L</span>
                </div>
              </div>
            </div>
            <span className="text-2xl font-black tracking-tight text-[#005ac2] font-sans">LIFEOS</span>
          </div>
          
          {/* Interactive Node Graph Illustration */}
          <div className="w-full relative bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden py-4 p-2 flex items-center justify-center">
            <svg viewBox="0 0 500 440" className="w-[280px] h-[240px]">
              <defs>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Glowing canvas */}
              <circle cx="250" cy="220" r="180" fill="url(#glow)" />

              {/* Branching paths with pulse animation */}
              {pillars.map((p, idx) => (
                <g key={idx}>
                  <line 
                    x1="250" 
                    y1="220" 
                    x2={p.x} 
                    y2={p.y} 
                    stroke="#cbd5e1" 
                    strokeWidth="1.5" 
                    strokeDasharray="4 4"
                  />
                  <line 
                    x1="250" 
                    y1="220" 
                    x2={p.x} 
                    y2={p.y} 
                    stroke={p.color} 
                    strokeWidth="2" 
                    strokeOpacity="0.5"
                    className="animate-pulse"
                  />
                </g>
              ))}

              {/* Central Human Node */}
              <g transform="translate(250, 220)">
                <circle r="32" fill="#3b82f6" fillOpacity="0.1" />
                <circle r="22" fill="url(#coreGradient)" className="stroke-[3] stroke-white shadow" />
                <image 
                  href="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
                  x="-16" 
                  y="-16" 
                  width="32" 
                  height="32"
                  className="rounded-full overflow-hidden"
                  style={{ clipPath: 'circle(50% at 50% 50%)' }}
                />
              </g>

              {/* Gradient definitions */}
              <linearGradient id="coreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>

              {/* Node points */}
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <g key={i} transform={`translate(${p.x}, ${p.y})`} className="cursor-pointer group">
                    <circle r="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" className="shadow-sm group-hover:shadow-md transition-shadow" />
                    <circle r="18" fill={p.color} fillOpacity="0.1" />
                    <g transform="translate(-10, -10)">
                      <Icon size={20} className="stroke-[1.75]" style={{ color: p.color }} />
                    </g>
                    {/* Tiny metric bar */}
                    <rect x="-15" y="24" width="30" height="4" rx="2" fill="#eff6ff" />
                    <rect x="-15" y="24" width={(30 * p.progress) / 100} height="4" rx="2" fill={p.color} />
                    {/* Small tag */}
                    <text x="0" y="42" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">{p.name}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#005ac2] font-sans mt-2">
            LifeOS
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">
            Your Personal Operating System for Life
          </p>
        </div>

        {/* Feature Cards List */}
        <div className="space-y-3.5">
          {/* Card 1: Track Goals */}
          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 hover:border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Target size={24} className="stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-slate-800">Track Goals</h4>
              <p className="text-xs text-slate-500 font-light mt-0.5">Visualize your life pillars.</p>
            </div>
          </div>

          {/* Card 2: Predict Outcomes */}
          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 hover:border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <TrendingUp size={24} className="stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-slate-800">Predict Outcomes</h4>
              <p className="text-xs text-slate-500 font-light mt-0.5">Systematic progress forecasting.</p>
            </div>
          </div>

          {/* Card 3: Improve Your Future */}
          <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 hover:border-blue-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Zap size={24} className="stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-[17px] font-bold text-slate-800">Improve Your Future</h4>
              <p className="text-xs text-slate-500 font-light mt-0.5">Optimized decision making.</p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="space-y-3 pt-2">
          {/* Sign Up */}
          <button 
            onClick={() => onLogin('Alex')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-4 rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
          >
            <span>Sign Up</span>
            <ChevronRight size={18} />
          </button>

          {/* OAuth Google with real logo look */}
          <button 
            onClick={() => onLogin('Alex')}
            className="w-full bg-white border border-slate-200 text-slate-700 font-medium py-3.5 px-4 rounded-2xl flex items-center justify-center gap-3 transition-colors hover:bg-slate-50"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#ea4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.66 1.48 14.98 1 12 1 7.35 1 3.4 3.65 1.5 7.5l3.8 2.94C6.2 7.54 8.85 5.04 12 5.04z" />
              <path fill="#4285f4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.44c-.28 1.47-1.11 2.71-2.36 3.55l3.66 2.84c2.14-1.97 3.39-4.87 3.39-8.49z" />
              <path fill="#fbbc05" d="M5.3 14.56c-.24-.72-.38-1.49-.38-2.28 0-.79.14-1.56.38-2.28L1.5 7.06C.54 8.94 0 11.08 0 13.33s.54 4.39 1.5 6.27l3.8-3.04z" />
              <path fill="#34a853" d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.66-2.84c-1.01.68-2.31 1.09-4.27 1.09-3.15 0-5.8-2.5-6.76-5.41l-3.8 2.94C3.4 20.35 7.35 23 12 23z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Already have an account link */}
          <div className="text-center pt-3">
            <span className="text-xs text-slate-500">Already have an account? </span>
            <button 
              onClick={() => onLogin('Alex')}
              className="text-xs text-blue-600 font-bold hover:underline"
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
