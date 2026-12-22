import { createFileRoute, Link } from '@tanstack/react-router';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import FAQ, { portfolioFaqs } from '../components/FAQ';
import { projects } from '../lib/projects';
import { SITE_CONFIG } from '../lib/siteConfig';
import { getFaqGraphSchema } from '../lib/structured-data';
import { ArrowRight, Code2, Cpu, GraduationCap } from 'lucide-react';

const HOME_TITLE = 'Yash Rai | Full-Stack Developer — React, Node.js, Python & AI';
const HOME_DESCRIPTION =
  'Portfolio of Yash Rai, a BCA student and full-stack developer in Prayagraj building React, Node.js, Python, and RAG AI apps including Prepnexia and ResumeAI4U.';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: 'description', content: HOME_DESCRIPTION },
      { name: 'robots', content: 'index, follow' },
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: `${SITE_CONFIG.url}/` },
      { property: 'og:title', content: HOME_TITLE },
      { property: 'og:description', content: HOME_DESCRIPTION },
      { property: 'og:image', content: `${SITE_CONFIG.url}/og-image.png` },
      { property: 'og:site_name', content: `${SITE_CONFIG.name} Portfolio` },
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: HOME_TITLE },
      { name: 'twitter:description', content: HOME_DESCRIPTION },
      { name: 'twitter:image', content: `${SITE_CONFIG.url}/og-image.png` },
    ],
    links: [
      { rel: 'canonical', href: `${SITE_CONFIG.url}/` },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(getFaqGraphSchema(portfolioFaqs)),
      },
    ],
  }),
  component: PortfolioHome,
});

export function PortfolioHome() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <main className="page-main">
      <div className="page-container">
        {/* Skip Link for Keyboard Accessibility */}
        <a href="#featured-projects" className="skip-link font-mono text-xs no-underline">
          Skip to featured projects
        </a>

        {/* 1. Hero */}
        <Hero />

        {/* 2. Featured Projects */}
        <section id="featured-projects" className="py-12 md:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="section-label">Featured Work</span>
              <h2 className="section-title text-3xl sm:text-4xl md:text-5xl mb-0">
                Real <span className="highlight">products</span> I've built
              </h2>
            </div>
            <Link
              to="/work"
              className="btn btn-ghost inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* 3. Engineering Focus & Core Stack */}
        <section className="py-12 md:py-16 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="section-label">Capabilities</span>
              <h2 className="section-title text-3xl sm:text-4xl mb-0">
                Core <span className="highlight">engineering</span> focus
              </h2>
            </div>
            <Link
              to="/skills"
              className="btn btn-ghost inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Explore Full Stack <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="skill-card flex flex-col justify-between">
              <div>
                <h3 className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)]">
                    <Code2 size={18} />
                  </span>
                  Full-Stack Web Engineering
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  Building end-to-end applications with React, TypeScript, Tailwind CSS, Node.js, Express, MongoDB, and PostgreSQL.
                </p>
              </div>
              <Link to="/work" className="case-study-link text-sm font-semibold">
                See Case Studies <ArrowRight size={14} />
              </Link>
            </div>

            <div className="skill-card flex flex-col justify-between">
              <div>
                <h3 className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)]">
                    <Cpu size={18} />
                  </span>
                  AI &amp; Python Development
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  Designing Retrieval-Augmented Generation (RAG) workflows, structured prompt engineering, and Python data analysis pipelines using Groq, Claude, and Gemini APIs.
                </p>
              </div>
              <Link to="/work/prepnexia" className="case-study-link text-sm font-semibold">
                Explore Prepnexia RAG <ArrowRight size={14} />
              </Link>
            </div>

            <div className="skill-card flex flex-col justify-between">
              <div>
                <h3 className="flex items-center gap-2.5">
                  <span className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)]">
                    <GraduationCap size={18} />
                  </span>
                  CS Foundations &amp; Credentials
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                  BCA student at {SITE_CONFIG.education.institution}, Prayagraj — trained in C, C++, Java, DSA, DBMS, and certified by Anthropic and NETCAMP.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/about" className="case-study-link text-sm font-semibold">
                  About Yash <ArrowRight size={14} />
                </Link>
                <Link to="/certificates" className="case-study-link text-sm font-semibold">
                  Certificates <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Machine-readable + User-visible FAQ */}
        <FAQ />
      </div>
    </main>
  );
}
