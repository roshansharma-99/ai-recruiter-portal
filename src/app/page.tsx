import ChatInterface from "@/components/ChatInterface";
import BackgroundEffects from "@/components/BackgroundEffects";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-12 lg:p-24 bg-[var(--background)] relative overflow-hidden">
      <BackgroundEffects />
      {/* Background glowing orb */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-cyan-neon-dim)] rounded-full blur-[150px] pointer-events-none opacity-30 animate-float"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none opacity-20"></div>

      <div className="z-10 w-full max-w-7xl flex flex-col xl:flex-row gap-8 items-stretch">
        
        {/* Left Side: Candidate Profile */}
        <section className="w-full xl:w-1/3 flex flex-col gap-6 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="glass-panel p-8 rounded-3xl h-full flex flex-col relative overflow-hidden">
            {/* Top decorative glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-cyan-neon)] to-transparent opacity-50"></div>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-cyan-neon)] to-purple-600 p-1 animate-pulse-glow">
                <div className="w-full h-full bg-black rounded-xl flex items-center justify-center text-xl font-bold text-white">
                  RS
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Roshan Sharma</h1>
                <p className="text-[var(--color-cyan-neon)] text-sm font-medium">Full-Stack Engineer</p>
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Location</h3>
                <p className="text-zinc-300 text-sm">Indore, India</p>
              </div>
              
              <div>
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Education</h3>
                <p className="text-zinc-300 text-sm">B.Tech in Computer Science</p>
                <p className="text-zinc-400 text-xs mt-1">Indore Institute of Science & Technology (8.01 CGPA)</p>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Core Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Next.js', 'Firebase', 'Supabase', 'AI Agents'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Top Projects</h3>
                <ul className="text-sm text-zinc-300 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-cyan-neon)]"></div>
                    OracleEye (AI Social Platform)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                    Bunny.AI (Voice Orchestrator)
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <a 
                href="#" 
                className="glass-button w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-white group"
              >
                <span>Download Full Resume</span>
                <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Right Side: Chat Interface */}
        <section className="w-full xl:w-2/3 flex flex-col animate-in fade-in slide-in-from-right-8 duration-1000 delay-150 fill-mode-both">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">Interactive <span className="neon-text">AI Agent</span></h2>
            <p className="text-zinc-400">Ask the autonomous RAG pipeline about Roshan's experience, skills, and qualifications.</p>
          </div>
          <ChatInterface />
        </section>
      </div>
    </main>
  );
}
