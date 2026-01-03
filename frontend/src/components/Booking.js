import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Booking() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [seatsBooked, setSeatsBooked] = useState(1);
  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchShow();
  }, [showId]);

  const fetchShow = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8080/api/shows/${showId}`
      );
      setShow(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load show details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDecreaseSeats = () => {
    if (seatsBooked > 1) {
      setSeatsBooked(seatsBooked - 1);
    }
  };

  const handleIncreaseSeats = () => {
    if (show && seatsBooked < show.availableSeats) {
      setSeatsBooked(seatsBooked + 1);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setError('Please enter your name');
      return;
    }

    try {
      setBooking(true);
      setError(null);
      const response = await axios.post('http://localhost:8080/api/bookings', {
        showId: parseInt(showId),
        seatsBooked: seatsBooked,
        userName: userName,
      });

      alert(
        `Booking confirmed! Booking ID: ${response.data.id}\nSeats: ${seatsBooked}\nMovie: ${show.movie.name}\nTheatre: ${show.theatre.name}`
      );
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data || 'Failed to create booking. Please try again.'
      );
    } finally {
      setBooking(false);
    }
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

  if (!show) {
    return (
      <div className="main-content">
        <div className="container">
          <div className="alert alert-danger" role="alert">
            Show not found.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Book Your Tickets</h4>
              </div>
              <div className="card-body">
                <div className="mb-4">
                  <h5>{show.movie.name}</h5>
                  <p className="text-muted mb-2">
                    <strong>Theatre:</strong> {show.theatre.name}
                  </p>
                  <p className="text-muted mb-2">
                    <strong>City:</strong> {show.theatre.city}
                  </p>
                  <p className="text-muted mb-2">
                    <strong>Show Time:</strong>{' '}
                    {new Date(show.showTime).toLocaleString('en-IN')}
                  </p>
                  <p className="text-muted">
                    <strong>Available Seats:</strong> {show.availableSeats}
                  </p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleBooking} className="booking-form">
                  <div className="mb-3">
                    <label htmlFor="userName" className="form-label">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="userName"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Number of Seats</label>
                    <div className="seat-selector">
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={handleDecreaseSeats}
                        disabled={seatsBooked <= 1}
                      >
                        -
                      </button>
                      <span>{seatsBooked}</span>
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={handleIncreaseSeats}
                        disabled={
                          !show || seatsBooked >= show.availableSeats
                        }
                      >
                        +
                      </button>
                    </div>
                    <small className="text-muted">
                      Maximum {show.availableSeats} seats available
                    </small>
                  </div>

                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-success btn-lg"
                      disabled={booking || show.availableSeats === 0}
                    >
                      {booking ? 'Processing...' : 'Confirm Booking'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(-1)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;

