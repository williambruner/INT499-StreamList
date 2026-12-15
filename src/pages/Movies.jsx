import { useEffect, useRef, useState } from 'react';
import { Search, Film, Star, CalendarDays, AlertCircle } from 'lucide-react';

// Classroom demonstration: Vite exposes VITE_* variables to browser code. Use only a
// TMDB key intended for client-side development; never use a private secret here.
const API_KEY = import.meta.env.VITE_TMDB_API_KEY?.trim();
const POSTER_BASE = 'https://image.tmdb.org/t/p/w342';

export default function Movies() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  async function handleSearch(event) {
    event.preventDefault();
    const cleaned = query.trim();
    if (!cleaned) return;
    controllerRef.current?.abort();
    setSearched(true);
    setResults([]);
    setError('');
    if (!API_KEY) {
      setError('TMDB API key is missing. Add VITE_TMDB_API_KEY to .env.local and restart Vite.');
      return;
    }
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    try {
      const url = new URL('https://api.themoviedb.org/3/search/movie');
      url.searchParams.set('api_key', API_KEY);
      url.searchParams.set('query', cleaned);
      url.searchParams.set('include_adult', 'false');
      url.searchParams.set('language', 'en-US');
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`TMDB request failed (HTTP ${response.status}). Check the key or try again.`);
      const data = await response.json();
      if (controller.signal.aborted) return;
      setResults(Array.isArray(data.results) ? data.results : []);
    } catch (err) {
      if (err.name !== 'AbortError' && !controller.signal.aborted) setError(err.message || 'Movie lookup failed.');
    } finally {
      if (controllerRef.current === controller) setLoading(false);
    }
  }

  return (
    <section className="hero movies-page">
      <div className="eyebrow"><Film size={16}/> WEEK 3 · LIVE TMDB INTEGRATION</div>
      <h1>Find your next <span>favorite movie.</span></h1>
      <p className="lead">Search The Movie Database for real movie information, including posters, release years, ratings, and descriptions.</p>
      <div className="form-panel movie-search-panel">
        <form className="entry-form" onSubmit={handleSearch}>
          <label htmlFor="movie-query">Search movies</label>
          <div className="field-row">
            <input id="movie-query" type="search" placeholder="Try Interstellar or The Dark Knight" value={query} onChange={(e) => setQuery(e.target.value)} required maxLength={120}/>
            <button type="submit" disabled={loading}><Search size={18}/>{loading ? 'Searching…' : 'Search TMDB'}</button>
          </div>
          <p className="hint">Movie results are requested live from TMDB when you search. Your personal watchlist is saved locally on the StreamList page.</p>
        </form>
      </div>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{loading ? 'Searching for movies' : error ? 'Movie search failed' : searched ? `${results.length} movie results found` : ''}</div>
      {error && <div className="api-message api-error" role="alert"><AlertCircle size={18}/>{error}</div>}
      {!error && searched && !loading && results.length === 0 && <div className="api-message">No matching movies found. Try a different title.</div>}
      {loading && <div className="api-message" role="status">Searching for movies…</div>}
      {results.length > 0 && <><h2 className="results-heading">Search results <span>({results.length})</span></h2><div className="movie-grid">
        {results.map((movie) => <article className="movie-card" key={movie.id}>
          {movie.poster_path ? <img className="movie-poster" src={`${POSTER_BASE}${movie.poster_path}`} loading="lazy" alt={`Poster for ${movie.title}`}/> : <div className="movie-poster movie-poster-empty"><Film size={35}/><span>No poster available</span></div>}
          <div className="movie-details"><h3>{movie.title}</h3><div className="movie-facts"><span><CalendarDays size={14}/> {movie.release_date?.slice(0, 4) || 'Year unknown'}</span><span><Star size={14}/> {typeof movie.vote_average === 'number' ? movie.vote_average.toFixed(1) : 'N/A'} / 10</span></div><p>{movie.overview || 'No description available.'}</p><a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noopener noreferrer">View on TMDB</a></div>
        </article>)}
      </div></>}
      <p className="tmdb-credit">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </section>
  );
}
