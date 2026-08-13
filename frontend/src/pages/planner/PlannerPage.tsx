import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Calendar, Sparkles, Plus, CheckCircle2, Clock, BookOpen, Trophy } from 'lucide-react';

export const PlannerPage: React.FC = () => {
  const { studyPlan, studySessions } = useWorkspace();

  const [examName, setExamName] = useState('Database Systems Midterm');
  const [examDate, setExamDate] = useState('2026-08-28');
  const [generatedPlan, setGeneratedPlan] = useState(studyPlan);
  const [loading, setLoading] = useState(false);

  const handleGeneratePlan = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    setGeneratedPlan({
      id: `plan_${Date.now()}`,
      examTitle: examName,
      examDate,
      targetSubject: examName.split(' ')[0] || 'Computer Science',
      weeks: [
        {
          weekNumber: 1,
          title: 'Week 1: Fundamental Concepts & Transactions',
          topics: ['ACID properties breakdown', 'Write-Ahead Logging (WAL Rule 1)'],
          status: 'done'
        },
        {
          weekNumber: 2,
          title: 'Week 2: Concurrency & Lock Protocols',
          topics: ['2PL vs Strict 2PL lock rules', 'Deadlock detection graph cycles'],
          status: 'current'
        },
        {
          weekNumber: 3,
          title: 'Week 3: Indexing & Query Processing',
          topics: ['B+ Tree node splits & joins', 'Cost-based query optimizer'],
          status: 'pending'
        },
        {
          weekNumber: 4,
          title: 'Week 4: Mock Quizzes & Final Revisions',
          topics: ['Timed practice quizzes', 'Active recall flashcard drill'],
          status: 'pending'
        }
      ]
    });
    setLoading(false);
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Calendar className="w-6 h-6 text-brand-400" /> AI Automated Study Planner
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Input target exam dates and assignments to auto-generate weekly study milestones.
          </p>
        </div>
      </div>

      {/* AI Plan Generator Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" /> Generate AI Exam Roadmap
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Exam / Assignment Title</label>
            <input
              type="text"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="e.g. Database Systems Midterm"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Date</label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <button
          onClick={handleGeneratePlan}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold px-6 py-3 rounded-xl shadow-glow-brand hover:opacity-95 transition-all disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Generating Milestone Plan...' : 'Generate Roadmap'}
        </button>
      </div>

      {/* Generated Roadmap Display */}
      {generatedPlan && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-400 bg-brand-950 px-2 py-0.5 rounded border border-brand-800">
                Target Exam: {generatedPlan.examDate}
              </span>
              <h3 className="text-base font-bold text-white mt-1">{generatedPlan.examTitle}</h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">4-Week Automated Schedule</span>
          </div>

          {/* Timeline Milestones */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {generatedPlan.weeks.map((w) => (
              <div
                key={w.weekNumber}
                className={`p-5 rounded-2xl border flex flex-col justify-between ${
                  w.status === 'done'
                    ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300'
                    : w.status === 'current'
                    ? 'bg-brand-950/40 border-brand-500/40 text-brand-300 shadow-glow-brand'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase font-mono">Week {w.weekNumber}</span>
                    {w.status === 'done' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {w.status === 'current' && <Clock className="w-4 h-4 text-brand-400 animate-pulse" />}
                  </div>
                  <h4 className="text-xs font-bold text-slate-100 mb-3">{w.title}</h4>

                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    {w.topics.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-brand-400 font-bold">•</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 text-[10px] uppercase font-bold text-right">
                  Status: {w.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Sessions List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-brand-400" /> Scheduled Study Sessions
        </h3>
        <div className="space-y-3">
          {studySessions.map((s) => (
            <div key={s.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-200">{s.title}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{s.subject} • {s.durationMinutes} mins</div>
              </div>
              <span className="text-xs font-mono font-bold text-brand-300 bg-brand-950 px-3 py-1 rounded-lg border border-brand-800">
                {s.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
