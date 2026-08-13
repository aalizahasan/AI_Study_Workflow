import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, FolderKanban, Bot, Sparkles, HelpCircle, 
  Layers, StickyNote, Calendar, BarChart3, Settings, Presentation,
  Flame, Menu, X, GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { documents, notes, quizzes, flashcardDecks } = useWorkspace();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
    { label: 'Document Library', path: '/app/documents', icon: FolderKanban, badge: documents.length },
    { label: 'AI Tutor', path: '/app/tutor', icon: Bot },
    { label: 'Summary Generator', path: '/app/summaries', icon: Sparkles },
    { label: 'Quizzes', path: '/app/quizzes', icon: HelpCircle, badge: quizzes.length },
    { label: 'Flashcards', path: '/app/flashcards', icon: Layers, badge: flashcardDecks.length },
    { label: 'AI Notes', path: '/app/notes', icon: StickyNote, badge: notes.length },
    { label: 'Study Planner', path: '/app/planner', icon: Calendar },
    { label: 'Analytics', path: '/app/analytics', icon: BarChart3 },
    { label: 'Settings', path: '/app/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-3.5 rounded-full bg-brand-600 text-white shadow-glow-brand hover:bg-brand-500 transition-all"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 flex flex-col gap-6 overflow-y-auto">
          {/* Brand Header */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-purple flex items-center justify-center shadow-glow-brand group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-mono text-lg font-bold tracking-tight text-white group-hover:text-brand-300 transition-colors">
                StudyFlow<span className="text-brand-400">.AI</span>
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Workspace</span>
            </div>
          </NavLink>

          {/* User Streak Banner */}
          {user && (
            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
                  <Flame className="w-4 h-4 animate-bounce" />
                </div>
                <div>
                  <div className="text-xs font-bold text-amber-300">{user.streak} Day Streak</div>
                  <div className="text-[10px] text-slate-400">{user.totalHours} hrs studied this week</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-3 mb-2">Workspace Navigation</div>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Portfolio Showcase Bottom Card */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
          <NavLink
            to="/showcase"
            onClick={() => setIsMobileOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-950 to-purple-950 border border-indigo-500/30 text-indigo-200 hover:border-indigo-400/60 transition-all group shadow-sm"
          >
            <Presentation className="w-4 h-4 text-brand-400 group-hover:scale-110 transition-transform" />
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                Portfolio Showcase
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              </div>
              <div className="text-[10px] text-slate-400">View features & architecture</div>
            </div>
          </NavLink>
        </div>
      </aside>
    </>
  );
};
