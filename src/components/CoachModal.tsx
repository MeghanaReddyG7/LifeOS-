import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Bot, AlertTriangle, RefreshCw, Smartphone } from 'lucide-react';

interface Message {
  sender: 'user' | 'coach';
  text: string;
}

interface CoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetAction?: 'briefing' | 'trajectory' | null;
  overallScore?: number;
}

export default function CoachModal({ isOpen, onClose, presetAction, overallScore = 78 }: CoachModalProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (presetAction === 'briefing') {
        fetchDailyBriefing();
      } else if (presetAction === 'trajectory') {
        triggerTrajectoryAnalysis();
      } else if (messages.length === 0) {
        setMessages([
          { sender: 'coach', text: "Good morning, Alex. I am your LifeOS AI Coach. Your Job Readiness increased by 6% and overall resilience is looking solid. What aspect of your system would you like to optimize today?" }
        ]);
      }
    }
  }, [isOpen, presetAction]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const fetchDailyBriefing = async () => {
    setLoading(true);
    setMessages([{ sender: 'coach', text: "Formulating your daily briefing under current systemic load..." }]);
    try {
      const response = await fetch('/api/coach/briefing');
      const data = await response.json();
      setIsSimulated(data.isSimulated);
      setMessages([
        { sender: 'coach', text: data.briefing || "No new morning updates. All channels steady." }
      ]);
    } catch (err) {
      setMessages([
        { sender: 'coach', text: "Failed to connect to the intelligence layer. Here is a baseline briefing: Continue on your React roadmap - keep burnout risk under target by rest scheduling." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const triggerTrajectoryAnalysis = async () => {
    setLoading(true);
    setMessages([{ sender: 'coach', text: "Analyzing your career & wellness trajectory mapping..." }]);
    try {
      const response = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ sender: 'user', text: "Perform path trajectory analysis" }],
          currentScore: overallScore,
          focusArea: "Career Growth & Burnout Optimization"
        })
      });
      const data = await response.json();
      setIsSimulated(data.isSimulated);
      setMessages([
        { sender: 'coach', text: data.reply }
      ]);
    } catch (err) {
      setMessages([
        { sender: 'coach', text: "Trajectory analysis offline. Current path projections show high probability of Senior Role transition. Protect burnout metrics." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    const userMsg = inputValue;
    setInputValue('');
    const newMessages = [...messages, { sender: 'user' as const, text: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          currentScore: overallScore,
          focusArea: "General"
        })
      });
      const data = await response.json();
      setIsSimulated(data.isSimulated);
      setMessages(prev => [...prev, { sender: 'coach' as const, text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'coach' as const, text: "Error syncing with LifeOS agent. Recheck backend connections." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[85vh] border border-slate-100">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-lg flex items-center gap-2">
                LifeOS AI Coach <Sparkles className="w-4.5 h-4.5 text-amber-300 animate-pulse" />
              </h3>
              <p className="text-xs text-blue-100 font-light">System Intelligence v2.5</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info Notification Bar if Simulated */}
        {isSimulated && (
          <div className="bg-amber-50 text-amber-800 text-xs px-4 py-2 border-b border-amber-100 flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>Simulated mode active. Activate process.env.GEMINI_API_KEY for real AI connection.</span>
          </div>
        )}

        {/* Message Panel */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50 min-h-[300px]">
          {messages.map((m, idx) => (
            <div 
              key={idx}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl p-4 text-sm ${
                  m.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none shadow-md' 
                    : 'bg-white text-slate-800 rounded-bl-none border border-slate-100 shadow-sm leading-relaxed whitespace-pre-line'
                }`}
              >
                {m.sender === 'coach' && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
                    <Bot className="w-3 h-3" />
                    <span>Intelligence Analyst</span>
                  </div>
                )}
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-500 rounded-2xl rounded-bl-none p-4 text-sm border border-slate-100 flex items-center gap-2 shadow-sm">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                <span>LifeOS AI thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggest Actions */}
        <div className="p-3 border-t border-slate-100 flex gap-2 overflow-x-auto bg-white shrink-0 scrollbar-none">
          <button
            onClick={fetchDailyBriefing}
            className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-full text-xs font-medium transition-colors shrink-0"
          >
            ⚡ Daily Briefing
          </button>
          <button
            onClick={triggerTrajectoryAnalysis}
            className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-full text-xs font-medium transition-colors shrink-0"
          >
            📉 Analyze Trajectory
          </button>
          <button
            onClick={() => setMessages(prev => [...prev, { sender: 'coach', text: "💡 PRO-TIP: Keep your Weekly Sleep quality above 80% to lower daily cognitive friction by up to 12%." }])}
            className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-full text-xs font-medium transition-colors shrink-0"
          >
            💡 Sleep Pro-tip
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-100 bg-white flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder="Ask AI Coach..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all text-slate-800 bg-slate-50/50"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 text-white p-3 rounded-xl transition-all shadow"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
