package com.smartcampus.modules.ticketing.dto;

import com.smartcampus.modules.ticketing.domain.TicketStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TicketUpdateDto {
    @NotBlank
    private String updatedByUserId;

    private String assignedTechnicianId;

    @NotNull
    private TicketStatus status;

    private String resolutionNotes;
    private String rejectionReason;
}
