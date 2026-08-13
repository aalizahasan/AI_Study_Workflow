import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Sparkles, LayoutDashboard, Database, Bot, HelpCircle, 
  Layers, BarChart3, ShieldCheck, ArrowRight, Code, Server, CheckCircle2 
} from 'lucide-react';

export const ShowcasePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white p-6 sm:p-12 max-w-7xl mx-auto space-y-16">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-purple flex items-center justify-center shadow-glow-brand">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-2xl font-bold text-white">StudyFlow.AI</span>
              <span className="text-[10px] font-extrabold uppercase tracking-widest bg-brand-950 text-brand-300 px-2.5 py-1 rounded border border-brand-800">
                Portfolio Showcase
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Product Design & Engineering Architectural Overview</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/app/dashboard"
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-glow-brand transition-all"
          >
            Launch Live Demo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 1. Executive Summary & Overview */}
      <section className="space-y-4">
        <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Executive Summary</span>
        <h2 className="text-3xl font-extrabold text-white">Production AI Study Workspace SaaS</h2>
        <p className="text-sm text-slate-300 max-w-4xl leading-relaxed">
          StudyFlow AI is a high-end productivity application designed to solve the fragmentation students face when preparing for exams. Rather than relying on generic LLM wrappers, StudyFlow AI introduces a grounded multi-tenant workspace with split document reading, 6 specialized teaching modes, interactive 3D flashcards, automated exam roadmaps, and grounded RAG citations.
        </p>
      </section>

      {/* 2. Technical Stack Showcase */}
      <section className="space-y-6">
        <span className="text-xs font-bold text-accent-purple uppercase tracking-widest">Technology Stack</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-950 text-brand-400 flex items-center justify-center font-bold">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Frontend Architecture</h3>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>React + Vite + TypeScript</li>
              <li>Tailwind CSS (HSL Tokens & Glassmorphism)</li>
              <li>Recharts (Analytics Velocity Graphs)</li>
              <li>Lucide Icons & CSS 3D Perspective Transforms</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-400 flex items-center justify-center font-bold">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Backend & Database</h3>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>FastAPI (Python) microservice architecture</li>
              <li>SQLAlchemy ORM + PostgreSQL / SQLite</li>
              <li>Pydantic V2 Request Validation</li>
              <li>JWT Authentication & Password Hashing</li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">RAG AI Architecture</h3>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Dense Vector Embeddings & Document Chunking</li>
              <li>Page-Level Source Citation Engine</li>
              <li>Structured JSON Output for Quizzes & Flashcards</li>
              <li>Dual-Mode Demo & OpenAI LLM Pipeline</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Database Entity Relationship Overview */}
      <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Database Schema</span>
            <h3 className="text-lg font-bold text-white mt-1">15 Relational Models Implemented</h3>
          </div>
          <Database className="w-6 h-6 text-emerald-400" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs font-mono">
          {[
            'Users', 'Documents', 'DocumentChunks', 'Conversations', 'Messages',
            'Notes', 'Flashcards', 'FlashcardDecks', 'Quizzes', 'Questions',
            'QuizAttempts', 'Subjects', 'StudySessions', 'StudyPlans', 'Tags'
          ].map((model, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-400"></span>
              {model}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Showcase Screenshots Grid */}
      <section className="space-y-6">
        <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Product Interface Highlights</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
                alt="Document Viewer Interface"
                className="w-full h-56 object-cover"
              />
            </div>
            <h4 className="text-sm font-bold text-white">1. Split Document Workspace & Citations</h4>
            <p className="text-xs text-slate-400">Interactive reader with grounded AI answers referencing page numbers.</p>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                alt="Analytics Dashboard Interface"
                className="w-full h-56 object-cover"
              />
            </div>
            <h4 className="text-sm font-bold text-white">2. Analytics & Mastery Velocity</h4>
            <p className="text-xs text-slate-400">Recharts interactive charts for weekly velocity and flashcard accuracy.</p>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-slate-900 to-indigo-950 border border-brand-500/30 text-center space-y-4">
        <h3 className="text-2xl font-extrabold text-white">Experience StudyFlow AI Live</h3>
        <p className="text-xs text-slate-300 max-w-md mx-auto">
          Explore all interactive modules, uploaded demo documents, quizzes, and 3D flashcards.
        </p>
        <Link
          to="/app/dashboard"
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-8 py-3.5 rounded-xl shadow-glow-brand transition-all"
        >
          Explore Demo App <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
