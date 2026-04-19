package com.smartcampus.modules.booking.web;

import com.smartcampus.common.api.ApiResponse;
import com.smartcampus.modules.booking.domain.BookingStatus;
import com.smartcampus.modules.booking.dto.BookingRequestDto;
import com.smartcampus.modules.booking.dto.BookingResponseDto;
import com.smartcampus.modules.booking.dto.BookingReviewDto;
import com.smartcampus.modules.booking.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<ApiResponse<BookingResponseDto>> create(@Valid @RequestBody BookingRequestDto requestDto) {
        BookingResponseDto created = bookingService.createBooking(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Booking created", created));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<BookingResponseDto>>> getMine(@RequestParam String userId) {
        return ResponseEntity.ok(ApiResponse.success("My bookings", bookingService.getMyBookings(userId)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<BookingResponseDto>>> getAll(
            @RequestParam(required = false) BookingStatus status) {
        return ResponseEntity.ok(ApiResponse.success("All bookings", bookingService.getAllBookings(status)));
    }

    @PatchMapping("/{bookingId}/approve")
    public ResponseEntity<ApiResponse<BookingResponseDto>> approve(
            @PathVariable String bookingId,
            @Valid @RequestBody BookingReviewDto reviewDto) {
        return ResponseEntity.ok(ApiResponse.success("Booking approved", bookingService.approveBooking(bookingId, reviewDto)));
    }

    @PatchMapping("/{bookingId}/reject")
    public ResponseEntity<ApiResponse<BookingResponseDto>> reject(
            @PathVariable String bookingId,
            @Valid @RequestBody BookingReviewDto reviewDto) {
        return ResponseEntity.ok(ApiResponse.success("Booking rejected", bookingService.rejectBooking(bookingId, reviewDto)));
    }

    @PatchMapping("/{bookingId}/cancel")
    public ResponseEntity<ApiResponse<BookingResponseDto>> cancel(
            @PathVariable String bookingId,
            @RequestParam String cancelledByUserId) {
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled", bookingService.cancelBooking(bookingId, cancelledByUserId)));
    }
}
