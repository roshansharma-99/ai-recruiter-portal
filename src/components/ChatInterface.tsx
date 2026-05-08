"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am the AI Recruiter Assistant. I have analyzed Roshan Sharma's resume and experience. What would you like to know about his skills or projects?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: messageText }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered a system error while processing your request.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input.trim());
  };

  const quickQuestions = [
    "What is his experience with React?",
    "Tell me about the OracleEye project.",
    "Does he have experience with AI/RAG?",
  ];

  return (
    <div className="glass-panel rounded-3xl flex flex-col h-[650px] overflow-hidden relative shadow-2xl">
      {/* Top glowing border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--color-cyan-neon)] to-transparent opacity-50 z-20"></div>
      
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar scroll-smooth">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-4 duration-300`}
          >
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-cyan-neon)] to-blue-600 flex items-center justify-center mr-3 mt-1 shadow-[0_0_10px_var(--color-cyan-neon-dim)] flex-shrink-0">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
            )}
            <div
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-6 py-4 text-sm leading-relaxed shadow-lg ${
                msg.role === "user"
                  ? "bg-gradient-to-br from-[var(--color-cyan-neon-dim)] to-transparent border border-[var(--color-cyan-neon)]/30 text-white rounded-tr-sm"
                  : "bg-black/60 border border-white/5 text-zinc-300 rounded-tl-sm backdrop-blur-md"
              }`}
            >
              {msg.content.split('\n').map((line, i) => (
                <span key={i}>
                  {line}
                  {i !== msg.content.split('\n').length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-in fade-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-cyan-neon)] to-blue-600 flex items-center justify-center mr-3 mt-1 shadow-[0_0_10px_var(--color-cyan-neon-dim)] flex-shrink-0">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <div className="max-w-[80%] rounded-2xl px-6 py-5 bg-black/60 border border-white/5 text-zinc-300 flex space-x-2 items-center rounded-tl-sm backdrop-blur-md">
              <div className="w-2 h-2 bg-[var(--color-cyan-neon)] rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-[var(--color-cyan-neon)] rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-[var(--color-cyan-neon)] rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent border-t border-white/5">
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 mb-4 justify-start">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                className="text-xs px-4 py-2 rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:bg-[var(--color-cyan-neon-dim)] hover:border-[var(--color-cyan-neon)] hover:text-white transition-all duration-300 ease-out shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="flex gap-3 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 bg-black/40 border border-white/10 rounded-2xl pl-5 pr-14 py-4 text-sm text-white focus:outline-none focus:border-[var(--color-cyan-neon)]/50 focus:ring-1 focus:ring-[var(--color-cyan-neon)]/50 transition-all placeholder:text-zinc-600 backdrop-blur-md"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-[var(--color-cyan-neon)] text-black rounded-xl hover:bg-white transition-colors disabled:opacity-50 disabled:hover:bg-[var(--color-cyan-neon)] disabled:cursor-not-allowed group shadow-[0_0_15px_var(--color-cyan-neon-dim)]"
          >
            <svg className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V6m0 0l-7 7m7-7l7 7" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
