import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { FlashcardDeck, Flashcard } from '../../types';
import { 
  Layers, Sparkles, RefreshCw, ChevronLeft, ChevronRight, Check, 
  X, Shuffle, RotateCcw, Award, BookOpen 
} from 'lucide-react';

export const FlashcardPage: React.FC = () => {
  const { flashcardDecks, updateCardStatus, addFlashcardDeck, documents } = useWorkspace();
  const [activeDeckId, setActiveDeckId] = useState<string>(flashcardDecks[0]?.id || 'deck_db_01');

  const deck = flashcardDecks.find((d) => d.id === activeDeckId) || flashcardDecks[0];

  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mode, setMode] = useState<'study' | 'review'>('study');
  const [loading, setLoading] = useState(false);

  const currentCard: Flashcard | undefined = deck?.cards[cardIdx];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCardIdx((i) => (i + 1) % deck.cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCardIdx((i) => (i - 1 + deck.cards.length) % deck.cards.length);
  };

  const handleStatus = (status: 'know' | 'practice') => {
    if (!currentCard) return;
    updateCardStatus(deck.id, currentCard.id, status);
    handleNext();
  };

  const handleGenerateNewDeck = async () => {
    setLoading(true);
    const doc = documents[0];
    const cards = await aiEngine.generateFlashcards({ documentTitle: doc.title });

    const newDeck: FlashcardDeck = {
      id: `deck_${Date.now()}`,
      title: `${doc.title.slice(0, 25)} Concept Deck`,
      documentId: doc.id,
      totalCards: cards.length,
      knownCards: 0,
      needPracticeCards: 0,
      cards
    };

    addFlashcardDeck(newDeck);
    setActiveDeckId(newDeck.id);
    setCardIdx(0);
    setIsFlipped(false);
    setLoading(false);
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-brand-400" /> 3D AI Flashcards
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Active recall flashcard decks extracted from your study documents.
          </p>
        </div>

        <button
          onClick={handleGenerateNewDeck}
          disabled={loading}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-glow-brand hover:opacity-95 transition-all disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Extracting Flashcards...' : 'Generate New Deck'}
        </button>
      </div>

      {/* Deck Selector & Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-400">Active Deck:</span>
          <select
            value={activeDeckId}
            onChange={(e) => {
              setActiveDeckId(e.target.value);
              setCardIdx(0);
              setIsFlipped(false);
            }}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 outline-none"
          >
            {flashcardDecks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.cards.length} cards)
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setMode('study')}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              mode === 'study' ? 'bg-brand-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            Study Mode
          </button>
          <button
            onClick={() => setMode('review')}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              mode === 'review' ? 'bg-brand-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
            }`}
          >
            Review Mode
          </button>
        </div>
      </div>

      {/* 3D Flashcard Viewer Container */}
      {deck && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Card Meta Stats */}
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Card {cardIdx + 1} of {deck.cards.length}</span>
            <div className="flex items-center gap-4">
              <span className="text-emerald-400 font-bold">Know: {deck.knownCards}</span>
              <span className="text-rose-400 font-bold">Need Practice: {deck.needPracticeCards}</span>
            </div>
          </div>

          {/* 3D Flip Card */}
          <div
            onClick={handleFlip}
            className="w-full h-80 perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative w-full h-full duration-500 transform-style-3d rounded-3xl p-8 border shadow-2xl flex flex-col justify-between transition-transform ${
                isFlipped
                  ? 'rotate-y-180 bg-gradient-to-br from-slate-900 to-indigo-950 border-brand-500/40'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* FRONT FACE */}
              <div className={`absolute inset-0 p-8 flex flex-col justify-between backface-hidden ${isFlipped ? 'hidden' : 'flex'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-brand-400 bg-brand-950 px-2.5 py-1 rounded border border-brand-800">
                    Topic: {currentCard.topic}
                  </span>
                  <span className="text-[10px] text-slate-500">Click to flip 🔄</span>
                </div>
                <div className="text-center my-auto">
                  <div className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                    {currentCard.front}
                  </div>
                </div>
                <div className="text-center text-[11px] text-slate-500">
                  Front Side
                </div>
              </div>

              {/* BACK FACE */}
              <div className={`absolute inset-0 p-8 flex flex-col justify-between backface-hidden rotate-y-180 ${isFlipped ? 'flex' : 'hidden'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                    Explanation Answer
                  </span>
                  <span className="text-[10px] text-slate-400">Click to flip 🔄</span>
                </div>
                <div className="text-center my-auto">
                  <div className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {currentCard.back}
                  </div>
                </div>
                <div className="text-center text-[11px] text-brand-400 font-semibold">
                  Source Grounded Concept
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 flex-1 justify-center">
              <button
                onClick={() => handleStatus('practice')}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 text-xs font-bold transition-all"
              >
                <X className="w-4 h-4" /> Need Practice
              </button>

              <button
                onClick={() => handleStatus('know')}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800/50 text-xs font-bold transition-all"
              >
                <Check className="w-4 h-4" /> Know It
              </button>
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-slate-400 text-xs">
          No flashcards available in this deck.
        </div>
      )}
    </div>
  );
};
