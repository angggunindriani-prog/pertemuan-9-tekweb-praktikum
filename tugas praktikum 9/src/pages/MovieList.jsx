import { useMemo, useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';
import films from '../data/films.js';

function MovieList() {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Semua');
  const genres = ['Semua', ...new Set(films.map((film) => film.genre))];

  const filteredFilms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return films.filter((film) => {
      const matchesGenre = selectedGenre === 'Semua' || film.genre === selectedGenre;
      const matchesQuery = !normalizedQuery
        || film.title.toLowerCase().includes(normalizedQuery)
        || film.director.toLowerCase().includes(normalizedQuery);
      return matchesGenre && matchesQuery;
    });
  }, [query, selectedGenre]);

  return (
    <section className="container listing-page">
      <div className="page-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> ARSIP LAYAR</p>
        <h1>Semua <span>film.</span></h1>
        <p className="page-lead">Dari kisah yang membuat berpikir sampai petualangan yang membawa jauh. Pilih tontonan berikutnya.</p>
      </div>

      <div className="list-toolbar">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari judul atau sutradara..."
            aria-label="Cari judul atau sutradara"
          />
        </label>
        <div className="genre-filters" aria-label="Filter genre">
          {genres.map((genre) => (
            <button
              className={`filter-chip${selectedGenre === genre ? ' selected' : ''}`}
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              type="button"
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <p className="results-count">{filteredFilms.length} film ditemukan</p>
      {filteredFilms.length > 0 ? (
        <div className="movie-grid">
          {filteredFilms.map((film) => <MovieCard key={film.id} film={film} />)}
        </div>
      ) : (
        <div className="empty-state">
          <span aria-hidden="true">⌕</span>
          <h2>Belum ada film yang cocok.</h2>
          <p>Coba kata kunci atau genre lain.</p>
        </div>
      )}
    </section>
  );
}

export default MovieList;
