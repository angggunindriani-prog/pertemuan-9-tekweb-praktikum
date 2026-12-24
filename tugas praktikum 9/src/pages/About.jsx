import { Link } from 'react-router-dom';

function About() {
  return (
    <section className="container about-page">
      <p className="eyebrow"><span className="eyebrow-line" /> TENTANG LAYAR</p>
      <h1>Ruang kecil untuk<br /><span>cerita besar.</span></h1>
      <div className="about-content">
        <div className="about-number">01<span> / TENTANG</span></div>
        <div>
          <p className="about-lead">Layar adalah katalog film sederhana untuk membantu kamu menemukan tontonan yang menarik.</p>
          <p>Kami mengumpulkan pilihan dari beragam genre, tahun, dan gaya bercerita dalam satu tempat. Setiap film punya halaman detail supaya kamu bisa mengenal sinopsis, sutradara, durasi, rating, dan para pemerannya sebelum menonton.</p>
          <p>Website ini dibuat sebagai proyek praktikum untuk belajar membangun aplikasi multi-halaman dengan React Router.</p>
          <Link className="text-link" to="/movies">Jelajahi koleksi <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="about-stats">
        <div><strong>06</strong><span>Film pilihan</span></div>
        <div><strong>05</strong><span>Genre berbeda</span></div>
        <div><strong>∞</strong><span>Cerita untuk ditemukan</span></div>
      </div>
    </section>
  );
}

export default About;
