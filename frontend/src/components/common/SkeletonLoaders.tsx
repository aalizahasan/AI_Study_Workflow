import React from 'react';

export const CardSkeleton: React.FC = () => (
  <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 animate-pulse space-y-4">
    <div className="flex items-center justify-between">
      <div className="h-4 bg-slate-800 rounded w-24"></div>
      <div className="h-4 bg-slate-800 rounded w-12"></div>
    </div>
    <div className="h-5 bg-slate-800 rounded w-3/4"></div>
    <div className="space-y-2">
      <div className="h-3 bg-slate-800/60 rounded w-full"></div>
      <div className="h-3 bg-slate-800/60 rounded w-5/6"></div>
    </div>
  </div>
);

export const TableSkeleton: React.FC = () => (
  <div className="space-y-3 animate-pulse">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="h-12 bg-slate-900/60 border border-slate-800 rounded-xl w-full"></div>
    ))}
  </div>
);
