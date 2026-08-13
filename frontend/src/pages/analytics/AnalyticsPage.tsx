import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  BarChart3, Flame, Clock, Award, Sparkles, TrendingUp, 
  Target, CheckCircle2, AlertTriangle 
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, 
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const { user } = useAuth();

  const studyVelocityData = [
    { day: 'Mon', hours: 4.2, quizScore: 82 },
    { day: 'Tue', hours: 5.5, quizScore: 88 },
    { day: 'Wed', hours: 3.8, quizScore: 75 },
    { day: 'Thu', hours: 6.0, quizScore: 92 },
    { day: 'Fri', hours: 7.2, quizScore: 90 },
    { day: 'Sat', hours: 8.5, quizScore: 95 },
    { day: 'Sun', hours: 7.3, quizScore: 88 },
  ];

  const subjectRadarData = [
    { subject: 'SQL & Queries', A: 95 },
    { subject: 'ACID Transactions', A: 72 },
    { subject: '2PL Locking', A: 80 },
    { subject: 'WAL Logging', A: 68 },
    { subject: 'RAG Math', A: 90 },
    { subject: 'Transformers', A: 85 },
  ];

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <BarChart3 className="w-6 h-6 text-brand-400" /> Study Analytics & Mastery
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Detailed metrics on study velocity, subject proficiency, flashcard accuracy, and AI insights.
        </p>
      </div>

      {/* AI Performance Insight Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-950/80 via-slate-900 to-indigo-950 border border-brand-500/30 shadow-glow-brand flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand-600/30 text-brand-300 border border-brand-500/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-brand-300 uppercase tracking-widest">AI Weekly Insight</div>
            <div className="text-sm font-bold text-white mt-0.5">
              "Your overall quiz performance improved by 14% this week! Flashcard recall accuracy reached 94%."
            </div>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800/50 whitespace-nowrap">
          +14% Mastery Gain
        </span>
      </div>

      {/* Stats Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Study Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-2">{user?.streak || 12} Days</div>
          <div className="text-[10px] text-slate-500 mt-1">Consistent daily review</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Total Hours</span>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-2">{user?.totalHours || 42.5} hrs</div>
          <div className="text-[10px] text-slate-500 mt-1">Across all subjects</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Avg Quiz Score</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-2">{user?.avgQuizScore || 88}%</div>
          <div className="text-[10px] text-slate-500 mt-1">14 Quizzes completed</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Flashcard Accuracy</span>
            <Target className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-white mt-2">94%</div>
          <div className="text-[10px] text-slate-500 mt-1">Known cards ratio</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Study Hours & Quiz Score Bar Chart */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-400" /> Daily Study Hours Velocity
            </h3>
            <span className="text-xs text-slate-400 font-mono">This Week</span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyVelocityData}>
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#090D16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#F8FAFC' }} />
                <Bar dataKey="hours" fill="#6366F1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject Proficiency Radar Chart */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-accent-purple" /> Subject Proficiency Matrix
            </h3>
            <span className="text-xs text-slate-400 font-mono">Topic %</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart outerRadius={90} data={subjectRadarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748B" fontSize={10} />
                <Radar name="Proficiency" dataKey="A" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Strong vs Weak Topics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Strong Topics (High Mastery)
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <span className="font-semibold text-slate-200">SQL Queries & Join Syntax</span>
              <span className="font-mono font-bold text-emerald-400">95% Accuracy</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <span className="font-semibold text-slate-200">RAG Vector Math & Cosine Similarity</span>
              <span className="font-mono font-bold text-emerald-400">90% Accuracy</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Weak Topics (Needs Revision)
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <span className="font-semibold text-slate-200">Write-Ahead Logging (WAL Rule 1)</span>
              <span className="font-mono font-bold text-amber-400">68% Accuracy</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
              <span className="font-semibold text-slate-200">Strict 2PL vs 2PL Lock Rules</span>
              <span className="font-mono font-bold text-amber-400">72% Accuracy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
