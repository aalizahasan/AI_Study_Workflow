import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Sparkles, FileText, Bot, HelpCircle, Layers, BarChart3, 
  ArrowRight, CheckCircle2, ShieldCheck, Zap, Star, LayoutDashboard
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white font-sans">
      {/* 1. NAVBAR */}
      <nav className="sticky top-0 z-50 h-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl px-6 sm:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-purple flex items-center justify-center shadow-glow-brand group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="font-mono text-xl font-bold tracking-tight text-white">
            StudyFlow<span className="text-brand-400">.AI</span>
          </span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-brand-400 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-brand-400 transition-colors">How it works</a>
          <a href="#ai-capabilities" className="hover:text-brand-400 transition-colors">AI Capabilities</a>
          <a href="#testimonials" className="hover:text-brand-400 transition-colors">Testimonials</a>
          <Link to="/showcase" className="text-brand-400 hover:text-brand-300 font-semibold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Showcase
          </Link>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link
            to="/auth/login"
            className="text-sm font-semibold text-slate-300 hover:text-white transition-colors px-3 py-2"
          >
            Log In
          </Link>
          <Link
            to="/auth/register"
            className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-glow-brand hover:opacity-95 transition-all hover:scale-105 active:scale-95"
          >
            Start Studying <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* 2. HERO */}
      <section className="relative pt-20 pb-24 px-6 sm:px-12 max-w-7xl mx-auto text-center overflow-hidden">
        {/* Glow ambient backdrops */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-600/30 to-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-950/80 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-8 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
          <span>Next-Generation AI Study Workspace for Students</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.15]">
          Turn Your Study Material Into an <span className="gradient-text-brand">Intelligent Workspace</span>.
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          Upload PDFs, lecture slides, and notes. Ask grounded questions, generate instant quizzes, build smart flashcards, and track your mastery with AI.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/app/dashboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-base font-semibold px-8 py-4 rounded-xl shadow-glow-brand hover:opacity-95 transition-all hover:scale-105 active:scale-95"
          >
            <LayoutDashboard className="w-5 h-5" /> Launch Demo Workspace
          </Link>
          <Link
            to="/auth/register"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-base font-semibold px-8 py-4 rounded-xl transition-all"
          >
            Create Free Account
          </Link>
        </div>

        {/* 3. PRODUCT PREVIEW MOCKUP */}
        <div className="mt-16 relative max-w-6xl mx-auto rounded-2xl p-2 bg-slate-900/80 border border-slate-800 shadow-2xl overflow-hidden glass-panel">
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
            </div>
            <div className="text-xs text-slate-400 font-mono">studyflow.ai/app/dashboard</div>
            <div className="text-xs text-brand-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Grounded RAG
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80"
            alt="StudyFlow AI Workspace Mockup"
            className="w-full rounded-xl object-cover h-[380px] sm:h-[480px] opacity-90"
          />
        </div>
      </section>

      {/* 4. FEATURES SECTION */}
      <section id="features" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Everything You Need</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-3">
            Engineered for Deep Learning, Not Just Chat
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Replace fragmented apps with a unified intelligent workspace designed specifically for higher education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: FileText,
              title: 'AI Document Analysis',
              desc: 'Upload PDFs, DOCX, and TXT files. Instant grounded RAG answers with precise page references.'
            },
            {
              icon: Bot,
              title: 'Personalized AI Tutor',
              desc: '6 distinct learning modes including Explain, Deep Dive, Socratic Mode, and Exam Focus.'
            },
            {
              icon: HelpCircle,
              title: 'Smart Quiz Generator',
              desc: 'Turn course notes into instant multiple choice, true/false, or short answer quizzes with explanation breakdowns.'
            },
            {
              icon: Layers,
              title: '3D Interactive Flashcards',
              desc: 'AI-extracted concept decks with active recall status tracking (Know It vs Need Practice).'
            },
            {
              icon: BarChart3,
              title: 'Learning Analytics',
              desc: 'Track study velocity, flashcard accuracy, weak topic identification, and daily streaks.'
            },
            {
              icon: Zap,
              title: 'Automated Study Planner',
              desc: 'Input your exam date and AI builds a weekly structured milestone calendar to keep you on schedule.'
            }
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-brand-500/40 transition-all hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-950 text-brand-400 flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-6 sm:px-12 bg-slate-900/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-accent-purple uppercase tracking-widest">4-Step Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              From Raw Documents to Exam Readiness
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Upload Material', desc: 'Drag and drop lecture PDFs, slides, assignments, and raw notes into your folders.' },
              { step: '02', title: 'Understand Concept', desc: 'Open split-screen document viewer and interact with your AI tutor with citations.' },
              { step: '03', title: 'Practice & Test', desc: 'Generate customized quizzes and flip 3D flashcards to enforce active recall.' },
              { step: '04', title: 'Master & Improve', desc: 'Review weak topic insights and monitor progress on your interactive analytics dashboard.' }
            ].map((s, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative">
                <div className="text-3xl font-mono font-extrabold text-brand-500/40 mb-3">{s.step}</div>
                <h4 className="text-base font-bold text-white mb-2">{s.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AI CAPABILITIES */}
      <section id="ai-capabilities" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Grounded Intelligence</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 leading-tight">
              Zero Hallucinations. Guaranteed Citation References.
            </h2>
            <p className="mt-4 text-slate-300 text-sm leading-relaxed">
              Unlike generic chatbot wrappers, StudyFlow AI embeds your actual course text using dense retrieval embeddings. Every single answer displays exact page sources so you can verify facts directly.
            </p>

            <div className="mt-8 space-y-4">
              {[
                'Exact Page & Section Citation Badges (e.g. Source: Page 12)',
                'Structured JSON Quiz & Flashcard Output',
                'Socratic Guiding Questions for Conceptual Breakthroughs',
                'Multi-Format Document Summary Exporter'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 glass-panel">
            <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-xl mb-4">
              <Bot className="w-5 h-5 text-brand-400" />
              <div className="text-xs font-semibold text-slate-200">Live Grounded AI Response Demo</div>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-brand-600/20 text-brand-200 border border-brand-500/30">
                User: "Why does Strict 2PL prevent cascading rollbacks?"
              </div>
              <div className="p-4 rounded-xl bg-slate-950 text-slate-300 border border-slate-800 leading-relaxed">
                Under Strict 2-Phase Locking, exclusive write locks are held until transaction commit. No concurrent transaction reads uncommitted writes (dirty reads), ensuring zero cascading aborts.
                <span className="block mt-2 font-mono text-[10px] text-brand-400 bg-brand-950/80 px-2 py-1 rounded w-max">
                  Source: Page 12, Database Systems Chapter 14
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="testimonials" className="py-24 px-6 sm:px-12 bg-slate-900/40 border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Loved by Students</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Transforming How Students Ace Exams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "StudyFlow AI turned my 400-page Organic Chemistry PDF into instant flashcard decks and targeted quizzes. My exam score jumped from 74% to 92%!",
                name: 'Samantha Wu',
                role: 'Pre-Med Student @ Johns Hopkins'
              },
              {
                quote: "The split document viewer with grounded page citations is game-changing. I can ask complex questions on Database Systems and get exact textbook page links.",
                name: 'Marcus Chen',
                role: 'Computer Science @ Stanford'
              },
              {
                quote: "Socratic mode helps me understand the 'why' behind complex formulas instead of just memorizing answers. It feels like having a PhD tutor by my side 24/7.",
                name: 'Elena Rostova',
                role: 'Neuroscience @ MIT'
              }
            ].map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">"{t.quote}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <div className="text-xs font-bold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="py-20 px-6 text-center max-w-5xl mx-auto">
        <div className="p-12 rounded-3xl bg-gradient-to-r from-brand-900/60 via-slate-900 to-indigo-950 border border-brand-500/30 relative overflow-hidden shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Ready to Supercharge Your Learning?
          </h2>
          <p className="mt-4 text-slate-300 text-sm max-w-xl mx-auto">
            Join thousands of students organizing their study materials and acing exams with StudyFlow AI.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/app/dashboard"
              className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-semibold text-sm px-8 py-3.5 rounded-xl shadow-glow-brand hover:scale-105 transition-all"
            >
              Open Live Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-slate-900 py-12 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2 mb-4 sm:mb-0">
          <GraduationCap className="w-4 h-4 text-brand-400" />
          <span className="font-mono text-slate-300 font-bold">StudyFlow AI</span>
          <span>© 2026 Production SaaS</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/showcase" className="hover:text-slate-300 transition-colors">Showcase</Link>
          <a href="#features" className="hover:text-slate-300 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-slate-300 transition-colors">How it works</a>
          <Link to="/app/dashboard" className="hover:text-slate-300 transition-colors">Dashboard</Link>
        </div>
      </footer>
    </div>
  );
};
