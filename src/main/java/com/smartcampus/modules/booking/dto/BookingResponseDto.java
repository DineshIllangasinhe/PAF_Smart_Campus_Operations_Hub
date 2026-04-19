package com.smartcampus.modules.booking.dto;

import com.smartcampus.modules.booking.domain.BookingStatus;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
public class BookingResponseDto {
    private String id;
    private String resourceId;
    private String requestedByUserId;
    private LocalDate bookingDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String purpose;
    private Integer expectedAttendees;
    private BookingStatus status;
    private String reviewReason;
    private String reviewedByUserId;
    private Instant createdAt;
    private Instant updatedAt;
}
