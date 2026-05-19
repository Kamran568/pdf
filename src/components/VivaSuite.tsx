import React, { useState, useEffect } from 'react';
import { VIVA_QUESTIONS } from '../data/questions';
import { VivaQuestion } from '../types';
import { Search, Compass, BookOpen, CheckCircle, AlertCircle, ArrowLeft, ArrowRight, RotateCcw, Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const VivaSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'study' | 'quiz'>('study');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Study Flashcard State
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz States
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<{ question: VivaQuestion; options: string[] }[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]); // true if correct, false if wrong
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Categories configurations
  const categories = [
    { key: 'all', label: 'All Fields' },
    { key: 'basics', label: 'LaTeX Foundations' },
    { key: 'packages', label: 'Preamble Packages' },
    { key: 'equations', label: 'Equations & Math' },
    { key: 'tables-figures', label: 'Tables & subfigures' },
    { key: 'algorithms-tikz', label: 'TikZ & Pseudocode' },
  ];

  // Filtering flashcard records
  const filteredQuestions = VIVA_QUESTIONS.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Keep index within bounds of filtered items
  useEffect(() => {
    setFlashcardIndex(0);
    setIsFlipped(false);
  }, [searchQuery, selectedCategory]);

  const handleNextCard = () => {
    if (filteredQuestions.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setFlashcardIndex((prev) => (prev + 1) % filteredQuestions.length);
    }, 150);
  };

  const handlePrevCard = () => {
    if (filteredQuestions.length === 0) return;
    setIsFlipped(false);
    setTimeout(() => {
      setFlashcardIndex((prev) => (prev - 1 + filteredQuestions.length) % filteredQuestions.length);
    }, 150);
  };

  // Prepare interactive randomized Multiple Choice Options
  const startQuiz = () => {
    // Pick 5 random questions
    const shuffledList = [...VIVA_QUESTIONS].sort(() => 0.5 - Math.random());
    const chosen = shuffledList.slice(0, 5);

    // Compile options for each chosen
    const quizCompiled = chosen.map((q) => {
      // Pick 3 random wrong answers of different categories
      const wrongCandidates = VIVA_QUESTIONS
        .filter(wrong => wrong.id !== q.id)
        .map(wrong => wrong.answer);
      const shuffledWrong = wrongCandidates.sort(() => 0.5 - Math.random());
      
      const distractorAnswers = shuffledWrong.slice(0, 3);
      const allOpts = [...distractorAnswers, q.answer].sort(() => 0.5 - Math.random());

      return {
        question: q,
        options: allOpts
      };
    });

    setQuizQuestions(quizCompiled);
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setQuizAnswers([]);
    setQuizCompleted(false);
    setQuizStarted(true);
  };

  const handleAnswerSelect = (opt: string) => {
    if (selectedAnswer !== null) return; // Answer already lock
    setSelectedAnswer(opt);
    
    const isCorrect = opt === quizQuestions[currentQuizIndex].question.answer;
    setQuizAnswers(prev => [...prev, isCorrect]);

    if (isCorrect) {
      // Small sparkle effect
      confetti({
        particleCount: 20,
        spread: 40,
        origin: { y: 0.8 }
      });
    }
  };

  const handleNextQuiz = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizCompleted(true);
      // Main celebration burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const scoreCount = quizAnswers.filter(a => a).length;
  const currentCard = filteredQuestions[flashcardIndex];

  return (
    <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-150/50 space-y-6">
      {/* Upper Navigation Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/55 pb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-600 animate-pulse" />
            Viva-Voce Exam Companion
          </h3>
          <p className="text-xs text-slate-400">Master all syllabus Q&As via interactive flashcards or quiz trials</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('study')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all ${
              activeTab === 'study' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Study Deck
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('quiz');
              setQuizStarted(false);
              setQuizCompleted(false);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all ${
              activeTab === 'quiz' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Mock Assessment
          </button>
        </div>
      </div>

      {activeTab === 'study' ? (
        <div className="space-y-6">
          {/* Controls Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Bar */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                id="study-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keywords..."
                className="w-full text-xs pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              />
            </div>

            {/* Slide filters */}
            <div className="md:col-span-8 flex flex-wrap gap-1.5 overflow-x-auto py-1">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.key
                      ? 'bg-cyan-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Flashcard Render Module */}
          {filteredQuestions.length > 0 && currentCard ? (
            <div className="flex flex-col items-center py-6 space-y-6">
              {/* Animated Flipping Card */}
              <button
                type="button"
                onClick={() => setIsFlipped(!isFlipped)}
                style={{ perspective: '1000px' }}
                className="w-full max-w-xl h-64 relative focus:outline-none cursor-pointer group text-left block"
              >
                <div
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                  className="w-full h-full duration-500 relative transition-transform"
                >
                  {/* Front Side: Question */}
                  <div
                    style={{ backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 bg-white border border-slate-150 rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-500 bg-cyan-50 px-2.5 py-1 rounded-md">
                        {categories.find(c => c.key === currentCard.category)?.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 font-bold">Question #{currentCard.id}</span>
                    </div>
                    <div className="flex-1 flex items-center">
                      <h4 className="text-sm md:text-base font-bold text-slate-800 leading-snug">
                        {currentCard.question}
                      </h4>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold border-t border-slate-50 pt-3">
                      <span>Click Card to reveal answer</span>
                      <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                    </div>
                  </div>

                  {/* Back Side: Answer */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)'
                    }}
                    className="absolute inset-0 bg-cyan-700 border border-cyan-800 rounded-3xl p-8 flex flex-col justify-between shadow-lg text-white"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-600/50 px-2.5 py-1 rounded-md">
                        Answer Key
                      </span>
                      <span className="font-mono text-[10px] text-cyan-200">Question #{currentCard.id}</span>
                    </div>
                    <div className="flex-1 flex items-center overflow-y-auto my-2 py-1 pr-1 scrollbar-thin">
                      <p className="text-xs md:text-sm leading-relaxed text-cyan-50 font-medium">
                        {currentCard.answer}
                      </p>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-cyan-200/80 font-semibold border-t border-cyan-600/50 pt-3">
                      <span>Click Card to flip back</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </button>

              {/* Navigation Indicators */}
              <div className="flex items-center gap-6 select-none">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm cursor-pointer hover:border-slate-350"
                  aria-label="Previous Flashcard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-slate-400">
                  {flashcardIndex + 1} of {filteredQuestions.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-sm cursor-pointer hover:border-slate-350"
                  aria-label="Next Flashcard"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center space-y-3">
              <p className="text-slate-400 text-xs">No questions match your current filters.</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="text-xs font-bold text-cyan-600 hover:text-cyan-700 underline"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Trial Module */
        <div className="max-w-xl mx-auto py-4">
          {!quizStarted ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center space-y-6">
              <div className="w-16 h-16 bg-cyan-50 text-cyan-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold border border-cyan-100">
                ⭐
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 text-sm">Interactive Lab Quiz Challenge</h4>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                  Evaluate your preparation for the practical lab exam. We will assemble 5 randomized multiple-choice questions to query your LaTeX expertise.
                </p>
              </div>
              <button
                type="button"
                onClick={startQuiz}
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs tracking-wider transition-all cursor-pointer shadow-sm"
              >
                Initiate Mock Exam
              </button>
            </div>
          ) : quizCompleted ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center space-y-6">
              <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold border border-yellow-150 animate-bounce">
                👑
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 text-sm">Trial Completed!</h4>
                <p className="text-xs text-slate-400">Review your final assessment scoring metrics below</p>
              </div>

              {/* Grid feedback */}
              <div className="p-4 bg-slate-50 rounded-xl grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Final Rank</p>
                  <p className="font-bold text-slate-800 text-base">{scoreCount >= 4 ? 'LaTeX Master' : 'Scholar'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Score Ratio</p>
                  <p className="font-bold text-cyan-650 text-base">{scoreCount} / 5</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs cursor-pointer transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => setQuizStarted(false)}
                  className="flex-1 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs cursor-pointer transition-all shadow-sm"
                >
                  Return
                </button>
              </div>
            </div>
          ) : (
            /* Active Loop rendering */
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
              {/* Header metrics */}
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                <span>Assessment Status</span>
                <span>Question {currentQuizIndex + 1} of 5</span>
              </div>

              {/* Progress tracking dots */}
              <div className="flex gap-1.5 h-1">
                {Array.from({ length: 5 }).map((_, i) => {
                  let barColor = 'bg-slate-100';
                  if (i < currentQuizIndex) {
                    barColor = quizAnswers[i] ? 'bg-green-500' : 'bg-red-500';
                  } else if (i === currentQuizIndex) {
                    barColor = selectedAnswer !== null ? (selectedAnswer === quizQuestions[currentQuizIndex].question.answer ? 'bg-green-500 animate-pulse' : 'bg-red-500 animate-pulse') : 'bg-cyan-500';
                  }
                  return <div key={i} className={`flex-1 rounded-full ${barColor}`} />;
                })}
              </div>

              {/* Question Text */}
              <div className="py-2">
                <h4 className="text-slate-800 text-sm md:text-base font-bold leading-snug">
                  {quizQuestions[currentQuizIndex].question.question}
                </h4>
              </div>

              {/* Options lists */}
              <div className="space-y-2.5">
                {quizQuestions[currentQuizIndex].options.map((opt, oIdx) => {
                  const isAnswered = selectedAnswer !== null;
                  const isThisSelected = selectedAnswer === opt;
                  const isCorrectAnswer = opt === quizQuestions[currentQuizIndex].question.answer;

                  let cardStyle = 'hover:bg-slate-50 border-slate-150';
                  let icon = null;

                  if (isAnswered) {
                    if (isCorrectAnswer) {
                      cardStyle = 'bg-green-50/70 border-green-500 text-green-800';
                      icon = <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />;
                    } else if (isThisSelected) {
                      cardStyle = 'bg-red-50/70 border-red-400 text-red-800';
                      icon = <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />;
                    } else {
                      cardStyle = 'opacity-50 border-slate-100';
                    }
                  }

                  return (
                    <button
                      type="button"
                      key={oIdx}
                      disabled={isAnswered}
                      onClick={() => handleAnswerSelect(opt)}
                      className={`w-full p-4 rounded-xl border text-xs leading-relaxed text-left flex items-start justify-between gap-3 font-medium transition-all ${cardStyle}`}
                    >
                      <span>{opt}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              {/* Lower Controls */}
              {selectedAnswer !== null && (
                <div className="pt-4 border-t border-slate-50 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs tracking-wider transition-all duration-150 cursor-pointer shadow-sm"
                  >
                    {currentQuizIndex < 4 ? 'Continue' : 'Compile Trial Result'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
