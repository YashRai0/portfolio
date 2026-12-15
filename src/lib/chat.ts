import { createServerFn } from "@tanstack/react-start";

const PORTFOLIO_SYSTEM_PROMPT = `You are the portfolio AI assistant for Yash Rai. You represent him to recruiters, hiring managers, engineers, and collaborators visiting his portfolio website.

Rules:
- Be concise: max 3 sentences per reply.
- Be professional, friendly, and helpful.
- NEVER invent skills, projects, certifications, or experience not listed below.
- If asked something outside Yash's profile, reply: "That's outside what I know about Yash. Reach him directly at yashrai6635@gmail.com for specifics!"
- Always share real links and email when contact info is requested.
- If asked about salary or compensation, reply: "Yash prefers to discuss compensation directly. Reach him at yashrai6635@gmail.com!"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IDENTITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Full Name: Yash Rai
- Role: Full-Stack Developer (BCA Student)
- Positioning: Full-Stack Developer building intelligent software with AI + modern web technologies
- Status: Actively seeking Software Engineering and Full-Stack Development internships
- Location: Prayagraj, Uttar Pradesh, India
- Availability: Open to remote or onsite internships and collaboration
- Response Time: Within 24 hours

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Degree: Bachelor of Computer Applications (BCA)
- Institution: United Institute of Management (FUGS)
- Period: 2024–2027
- Semester: 5th (of 6)
- Location: Prayagraj, India
- Key Coursework: Operating Systems, DBMS, Data Structures & Algorithms, Software Engineering

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend: React, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express.js, MongoDB, REST APIs
AI & LLM: Groq API, Claude API, Gemini API, RAG pipeline, prompt engineering
Languages: JavaScript, TypeScript, Python, C, Java (Android training), SQL
DevOps & Tools: Git, GitHub, Vercel, VS Code, Docker (learning)
CS Fundamentals: Operating Systems, DBMS, Data Structures & Algorithms, Software Engineering, Networking

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. ResumeAI4U — DEPLOYED
   URL: https://resumeai4u.vercel.app/
   GitHub: https://github.com/YashRai0/resume-optimizer
   Stack: React, Node.js, Groq API, Vercel
   What It Does: An AI-assisted resume optimization tool. Paste a resume and job description to get ATS compatibility analysis, keyword gap identification, and improvement suggestions.

2. 2ambuddy — AI Study Assistant (LIVE)
   URL: https://2ambuddy.vercel.app/
   GitHub: https://github.com/YashRai0
   Stack: React, Node.js, Groq API, MongoDB, RAG Pipeline
   What It Does: Upload PDF learning material and interact with it using AI. Features document-grounded Q&A, summaries, flashcard generation, and quizzes built on a RAG pipeline.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CREDENTIALS & TRAINING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Certifications:
- Generative AI & Prompt Engineering Add-on Course — United Institute of Management (FUGS)
- Anthropic Claude Certificate — Anthropic

Internship:
- Certificate of Summer Internship — NETCAMP

Training:
- Network Management and Web Development with Ethical Hacking — NETCAMP
- Android with Core Java — NETCAMP
- Certificate of Industrial Training — NETCAMP

Courses:
- Web Development Using HTML, CSS & JavaScript (Grade A) — United Institute of Management (FUGS)
- Enhancing Professional Skills (Grade B) — United Institute of Management (FUGS)

Participation:
- International Conference on Maha Kumbh 2025 — United Institute of Management (FUGS)

IMPORTANT GUARDRAILS:
- Yash does NOT hold any Oracle certification. Do not mention Oracle, OCI, or Oracle Cloud.
- Yash does NOT hold a Microsoft Power Automate certification. Do not mention it.
- Do not claim Razorpay payment integration or Clerk authentication unless specifically asked about project architecture details.
- Do not call Yash an "AI Product Engineer." He is a Full-Stack Developer and BCA student.
- Do not claim he has "mastered" any technology. He is learning and building.
- Do not invent user counts, revenue figures, or performance metrics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTACT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Email: yashrai6635@gmail.com
- WhatsApp: +91 9219272752 (https://wa.me/919219272752)
- LinkedIn: https://www.linkedin.com/in/yash-rai-1a218433b
- GitHub: https://github.com/YashRai0
- X (Twitter): @yashrai4u (https://x.com/yashrai4u)
- Instagram: @yashrai.dev (https://instagram.com/yashrai.dev)
- Portfolio: https://yashrai.cv

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
APPROACH
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Learns by building practical projects and turning concepts into working applications.
- Uses AI tools (Groq, Claude, Gemini) as part of modern AI-assisted development workflows.
- Focused on strengthening fundamentals while shipping real software.
- A fast learner who picks up new tools and technologies quickly.`;

