import Reveal from "./Reveal.jsx";
import Arrow from "./Arrow.jsx";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">03 — Proyek</p>
            <h2>Beberapa hasil yang bisa saya tunjukkan.</h2>
          </div>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 100}>
              <article className="project-card">
                <div className="project-top">
                  <span className="project-num">0{project.id}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a className="project-link" href={project.repo}>
                  Lihat repositori
                  <Arrow />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
