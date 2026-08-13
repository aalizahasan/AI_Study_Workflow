import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useTheme } from '../../context/ThemeContext';
import { aiProviderClient } from '../../services/aiProvider';
import { Search, Sparkles, Sun, Moon, Bell, LogOut, User as UserIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { setIsSearchOpen, setIsFloatingAIOpen } = useWorkspace();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [aiStatus, setAiStatus] = useState<'Connected' | 'Demo Mode' | 'Connection Failed'>('Demo Mode');

  useEffect(() => {
    aiProviderClient.getStatus().then((res) => setAiStatus(res.status));
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Quick Search Bar Trigger */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-full flex items-center justify-between bg-slate-900/90 hover:bg-slate-800/90 text-slate-400 border border-slate-800 rounded-xl px-3.5 py-2 text-sm transition-all group shadow-inner"
        >
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-slate-400 group-hover:text-brand-400 transition-colors" />
            <span>Search documents, notes, flashcards...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-1 bg-slate-800 border border-slate-700 text-slate-300 text-xs px-2 py-0.5 rounded-md font-mono">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        {/* AI Status Badge */}
        <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] font-bold font-mono px-2.5 py-1 rounded-full bg-brand-950 text-brand-300 border border-brand-800">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse"></span>
          {aiStatus}
        </span>

        {/* Quick AI Trigger */}
        <button
          onClick={() => setIsFloatingAIOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-glow-brand hover:opacity-95 transition-all active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="hidden md:inline">Ask AI Assistant</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors border border-transparent hover:border-slate-800"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
        </button>

        {/* Notifications badge */}
        <div className="relative">
          <button className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-slate-950"></span>
          </button>
        </div>

        <div className="h-6 w-px bg-slate-800 hidden sm:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2 group relative">
              <Link to="/app/settings" className="flex items-center gap-2.5 text-left">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-accent-purple text-white font-mono font-bold text-xs flex items-center justify-center ring-2 ring-brand-500/30 group-hover:ring-brand-500 transition-all">
                  {getInitials(user.name)}
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold text-slate-200 group-hover:text-brand-300 transition-colors">{user.name}</div>
                  <div className="text-[10px] text-slate-400">{user.major}</div>
                </div>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/auth/login"
              className="text-xs font-semibold text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1"
            >
              <UserIcon className="w-3.5 h-3.5" /> Log In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
