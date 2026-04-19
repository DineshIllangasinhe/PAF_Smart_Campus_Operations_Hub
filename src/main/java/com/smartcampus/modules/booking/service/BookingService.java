package com.smartcampus.modules.booking.service;

import com.smartcampus.modules.booking.domain.BookingStatus;
import com.smartcampus.modules.booking.dto.BookingRequestDto;
import com.smartcampus.modules.booking.dto.BookingResponseDto;
import com.smartcampus.modules.booking.dto.BookingReviewDto;

import java.util.List;

public interface BookingService {
    BookingResponseDto createBooking(BookingRequestDto requestDto);

    List<BookingResponseDto> getMyBookings(String userId);

    List<BookingResponseDto> getAllBookings(BookingStatus status);

    BookingResponseDto approveBooking(String bookingId, BookingReviewDto reviewDto);

    BookingResponseDto rejectBooking(String bookingId, BookingReviewDto reviewDto);

    BookingResponseDto cancelBooking(String bookingId, String cancelledByUserId);
}
