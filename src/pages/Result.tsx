import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { Question } from '../questions';
import { Trophy, Clock, Target, RotateCcw, BookOpen, AlertTriangle, Zap, BarChart2 } from 'lucide-react';

interface ResultProps {
  questions: Question[];
  answers: Record<number, string>;
  timeSpent: number;
  questionTimes: Record<number, number>;
  onRetry: () => void;
  onReview: () => void;
  onPracticeWeak: (topics: string[]) => void;
}

export function Result({ questions, answers, timeSpent, questionTimes, onRetry, onReview, onPracticeWeak }: ResultProps) {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [subjectScores, setSubjectScores] = useState<Record<string, { correct: number; total: number }>>({});
  const [weakTopics, setWeakTopics] = useState<string[]>([]);
  const [analytics, setAnalytics] = useState({
    avgTime: 0,
    fastest: 0,
    slowest: 0,
  });

  useEffect(() => {
    let correctCount = 0;
    const newSubjectScores: Record<string, { correct: number; total: number }> = {};
    const mistakes: number[] = [];

    questions.forEach((q) => {
      const isCorrect = answers[q.id] === q.correct;
      if (isCorrect) {
        correctCount++;
      } else {
        mistakes.push(q.id);
      }
      
      const topicKey = q.topic || q.subject;
      if (!newSubjectScores[topicKey]) {
        newSubjectScores[topicKey] = { correct: 0, total: 0 };
      }
      newSubjectScores[topicKey].total++;
      if (isCorrect) newSubjectScores[topicKey].correct++;
    });

    const percentage = Math.round((correctCount / questions.length) * 100);
    setScore(percentage);
    setSubjectScores(newSubjectScores);

    // Weak Topics
    const weak = Object.keys(newSubjectScores).filter(topic => {
      const { correct, total } = newSubjectScores[topic];
      return (correct / total) < 0.5;
    });
    setWeakTopics(weak);

    // High Score
    const savedHighScore = localStorage.getItem('jamb_cbt_highscore');
    const currentHigh = savedHighScore ? parseInt(savedHighScore, 10) : 0;
    if (percentage > currentHigh) {
      localStorage.setItem('jamb_cbt_highscore', percentage.toString());
      setHighScore(percentage);
    } else {
      setHighScore(currentHigh);
    }

    // Save Mistakes
    const savedMistakes = JSON.parse(localStorage.getItem('jamb_cbt_mistakes') || '[]');
    const newMistakes = [...new Set([...savedMistakes, ...mistakes])];
    localStorage.setItem('jamb_cbt_mistakes', JSON.stringify(newMistakes));

    // Update Performance Data
    const perfData = JSON.parse(localStorage.getItem('jamb_cbt_performance') || '{"totalExams":0,"averageScore":0,"bestScore":0,"totalTimeSpent":0,"weakTopics":[]}');
    perfData.totalExams++;
    perfData.totalTimeSpent += timeSpent;
    perfData.bestScore = Math.max(perfData.bestScore, percentage);
    // Simple moving average for score
    perfData.averageScore = Math.round(((perfData.averageScore * (perfData.totalExams - 1)) + percentage) / perfData.totalExams);
    // Merge weak topics
    perfData.weakTopics = [...new Set([...perfData.weakTopics, ...weak])];
    localStorage.setItem('jamb_cbt_performance', JSON.stringify(perfData));

    // Analytics
    const times = Object.values(questionTimes);
    if (times.length > 0) {
      const totalTime = times.reduce((a, b) => a + b, 0);
      setAnalytics({
        avgTime: Math.round(totalTime / times.length),
        fastest: Math.round(Math.min(...times)),
        slowest: Math.round(Math.max(...times)),
      });
    }

  }, [questions, answers, timeSpent, questionTimes]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins}m ${secs}s`;
  };

  return (
    <Layout title="Exam Results">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6 pb-32"
      >
        {/* Score Card */}
        <Card className="text-center bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <div className="mb-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-800 border-4 border-blue-500 shadow-lg shadow-blue-500/20 mb-4">
              <span className="text-4xl font-bold text-white">{score}%</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              {score >= 70 ? 'Excellent!' : score >= 50 ? 'Good Job!' : 'Keep Practicing!'}
            </h2>
            <p className="text-slate-400 mt-1">
              You answered {Math.round((score / 100) * questions.length)} out of {questions.length} questions correctly.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 border-t border-slate-700/50 pt-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1 text-emerald-400">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">High Score</div>
              <div className="font-bold text-white">{highScore}%</div>
            </div>
            <div className="text-center border-l border-slate-700/50 border-r">
              <div className="flex items-center justify-center mb-1 text-blue-400">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Time</div>
              <div className="font-bold text-white">{formatTime(timeSpent)}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-1 text-purple-400">
                <Target className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">Accuracy</div>
              <div className="font-bold text-white">{score}%</div>
            </div>
          </div>
        </Card>

        {/* Analytics Card */}
        <Card className="bg-slate-800/30 border-slate-700/30">
          <div className="flex items-center gap-2 mb-4 text-blue-400">
            <BarChart2 className="w-5 h-5" />
            <h3 className="font-semibold">Time Analytics</h3>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-900/50 p-3 rounded-lg">
              <div className="text-xs text-slate-500 uppercase mb-1">Avg / Q</div>
              <div className="font-bold text-slate-200">{analytics.avgTime}s</div>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-lg">
              <div className="text-xs text-slate-500 uppercase mb-1">Fastest</div>
              <div className="font-bold text-emerald-400">{analytics.fastest}s</div>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-lg">
              <div className="text-xs text-slate-500 uppercase mb-1">Slowest</div>
              <div className="font-bold text-red-400">{analytics.slowest}s</div>
            </div>
          </div>
        </Card>

        {/* Weak Topic Analysis */}
        {weakTopics.length > 0 && (
          <Card className="border-red-500/20 bg-red-900/10">
            <div className="flex items-center gap-2 mb-4 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-semibold">Weak Topics Detected</h3>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              You scored below 50% in the following areas. We recommend focusing your practice here.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {weakTopics.map(topic => (
                <span key={topic} className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-xs font-medium border border-red-500/30">
                  {topic}
                </span>
              ))}
            </div>
            <Button 
              variant="danger" 
              size="sm" 
              onClick={() => onPracticeWeak(weakTopics)}
              className="w-full"
            >
              Practice Weak Topics
            </Button>
          </Card>
        )}

        {/* Subject Breakdown */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-200">Performance Breakdown</h3>
          <div className="grid gap-3">
            {(Object.entries(subjectScores) as [string, { correct: number; total: number }][]).map(([subject, data]) => {
              const { correct, total } = data;
              if (total === 0) return null;
              const percentage = Math.round((correct / total) * 100);
              return (
                <div key={subject} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-200">{subject}</h4>
                    <p className="text-xs text-slate-400">{correct}/{total} Correct</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${percentage >= 50 ? 'bg-emerald-500' : 'bg-red-500'}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className={`text-sm font-bold ${percentage >= 50 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800/50 flex flex-col gap-3 max-w-md mx-auto z-20">
          <Button 
            variant="secondary"
            onClick={onReview}
            className="w-full py-3 text-lg flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            Review Answers
          </Button>
          <Button 
            onClick={onRetry}
            className="w-full py-3 text-lg shadow-xl shadow-blue-900/20 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </Button>
        </div>
      </motion.div>
    </Layout>
  );
}
