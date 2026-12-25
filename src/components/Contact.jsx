import Reveal from "./Reveal.jsx";
import { profile, socials } from "../data/portfolio.js";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <p className="eyebrow">04 — Kontak</p>
            <h2>Mari kita diskusikan ide atau proyek Anda.</h2>
            <p>
              Ceritakan kebutuhan Anda — saya senang mendengar gambaran awal, target, dan
              batas waktu.
            </p>
            <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-socials">
              <a className="social-link" href={socials.github}>
                GitHub
              </a>
              <a className="social-link" href={socials.linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
