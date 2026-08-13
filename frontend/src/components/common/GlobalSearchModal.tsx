import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { Search, X, FileText, StickyNote, Layers, HelpCircle, MessageSquare, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const GlobalSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, searchAll } = useWorkspace();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const results = searchAll(query);

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'document': return FileText;
      case 'note': return StickyNote;
      case 'flashcard': return Layers;
      case 'quiz': return HelpCircle;
      default: return MessageSquare;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-950/50">
          <Search className="w-5 h-5 text-brand-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across documents, notes, flashcards, quizzes..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 text-sm outline-none"
            autoFocus
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 overflow-y-auto space-y-2 flex-1">
          {query.trim() === '' ? (
            <div className="text-center py-10 text-slate-500 text-xs">
              Type to search documents, flashcards, notes, and AI tutor conversations...
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs">
              No results found for "<span className="text-slate-200">{query}</span>"
            </div>
          ) : (
            results.map((res) => {
              const Icon = getIcon(res.category);
              return (
                <button
                  key={res.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigate(res.link);
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950/40 hover:bg-slate-800/80 border border-slate-800/60 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-brand-400 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-200 group-hover:text-brand-300 transition-colors">
                        {res.title}
                      </div>
                      <div className="text-[10px] text-slate-400">{res.subtitle}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-1 transition-all" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-[11px] text-slate-500 px-4">
          <div className="flex items-center gap-4">
            <span><kbd className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded text-[10px]">ESC</kbd> to close</span>
            <span><kbd className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded text-[10px]">↵</kbd> to select</span>
          </div>
          <span>StudyFlow Global Search</span>
        </div>
      </div>
    </div>
  );
};
