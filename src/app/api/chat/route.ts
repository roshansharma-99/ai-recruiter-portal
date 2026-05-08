import { NextResponse } from "next/server";

const mockResumeData = [
  {
    keywords: ["name", "who are you", "candidate"],
    response: "The candidate's name is Roshan Sharma, an analytical B.Tech graduate based in Indore. They have a strong background in Full-Stack Web Development, specifically with React.js, Firebase, and Supabase.",
  },
  {
    keywords: ["experience", "work", "job", "objective", "summary"],
    response: "Roshan is adept at orchestrating technical delivery by combining traditional engineering with AI-driven workflows (Vibe Coding) and Low-Code automation. They have hands-on experience in AI API integration, building with AI Agents, and a functional understanding of RAG architectures and MCP-based tool integration.",
  },
  {
    keywords: ["skills", "technologies", "tech stack", "languages"],
    response: "Roshan's skills are divided into three core areas:\n1. Technical Project Management: SDLC, Agile/Scrum, Strategic Planning, Documentation, and Collaboration.\n2. AI & Automation: Vibe Coding (Cursor, Claude), Prompt Engineering, AI API Integration, AI Agents, and RAG/MCP Frameworks.\n3. Core Engineering: React.js, JavaScript (ES6+), HTML5/CSS3, Firebase, Supabase, Git/GitHub, and Vercel/Netlify.",
  },
  {
    keywords: ["education", "degree", "university", "college", "cgpa"],
    response: "Roshan holds a B.Tech in Computer Science Engineering from the Indore Institute of Science & Technology, graduating with an 8.01 CGPA.",
  },
  {
    keywords: ["project", "portfolio", "built", "created", "oracleeye", "bunny", "hackathon"],
    response: "Roshan has developed impressive projects:\n- OracleEye: An AI-driven prototype social/dating application featuring secure Google Auth and real-time database management using Supabase and React.js.\n- Bunny.AI: A cross-platform voice orchestrator that allows remote desktop automation via a mobile device using an ngrok secure tunnel, integrated with Ollama for local LLM inference.\n- College Level Hackathon: Lead & Runner-up, where they built a high-performance interactive website using Three.js and React.js.",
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
    let matchedResponse = "I'm sorry, I couldn't find specific information about that in Roshan's resume. You can ask me about his education, skills, projects (like OracleEye or Bunny.AI), or his objective.";
    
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
