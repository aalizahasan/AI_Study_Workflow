import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { 
  ArrowLeft, FileText, ChevronLeft, ChevronRight, Sparkles, Send, 
  Bot, User, BookOpen, Highlighter, HelpCircle, Layers, Copy, Check 
} from 'lucide-react';
import { TutorMode } from '../../types';

export const DocumentViewerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { documents } = useWorkspace();

  const doc = documents.find((d) => d.id === id) || documents[0];

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedText, setSelectedText] = useState('');
  const [tutorMode, setTutorMode] = useState<TutorMode>('Explain');
  
  // Right side assistant messages
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; pageRef?: string }>>([
    {
      sender: 'ai',
      text: `Hello! I have fully loaded **"${doc.title}"** into my RAG vector context. You can select any text on the left to explain it, or ask me questions directly!`,
      pageRef: `Page ${currentPage}`
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleSend = async (promptOverride?: string) => {
    const query = promptOverride || input;
    if (!query.trim() || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: query }]);
    if (!promptOverride) setInput('');
    setLoading(true);

    const res = await aiEngine.askQuestion(query, tutorMode, doc);

    setMessages((prev) => [
      ...prev,
      { sender: 'ai', text: res.answer, pageRef: res.pageReference || `Page ${currentPage}` }
    ]);
    setLoading(false);
  };

  const handleQuickAction = (actionType: string) => {
    let prompt = '';
    const textToUse = selectedText || `Page ${currentPage} content`;
    if (actionType === 'explain') prompt = `Explain this section simply: "${textToUse}"`;
    if (actionType === 'summarize') prompt = `Summarize key concepts in this selection: "${textToUse}"`;
    if (actionType === 'examples') prompt = `Give a practical example for: "${textToUse}"`;
    if (actionType === 'questions') prompt = `Generate 2 potential exam questions from: "${textToUse}"`;
    handleSend(prompt);
  };

  const copyText = (txt: string, idx: number) => {
    navigator.clipboard.writeText(txt);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Bar Navigation */}
      <div className="h-14 border-b border-slate-800/80 bg-slate-900/90 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link
            to="/app/documents"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-950 text-brand-300 px-2 py-0.5 rounded border border-brand-800">
              {doc.type}
            </span>
            <h1 className="text-xs font-bold text-slate-200 max-w-xs sm:max-w-md truncate">
              {doc.title}
            </h1>
          </div>
        </div>

        {/* Page Navigator */}
        <div className="flex items-center gap-3 text-xs bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-slate-300">
            Page <span className="text-brand-400 font-bold">{currentPage}</span> of {doc.numPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(doc.numPages, p + 1))}
            disabled={currentPage === doc.numPages}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 overflow-hidden">
        {/* LEFT: Document / PDF Viewer Reader */}
        <div className="flex flex-col h-full bg-slate-950 p-6 overflow-y-auto">
          {/* Quick Context Toolbar */}
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl mb-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Highlighter className="w-4 h-4 text-brand-400" />
              <span>Select text to send directly to AI assistant</span>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => handleQuickAction('explain')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white text-[11px] font-medium transition-all"
              >
                Explain
              </button>
              <button
                onClick={() => handleQuickAction('summarize')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white text-[11px] font-medium transition-all"
              >
                Summarize
              </button>
              <button
                onClick={() => handleQuickAction('questions')}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white text-[11px] font-medium transition-all"
              >
                Test Me
              </button>
            </div>
          </div>

          {/* Document Content View */}
          <div
            onMouseUp={() => {
              const sel = window.getSelection()?.toString();
              if (sel && sel.trim()) setSelectedText(sel.trim());
            }}
            className="flex-1 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-8 shadow-inner overflow-y-auto text-slate-200 text-xs sm:text-sm leading-relaxed space-y-4 font-sans"
          >
            <div className="pb-4 border-b border-slate-800 flex items-center justify-between text-xs text-slate-500 font-mono">
              <span>SECTION {currentPage}: TRANSACTION MANAGEMENT & ACID CONCURRENCY</span>
              <span>PAGE {currentPage}/{doc.numPages}</span>
            </div>

            <p className="whitespace-pre-wrap">{doc.content}</p>

            {doc.chunks && doc.chunks.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <h4 className="text-xs font-bold text-brand-400 mb-2 uppercase tracking-wider">Indexed Vector Chunks</h4>
                <div className="space-y-2">
                  {doc.chunks.map((c) => (
                    <div key={c.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                      <span className="text-brand-400 font-bold">[Page {c.pageNumber}]</span> {c.content}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: AI Study Assistant */}
        <div className="flex flex-col h-full bg-slate-900/40">
          {/* Mode Selector Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-brand-400" />
              <span className="text-xs font-bold text-white">Document AI Assistant</span>
            </div>
            <select
              value={tutorMode}
              onChange={(e) => setTutorMode(e.target.value as TutorMode)}
              className="bg-slate-950 border border-slate-800 text-brand-300 text-xs font-semibold rounded-xl px-3 py-1.5 outline-none"
            >
              <option value="Explain">Mode: Explain</option>
              <option value="Deep Dive">Mode: Deep Dive</option>
              <option value="Beginner Mode">Mode: Beginner</option>
              <option value="Exam Mode">Mode: Exam Focus</option>
              <option value="Socratic Mode">Mode: Socratic</option>
              <option value="Example Mode">Mode: Examples</option>
            </select>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-xl bg-brand-600/20 border border-brand-500/30 text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`p-4 rounded-2xl text-xs leading-relaxed max-w-[85%] relative group ${
                    m.sender === 'user'
                      ? 'bg-brand-600 text-white rounded-tr-none'
                      : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>

                  {m.sender === 'ai' && (
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                      {m.pageRef && (
                        <span className="text-[10px] font-mono font-bold text-brand-400 bg-brand-950 px-2 py-0.5 rounded border border-brand-800">
                          Source: {m.pageRef}
                        </span>
                      )}
                      <button
                        onClick={() => copyText(m.text, idx)}
                        className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                        title="Copy Answer"
                      >
                        {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>
                {m.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-brand-400 py-2">
                <Sparkles className="w-4 h-4 animate-spin" /> Grounding response in document text...
              </div>
            )}
          </div>

          {/* Form Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 border-t border-slate-800 bg-slate-900 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask a grounded question about "${doc.title.slice(0, 20)}..."`}
              className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl px-4 py-2.5 outline-none focus:border-brand-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white disabled:opacity-40 transition-all shadow-glow-brand"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
