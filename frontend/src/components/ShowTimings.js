import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function ShowTimings() {
  const { movieId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [shows, setShows] = useState([]);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const city = searchParams.get('city');

  useEffect(() => {
    fetchMovie();
    fetchShows();
  }, [movieId, city]);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/movies/${movieId}`
      );
      setMovie(response.data);
    } catch (err) {
      console.error('Failed to fetch movie:', err);
    }
  };

  const fetchShows = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8080/api/shows?movieId=${movieId}&city=${city}`
      );
      setShows(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load show timings. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateTimeString) => {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleBookNow = (showId) => {
    navigate(`/booking/${showId}`);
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
        {movie && (
          <div className="card mb-4 shadow-sm">
            <div className="card-body">
              <h3 className="card-title">{movie.name}</h3>
              <p className="card-text">
                <span className="badge bg-secondary me-2">{movie.language}</span>
                <span className="badge bg-info me-2">{movie.genre}</span>
                <span className="text-muted">Duration: {movie.duration} min</span>
              </p>
            </div>
          </div>
        )}

        <h4 className="mb-4">Show Timings in {city}</h4>

        {shows.length === 0 ? (
          <div className="alert alert-info" role="alert">
            No shows available for this movie in {city}.
          </div>
        ) : (
          <div className="row">
            {shows.map((show) => (
              <div key={show.id} className="col-md-6 mb-3">
                <div className="show-time-card">
                  <h5>{show.theatre.name}</h5>
                  <p className="text-muted mb-2">
                    {formatDateTime(show.showTime)}
                  </p>
                  <p className="mb-3">
                    <strong>Available Seats:</strong> {show.availableSeats}
                  </p>
                  <button
                    className="btn btn-success"
                    onClick={() => handleBookNow(show.id)}
                    disabled={show.availableSeats === 0}
                  >
                    {show.availableSeats > 0 ? 'Book Now' : 'Sold Out'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShowTimings;

