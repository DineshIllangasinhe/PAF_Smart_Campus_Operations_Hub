package com.smartcampus.modules.booking.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BookingReviewDto {

    @NotBlank
    private String reviewedByUserId;

    private String reason;
}
