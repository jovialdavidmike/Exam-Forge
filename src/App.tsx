import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Exam } from './pages/Exam';
import { Result } from './pages/Result';
import { Review } from './pages/Review';
import { Guides } from './pages/Guides';
import { Videos } from './pages/Videos';
import { Mistakes } from './pages/Mistakes';
import { Performance } from './pages/Performance';
import { About } from './pages/About';
import { ExamProvider, useExam } from './context/ExamContext';
import { questions as allQuestions, Question, Subject } from './questions';

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function AppRoutes() {
  const navigate = useNavigate();
  const { startExam, finishExam, resetExam, examQuestions, examConfig, answers, timeSpent, questionTimes } = useExam();

  const handleStartExam = (subjects: Subject[], duration: number, realMode: boolean) => {
    const filteredQuestions = allQuestions.filter((q) => subjects.includes(q.subject));
    const shuffledQuestions = shuffleArray(filteredQuestions);
    
    startExam(shuffledQuestions, { subjects, duration, realMode });
    navigate('/exam');
  };

  const handleFinishExam = (finalAnswers: Record<number, string>, totalTime: number, times: Record<number, number>) => {
    finishExam(finalAnswers, totalTime, times);
    navigate('/result');
  };

  const handleRetry = () => {
    resetExam();
    navigate('/');
  };

  const handleReview = () => {
    navigate('/review');
  };

  const handlePracticeWeak = (topics: string[]) => {
    const weakQuestions = allQuestions.filter(q => {
      const topicKey = q.topic || q.subject;
      return topics.includes(topicKey);
    });

    if (weakQuestions.length === 0) return;

    const shuffledQuestions = shuffleArray(weakQuestions);
    const duration = Math.ceil(shuffledQuestions.length * 1.5);

    startExam(shuffledQuestions, { subjects: [], duration, realMode: false });
    navigate('/exam');
  };

  return (
    <Routes>
      <Route path="/" element={
        <Home 
          onStartExam={handleStartExam} 
          highScore={parseInt(localStorage.getItem('jamb_cbt_highscore') || '0', 10)} 
        />
      } />
      <Route path="/exam" element={
        examConfig ? (
          <Exam 
            questions={examQuestions} 
            duration={examConfig.duration} 
            realMode={examConfig.realMode}
            onFinish={handleFinishExam} 
          />
        ) : (
          <Home 
            onStartExam={handleStartExam} 
            highScore={parseInt(localStorage.getItem('jamb_cbt_highscore') || '0', 10)} 
          />
        )
      } />
      <Route path="/result" element={
        <Result 
          questions={examQuestions} 
          answers={answers} 
          timeSpent={timeSpent} 
          questionTimes={questionTimes}
          onRetry={handleRetry}
          onReview={handleReview}
          onPracticeWeak={handlePracticeWeak}
        />
      } />
      <Route path="/review" element={
        <Review 
          questions={examQuestions} 
          answers={answers} 
          onBack={() => navigate('/result')} 
        />
      } />
      <Route path="/guides" element={<Guides />} />
      <Route path="/videos" element={<Videos />} />
      <Route path="/mistakes" element={<Mistakes />} />
      <Route path="/performance" element={<Performance />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ExamProvider>
      <Router>
        <AppRoutes />
      </Router>
    </ExamProvider>
  );
}
