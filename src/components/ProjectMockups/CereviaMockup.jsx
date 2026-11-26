import React, { useState, useEffect } from 'react';
import { 
  Heart, Sparkles, Wind, MessageSquare, Send, 
  Smile, Meh, Frown, Compass, CheckCircle2, Bot 
} from 'lucide-react';

export default function CereviaMockup({ interactive = true }) {
  const [activeMood, setActiveMood] = useState('Calm');
  const [breathingPhase, setBreathingPhase] = useState('Inhale');
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm your CEREVIA wellness assistant powered by Google Gemini. How are you feeling in this moment?",
      time: "10:14 AM"
    },
    {
      sender: 'user',
      text: "I finished my system architecture exam today. Feeling a mix of relief and fatigue.",
      time: "10:15 AM"
    },
    {
      sender: 'bot',
      text: "Reaching the end of a big exam is a significant milestone! It's completely natural to feel drained after sustained focus. Would you like a 2-minute box breathing session or a brief reflection prompt?",
      time: "10:15 AM",
      sentiment: "VADER Polarity: +0.68 (Relief & Accomplishment)"
    }
  ]);
  const [userInput, setUserInput] = useState('');

  // Breathing cycle simulation
  useEffect(() => {
    if (!isBreathingActive) return;
    const interval = setInterval(() => {
      setBreathingPhase(prev => {
        if (prev === 'Inhale') return 'Hold';
        if (prev === 'Hold') return 'Exhale';
        return 'Inhale';
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isBreathingActive]);

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!userInput.trim()) return;

    const newMsg = {
      sender: 'user',
      text: userInput,
      time: "Just now"
    };
    
    setChatMessages(prev => [...prev, newMsg]);
    setUserInput('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: "I hear you. Taking conscious steps to observe your state is the first step toward balance. CEREVIA's Flask service processed your sentiment and adjusted your daily recommendations.",
          time: "Just now",
          sentiment: "VADER Polarity: +0.54 (Reflective)"
        }
      ]);
    }, 800);
  };

  const moods = [
    { label: "Energetic", emoji: "⚡", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
    { label: "Calm", emoji: "🌿", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
    { label: "Neutral", emoji: "☁️", color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
    { label: "Anxious", emoji: "🌊", color: "text-purple-400 bg-purple-400/10 border-purple-400/20" },
    { label: "Exhausted", emoji: "🌙", color: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20" },
  ];

  return (
    <div className="w-full bg-[#0F1021] rounded-xl border border-purple-500/20 overflow-hidden shadow-2xl text-xs md:text-sm font-sans select-none">
      {/* Top Banner Notice */}
      <div className="bg-purple-950/60 border-b border-purple-500/20 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-purple-300 text-[11px] font-medium">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
          <span>VISUAL CONCEPT &bull; CEREVIA 2.0 Wellness Interface</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-purple-300/80 font-mono">
          <span>Python Flask &bull; Gemini API &bull; C++ Core &bull; Spring Analytics</span>
        </div>
      </div>

      <div className="p-4 md:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Mood Tracker & Breathing Guided Orb */}
        <div className="lg:col-span-5 space-y-4">
          {/* Mood Check-In Widget */}
          <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/15">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-pink-400" /> Daily Mood Check-In
              </span>
              <span className="text-[10px] text-purple-300 font-mono">Logged: Today</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">Select your current emotional state:</p>
            <div className="grid grid-cols-5 gap-1.5">
              {moods.map((m) => (
                <button
                  key={m.label}
                  onClick={() => interactive && setActiveMood(m.label)}
                  className={`p-2 rounded-lg flex flex-col items-center justify-center gap-1 border transition-all ${
                    activeMood === m.label
                      ? `${m.color} ring-1 ring-purple-400 shadow-md`
                      : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="text-base">{m.emoji}</span>
                  <span className="text-[9px] font-medium truncate w-full text-center">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Guided Breathing Exercise Visualizer */}
          <div className="p-4 rounded-xl bg-gradient-to-b from-indigo-950/40 to-purple-950/20 border border-indigo-500/15 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="flex items-center justify-between w-full mb-2">
              <span className="text-white font-semibold flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-cyan-400" /> Box Breathing Pacer
              </span>
              <button
                onClick={() => interactive && setIsBreathingActive(!isBreathingActive)}
                className="text-[10px] px-2 py-0.5 rounded bg-purple-600/30 text-purple-300 border border-purple-500/30 hover:bg-purple-600/50"
              >
                {isBreathingActive ? 'Pause' : 'Start Pacing'}
              </button>
            </div>

            {/* Pulsing Breathing Orb */}
            <div className="my-3 relative flex items-center justify-center">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-tr from-purple-600/30 to-cyan-500/30 border border-purple-400/40 flex items-center justify-center transition-all duration-1000 ${
                isBreathingActive && breathingPhase === 'Inhale' 
                  ? 'scale-125 shadow-lg shadow-purple-500/30' 
                  : isBreathingActive && breathingPhase === 'Hold'
                  ? 'scale-110 shadow-md shadow-cyan-500/20'
                  : 'scale-90 opacity-80'
              }`}>
                <span className="text-xs font-bold text-white tracking-wide">
                  {isBreathingActive ? breathingPhase : '4-4-4'}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              {isBreathingActive 
                ? `${breathingPhase} gently for 4 seconds...` 
                : "Interactive soothing guide built to regulate heart-rate variability."}
            </p>
          </div>

          {/* Multi-service Status Pipeline */}
          <div className="p-3 rounded-lg bg-slate-950/60 border border-white/5 space-y-1.5 text-[10px] font-mono">
            <div className="text-slate-400 flex justify-between">
              <span>C++ Core Engine</span>
              <span className="text-emerald-400">Online &bull; 2ms</span>
            </div>
            <div className="text-slate-400 flex justify-between">
              <span>Python Flask (VADER + Gemini)</span>
              <span className="text-emerald-400">Connected &bull; Ready</span>
            </div>
            <div className="text-slate-400 flex justify-between">
              <span>Java Spring Boot Analytics</span>
              <span className="text-emerald-400">Synced &bull; Aggregating</span>
            </div>
          </div>
        </div>

        {/* Right Column: AI Wellness Chat & Sentiment Logs */}
        <div className="lg:col-span-7 flex flex-col h-full bg-slate-950/60 rounded-xl border border-purple-500/15 overflow-hidden">
          <div className="p-3 border-b border-white/5 flex items-center justify-between bg-purple-950/20">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-semibold text-white">Gemini Wellness Assistant</span>
                <span className="text-[10px] text-purple-300 block">Sentiment-aware empathic listener</span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Active Session
            </span>
          </div>

          {/* Chat Messages */}
          <div className="p-3 space-y-3 flex-1 max-h-[220px] overflow-y-auto">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[88%] p-2.5 rounded-lg text-xs ${
                  msg.sender === 'user'
                    ? 'bg-purple-600 text-white rounded-br-none shadow-sm'
                    : 'bg-slate-900 border border-purple-500/20 text-slate-200 rounded-bl-none'
                }`}>
                  <p>{msg.text}</p>
                  {msg.sentiment && (
                    <div className="mt-1.5 pt-1.5 border-t border-purple-500/20 text-[9px] font-mono text-purple-300 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-purple-400" />
                      {msg.sentiment}
                    </div>
                  )}
                </div>
                <span className="text-[9px] text-slate-500 mt-0.5">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Interactive Chat Input */}
          <form onSubmit={handleSendMessage} className="p-2 border-t border-white/5 bg-slate-900/40 flex items-center gap-2">
            <input
              type="text"
              placeholder="Share how you're feeling..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 bg-slate-950/80 border border-purple-500/20 rounded-md px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
            />
            <button
              type="submit"
              className="p-1.5 rounded-md bg-purple-600 text-white hover:bg-purple-500 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
