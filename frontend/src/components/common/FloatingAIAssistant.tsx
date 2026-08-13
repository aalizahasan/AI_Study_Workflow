import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';
import { aiEngine } from '../../services/aiEngine';
import { Sparkles, X, Send, Bot, User as UserIcon, BookOpen, HelpCircle } from 'lucide-react';

export const FloatingAIAssistant: React.FC = () => {
  const { isFloatingAIOpen, setIsFloatingAIOpen, activeDocument, documents, quizzes, studyPlan } = useWorkspace();
  const { user } = useAuth();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; pageRef?: string }>>([
    {
      sender: 'ai',
      text: `Hi ${user?.name.split(' ')[0] || 'there'}! 👋 I'm your global StudyFlow AI assistant. I have full context of your uploaded documents, study plan, and quiz history.\n\nHow can I guide your revision today?`
    }
  ]);
  const [loading, setLoading] = useState(false);

  if (!isFloatingAIOpen) return null;

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || loading) return;

    const userMsg = { sender: 'user' as const, text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setLoading(true);

    let promptText = textToSend;
    if (textToSend.toLowerCase().includes('what should i study')) {
      promptText = `Based on my current active study plan for "${studyPlan.examTitle}" and my active document "${activeDocument?.title || 'Database Systems'}", what topics should I prioritize studying today? Give me a structured 3-step recommendation with time allocations.`;
    }

    const response = await aiEngine.askQuestion(promptText, 'Explain', activeDocument);

    setMessages(prev => [...prev, {
      sender: 'ai',
      text: response.answer,
      pageRef: response.pageReference
    }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[520px] animate-in slide-in-from-bottom duration-300">
      {/* Header */}
      <div className="p-3.5 bg-gradient-to-r from-brand-900/80 via-slate-900 to-indigo-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-purple flex items-center justify-center shadow-glow-brand">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              StudyFlow AI Assistant
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            </div>
            <div className="text-[10px] text-slate-400">Contextual Study Advisor</div>
          </div>
        </div>
        <button
          onClick={() => setIsFloatingAIOpen(false)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[10px]">
        <button
          onClick={() => handleSend('What should I study today?')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-all whitespace-nowrap flex items-center gap-1"
        >
          <BookOpen className="w-3 h-3 text-brand-400" /> What should I study today?
        </button>
        <button
          onClick={() => handleSend('Summarize my weak topics from recent quizzes')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-all whitespace-nowrap flex items-center gap-1"
        >
          <HelpCircle className="w-3 h-3 text-amber-400" /> Weak topics summary
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-slate-950/40">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'ai' && (
              <div className="w-6 h-6 rounded-lg bg-brand-600/30 text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}
            <div
              className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                m.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-none'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none'
              }`}
            >
              <div className="whitespace-pre-wrap">{m.text}</div>
              {m.pageRef && (
                <div className="mt-2 text-[10px] text-brand-300 font-medium inline-block bg-brand-950/80 px-2 py-0.5 rounded border border-brand-800/50">
                  Source: {m.pageRef}
                </div>
              )}
            </div>
            {m.sender === 'user' && (
              <div className="w-6 h-6 rounded-lg bg-slate-700 text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                <UserIcon className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-brand-400 py-2">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            AI Assistant is analyzing your documents...
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 border-t border-slate-800 bg-slate-900 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your study material..."
          className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl px-3 py-2 outline-none focus:border-brand-500 transition-colors"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white disabled:opacity-40 transition-all shadow-glow-brand"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
