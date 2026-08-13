import React from 'react';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, AlertTriangle, Info, Sparkles, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto p-4 rounded-2xl border shadow-xl flex items-start justify-between gap-3 text-xs animate-in slide-in-from-top duration-200 ${
            t.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-800 text-emerald-200'
              : t.type === 'error'
              ? 'bg-rose-950/90 border-rose-800 text-rose-200'
              : t.type === 'processing'
              ? 'bg-brand-950/90 border-brand-800 text-brand-200'
              : 'bg-slate-900/90 border-slate-800 text-slate-200'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {t.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
            {t.type === 'error' && <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            {t.type === 'processing' && <Sparkles className="w-4 h-4 text-brand-400 animate-spin shrink-0 mt-0.5" />}
            {t.type === 'info' && <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />}

            <div>
              <div className="font-bold">{t.title}</div>
              {t.description && <div className="text-[11px] opacity-80 mt-0.5">{t.description}</div>}
            </div>
          </div>

          <button
            onClick={() => removeToast(t.id)}
            className="p-1 rounded text-slate-400 hover:text-white transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
