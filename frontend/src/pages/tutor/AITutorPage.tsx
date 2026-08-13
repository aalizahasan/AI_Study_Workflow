import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { TutorMode } from '../../types';
import { 
  Bot, Plus, MessageSquare, Trash2, Edit2, Sparkles, Send, 
  User, Copy, Check, Bookmark, BookOpen, Layers, ShieldCheck 
} from 'lucide-react';

export const AITutorPage: React.FC = () => {
  const { conversations, createConversation, addConversationMessage, documents } = useWorkspace();

  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || 'conv_01');
  const [selectedMode, setSelectedMode] = useState<TutorMode>('Explain');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [savedIdx, setSavedIdx] = useState<number | null>(null);

  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0];

  const modes: { mode: TutorMode; desc: string }[] = [
    { mode: 'Explain', desc: 'Clear, straightforward conceptual explanations' },
    { mode: 'Deep Dive', desc: 'Detailed technical analysis & math derivations' },
    { mode: 'Beginner Mode', desc: 'Simple analogies & fundamental explanations' },
    { mode: 'Exam Mode', desc: 'High-yield exam traps & key definitions' },
    { mode: 'Socratic Mode', desc: 'Guiding questions that test your reasoning' },
    { mode: 'Example Mode', desc: 'Real-world practical code & system examples' },
  ];

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userText = input;
    setInput('');
    setLoading(true);

    addConversationMessage(activeConvId, userText, 'user');

    const activeDoc = documents[0];
    const res = await aiEngine.askQuestion(userText, selectedMode, activeDoc);

    addConversationMessage(activeConvId, res.answer, 'ai', res.pageReference);
    setLoading(false);
  };

  const handleNewChat = () => {
    const newId = createConversation(`Study Session ${conversations.length + 1}`);
    setActiveConvId(newId);
  };

  const copyText = (txt: string, idx: number) => {
    navigator.clipboard.writeText(txt);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-slate-950 text-slate-100 overflow-hidden">
      {/* Left Sidebar: Conversations History */}
      <div className="w-64 bg-slate-950 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0 hidden md:flex">
        <div className="space-y-4">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold py-2.5 rounded-xl shadow-glow-brand transition-all"
          >
            <Plus className="w-4 h-4" /> New Conversation
          </button>

          <div className="space-y-1">
            <div className="text-[10px] uppercase font-bold text-slate-400 px-2 mb-2">Chat History</div>
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs text-left transition-all ${
                  activeConvId === conv.id
                    ? 'bg-slate-800 text-brand-300 font-semibold border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <MessageSquare className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                  <span className="truncate">{conv.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-[11px] text-slate-400">
          <div className="font-bold text-slate-200 flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Grounded Tutor
          </div>
          Tutor references your document vector database.
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col h-full bg-slate-900/40">
        {/* Mode Selector Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600/20 text-brand-400 border border-brand-500/30 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                {activeConv?.title || 'AI Study Tutor'}
              </h2>
              <p className="text-[11px] text-slate-400">Select a teaching mode to adjust explanation complexity.</p>
            </div>
          </div>

          {/* Modes Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            {modes.map((m) => (
              <button
                key={m.mode}
                onClick={() => setSelectedMode(m.mode)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all ${
                  selectedMode === m.mode
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
                title={m.desc}
              >
                {m.mode}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeConv?.messages.map((msg, idx) => (
            <div
              key={msg.id || idx}
              className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-brand-600/20 border border-brand-500/30 text-brand-300 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`p-5 rounded-2xl text-xs leading-relaxed max-w-[80%] space-y-2 ${
                  msg.sender === 'user'
                    ? 'bg-brand-600 text-white rounded-tr-none'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-none shadow-sm'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.sender === 'ai' && (
                  <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
                    {msg.pageReference ? (
                      <span className="text-[10px] font-mono font-bold text-brand-400 bg-brand-950 px-2 py-0.5 rounded border border-brand-800">
                        Source: {msg.pageReference}
                      </span>
                    ) : (
                      <span></span>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSavedIdx(idx);
                          setTimeout(() => setSavedIdx(null), 2000);
                        }}
                        className="p-1 text-slate-400 hover:text-amber-400 transition-colors"
                        title="Save Answer to Notes"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${savedIdx === idx ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                      <button
                        onClick={() => copyText(msg.text, idx)}
                        className="p-1 text-slate-400 hover:text-white transition-colors"
                        title="Copy Answer"
                      >
                        {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-brand-400 py-2">
              <Sparkles className="w-4 h-4 animate-spin" /> AI Tutor ({selectedMode}) is generating grounded response...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-slate-800 bg-slate-900 flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask AI Tutor in [${selectedMode}] mode...`}
            className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl px-4 py-3 outline-none focus:border-brand-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs disabled:opacity-40 transition-all shadow-glow-brand flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </form>
      </div>
    </div>
  );
};
