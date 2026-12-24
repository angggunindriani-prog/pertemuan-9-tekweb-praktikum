import { Link, useNavigate, useParams } from 'react-router-dom';
import films from '../data/films.js';

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const film = films.find((item) => item.id === id);

  if (!film) {
    return (
      <section className="container detail-not-found">
        <p className="eyebrow"><span className="eyebrow-line" /> FILM TIDAK DITEMUKAN</p>
        <h1>Judul ini belum ada di arsip.</h1>
        <Link className="button button-primary" to="/movies">Kembali ke koleksi</Link>
      </section>
    );
  }

  return (
    <article className="container detail-page">
      <button className="back-button" onClick={() => navigate(-1)} type="button">
        <span aria-hidden="true">←</span> Kembali
      </button>
      <div className="detail-layout">
        <div className="detail-poster-wrap">
          <img className="detail-poster" src={film.image} alt={`Sampul film ${film.title}`} />
          <span className="detail-rating">★ {film.rating.toFixed(1)} <small>/ 10</small></span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {film.genre.toUpperCase()}</p>
          <h1>{film.title}<span className="title-period">.</span></h1>
          <p className="detail-subtitle">{film.year} <span>·</span> {film.duration} <span>·</span> Disutradarai {film.director}</p>
          <div className="detail-rule" />
          <h2>Tentang film</h2>
          <p className="detail-synopsis">{film.synopsis}</p>
          <h2>Pemeran pilihan</h2>
          <ul className="cast-list">
            {film.cast.map((person) => <li key={person}>{person}</li>)}
          </ul>
          <Link className="button button-primary detail-browse" to="/movies">Lihat film lainnya <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </article>
  );
}

export default MovieDetail;
