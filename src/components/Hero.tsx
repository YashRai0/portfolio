import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-8 pb-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, Intro, Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="section-label mb-3">
            YASH RAI · FULL-STACK &amp; AI DEVELOPER
          </div>

          <h1 className="section-title text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-6">
            I build <span className="highlight">intelligent products</span> that solve real problems.
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl">
            I'm Yash Rai — a BCA student and developer building React, Node.js, Python, and AI-powered software applications in Prayagraj, India.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="/work" className="btn btn-primary text-base">
              View Projects <ArrowRight size={17} />
            </Link>

            <Link to="/contact" className="btn btn-secondary text-base">
              Let's Talk
            </Link>
          </div>
        </div>

        {/* Right Column: Code Editor Visual */}
        <div className="lg:col-span-5">
          <div className="code-card">
            <div className="code-header">
              <div className="code-dots">
                <span className="red" />
                <span className="yellow" />
                <span className="green" />
              </div>
              <span className="code-tab">productEngine.ts</span>
            </div>
            <div className="code-body">
              <div className="code-line">
                <span className="code-num">1</span>
                <span className="code-text"><span className="c-cmt">// engineering real-world software</span></span>
              </div>
              <div className="code-line">
                <span className="code-num">2</span>
                <span className="code-text"><span className="c-kw">interface</span> <span className="c-typ">ProductSpec</span> &#123;</span>
              </div>
              <div className="code-line">
                <span className="code-num">3</span>
                <span className="code-text">  problem: <span className="c-typ">string</span>;</span>
              </div>
              <div className="code-line">
                <span className="code-num">4</span>
                <span className="code-text">  aiPowered: <span className="c-typ">boolean</span>;</span>
              </div>
              <div className="code-line">
                <span className="code-num">5</span>
                <span className="code-text">&#125;</span>
              </div>
              <div className="code-line">
                <span className="code-num">6</span>
                <span className="code-text"></span>
              </div>
              <div className="code-line">
                <span className="code-num">7</span>
                <span className="code-text"><span className="c-kw">class</span> <span className="c-typ">ProductEngineer</span> &#123;</span>
              </div>
              <div className="code-line">
                <span className="code-num">8</span>
                <span className="code-text">  <span className="c-kw">async</span> <span className="c-fn">build</span>(spec: <span className="c-typ">ProductSpec</span>) &#123;</span>
              </div>
              <div className="code-line">
                <span className="code-num">9</span>
                <span className="code-text">    <span className="c-kw">const</span> core = <span className="c-kw">await</span> <span className="c-fn">createArchitecture</span>(&#123;</span>
              </div>
              <div className="code-line">
                <span className="code-num">10</span>
                <span className="code-text">      frontend: <span className="c-str">'React'</span>,</span>
              </div>
              <div className="code-line">
                <span className="code-num">11</span>
                <span className="code-text">      backend: <span className="c-str">'Node.js'</span>,</span>
              </div>
              <div className="code-line">
                <span className="code-num">12</span>
                <span className="code-text">      intelligence: <span className="c-str">'Groq + RAG'</span>,</span>
              </div>
              <div className="code-line">
                <span className="code-num">13</span>
                <span className="code-text">    &#125;);</span>
              </div>
              <div className="code-line">
                <span className="code-num">14</span>
                <span className="code-text">    <span className="c-kw">return</span> core.<span className="c-fn">deploy</span>(<span className="c-str">'production'</span>);</span>
              </div>
              <div className="code-line">
                <span className="code-num">15</span>
                <span className="code-text">  &#125;</span>
              </div>
              <div className="code-line">
                <span className="code-num">16</span>
                <span className="code-text">&#125;</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
