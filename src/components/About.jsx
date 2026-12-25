import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">01 — Tentang saya</p>
            <h2>Bukan cuma membangun fitur, tapi pengalaman yang nyaman dipakai.</h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-text">
            <p>
              Sebagai Full Stack Developer, saya bekerja di kedua sisi aplikasi. Di sisi
              depan, saya membangun antarmuka yang interaktif dan mudah dipakai dengan
              React. Di sisi belakang, saya merapihkan API, logika, dan data agar aplikasi
              tetap andal saat dipakai banyak orang.
            </p>
            <p>
              Saya percaya kode yang baik adalah kode yang mudah dipahami dan dirawat.
              Karena itu saya menjaga struktur yang sederhana, menulis secara konsisten,
              dan memilih solusi yang sesuai skala proyek — bukan yang paling canggih.
            </p>

            <ul className="process-list">
              <li>
                <span className="process-num">01</span>
                <div>
                  <h3>Pahami kebutuhan</h3>
                  <p>
                    Saya mulai dari pertanyaan yang tepat: siapa penggunanya, apa yang harus
                    selesai, dan bagaimana keberhasilan diukur.
                  </p>
                </div>
              </li>
              <li>
                <span className="process-num">02</span>
                <div>
                  <h3>Bangun terstruktur</h3>
                  <p>
                    Antarmuka dan API dibangun dengan komponen serta struktur yang mudah
                    dikembangkan, bukan sekadar jalan sebentar.
                  </p>
                </div>
              </li>
              <li>
                <span className="process-num">03</span>
                <div>
                  <h3>Uji dan sempurnakan</h3>
                  <p>
                    Detail kecil diperiksa, kerapuhan dihilangkan, dan hasilnya dikemas agar
                    siap dipakai.
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal className="about-card-wrap" delay={120}>
            <aside className="about-card">
              <h3>Ringkasan</h3>
              <p className="card-note">Yang bisa Anda harapkan dari kolaborasi saya.</p>
              <dl className="facts">
                <div className="fact">
                  <dt>Peran</dt>
                  <dd>Full Stack Developer</dd>
                </div>
                <div className="fact">
                  <dt>Fokus</dt>
                  <dd>Web aplikasi &amp; API</dd>
                </div>
                <div className="fact">
                  <dt>Stack</dt>
                  <dd>React · Node.js</dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
