package com.bookmyshow.service;

import com.bookmyshow.entity.Booking;
import com.bookmyshow.entity.Show;
import com.bookmyshow.exception.BookingException;
import com.bookmyshow.repository.BookingRepository;
import com.bookmyshow.repository.ShowRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ShowRepository showRepository;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }

    @Transactional
    public Booking createBooking(Long showId, Integer seatsBooked, String userName) {
        Optional<Show> showOpt = showRepository.findById(showId);
        
        if (showOpt.isEmpty()) {
            throw new BookingException("Show not found with id: " + showId);
        }

        Show show = showOpt.get();

        if (show.getAvailableSeats() < seatsBooked) {
            throw new BookingException("Not enough seats available. Available: " + show.getAvailableSeats() + ", Requested: " + seatsBooked);
        }

        show.setAvailableSeats(show.getAvailableSeats() - seatsBooked);
        showRepository.save(show);

        Booking booking = new Booking(show, seatsBooked, userName);
        return bookingRepository.save(booking);
    }
}

