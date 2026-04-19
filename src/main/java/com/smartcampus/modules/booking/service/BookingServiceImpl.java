package com.smartcampus.modules.booking.service;

import com.smartcampus.catalogue.domain.Resource;
import com.smartcampus.catalogue.persistence.ResourceRepository;
import com.smartcampus.common.exception.BusinessValidationException;
import com.smartcampus.modules.booking.domain.Booking;
import com.smartcampus.modules.booking.domain.BookingStatus;
import com.smartcampus.modules.booking.dto.BookingRequestDto;
import com.smartcampus.modules.booking.dto.BookingResponseDto;
import com.smartcampus.modules.booking.dto.BookingReviewDto;
import com.smartcampus.modules.booking.exception.BookingConflictException;
import com.smartcampus.modules.booking.exception.BookingNotFoundException;
import com.smartcampus.modules.booking.persistence.BookingRepository;
import com.smartcampus.modules.notification.domain.NotificationType;
import com.smartcampus.modules.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final ResourceRepository resourceRepository;
    private final NotificationService notificationService;

    @Override
    public BookingResponseDto createBooking(BookingRequestDto requestDto) {
        validateResourceAvailability(requestDto.getResourceId());
        validateTimeRange(requestDto);
        validateConflict(requestDto);

        Booking booking = Booking.builder()
                .resourceId(requestDto.getResourceId())
                .requestedByUserId(requestDto.getRequestedByUserId())
                .bookingDate(requestDto.getBookingDate())
                .startTime(requestDto.getStartTime())
                .endTime(requestDto.getEndTime())
                .purpose(requestDto.getPurpose())
                .expectedAttendees(requestDto.getExpectedAttendees())
                .status(BookingStatus.PENDING)
                .build();
        return toDto(bookingRepository.save(booking));
    }

    @Override
    public List<BookingResponseDto> getMyBookings(String userId) {
        return bookingRepository.findByRequestedByUserId(userId).stream().map(this::toDto).toList();
    }

    @Override
    public List<BookingResponseDto> getAllBookings(BookingStatus status) {
        List<Booking> bookings = status == null ? bookingRepository.findAll() : bookingRepository.findByStatus(status);
        return bookings.stream().map(this::toDto).toList();
    }

    @Override
    public BookingResponseDto approveBooking(String bookingId, BookingReviewDto reviewDto) {
        Booking booking = findBooking(bookingId);
        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new BusinessValidationException("Only PENDING bookings can be approved.");
        }
        booking.setStatus(BookingStatus.APPROVED);
        booking.setReviewedByUserId(reviewDto.getReviewedByUserId());
        booking.setReviewReason(reviewDto.getReason());
        Booking saved = bookingRepository.save(booking);
        notificationService.notifyUser(
                saved.getRequestedByUserId(),
                NotificationType.BOOKING_STATUS_CHANGED,
                "Booking approved",
                "Your booking request has been approved.",
                "BOOKING",
                saved.getId()
        );
        return toDto(saved);
    }

    @Override
    public BookingResponseDto rejectBooking(String bookingId, BookingReviewDto reviewDto) {
        Booking booking = findBooking(bookingId);
        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new BusinessValidationException("Only PENDING bookings can be rejected.");
        }
        booking.setStatus(BookingStatus.REJECTED);
        booking.setReviewedByUserId(reviewDto.getReviewedByUserId());
        booking.setReviewReason(reviewDto.getReason());
        Booking saved = bookingRepository.save(booking);
        notificationService.notifyUser(
                saved.getRequestedByUserId(),
                NotificationType.BOOKING_STATUS_CHANGED,
                "Booking rejected",
                "Your booking request has been rejected.",
                "BOOKING",
                saved.getId()
        );
        return toDto(saved);
    }

    @Override
    public BookingResponseDto cancelBooking(String bookingId, String cancelledByUserId) {
        Booking booking = findBooking(bookingId);
        if (!booking.getRequestedByUserId().equals(cancelledByUserId) && !isAdminLike(cancelledByUserId)) {
            throw new BusinessValidationException("Only owner or admin can cancel this booking.");
        }
        if (booking.getStatus() == BookingStatus.CANCELLED || booking.getStatus() == BookingStatus.REJECTED) {
            throw new BusinessValidationException("Booking is already finalized.");
        }
        booking.setStatus(BookingStatus.CANCELLED);
        Booking saved = bookingRepository.save(booking);
        notificationService.notifyUser(
                saved.getRequestedByUserId(),
                NotificationType.BOOKING_STATUS_CHANGED,
                "Booking cancelled",
                "Your booking has been cancelled.",
                "BOOKING",
                saved.getId()
        );
        return toDto(saved);
    }

    private Booking findBooking(String bookingId) {
        return bookingRepository.findById(bookingId)
                .orElseThrow(() -> new BookingNotFoundException("Booking not found with id: " + bookingId));
    }

    private void validateResourceAvailability(String resourceId) {
        Resource resource = resourceRepository.findById(resourceId)
                .orElseThrow(() -> new BusinessValidationException("Resource not found for booking: " + resourceId));
        if (!resource.getStatus().name().equals("ACTIVE")) {
            throw new BusinessValidationException("Selected resource is OUT_OF_SERVICE.");
        }
    }

    private void validateTimeRange(BookingRequestDto requestDto) {
        if (!requestDto.getStartTime().isBefore(requestDto.getEndTime())) {
            throw new BusinessValidationException("startTime must be before endTime.");
        }
    }

    private void validateConflict(BookingRequestDto requestDto) {
        List<Booking> existing = bookingRepository.findByResourceIdAndBookingDateAndStatusIn(
                requestDto.getResourceId(),
                requestDto.getBookingDate(),
                List.of(BookingStatus.PENDING, BookingStatus.APPROVED)
        );
        boolean overlap = existing.stream().anyMatch(b ->
                requestDto.getStartTime().isBefore(b.getEndTime())
                        && requestDto.getEndTime().isAfter(b.getStartTime()));
        if (overlap) {
            throw new BookingConflictException("Booking conflict: overlapping slot exists for the selected resource.");
        }
    }

    private boolean isAdminLike(String userId) {
        return userId != null && userId.toLowerCase().startsWith("admin");
    }

    private BookingResponseDto toDto(Booking booking) {
        return BookingResponseDto.builder()
                .id(booking.getId())
                .resourceId(booking.getResourceId())
                .requestedByUserId(booking.getRequestedByUserId())
                .bookingDate(booking.getBookingDate())
                .startTime(booking.getStartTime())
                .endTime(booking.getEndTime())
                .purpose(booking.getPurpose())
                .expectedAttendees(booking.getExpectedAttendees())
                .status(booking.getStatus())
                .reviewReason(booking.getReviewReason())
                .reviewedByUserId(booking.getReviewedByUserId())
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .build();
    }
}
