import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Flame, Clock, FileText, HelpCircle, Award, Sparkles, ArrowRight, 
  Calendar, Layers, CheckCircle2, TrendingUp, AlertTriangle, BookOpen 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { documents, quizzes, flashcardDecks, studySessions, setActiveDocument } = useWorkspace();
  const navigate = useNavigate();

  const userName = user?.name.split(' ')[0] || 'Alex';

  // Sample chart data for Weekly Study Progress
  const weeklyData = [
    { day: 'Mon', hours: 4.2, quizzes: 2 },
    { day: 'Tue', hours: 5.5, quizzes: 3 },
    { day: 'Wed', hours: 3.8, quizzes: 1 },
    { day: 'Thu', hours: 6.0, quizzes: 4 },
    { day: 'Fri', hours: 7.2, quizzes: 3 },
    { day: 'Sat', hours: 8.5, quizzes: 5 },
    { day: 'Sun', hours: 7.3, quizzes: 2 },
  ];

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Good afternoon, {userName} 👋
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Welcome to your intelligent workspace. Here is your study velocity overview.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/app/documents"
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-glow-brand transition-all"
          >
            <FileText className="w-4 h-4" /> Upload Material
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Study Streak', val: `${user?.streak || 12} Days`, sub: 'Active streak', icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
          { label: 'Hours Studied', val: `${user?.totalHours || 42.5} hrs`, sub: 'This week', icon: Clock, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
          { label: 'Documents', val: documents.length, sub: 'In library', icon: FileText, color: 'text-brand-400', bg: 'bg-brand-500/10 border-brand-500/20' },
          { label: 'Quizzes Done', val: user?.quizzesCompleted || 14, sub: 'Completed', icon: HelpCircle, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
          { label: 'Avg Quiz Score', val: `${user?.avgQuizScore || 88}%`, sub: 'Mastery rate', icon: Award, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className={`p-4 rounded-2xl border ${kpi.bg} flex flex-col justify-between`}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
              <div className="mt-3">
                <div className="text-xl font-extrabold text-white">{kpi.val}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{kpi.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols wide on Desktop) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Continue Studying */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand-400" /> Continue Studying
              </h3>
              <Link to="/app/documents" className="text-xs text-brand-400 hover:underline font-semibold">View All</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {documents.slice(0, 2).map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => {
                    setActiveDocument(doc);
                    navigate(`/app/documents/${doc.id}`);
                  }}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 hover:border-brand-500/50 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-bold text-brand-400 bg-brand-950 px-2 py-0.5 rounded border border-brand-800">
                      {doc.type} • {doc.numPages} Pages
                    </span>
                    <span className="text-[10px] text-slate-500">{doc.lastOpened}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-200 group-hover:text-brand-300 transition-colors line-clamp-1 mb-2">
                    {doc.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {doc.summaryShort}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Progress Chart */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Weekly Study Progress
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Study hours and quiz completion velocity over 7 days</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                +14% vs last week
              </span>
            </div>

            <div className="h-60 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#090D16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#F8FAFC' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* AI Study Insight & Recommendations */}
          <div className="bg-gradient-to-br from-brand-950/80 via-slate-900 to-indigo-950 border border-brand-500/30 rounded-2xl p-6 shadow-glow-brand">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400 animate-pulse" />
              <span className="text-xs font-bold text-brand-300 uppercase tracking-wider">AI Study Insight</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              "Your quiz performance is strongest in **SQL** (95% accuracy) but weaker in **Transaction Management** (Write-Ahead Logging protocols)."
            </p>

            <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-amber-300">Recommendation:</span> You haven't reviewed Database Transactions in 3 days.
                </div>
              </div>
              <Link
                to="/app/quizzes"
                className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-all shadow-sm"
              >
                Practice Weak Topics <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Upcoming Study Sessions */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-purple" /> Upcoming Study
              </h3>
              <Link to="/app/planner" className="text-xs text-brand-400 hover:underline font-semibold">Planner</Link>
            </div>

            <div className="space-y-3">
              {studySessions.map((ses) => (
                <div key={ses.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-200">{ses.title}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{ses.subject} • {ses.durationMinutes} mins</div>
                  </div>
                  <span className="text-[10px] font-medium text-brand-300 bg-brand-950 px-2 py-1 rounded border border-brand-800">
                    {ses.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400"><CheckCircle2 className="w-4 h-4" /></div>
                <div>Completed Transaction Quiz (80%)</div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-1.5 rounded-lg bg-brand-500/20 text-brand-400"><FileText className="w-4 h-4" /></div>
                <div>Uploaded "Concurrency Management.pdf"</div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400"><Layers className="w-4 h-4" /></div>
                <div>Reviewed 6 Database Flashcards</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
