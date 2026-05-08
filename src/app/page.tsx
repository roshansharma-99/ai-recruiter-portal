import ChatInterface from "@/components/ChatInterface";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8 md:p-24 bg-[var(--background)] relative overflow-hidden">
      {/* Background glowing orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="z-10 w-full max-w-5xl items-center justify-between font-sans text-sm flex flex-col gap-12">
        <header className="flex flex-col items-center text-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
            AI <span className="neon-text">Recruiter</span> Portal
          </h1>
          <p className="text-zinc-400 max-w-2xl text-lg mt-4">
            Welcome to the autonomous recruiting interface. Ask the interactive AI agent about my experience, skills, and qualifications.
          </p>
        </header>

        <section className="w-full max-w-3xl w-full mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300 fill-mode-both">
          <ChatInterface />
        </section>
      </div>
    </main>
  );
}
