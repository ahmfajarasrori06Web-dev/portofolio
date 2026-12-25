import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Seluruh hak dilindungi.
        </p>
        <p>
          Dibuat dengan <a href="https://react.dev" target="_blank" rel="noreferrer">React</a>{" "}
          &amp; Vite
        </p>
      </div>
    </footer>
  );
}
