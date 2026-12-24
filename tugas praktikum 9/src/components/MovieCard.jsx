import { Link } from 'react-router-dom';

function MovieCard({ film }) {
  return (
    <article className="movie-card">
      <Link className="movie-poster-link" to={`/movies/${film.id}`} aria-label={`Lihat detail ${film.title}`}>
        <img className="movie-poster" src={film.image} alt={`Sampul film ${film.title}`} loading="lazy" />
        <span className="poster-rating">★ {film.rating.toFixed(1)}</span>
        <span className="poster-view">Lihat detail <span aria-hidden="true">↗</span></span>
      </Link>
      <div className="movie-card-info">
        <div>
          <p className="movie-meta">{film.year} <span>·</span> {film.genre}</p>
          <h3><Link to={`/movies/${film.id}`}>{film.title}</Link></h3>
        </div>
        <span className="movie-duration">{film.duration}</span>
      </div>
    </article>
  );
}

export default MovieCard;
