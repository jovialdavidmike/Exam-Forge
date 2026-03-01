import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { User, Mail, Globe, Github } from 'lucide-react';

export function About() {
  return (
    <Layout title="About the Developer">
      <div className="space-y-6 pb-20">
        <div className="flex flex-col items-center text-center space-y-4 py-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-blue-900/20">
            <User className="w-12 h-12 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Jovial David Mike</h2>
            <p className="text-blue-400 font-medium">Full Stack Developer & Educator</p>
          </div>
        </div>

        <Card className="bg-slate-800/50 border-slate-700/50">
          <h3 className="text-lg font-bold text-slate-200 mb-4">Mission Statement</h3>
          <p className="text-slate-300 leading-relaxed">
            Hey, I'm Jovial David Mike. I built <span className="text-blue-400 font-bold">ExamForge</span> to empower students to study smarter, not harder. 
            With offline access, personalized performance analytics, and curated study guides, this app brings a full learning experience right to your device. 
            My goal is to make exam prep intuitive, focused, and stress-free.
          </p>
        </Card>

        <div className="grid gap-4">
          <a 
            href="mailto:jovialdavidmike@gmail.com" 
            className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-colors group"
          >
            <div className="bg-slate-700/50 p-2 rounded-lg group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Contact Me</h4>
              <p className="text-xs text-slate-400">jovialdavidmike@gmail.com</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
            <div className="bg-slate-700/50 p-2 rounded-lg">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-medium text-slate-200">Website</h4>
              <p className="text-xs text-slate-400">Coming Soon</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ExamForge. All rights reserved.
          </p>
          <p className="text-[10px] text-slate-600 mt-1">
            Version 1.0.0 • Built with React & TypeScript
          </p>
        </div>
      </div>
    </Layout>
  );
}
