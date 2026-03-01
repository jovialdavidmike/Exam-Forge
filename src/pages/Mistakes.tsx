import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { questions } from '../questions';
import { AlertCircle, Trash2, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

export function Mistakes() {
  const [mistakeIds, setMistakeIds] = useState<number[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    const savedMistakes = localStorage.getItem('jamb_cbt_mistakes');
    if (savedMistakes) {
      setMistakeIds(JSON.parse(savedMistakes));
    }
  }, []);

  const handleClearMistakes = () => {
    localStorage.removeItem('jamb_cbt_mistakes');
    setMistakeIds([]);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setSelectedOption(null);
  };

  const handleNext = () => {
    if (currentQuestionIndex < mistakeIds.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowAnswer(false);
      setSelectedOption(null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowAnswer(false);
      setSelectedOption(null);
    }
  };

  const handleAnswer = (option: string) => {
    if (showAnswer) return;
    setSelectedOption(option);
    setShowAnswer(true);
  };

  if (mistakeIds.length === 0) {
    return (
      <Layout title="Mistake Bank">
        <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
          <div className="bg-slate-800/50 p-6 rounded-full mb-6 border border-slate-700/50">
            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Great Job!</h2>
          <p className="text-slate-400 max-w-xs">
            You don't have any saved mistakes yet. Keep practicing and learn from your errors here.
          </p>
        </div>
      </Layout>
    );
  }

  const currentQuestionId = mistakeIds[currentQuestionIndex];
  const question = questions.find(q => q.id === currentQuestionId);

  if (!question) return null;

  const isCorrect = selectedOption === question.correct;

  return (
    <Layout title="Mistake Bank">
      <div className="space-y-6 pb-24">
        <div className="flex items-center justify-between px-2">
          <span className="text-sm font-medium text-slate-400">
            Mistake {currentQuestionIndex + 1} of {mistakeIds.length}
          </span>
          <button 
            onClick={handleClearMistakes}
            className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 px-3 py-1.5 bg-red-900/20 rounded-lg border border-red-500/20 transition-colors"
          >
            <Trash2 className="w-3 h-3" /> Clear All
          </button>
        </div>

        <motion.div
          key={currentQuestionId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="border-slate-700/50 bg-slate-800/40">
            <div className="mb-4">
              <span className="inline-block px-2 py-1 rounded text-xs font-bold bg-slate-700 text-slate-300 mb-2 uppercase tracking-wider">
                {question.subject}
              </span>
              <h2 className="text-lg font-medium text-slate-100 leading-relaxed">
                {question.text}
              </h2>
            </div>

            <div className="space-y-3">
              {Object.entries(question.options).map(([key, value]) => {
                let style = "bg-slate-800/50 border-slate-700/50 text-slate-300 hover:bg-slate-800";
                
                if (showAnswer) {
                  if (key === question.correct) {
                    style = "bg-emerald-900/20 border-emerald-500/50 text-emerald-300";
                  } else if (key === selectedOption) {
                    style = "bg-red-900/20 border-red-500/50 text-red-300";
                  } else {
                    style = "opacity-50 border-slate-800 text-slate-500";
                  }
                }

                return (
                  <button
                    key={key}
                    onClick={() => handleAnswer(key)}
                    disabled={showAnswer}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${style}`}
                  >
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      showAnswer && key === question.correct ? 'bg-emerald-500 border-emerald-500 text-white' :
                      showAnswer && key === selectedOption ? 'bg-red-500 border-red-500 text-white' :
                      'border-slate-600 text-slate-500'
                    }`}>
                      {showAnswer && key === question.correct ? <CheckCircle2 className="w-4 h-4" /> :
                       showAnswer && key === selectedOption ? <XCircle className="w-4 h-4" /> :
                       <span className="text-xs uppercase">{key}</span>}
                    </div>
                    <span className="text-sm">{value}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Feedback Area */}
        {showAnswer && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-red-900/20 border-red-500/30'}`}
          >
            <div className="flex items-center gap-2 mb-1">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
              <h3 className={`font-bold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                {isCorrect ? 'Correct!' : 'Incorrect'}
              </h3>
            </div>
            <p className="text-sm text-slate-300 ml-7">
              {isCorrect ? "Great job! You've mastered this one." : `The correct answer is option ${question.correct.toUpperCase()}.`}
            </p>
          </motion.div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800/50 flex justify-between items-center max-w-md mx-auto z-20">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </Button>
        
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {currentQuestionIndex + 1} / {mistakeIds.length}
        </span>

        <Button
          variant="primary"
          size="sm"
          onClick={handleNext}
          disabled={currentQuestionIndex === mistakeIds.length - 1}
        >
          Next Mistake
        </Button>
      </div>
    </Layout>
  );
}