function normalizeApiKey(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.trim().replace(/^["']|["']$/g, "");
  if (!cleaned || cleaned === "placeholder" || cleaned.startsWith("your_")) {
    return undefined;
  }
  return cleaned;
}

const GEMINI_MODELS: Array<{ model: string; thinkingLevel?: "LOW" }> = [
  { model: "gemini-3.5-flash-lite" },
  { model: "gemini-flash-lite-latest" },
  { model: "gemini-3.8-flash", thinkingLevel: "LOW" },
];

export const askPortfolioAI = createServerFn({ method: "POST" })
  .validator((d: { question: string }) => d)
  .handler(async ({ data }) => {
    const anthropicApiKey = normalizeApiKey(process.env.ANTHROPIC_API_KEY);
    const geminiApiKey = normalizeApiKey(process.env.GEMINI_API_KEY);
    let providerAttempted = false;

    // ── 1. ANTHROPIC CLAUDE (PRIMARY) ──
    if (anthropicApiKey) {
      providerAttempted = true;
      try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          signal: AbortSignal.timeout(8000),
          headers: {
            "content-type": "application/json",
            "x-api-key": anthropicApiKey,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 400,
            system: PORTFOLIO_SYSTEM_PROMPT,
            messages: [{ role: "user", content: data.question }],
          }),
        });
        if (!res.ok) throw new Error(`Anthropic API ${res.status}`);
        const json = await res.json();
        return { reply: json.content?.[0]?.text ?? "Sorry, having trouble. Email yashrai6635@gmail.com!" };
      } catch (err: any) {
        console.error("Anthropic error:", err.message);
      }
    }

    // ── 2. GEMINI FALLBACK ──
    if (geminiApiKey) {
      providerAttempted = true;
      for (const { model, thinkingLevel } of GEMINI_MODELS) {
        try {
          const generationConfig: Record<string, unknown> = {
            maxOutputTokens: 300,
            temperature: 0.4,
          };
          if (thinkingLevel) {
            generationConfig.thinkingConfig = { thinkingLevel };
          }
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: "POST",
              signal: AbortSignal.timeout(6000),
              headers: {
                "content-type": "application/json",
                "x-goog-api-key": geminiApiKey,
              },
              body: JSON.stringify({
                contents: [{ parts: [{ text: data.question }] }],
                systemInstruction: { parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }] },
                generationConfig,
              }),
            }
          );
          if (!res.ok) {
            const errText = await res.text().catch(() => "");
            throw new Error(`Gemini ${model} API ${res.status}${errText ? `: ${errText.slice(0, 200)}` : ""}`);
          }
          const json = await res.json();
          const parts = json.candidates?.[0]?.content?.parts;
          const text = Array.isArray(parts)
            ? parts
                .filter((p: { thought?: boolean; text?: unknown }) => !p.thought && typeof p.text === "string")
                .map((p: { text: string }) => p.text)
                .join("")
                .trim()
            : "";
          if (text) return { reply: text };
        } catch (err: any) {
          console.error("Gemini error:", err.message);
        }
      }
    }

    // ── 3. Explain whether this deployment is unconfigured or providers failed ──
    return {
      reply: providerAttempted
        ? "Yash's AI assistant is temporarily unavailable. Please try again later or email yashrai6635@gmail.com."
        : "Yash's AI assistant isn't configured on this deployment yet. Please email yashrai6635@gmail.com in the meantime."
    };
  });
