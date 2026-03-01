import { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { BarChart2, Clock, Target, Zap } from 'lucide-react';

interface PerformanceData {
  totalExams: number;
  averageScore: number;
  bestScore: number;
  totalTimeSpent: number; // in minutes
  weakTopics: string[];
}

export function Performance() {
  const [data, setData] = useState<PerformanceData>({
    totalExams: 0,
    averageScore: 0,
    bestScore: 0,
    totalTimeSpent: 0,
    weakTopics: [],
  });

  useEffect(() => {
    // In a real app, this would be aggregated from stored exam results.
    // For now, we'll simulate or read from a simple stored summary if available.
    const storedData = localStorage.getItem('jamb_cbt_performance');
    if (storedData) {
      setData(JSON.parse(storedData));
    } else {
      // Fallback to high score for best score
      const highScore = localStorage.getItem('jamb_cbt_highscore');
      if (highScore) {
        setData(prev => ({ ...prev, bestScore: parseInt(highScore, 10) }));
      }
    }
  }, []);

  return (
    <Layout title="Performance">
      <div className="space-y-6 pb-20">
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-slate-800/50 border-slate-700/50 p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-blue-500/20 p-3 rounded-full mb-2">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">{data.bestScore}%</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Best Score</span>
          </Card>
          
          <Card className="bg-slate-800/50 border-slate-700/50 p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-emerald-500/20 p-3 rounded-full mb-2">
              <Zap className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-2xl font-bold text-white">{data.totalExams}</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Exams Taken</span>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700/50 p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-purple-500/20 p-3 rounded-full mb-2">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-2xl font-bold text-white">{Math.round(data.totalTimeSpent / 60)}h</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Study Time</span>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700/50 p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-orange-500/20 p-3 rounded-full mb-2">
              <BarChart2 className="w-6 h-6 text-orange-400" />
            </div>
            <span className="text-2xl font-bold text-white">{data.averageScore}%</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider">Avg. Score</span>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-200 px-2">Weak Areas</h3>
          {data.weakTopics.length > 0 ? (
            <div className="grid gap-3">
              {data.weakTopics.map((topic, index) => (
                <div key={index} className="bg-red-900/10 border border-red-500/20 rounded-xl p-4 flex items-center justify-between">
                  <span className="font-medium text-red-300">{topic}</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Needs Practice</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-slate-800/30 rounded-xl border border-slate-700/30">
              <p className="text-slate-400">No weak topics detected yet. Keep practicing!</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
