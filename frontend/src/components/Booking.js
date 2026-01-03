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
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Generate seat map - total seats = available + booked
  const totalSeats = show ? show.availableSeats + (50 - show.availableSeats) : 50;
  const bookedSeats = show ? 50 - show.availableSeats : 0;

  useEffect(() => {
    fetchShow();
  }, [showId]);

  const fetchShow = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8090/api/shows/${showId}`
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

  const handleSeatClick = (seatNumber) => {
    if (seatNumber <= bookedSeats) return; // Can't select booked seats
    
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
      setSeatsBooked(seatsBooked - 1);
    } else {
      if (selectedSeats.length < show.availableSeats) {
        setSelectedSeats([...selectedSeats, seatNumber]);
        setSeatsBooked(seatsBooked + 1);
      }
    }
  };

  const getSeatStatus = (seatNumber) => {
    if (seatNumber <= bookedSeats) return 'taken';
    if (selectedSeats.includes(seatNumber)) return 'selected';
    return 'available';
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
      const response = await axios.post('http://localhost:8090/api/bookings', {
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
    <div className="main-content" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="card shadow-lg border-0" style={{ borderRadius: '16px', overflow: 'hidden' }}>
              <div className="card-header text-white" style={{
                background: 'linear-gradient(135deg, var(--bms-red) 0%, var(--bms-red-dark) 100%)',
                padding: '24px',
                border: 'none'
              }}>
                <h3 className="mb-0" style={{ fontWeight: '700' }}>
                  <i className="bi bi-ticket-perforated me-2"></i>
                  Book Your Tickets
                </h3>
              </div>
              <div className="card-body p-4">
                {/* Movie & Show Details */}
                <div className="mb-4" style={{
                  background: '#f8f9fa',
                  borderRadius: '12px',
                  padding: '24px',
                  border: '1px solid #e9ecef'
                }}>
                  <div className="row g-3">
                    <div className="col-12">
                      <h4 style={{ color: '#1A1A1A', fontWeight: '700', marginBottom: '16px' }}>
                        {show.movie.name}
                      </h4>
                    </div>
                    <div className="col-md-6">
                      <div style={{ fontSize: '13px', color: '#6c757d', marginBottom: '4px' }}>
                        <i className="bi bi-building me-1"></i>
                        Theatre
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1A1A1A' }}>
                        {show.theatre.name}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div style={{ fontSize: '13px', color: '#6c757d', marginBottom: '4px' }}>
                        <i className="bi bi-geo-alt me-1"></i>
                        City
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1A1A1A' }}>
                        {show.theatre.city}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div style={{ fontSize: '13px', color: '#6c757d', marginBottom: '4px' }}>
                        <i className="bi bi-calendar3 me-1"></i>
                        Show Time
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '600', color: '#1A1A1A' }}>
                        {new Date(show.showTime).toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div style={{ fontSize: '13px', color: '#6c757d', marginBottom: '4px' }}>
                        <i className="bi bi-ticket me-1"></i>
                        Available Seats
                      </div>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: show.availableSeats > 0 ? 'var(--seat-available)' : '#dc3545' }}>
                        {show.availableSeats}
                      </div>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert" style={{ borderRadius: '10px' }}>
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    <div>{error}</div>
                  </div>
                )}

                <form onSubmit={handleBooking} className="booking-form">
                  <div className="mb-4">
                    <label htmlFor="userName" className="form-label">
                      <i className="bi bi-person me-2"></i>
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="userName"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      placeholder="Enter your full name"
                      style={{ fontSize: '16px' }}
                    />
                  </div>

                  {/* Visual Seat Map */}
                  <div className="seat-map-container">
                    <h5 className="mb-3" style={{ color: '#1A1A1A', fontWeight: '600', textAlign: 'center' }}>
                      <i className="bi bi-grid-3x3-gap me-2"></i>
                      Select Your Seats
                    </h5>
                    <div className="seat-map">
                      {Array.from({ length: Math.min(totalSeats, 50) }, (_, i) => {
                        const seatNumber = i + 1;
                        const status = getSeatStatus(seatNumber);
                        return (
                          <div
                            key={seatNumber}
                            className={`seat-item seat-${status}`}
                            onClick={() => handleSeatClick(seatNumber)}
                            title={status === 'taken' ? 'Booked' : status === 'selected' ? 'Selected' : 'Available'}
                          >
                            {seatNumber}
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Screen Indicator */}
                    <div className="text-center mb-4">
                      <div style={{
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), transparent)',
                        padding: '8px 40px',
                        borderRadius: '4px',
                        display: 'inline-block',
                        fontSize: '14px',
                        color: '#6c757d',
                        fontWeight: '600'
                      }}>
                        🎬 SCREEN 🎬
                      </div>
                    </div>

                    {/* Seat Legend */}
                    <div className="seat-legend">
                      <div className="legend-item">
                        <div className="legend-box legend-available"></div>
                        <span>Available</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-box legend-selected"></div>
                        <span>Selected</span>
                      </div>
                      <div className="legend-item">
                        <div className="legend-box legend-taken"></div>
                        <span>Booked</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label d-block mb-3">
                      <i className="bi bi-people me-2"></i>
                      Number of Seats Selected: <strong style={{ color: 'var(--bms-red)' }}>{seatsBooked}</strong>
                    </label>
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
                    <div className="text-center mt-2">
                      <small className="text-muted">
                        <i className="bi bi-info-circle me-1"></i>
                        Maximum {show.availableSeats} seats available
                      </small>
                    </div>
                  </div>

                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-success btn-lg"
                      disabled={booking || show.availableSeats === 0}
                      style={{ 
                        padding: '16px',
                        fontSize: '18px',
                        fontWeight: '600',
                        background: 'linear-gradient(135deg, var(--bms-red) 0%, var(--bms-red-dark) 100%)',
                        border: 'none'
                      }}
                    >
                      {booking ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle me-2"></i>
                          Confirm Booking
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => navigate(-1)}
                      style={{ padding: '12px', borderRadius: '8px' }}
                    >
                      <i className="bi bi-arrow-left me-2"></i>
                      Go Back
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

