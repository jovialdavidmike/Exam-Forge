import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { Subject } from '../questions';
import { BookOpen, Clock, Trophy, CheckCircle2, Circle, Zap, AlertTriangle } from 'lucide-react';

interface HomeProps {
  onStartExam: (subjects: Subject[], duration: number, realMode: boolean) => void;
  highScore: number;
}

const SUBJECTS: Subject[] = ['Biology', 'Chemistry', 'Physics', 'English'];

export function Home({ onStartExam, highScore }: HomeProps) {
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>(['English']);
  const [duration, setDuration] = useState(120);
  const [realMode, setRealMode] = useState(false);

  const toggleSubject = (subject: Subject) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(prev => prev.filter(s => s !== subject));
    } else {
      setSelectedSubjects(prev => [...prev, subject]);
    }
  };

  const handleStart = () => {
    if (selectedSubjects.length === 0) return;
    onStartExam(selectedSubjects, duration, realMode);
  };

  return (
    <Layout title="ExamForge">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 pb-20"
      >
        {/* High Score Card */}
        <Card className="bg-gradient-to-br from-blue-900/50 to-slate-900/50 border-blue-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">High Score</p>
              <h2 className="text-4xl font-bold text-white mt-1">{highScore}%</h2>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-full">
              <Trophy className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </Card>

        {/* Real Exam Mode Toggle */}
        <div 
          onClick={() => setRealMode(!realMode)}
          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
            realMode 
              ? 'bg-red-900/20 border-red-500/50 shadow-lg shadow-red-900/10' 
              : 'bg-slate-800/30 border-slate-700 hover:bg-slate-800/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${realMode ? 'bg-red-500/20' : 'bg-slate-700/50'}`}>
              <Zap className={`w-5 h-5 ${realMode ? 'text-red-400' : 'text-slate-400'}`} />
            </div>
            <div>
              <h3 className={`font-bold ${realMode ? 'text-red-400' : 'text-slate-200'}`}>Real Exam Mode</h3>
              <p className="text-xs text-slate-400">No back button, strict timing</p>
            </div>
          </div>
          <div className={`w-12 h-6 rounded-full relative transition-colors ${realMode ? 'bg-red-500' : 'bg-slate-700'}`}>
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${realMode ? 'left-7' : 'left-1'}`} />
          </div>
        </div>

        {/* Subject Selection */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            Select Subjects
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {SUBJECTS.map((subject) => {
              const isSelected = selectedSubjects.includes(subject);
              return (
                <motion.button
                  key={subject}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleSubject(subject)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    isSelected 
                      ? 'bg-emerald-900/30 border-emerald-500/50 shadow-lg shadow-emerald-900/20' 
                      : 'bg-slate-800/30 border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`font-medium ${isSelected ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {subject}
                  </span>
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Duration Selection */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            Exam Duration
          </h3>
          <div className="flex gap-3">
            {[30, 60, 90, 120].map((time) => (
              <button
                key={time}
                onClick={() => setDuration(time)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  duration === time
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {time}m
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-4">
          <Button 
            onClick={handleStart}
            disabled={selectedSubjects.length === 0}
            className={`w-full py-4 text-lg shadow-xl ${realMode ? 'bg-red-600 hover:bg-red-700 shadow-red-900/20' : 'shadow-blue-900/20'}`}
          >
            {realMode ? 'Start Real Exam' : 'Start Practice'}
          </Button>
          {selectedSubjects.length === 0 && (
            <p className="text-red-400 text-sm text-center mt-2">
              Please select at least one subject.
            </p>
          )}
        </div>
      </motion.div>
    </Layout>
  );
}
