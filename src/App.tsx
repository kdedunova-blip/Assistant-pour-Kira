import React from 'react';
import WonnyAssistant from './components/WonnyAssistant';
import { motion } from 'motion/react';
import { Sparkles, Globe, Briefcase, GraduationCap, Code, Languages, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-12 lg:py-24">
        {/* Header Section */}
        <header className="mb-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-cyan-400"
          >
            <Sparkles className="h-3 w-3" />
            AI-Powered Portfolio Assistant
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-5xl font-light tracking-tight sm:text-7xl"
          >
            Kira <span className="font-bold text-white">Dedunova</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-lg text-slate-400 font-light leading-relaxed"
          >
            Fashion Business Strategist & Creative Insight Specialist. 
            Decoding trends to foster authentic dialogue and meaningful campaigns.
          </motion.p>
        </header>

        {/* Wonny Assistant Section */}
        <section className="mb-32 flex flex-col items-center">
          <WonnyAssistant />
        </section>

        {/* CV Content Grid */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column: Experience & Education */}
          <div className="space-y-16">
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium text-white">Professional Experience</h2>
              </div>
              
              <div className="space-y-10 border-l border-slate-800 pl-8 ml-5">
                <ExperienceItem 
                  title="Backstage Assistant"
                  company="Paris Fashion Week"
                  period="2025 – 2026"
                  description="Haute Couture & Ready-to-Wear. Shows: Celia Kritharioti, KIMHĒKIM, Marie Adam-Leenaerdt. Silhouette preparation and model dressing backstage."
                />
                <ExperienceItem 
                  title="Retail Intern"
                  company="Tara Jarmon (Lyon)"
                  period="2025"
                  description="Sales and styling assistance in a premium fashion boutique. Representing brand DNA and delivering personalised customer experience."
                />
                <ExperienceItem 
                  title="Receptionist"
                  company="Roze Boutique Hotel (Latvia)"
                  period="2022"
                  description="Guest reception and reservation management. Communication with international clientele and maintaining high standards of boutique hotel service."
                />
              </div>
            </section>

            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium text-white">Education</h2>
              </div>
              
              <div className="space-y-8 border-l border-slate-800 pl-8 ml-5">
                <ExperienceItem 
                  title="Bachelor in Fashion Business"
                  company="Fashion Institute"
                  period="2024 – Present"
                  description="Focusing on strategic management, consumer behavior, and creative direction in the fashion industry."
                />
                <ExperienceItem 
                  title="Secondary School Diploma"
                  company="Lycée Français de Riga"
                  period="2024"
                  description="Equivalent to the French Baccalauréat. Advanced proficiency in French language and culture."
                />
              </div>
            </section>
          </div>

          {/* Right Column: Skills & Interests */}
          <div className="space-y-16">
            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                  <Code className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium text-white">Technical Skills</h2>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <SkillCard title="Microsoft Excel" level="Advanced" />
                <SkillCard title="Cegid Retail" level="Proficient" />
                <SkillCard title="Adobe Creative Suite" level="Basic" />
                <SkillCard title="Google Workspace" level="Advanced" />
              </div>
            </section>

            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                  <Languages className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium text-white">Languages</h2>
              </div>
              
              <div className="space-y-4">
                <LanguageBar language="Russian" level="Native" progress={100} />
                <LanguageBar language="Latvian" level="Native" progress={100} />
                <LanguageBar language="French" level="Advanced" progress={90} />
                <LanguageBar language="English" level="Upper-Intermediate" progress={75} />
                <LanguageBar language="Italian" level="Beginner" progress={20} />
              </div>
            </section>

            <section>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-400">
                  <Heart className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-medium text-white">Interests</h2>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {['1980s Photography', 'Impressionism', '1990s Cinema', 'Travel', 'Sports & Wellness'].map((interest) => (
                  <span key={interest} className="rounded-full border border-slate-800 bg-slate-900/50 px-4 py-1.5 text-sm text-slate-400">
                    {interest}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="mt-32 border-t border-slate-800 pt-12 text-center">
          <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">
            &copy; 2026 Kira Dedunova &bull; Powered by Wonny AI
          </p>
        </footer>
      </main>
    </div>
  );
}

function ExperienceItem({ title, company, period, description }: { title: string, company: string, period: string, description: string }) {
  return (
    <div className="relative">
      <div className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-500 bg-[#020617]" />
      <h3 className="text-lg font-medium text-white">{title}</h3>
      <div className="mb-2 flex items-center gap-2 text-sm font-mono text-cyan-500/80">
        <span>{company}</span>
        <span className="text-slate-700">/</span>
        <span>{period}</span>
      </div>
      <p className="text-sm leading-relaxed text-slate-400">{description}</p>
    </div>
  );
}

function SkillCard({ title, level }: { title: string, level: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-cyan-500/30">
      <div className="text-sm font-medium text-white">{title}</div>
      <div className="text-xs font-mono text-cyan-500/60 uppercase tracking-wider mt-1">{level}</div>
    </div>
  );
}

function LanguageBar({ language, level, progress }: { language: string, level: string, progress: number }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-slate-300">{language}</span>
        <span className="font-mono text-xs text-slate-500 uppercase">{level}</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-cyan-500/50" 
        />
      </div>
    </div>
  );
}

