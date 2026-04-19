package com.smartcampus.modules.booking.persistence;

import com.smartcampus.modules.booking.domain.Booking;
import com.smartcampus.modules.booking.domain.BookingStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByRequestedByUserId(String requestedByUserId);

    List<Booking> findByResourceIdAndBookingDateAndStatusIn(
            String resourceId,
            LocalDate bookingDate,
            List<BookingStatus> statuses
    );

    List<Booking> findByStatus(BookingStatus status);
}
