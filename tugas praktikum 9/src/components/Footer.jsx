import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">L</span>
          <span>LAYAR<span className="brand-dot">.</span></span>
        </Link>
        <p>Temukan cerita yang ingin kamu tonton berikutnya.</p>
        <span className="footer-copy">© 2026 Layar Film · Praktikum React Router</span>
      </div>
    </footer>
  );
}

export default Footer;
