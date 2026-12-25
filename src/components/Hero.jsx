import Reveal from "./Reveal.jsx";
import Arrow from "./Arrow.jsx";

const codeLines = [
  [["const ", "kw"], ["developer", "fn"], [" = {", "punct"]],
  [
    ["  ", "pad"],
    ["name", "prop"],
    [": ", "punct"],
    ['"Ahmad Fajar Asrori"', "str"],
    [",", "punct"],
  ],
  [
    ["  ", "pad"],
    ["role", "prop"],
    [": ", "punct"],
    ['"Full Stack Developer"', "str"],
    [",", "punct"],
  ],
  [
    ["  ", "pad"],
    ["stack", "prop"],
    [": ", "punct"],
    ["[", "punct"],
    ['"React"', "str"],
    [", ", "punct"],
    ['"Node.js"', "str"],
    [", ", "punct"],
    ["]", "punct"],
    [",", "punct"],
  ],
  [
    ["  ", "pad"],
    ["focus", "prop"],
    [": ", "punct"],
    ['"build products"', "str"],
    [",", "punct"],
  ],
  [
    ["  ", "pad"],
    ["available", "prop"],
    [": ", "punct"],
    ["true", "bool"],
    [",", "punct"],
  ],
  [["};", "punct"]],
  [],
  [
    ["console.", "punct"],
    ["log", "fn"],
    ["(", "punct"],
    ["developer.name", "prop"],
    [");", "punct"],
  ],
];

function CodeCard() {
  return (
    <div className="code-card">
      <div className="code-top">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-file">developer.js</span>
      </div>
      <div className="code-body">
        <pre>
          <code>
            {codeLines.map((line, lineIndex) => (
              <span className="code-line" key={lineIndex}>
                {line.length === 0 ? (
                  <span>&nbsp;</span>
                ) : (
                  line.map(([text, token], tokenIndex) => (
                    <span key={tokenIndex} className={`tok-${token}`}>
                      {text}
                    </span>
                  ))
                )}
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="code-status">
        <span className="status-dot" aria-hidden="true" />
        Siap membantumu membangun produk berikutnya
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-content">
          <Reveal>
            <p className="hero-kicker">
              <span className="dot-live" aria-hidden="true" />
              Full Stack Developer
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              Ahmad Fajar
              <br />
              Asrori<span className="lime">.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero-lede">
              Saya membangun aplikasi web end-to-end — dari antarmuka interaktif dengan
              React sampai API dan database di belakangnya — supaya produk terasa cepat,
              rapi, dan benar-benar berguna.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Lihat proyek
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="#contact">
                Bicara soal proyek
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-meta" aria-label="Teknologi utama">
              {["React", "TypeScript", "Node.js", "PostgreSQL"].map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={200}>
          <CodeCard />
          <div className="float-card">
            <span className="float-icon" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <div>
              <strong>Full Stack</strong>
              <span>Frontend &amp; backend</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
