import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { Sparkles, Download, Copy, Check, FileText, BookOpen, Layers } from 'lucide-react';

export const SummaryGeneratorPage: React.FC = () => {
  const { documents } = useWorkspace();
  const [selectedDocId, setSelectedDocId] = useState(documents[0]?.id || '');
  const [summaryType, setSummaryType] = useState('Detailed');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  const types = [
    'Short',
    'Detailed',
    'Chapter',
    'Key Points',
    'Definitions',
    'Formulas',
    'Examples',
    'Exam Focus'
  ];

  const handleGenerate = async () => {
    if (!selectedDoc) return;
    setLoading(true);
    const result = await aiEngine.generateSummary(selectedDoc, summaryType);
    setOutput(result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSummary = () => {
    const blob = new Blob([output], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedDoc.title.replace(/\s+/g, '_')}_Summary.md`;
    a.click();
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-brand-400" /> AI Summary Generator
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Extract multi-tiered summaries, core definitions, formulas, and high-yield exam points from any document.
        </p>
      </div>

      {/* Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Select Document */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Study Document</label>
            <select
              value={selectedDocId}
              onChange={(e) => setSelectedDocId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
            >
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title} ({d.numPages} pages)
                </option>
              ))}
            </select>
          </div>

          {/* Select Summary Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Summary Granularity / Type</label>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSummaryType(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    summaryType === t
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold px-6 py-3 rounded-xl shadow-glow-brand hover:opacity-95 transition-all w-full sm:w-auto disabled:opacity-50"
        >
          <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Generating AI Summary...' : 'Generate Summary'}
        </button>
      </div>

      {/* Generated Summary Output Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm min-h-[300px]">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-brand-400" />
            <span className="text-xs font-bold text-white">
              {summaryType} Summary Output for "{selectedDoc?.title}"
            </span>
          </div>

          {output && (
            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={downloadSummary}
                className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 px-3 py-1.5 rounded-lg bg-brand-950 border border-brand-800"
              >
                <Download className="w-3.5 h-3.5" /> Export Markdown
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="text-center py-16 text-xs text-brand-400 flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 animate-spin" /> Synthesizing document chunks into structured {summaryType} summary...
          </div>
        ) : output ? (
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-wrap">
            {output}
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-500">
            Click "Generate Summary" above to extract grounded notes for this document.
          </div>
        )}
      </div>
    </div>
  );
};
