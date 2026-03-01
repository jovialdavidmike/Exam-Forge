import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { Question } from '../questions';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Lock } from 'lucide-react';

interface ExamProps {
  questions: Question[];
  duration: number; // in minutes
  realMode: boolean;
  onFinish: (answers: Record<number, string>, timeSpent: number, questionTimes: Record<number, number>) => void;
}

export function Exam({ questions, duration, realMode, onFinish }: ExamProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(duration * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [questionTimes, setQuestionTimes] = useState<Record<number, number>>({});
  
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    startTimeRef.current = Date.now();

    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft]);

  const updateTimeSpent = () => {
    const now = Date.now();
    const elapsed = (now - startTimeRef.current) / 1000;
    const currentQId = questions[currentIndex].id;
    
    setQuestionTimes(prev => ({
      ...prev,
      [currentQId]: (prev[currentQId] || 0) + elapsed
    }));
    
    startTimeRef.current = now;
  };

  const handleFinish = () => {
    if (isSubmitting) return;
    updateTimeSpent(); // Capture time for last question
    setIsSubmitting(true);
    onFinish(answers, duration * 60 - timeLeft, questionTimes);
  };

  const handleNext = () => {
    updateTimeSpent();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (realMode) return;
    updateTimeSpent();
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleAnswer = (option: string) => {
    if (realMode && answers[questions[currentIndex].id]) return; // Prevent changing answer in real mode
    
    setAnswers((prev) => ({
      ...prev,
      [questions[currentIndex].id]: option,
    }));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isAnswered = !!answers[currentQuestion.id];

  return (
    <Layout>
      <div className="flex flex-col h-full">
        {/* Header: Timer & Progress */}
        <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md pb-4 border-b border-slate-800/50 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400 text-sm font-medium">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <div className={`flex items-center gap-2 font-mono font-bold ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-blue-400'}`}>
              <Clock className="w-4 h-4" />
              {formatTime(timeLeft)}
            </div>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full ${realMode ? 'bg-red-500' : 'bg-blue-500'}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          {realMode && (
            <div className="flex items-center justify-center gap-1 mt-2 text-xs text-red-400 font-bold uppercase tracking-wider">
              <Lock className="w-3 h-3" /> Real Exam Mode Active
            </div>
          )}
        </div>

        {/* Question Card */}
        <div className="flex-1 overflow-y-auto pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="mb-6 border-slate-700/50 bg-slate-800/40">
                <div className="mb-4">
                  <span className="inline-block px-2 py-1 rounded text-xs font-bold bg-slate-700 text-slate-300 mb-2">
                    {currentQuestion.subject}
                  </span>
                  <h2 className="text-lg font-medium text-slate-100 leading-relaxed">
                    {currentQuestion.text}
                  </h2>
                </div>

                <div className="space-y-3">
                  {Object.entries(currentQuestion.options).map(([key, value]) => {
                    const isSelected = answers[currentQuestion.id] === key;
                    const isDisabled = realMode && isAnswered && !isSelected;
                    
                    return (
                      <button
                        key={key}
                        onClick={() => handleAnswer(key)}
                        disabled={isDisabled || (realMode && isAnswered)}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-blue-600/20 border-blue-500/50 shadow-lg shadow-blue-900/20'
                            : isDisabled 
                              ? 'opacity-50 cursor-not-allowed border-slate-800 bg-slate-900/50'
                              : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected ? 'bg-blue-500 border-blue-500 text-white' : 'border-slate-600 text-slate-500'
                        }`}>
                          {isSelected && <CheckCircle2 className="w-4 h-4" />}
                          {!isSelected && <span className="text-xs uppercase">{key}</span>}
                        </div>
                        <span className={`text-sm ${isSelected ? 'text-blue-100' : 'text-slate-300'}`}>
                          {value}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Footer */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800/50 flex justify-between items-center max-w-md mx-auto z-30">
          {!realMode ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="w-12 h-12 p-0 flex items-center justify-center rounded-full"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
          ) : (
            <div className="w-12" /> // Spacer
          )}

          {currentIndex === questions.length - 1 ? (
            <Button
              variant="danger"
              onClick={handleFinish}
              className="px-8"
            >
              Submit Exam
            </Button>
          ) : (
            <div className="flex gap-2">
               {/* Jump to next unanswered logic could go here */}
            </div>
          )}

          <Button
            variant={isAnswered ? 'primary' : 'outline'}
            size="sm"
            onClick={handleNext}
            disabled={currentIndex === questions.length - 1}
            className="w-12 h-12 p-0 flex items-center justify-center rounded-full"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </Layout>
  );
}
