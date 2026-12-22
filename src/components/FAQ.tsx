import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "../lib/structured-data";

export const portfolioFaqs: FaqEntry[] = [
  {
    question: "Who is Yash Rai and what does he specialize in?",
    answer:
      "Yash Rai is a BCA student at United Institute of Management (FUGS) in Prayagraj, India, specializing in full-stack web development (React, TypeScript, Node.js, Express, MongoDB, PostgreSQL), Python programming, and AI-powered applications using RAG pipelines and LLM APIs.",
  },
  {
    question: "What is Prepnexia (2ambuddy)?",
    answer:
      "Prepnexia (2ambuddy) is a live AI study assistant built by Yash Rai using React, Node.js, MongoDB, and the Groq API. Users upload PDF study material and receive document-grounded question answering, chapter summaries, smart flashcards, and practice quizzes via a Retrieval-Augmented Generation (RAG) pipeline.",
  },
  {
    question: "What is ResumeAI4U?",
    answer:
      "ResumeAI4U is a deployed AI resume optimization web app built by Yash Rai with React, Node.js, and Groq API inference. It compares a resume against a target job description to compute ATS compatibility scores, surface keyword gaps, and suggest bullet-point improvements.",
  },
  {
    question: "Is Yash Rai available for software engineering internships or projects?",
    answer:
      "Yes. Yash Rai is open to Software Engineering and Full-Stack Development internships as well as practical web and AI application projects. Reach him directly at contact@yashrai.cv or via the Let's Talk contact form.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-16 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-3xl mb-8">
        <span className="section-label">FAQ</span>
        <h2 className="section-title text-3xl sm:text-4xl mb-3">
          Frequently asked <span className="highlight">questions</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] m-0">
          Direct answers about Yash Rai's background, Prepnexia, ResumeAI4U, technical stack, and internship availability.
        </p>
      </div>

      <div className="space-y-3 max-w-3xl">
        {portfolioFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className="rounded-xl border transition-colors"
              style={{
                background: "var(--bg-card)",
                borderColor: isOpen ? "var(--accent)" : "var(--border)",
              }}
            >
              <button
                type="button"
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                  <p className="m-0">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
