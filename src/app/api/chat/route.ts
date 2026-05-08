import { NextResponse } from "next/server";

// This is a mock RAG implementation since no resume or API key was provided.
// In a real scenario with API keys, we would use Langchain and a vector store (e.g. Chroma, MemoryVectorStore)
const mockResumeData = [
  {
    keywords: ["experience", "work", "job", "background"],
    response: "The candidate has over 5 years of experience in full-stack development, specializing in Next.js, React, and Node.js. They have built scalable web applications and AI-integrated platforms.",
  },
  {
    keywords: ["skills", "technologies", "tech stack", "languages"],
    response: "Their core skills include JavaScript, TypeScript, Python, React, Next.js, Tailwind CSS, and vector databases like ChromaDB and Pinecone.",
  },
  {
    keywords: ["education", "degree", "university", "college"],
    response: "The candidate holds a Bachelor of Science in Computer Science, where they focused on software engineering and artificial intelligence.",
  },
  {
    keywords: ["project", "portfolio", "built", "created"],
    response: "They have developed several notable projects, including an autonomous AI Agent framework, a real-time multiplayer game interface, and various responsive, high-fidelity web applications with complex CSS architectures.",
  },
];

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    
    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const lowerMessage = message.toLowerCase();
    
    // Simple keyword matching to simulate vector similarity search
    let matchedResponse = "I'm sorry, I don't have information about that in the candidate's resume. Could you ask something about their experience, skills, or projects?";
    
    for (const data of mockResumeData) {
      if (data.keywords.some(keyword => lowerMessage.includes(keyword))) {
        matchedResponse = data.response;
        break;
      }
    }

    // Simulate network latency for LLM generation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json({ reply: matchedResponse });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
