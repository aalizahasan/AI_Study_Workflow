import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, LayoutDashboard, Home, AlertCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center selection:bg-brand-500 selection:text-white">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl glass-panel relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-brand-950 text-brand-400 border border-brand-800 flex items-center justify-center mx-auto mb-6 shadow-glow-brand">
          <AlertCircle className="w-8 h-8" />
        </div>

        <span className="font-mono text-xs font-bold text-brand-400 uppercase tracking-widest bg-brand-950 px-3 py-1 rounded-full border border-brand-800">
          404 Error
        </span>

        <h1 className="text-3xl font-extrabold text-white mt-4">Page Not Found</h1>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-md mx-auto">
          The requested route does not exist in the StudyFlow workspace or was moved.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/app/dashboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold px-6 py-3 rounded-xl shadow-glow-brand hover:opacity-95 transition-all"
          >
            <LayoutDashboard className="w-4 h-4" /> Return to Dashboard
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold px-6 py-3 rounded-xl transition-all"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};
