import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { Note } from '../../types';
import { 
  StickyNote, Plus, Search, Sparkles, Star, Trash2, Edit3, 
  HelpCircle, Layers, FileText, Check, Tag, Folder 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotesPage: React.FC = () => {
  const { notes, addNote, updateNote, deleteNote, addFlashcardDeck, addQuiz } = useWorkspace();
  const navigate = useNavigate();

  const [activeNoteId, setActiveNoteId] = useState<string>(notes[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  const handleCreateNote = () => {
    const newN: Note = {
      id: `note_${Date.now()}`,
      title: 'New Study Note',
      content: 'Start writing your study notes here...',
      tags: ['General'],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      isFavorite: false
    };
    addNote(newN);
    setActiveNoteId(newN.id);
  };

  const handleAIAction = async (action: string) => {
    if (!activeNote) return;
    setLoadingAI(true);

    if (action === 'convert_flashcards') {
      const cards = await aiEngine.generateFlashcards({ documentTitle: activeNote.title });
      addFlashcardDeck({
        id: `deck_${Date.now()}`,
        title: `Flashcards from ${activeNote.title}`,
        totalCards: cards.length,
        knownCards: 0,
        needPracticeCards: 0,
        cards
      });
      setLoadingAI(false);
      navigate('/app/flashcards');
      return;
    }

    if (action === 'convert_quiz') {
      const questions = await aiEngine.generateQuiz({
        documentTitle: activeNote.title,
        numQuestions: 5,
        difficulty: 'medium',
        types: ['mcq', 'tf']
      });
      addQuiz({
        id: `quiz_${Date.now()}`,
        title: `Quiz from ${activeNote.title}`,
        numQuestions: questions.length,
        difficulty: 'medium',
        questionTypes: ['mcq', 'tf'],
        createdAt: new Date().toISOString().split('T')[0],
        questions
      });
      setLoadingAI(false);
      navigate('/app/quizzes');
      return;
    }

    const enhanced = await aiEngine.improveNoteText(activeNote.content, action);
    updateNote(activeNote.id, { content: enhanced, updatedAt: new Date().toISOString().split('T')[0] });
    setLoadingAI(false);
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-slate-950 text-slate-100 overflow-hidden">
      {/* Left List of Notes */}
      <div className="w-80 bg-slate-950 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0 hidden md:flex">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-brand-400" /> AI Smart Notes
            </h2>
            <button
              onClick={handleCreateNote}
              className="p-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes or tags..."
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl pl-8 pr-3 py-1.5 outline-none"
            />
          </div>

          <div className="space-y-2 overflow-y-auto max-h-[calc(100vh-14rem)]">
            {filteredNotes.map((n) => (
              <button
                key={n.id}
                onClick={() => setActiveNoteId(n.id)}
                className={`w-full p-3 rounded-xl border text-left transition-all ${
                  activeNoteId === n.id
                    ? 'bg-slate-800 border-brand-500/40 text-brand-300 shadow-sm'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold text-slate-200 truncate">{n.title}</div>
                <div className="text-[10px] text-slate-500 mt-1 truncate">{n.content.slice(0, 45)}...</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Note Editor & AI Action Toolbar */}
      {activeNote ? (
        <div className="flex-1 flex flex-col h-full bg-slate-900/40">
          {/* AI Actions Toolbar */}
          <div className="p-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold text-white">AI Note Transformations</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={() => handleAIAction('improve')}
                disabled={loadingAI}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-all"
              >
                Improve Writing
              </button>
              <button
                onClick={() => handleAIAction('summarize')}
                disabled={loadingAI}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-all"
              >
                Summarize
              </button>
              <button
                onClick={() => handleAIAction('expand')}
                disabled={loadingAI}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-all"
              >
                Expand Context
              </button>
              <button
                onClick={() => handleAIAction('convert_flashcards')}
                disabled={loadingAI}
                className="px-3 py-1.5 rounded-xl bg-brand-950 border border-brand-800 text-brand-300 hover:bg-brand-900 transition-all flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5" /> Convert to Flashcards
              </button>
              <button
                onClick={() => handleAIAction('convert_quiz')}
                disabled={loadingAI}
                className="px-3 py-1.5 rounded-xl bg-brand-950 border border-brand-800 text-brand-300 hover:bg-brand-900 transition-all flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Convert to Quiz
              </button>
            </div>
          </div>

          {/* Editor Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) =>
                updateNote(activeNote.id, { title: e.target.value, updatedAt: new Date().toISOString().split('T')[0] })
              }
              placeholder="Note Title..."
              className="w-full bg-transparent text-xl font-bold text-white outline-none placeholder-slate-600"
            />

            <textarea
              value={activeNote.content}
              onChange={(e) =>
                updateNote(activeNote.id, { content: e.target.value, updatedAt: new Date().toISOString().split('T')[0] })
              }
              placeholder="Type your notes here in Markdown..."
              className="w-full h-[calc(100%-4rem)] bg-slate-950 border border-slate-800 rounded-2xl p-6 text-xs sm:text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-brand-500 font-mono leading-relaxed resize-none shadow-inner"
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-500 text-xs">
          Select or create a note to start editing.
        </div>
      )}
    </div>
  );
};
