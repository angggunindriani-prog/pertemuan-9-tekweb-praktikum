import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="container not-found-page">
      <p className="not-found-code">404</p>
      <p className="eyebrow"><span className="eyebrow-line" /> HALAMAN TIDAK DITEMUKAN</p>
      <h1>Sepertinya kamu<br /><span>salah masuk studio.</span></h1>
      <p className="page-lead">Halaman yang dicari tidak ada atau sudah dipindahkan.</p>
      <Link className="button button-primary" to="/">Kembali ke beranda <span aria-hidden="true">↗</span></Link>
    </section>
  );
}

export default NotFound;
