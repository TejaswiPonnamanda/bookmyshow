import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const city = searchParams.get('city');
  const language = searchParams.get('language');

  useEffect(() => {
    fetchMovies();
  }, [language]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const url = language
        ? `http://localhost:8080/api/movies?language=${language}`
        : 'http://localhost:8080/api/movies';
      const response = await axios.get(url);
      setMovies(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load movies. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movieId) => {
    navigate(`/shows/${movieId}?city=${city}`);
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="container text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-content">
        <div className="container">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Movies in {city}</h2>
          {language && (
            <span className="badge bg-primary fs-6">
              Filter: {language}
            </span>
          )}
        </div>

        {movies.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No movies found. Please try a different filter.
          </div>
        ) : (
          <div className="row">
            {movies.map((movie) => (
              <div key={movie.id} className="col-md-4 col-sm-6 mb-4">
                <div
                  className="card movie-card h-100 shadow-sm"
                  onClick={() => handleMovieClick(movie.id)}
                >
                  <div className="card-body">
                    <h5 className="card-title">{movie.name}</h5>
                    <p className="card-text">
                      <span className="badge bg-secondary me-2">
                        {movie.language}
                      </span>
                      <span className="badge bg-info me-2">{movie.genre}</span>
                    </p>
                    <p className="card-text">
                      <small className="text-muted">
                        Duration: {movie.duration} minutes
                      </small>
                    </p>
                  </div>
                  <div className="card-footer bg-transparent">
                    <button className="btn btn-primary w-100">
                      View Show Timings
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieList;

