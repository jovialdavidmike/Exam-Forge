import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Lock, PlayCircle } from 'lucide-react';

export function Videos() {
  const topics = [
    { subject: 'Biology', title: 'Cell Division: Mitosis vs Meiosis' },
    { subject: 'Chemistry', title: 'Organic Chemistry: IUPAC Naming' },
    { subject: 'Physics', title: 'Electricity: Circuit Analysis' },
    { subject: 'English', title: 'Oral English: Vowel Sounds' },
  ];

  return (
    <Layout title="Video Lessons">
      <div className="space-y-6 pb-20">
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold text-white mb-2">Premium Lessons</h2>
          <p className="text-slate-400">Master difficult topics with our expert video tutorials.</p>
        </div>

        <div className="grid gap-4">
          {topics.map((topic, index) => (
            <Card key={index} className="relative overflow-hidden group">
              <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center z-10 transition-opacity group-hover:bg-slate-950/50">
                <div className="bg-slate-800/80 p-3 rounded-full mb-2 border border-slate-700/50">
                  <Lock className="w-6 h-6 text-slate-400" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Coming Soon</span>
              </div>
              
              <div className="opacity-50 blur-[1px]">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-900/20 px-2 py-1 rounded border border-blue-500/20">
                    {topic.subject}
                  </span>
                  <PlayCircle className="w-5 h-5 text-slate-500" />
                </div>
                <h3 className="text-lg font-bold text-slate-200 mb-2">{topic.title}</h3>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden w-2/3">
                  <div className="h-full bg-slate-700 w-0" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
