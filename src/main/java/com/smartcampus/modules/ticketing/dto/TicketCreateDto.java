package com.smartcampus.modules.ticketing.dto;

import com.smartcampus.modules.ticketing.domain.TicketCategory;
import com.smartcampus.modules.ticketing.domain.TicketPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class TicketCreateDto {
    @NotBlank
    private String createdByUserId;

    private String resourceId;

    @NotBlank
    private String location;

    @NotNull
    private TicketCategory category;

    @NotBlank
    private String description;

    @NotNull
    private TicketPriority priority;

    @NotBlank
    private String preferredContact;

    private List<String> attachments;
}
