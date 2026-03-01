import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { guides } from '../data/guides';
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

export function Guides() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <Layout title="Key Guides">
      <div className="space-y-6 pb-20">
        {guides.map((guide, guideIndex) => (
          <div key={guideIndex} className="space-y-4">
            <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2 px-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full" />
              {guide.subject}
            </h2>
            
            <Card className="p-0 overflow-hidden border-slate-700/50 bg-slate-800/30">
              <div className="p-4 bg-slate-800/50 border-b border-slate-700/50">
                <h3 className="font-bold text-white text-lg">{guide.title}</h3>
              </div>
              
              <div className="divide-y divide-slate-700/50">
                {guide.sections.map((section, sectionIndex) => {
                  const id = `${guideIndex}-${sectionIndex}`;
                  const isExpanded = expandedSection === id;

                  return (
                    <div key={sectionIndex} className="bg-slate-900/20">
                      <button
                        onClick={() => toggleSection(id)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors"
                      >
                        <span className="font-medium text-slate-300">{section.heading}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-blue-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-500" />
                        )}
                      </button>
                      
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 pt-0 text-slate-400 text-sm leading-relaxed space-y-2 border-t border-slate-800/50 bg-slate-950/30">
                              {section.content.map((line, i) => (
                                <p key={i} className="flex gap-2">
                                  <span className="text-blue-500/50">•</span>
                                  <span>{line}</span>
                                </p>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </Layout>
  );
}
