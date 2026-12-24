import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard.jsx';
import films from '../data/films.js';

function Home() {
  const featuredFilm = films.find((film) => film.id === 'dune-part-two');
  const popularFilms = films.slice(0, 3);

  useEffect(() => {
    document.title = 'Layar Film — Cerita dimulai di sini';
  }, []);

  return (
    <div className="home-page">
      <section
        className="hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(10, 11, 16, .98) 0%, rgba(10, 11, 16, .77) 43%, rgba(10, 11, 16, .12) 100%), url("${featuredFilm.image}")` }}
      >
        <div className="container hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> PILIHAN MINGGU INI</p>
          <h1>Cerita hebat<br />selalu <span>menemukan</span><br />layarnya.</h1>
          <p className="hero-copy">Jelajahi film pilihan dari berbagai genre, era, dan penjuru dunia. Temukan kisah yang pas untuk menemani waktumu.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/movies">Jelajahi koleksi <span aria-hidden="true">↗</span></Link>
            <Link className="button button-quiet" to={`/movies/${featuredFilm.id}`}>Lihat pilihan editor</Link>
          </div>
          <div className="hero-film-note">
            <span className="note-star">★</span>
            <span><strong>{featuredFilm.title}</strong><small>{featuredFilm.year} &nbsp;·&nbsp; {featuredFilm.genre} &nbsp;·&nbsp; IMDb {featuredFilm.rating}</small></span>
          </div>
        </div>
        <div className="hero-index">01 <span>/</span> 06</div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> PILIHAN UNTUKMU</p>
            <h2>Mulai dari yang <span>favorit.</span></h2>
          </div>
          <Link className="text-link" to="/movies">Semua film <span aria-hidden="true">→</span></Link>
        </div>
        <div className="movie-grid">
          {popularFilms.map((film) => <MovieCard key={film.id} film={film} />)}
        </div>
      </section>

      <section className="container quote-panel">
        <span className="quote-mark">“</span>
        <p>Film yang bagus tidak hanya ditonton. Ia tinggal di pikiran kita lama setelah layar menjadi gelap.</p>
        <span className="quote-caption">CATATAN PECINTA FILM</span>
      </section>
    </div>
  );
}

export default Home;
