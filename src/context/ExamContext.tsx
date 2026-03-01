import { createContext, useContext, useState, ReactNode } from 'react';
import { Question, Subject } from '../questions';

interface ExamConfig {
  subjects: Subject[];
  duration: number;
  realMode: boolean;
}

interface ExamContextType {
  examConfig: ExamConfig | null;
  examQuestions: Question[];
  answers: Record<number, string>;
  timeSpent: number;
  questionTimes: Record<number, number>;
  startExam: (questions: Question[], config: ExamConfig) => void;
  finishExam: (answers: Record<number, string>, timeSpent: number, questionTimes: Record<number, number>) => void;
  resetExam: () => void;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [examConfig, setExamConfig] = useState<ExamConfig | null>(null);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [questionTimes, setQuestionTimes] = useState<Record<number, number>>({});

  const startExam = (questions: Question[], config: ExamConfig) => {
    setExamQuestions(questions);
    setExamConfig(config);
    setAnswers({});
    setTimeSpent(0);
    setQuestionTimes({});
  };

  const finishExam = (finalAnswers: Record<number, string>, totalTime: number, times: Record<number, number>) => {
    setAnswers(finalAnswers);
    setTimeSpent(totalTime);
    setQuestionTimes(times);
  };

  const resetExam = () => {
    setExamConfig(null);
    setExamQuestions([]);
    setAnswers({});
    setTimeSpent(0);
    setQuestionTimes({});
  };

  return (
    <ExamContext.Provider value={{ 
      examConfig, 
      examQuestions, 
      answers, 
      timeSpent, 
      questionTimes, 
      startExam, 
      finishExam, 
      resetExam 
    }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
}
