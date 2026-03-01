import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { Question } from '../questions';
import { CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';

interface ReviewProps {
  questions: Question[];
  answers: Record<number, string>;
  onBack: () => void;
}

export function Review({ questions, answers, onBack }: ReviewProps) {
  return (
    <Layout title="Review Answers">
      <div className="space-y-4 pb-20">
        {questions.map((q, index) => {
          const userAnswer = answers[q.id];
          const isCorrect = userAnswer === q.correct;
          const isSkipped = !userAnswer;

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`border-l-4 ${isCorrect ? 'border-l-emerald-500' : isSkipped ? 'border-l-slate-500' : 'border-l-red-500'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {q.topic || q.subject} • Q{index + 1}
                  </span>
                  {isCorrect ? (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold uppercase">
                      <CheckCircle2 className="w-4 h-4" /> Correct
                    </span>
                  ) : isSkipped ? (
                    <span className="flex items-center gap-1 text-slate-400 text-xs font-bold uppercase">
                      <XCircle className="w-4 h-4" /> Skipped
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-400 text-xs font-bold uppercase">
                      <XCircle className="w-4 h-4" /> Incorrect
                    </span>
                  )}
                </div>
                
                <h3 className="text-slate-200 font-medium mb-4">{q.text}</h3>

                <div className="space-y-2">
                  {Object.entries(q.options).map(([key, value]) => {
                    const isSelected = userAnswer === key;
                    const isCorrectOption = q.correct === key;
                    
                    let style = "border-slate-700/50 text-slate-400";
                    if (isCorrectOption) {
                      style = "bg-emerald-900/20 border-emerald-500/50 text-emerald-300";
                    } else if (isSelected && !isCorrectOption) {
                      style = "bg-red-900/20 border-red-500/50 text-red-300";
                    }

                    return (
                      <div 
                        key={key} 
                        className={`p-3 rounded-lg border text-sm flex items-start gap-3 ${style}`}
                      >
                        <span className="uppercase font-bold text-xs mt-0.5 opacity-70">{key}</span>
                        <span>{value}</span>
                        {isCorrectOption && <CheckCircle2 className="w-4 h-4 ml-auto text-emerald-500 shrink-0" />}
                        {isSelected && !isCorrectOption && <XCircle className="w-4 h-4 ml-auto text-red-500 shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800/50 flex justify-center max-w-md mx-auto z-20">
        <Button 
          variant="outline"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Results
        </Button>
      </div>
    </Layout>
  );
}
