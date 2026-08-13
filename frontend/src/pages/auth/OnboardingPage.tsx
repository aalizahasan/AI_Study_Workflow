import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { EducationLevel, LearningStyle } from '../../types';
import { Sparkles, Check, ArrowRight, BookOpen, Target, Brain, GraduationCap } from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const { user, updateOnboarding } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('Undergraduate');
  const [major, setMajor] = useState(user?.major || 'Computer Science');
  const [goals, setGoals] = useState<string[]>([
    'Ace Midterm & Final Exams',
    'Master Course Concepts Deeply'
  ]);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>('Visual');

  const educationOptions: EducationLevel[] = ['High School', 'Undergraduate', 'Graduate', 'PhD', 'Self-Learner'];
  const goalOptions = [
    'Ace Midterm & Final Exams',
    'Master Course Concepts Deeply',
    'Prepare for Technical Interviews',
    'Organize & Summarize Lecture Slides',
    'Active Recall with Flashcards & Quizzes'
  ];
  const styleOptions: { style: LearningStyle; desc: string }[] = [
    { style: 'Visual', desc: 'Diagrams, charts, formatted bullet points, and highlighted notes' },
    { style: 'Auditory', desc: 'Conversational AI explanations and Q&A dialogue' },
    { style: 'Reading/Writing', desc: 'Detailed technical breakdowns and written summaries' },
    { style: 'Kinesthetic', desc: 'Interactive practice quizzes and active card flipping' },
    { style: 'Mixed', desc: 'Balanced combination of all learning methods' },
  ];

  const toggleGoal = (g: string) => {
    setGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]);
  };

  const handleFinish = () => {
    updateOnboarding({
      educationLevel,
      major,
      studyGoals: goals,
      learningStyle
    });
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 selection:bg-brand-500 selection:text-white">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden glass-panel">
        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-brand-400" />
            <span className="font-mono text-xs font-bold text-slate-300">StudyFlow Setup</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all ${
                  step === s ? 'w-8 bg-brand-500' : step > s ? 'w-3 bg-brand-700' : 'w-3 bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1: Education & Major */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">Step 1 of 3</span>
              <h2 className="text-xl font-bold text-white mt-1">What are you studying?</h2>
              <p className="text-xs text-slate-400 mt-1">Help us personalize your study workspace context.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Education Level</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {educationOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setEducationLevel(opt)}
                    className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                      educationLevel === opt
                        ? 'bg-brand-600/20 border-brand-500 text-brand-300 shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Field of Study / Major</label>
              <div className="relative">
                <BookOpen className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder="e.g. Computer Science, Neuroscience, Biochemistry"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs py-3 rounded-xl shadow-glow-brand transition-all mt-4"
            >
              Next: Main Goals <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Main Study Goals */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">Step 2 of 3</span>
              <h2 className="text-xl font-bold text-white mt-1">What are your main study goals?</h2>
              <p className="text-xs text-slate-400 mt-1">Select all that apply to your current workflow.</p>
            </div>

            <div className="space-y-2.5">
              {goalOptions.map((g) => {
                const isSelected = goals.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleGoal(g)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-xs font-medium text-left transition-all ${
                      isSelected
                        ? 'bg-brand-600/20 border-brand-500 text-brand-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Target className={`w-4 h-4 ${isSelected ? 'text-brand-400' : 'text-slate-500'}`} />
                      <span>{g}</span>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-brand-400" />}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs py-3 rounded-xl shadow-glow-brand transition-all"
              >
                Next: Learning Style <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Preferred Learning Style */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400">Step 3 of 3</span>
              <h2 className="text-xl font-bold text-white mt-1">Preferred Learning Style</h2>
              <p className="text-xs text-slate-400 mt-1">How do you retain information best?</p>
            </div>

            <div className="space-y-2.5">
              {styleOptions.map((opt) => (
                <button
                  key={opt.style}
                  type="button"
                  onClick={() => setLearningStyle(opt.style)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                    learningStyle === opt.style
                      ? 'bg-brand-600/20 border-brand-500 text-brand-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-brand-400" />
                      {opt.style}
                    </div>
                    {learningStyle === opt.style && <Check className="w-4 h-4 text-brand-400" />}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">{opt.desc}</div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 py-3 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Back
              </button>
              <button
                onClick={handleFinish}
                className="w-2/3 flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-semibold text-xs py-3 rounded-xl shadow-glow-brand hover:opacity-95 transition-all"
              >
                <Sparkles className="w-4 h-4" /> Launch My Workspace
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
