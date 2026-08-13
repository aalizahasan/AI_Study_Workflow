import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { aiEngine } from '../../services/aiEngine';
import { Quiz, QuizQuestion, QuizAttempt, QuestionType, QuizDifficulty } from '../../types';
import { 
  HelpCircle, Sparkles, Clock, CheckCircle2, XCircle, ArrowRight, 
  ArrowLeft, RefreshCw, Trophy, AlertTriangle, BookOpen 
} from 'lucide-react';

export const QuizGeneratorPage: React.FC = () => {
  const { documents, quizzes, addQuiz, addQuizAttempt } = useWorkspace();

  const [activeTab, setActiveTab] = useState<'create' | 'runner' | 'results'>('create');

  // Creation config
  const [selectedDocId, setSelectedDocId] = useState(documents[0]?.id || '');
  const [numQuestions, setNumQuestions] = useState<number>(5);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>('medium');
  const [questionTypes, setQuestionTypes] = useState<QuestionType[]>(['mcq', 'tf']);
  const [loading, setLoading] = useState(false);

  // Active Quiz State
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(quizzes[0] || null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState<number>(300); // 5 mins
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Results State
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);

  useEffect(() => {
    let timer: any;
    if (activeTab === 'runner' && isTimerRunning && timeRemaining > 0) {
      timer = setInterval(() => setTimeRemaining((t) => t - 1), 1000);
    } else if (timeRemaining === 0 && activeTab === 'runner') {
      handleSubmitQuiz();
    }
    return () => clearInterval(timer);
  }, [activeTab, isTimerRunning, timeRemaining]);

  const toggleType = (t: QuestionType) => {
    setQuestionTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const handleGenerateQuiz = async () => {
    setLoading(true);
    const doc = documents.find((d) => d.id === selectedDocId) || documents[0];
    const generatedQuestions = await aiEngine.generateQuiz({
      documentTitle: doc.title,
      numQuestions,
      difficulty,
      types: questionTypes
    });

    const newQuiz: Quiz = {
      id: `quiz_${Date.now()}`,
      title: `${doc.title.slice(0, 30)} Mastery Quiz`,
      documentId: doc.id,
      numQuestions: generatedQuestions.length,
      difficulty,
      questionTypes,
      createdAt: new Date().toISOString().split('T')[0],
      questions: generatedQuestions
    };

    addQuiz(newQuiz);
    setCurrentQuiz(newQuiz);
    setQuestionIdx(0);
    setUserAnswers({});
    setTimeRemaining(numQuestions * 60);
    setLoading(false);
    setActiveTab('runner');
  };

  const handleSelectAnswer = (qId: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [qId]: answer }));
  };

  const handleSubmitQuiz = () => {
    if (!currentQuiz) return;
    setIsTimerRunning(false);

    let score = 0;
    const weakTopicsSet = new Set<string>();

    currentQuiz.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        score += 1;
      } else {
        weakTopicsSet.add(q.topic);
      }
    });

    const attempt: QuizAttempt = {
      id: `att_${Date.now()}`,
      quizId: currentQuiz.id,
      quizTitle: currentQuiz.title,
      score,
      totalQuestions: currentQuiz.questions.length,
      date: new Date().toISOString().split('T')[0],
      timeSpentMinutes: Math.round(((numQuestions * 60 - timeRemaining) / 60) * 10) / 10,
      userAnswers,
      weakTopics: Array.from(weakTopicsSet),
      recommendations: [
        'Review the Write-Ahead Logging and Strict 2PL section',
        'Re-read Chapter 14 section on Isolation levels'
      ]
    };

    addQuizAttempt(attempt);
    setLastAttempt(attempt);
    setActiveTab('results');
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-brand-400" /> AI Quiz Generator & Runner
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate custom AI quizzes from study material to enforce active recall.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'create'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-slate-900 border border-slate-800 text-slate-400'
            }`}
          >
            Create New Quiz
          </button>
          {currentQuiz && (
            <button
              onClick={() => setActiveTab('runner')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'runner'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-900 border border-slate-800 text-slate-400'
              }`}
            >
              Active Quiz
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: CREATE QUIZ FORM */}
      {activeTab === 'create' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6 shadow-sm">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" /> Configure AI Quiz
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Source Document</label>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Number of Questions</label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 20, 30].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNumQuestions(n)}
                    className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                      numQuestions === n
                        ? 'bg-brand-600 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">Difficulty Level</label>
              <div className="grid grid-cols-4 gap-2">
                {(['easy', 'medium', 'hard', 'mixed'] as QuizDifficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`py-2 rounded-xl text-xs font-semibold border capitalize transition-all ${
                      difficulty === d
                        ? 'bg-brand-600 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Question Types</label>
            <div className="flex flex-wrap gap-3">
              {[
                { type: 'mcq' as const, label: 'Multiple Choice (MCQ)' },
                { type: 'tf' as const, label: 'True / False' },
                { type: 'short' as const, label: 'Short Answer' },
              ].map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => toggleType(item.type)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    questionTypes.includes(item.type)
                      ? 'bg-brand-600/20 border-brand-500 text-brand-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateQuiz}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-xs font-semibold py-3.5 rounded-xl shadow-glow-brand hover:opacity-95 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Generating Grounded Quiz...' : 'Generate Quiz Now'}
          </button>
        </div>
      )}

      {/* TAB 2: QUIZ RUNNER INTERFACE */}
      {activeTab === 'runner' && currentQuiz && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto space-y-6 shadow-2xl">
          {/* Runner Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-400 bg-brand-950 px-2 py-0.5 rounded border border-brand-800">
                {currentQuiz.difficulty} Difficulty
              </span>
              <h2 className="text-sm font-bold text-white mt-1">{currentQuiz.title}</h2>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-800/50">
              <Clock className="w-4 h-4" />
              <span>
                {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Question {questionIdx + 1} of {currentQuiz.questions.length}</span>
              <span>{Math.round(((questionIdx + 1) / currentQuiz.questions.length) * 100)}% Completed</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
              <div
                className="h-full bg-brand-500 transition-all duration-300"
                style={{ width: `${((questionIdx + 1) / currentQuiz.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Question Box */}
          {(() => {
            const q = currentQuiz.questions[questionIdx];
            if (!q) return null;
            return (
              <div className="space-y-6 pt-2">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm font-bold leading-relaxed">
                  <span className="text-brand-400 font-mono mr-2">Q{questionIdx + 1}.</span>
                  {q.text}
                </div>

                {/* Options */}
                <div className="space-y-2.5">
                  {q.options?.map((opt, oIdx) => {
                    const isSelected = userAnswers[q.id] === opt;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectAnswer(q.id, opt)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border text-xs font-medium text-left transition-all ${
                          isSelected
                            ? 'bg-brand-600/20 border-brand-500 text-brand-300 shadow-sm'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span>{opt}</span>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected ? 'border-brand-400 bg-brand-500' : 'border-slate-700'
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                  <button
                    onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
                    disabled={questionIdx === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30"
                  >
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>

                  {questionIdx === currentQuiz.questions.length - 1 ? (
                    <button
                      onClick={handleSubmitQuiz}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
                    >
                      Submit Quiz <CheckCircle2 className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setQuestionIdx((i) => Math.min(currentQuiz.questions.length - 1, i + 1))}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-sm transition-all"
                    >
                      Next Question <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB 3: QUIZ RESULTS & REVISION BREAKDOWN */}
      {activeTab === 'results' && lastAttempt && currentQuiz && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto space-y-8 shadow-2xl">
          {/* Results Score Banner */}
          <div className="text-center py-6 bg-gradient-to-r from-brand-950/80 via-slate-900 to-indigo-950 border border-brand-500/30 rounded-2xl relative overflow-hidden">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce" />
            <h2 className="text-2xl font-extrabold text-white">Quiz Completed!</h2>
            <div className="mt-3 text-4xl font-extrabold text-brand-300">
              {lastAttempt.score} / {lastAttempt.totalQuestions}{' '}
              <span className="text-sm text-slate-400 font-normal">
                ({Math.round((lastAttempt.score / lastAttempt.totalQuestions) * 100)}%)
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-1">Time Spent: {lastAttempt.timeSpentMinutes} minutes</div>
          </div>

          {/* Answer Breakdown */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Detailed Answer Explanations</h3>
            {currentQuiz.questions.map((q, idx) => {
              const uAns = lastAttempt.userAnswers[q.id];
              const isCorrect = uAns === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border space-y-2 text-xs ${
                    isCorrect
                      ? 'bg-emerald-950/30 border-emerald-800/40 text-emerald-200'
                      : 'bg-rose-950/30 border-rose-800/40 text-rose-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-2">
                      {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-rose-400" />}
                      Q{idx + 1}: {q.text}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                      Topic: {q.topic}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    <span className="font-semibold text-slate-400">Your Answer:</span> {uAns || 'No Answer'}
                  </div>
                  {!isCorrect && (
                    <div className="text-[11px] font-semibold text-emerald-300">
                      Correct Answer: {q.correctAnswer}
                    </div>
                  )}
                  <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/60 leading-relaxed italic">
                    💡 Explanation: {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Weak Topics & Revision */}
          {lastAttempt.weakTopics.length > 0 && (
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/40 space-y-2 text-xs">
              <h4 className="font-bold text-amber-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Recommended Revision Areas
              </h4>
              <ul className="list-disc list-inside text-slate-300 space-y-1">
                {lastAttempt.weakTopics.map((wt, i) => (
                  <li key={i}>{wt}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('create')}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-6 py-3 rounded-xl shadow-glow-brand transition-all"
            >
              <RefreshCw className="w-4 h-4" /> Take Another Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
