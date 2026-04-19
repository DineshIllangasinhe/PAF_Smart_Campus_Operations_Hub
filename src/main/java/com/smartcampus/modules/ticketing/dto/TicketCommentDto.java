package com.smartcampus.modules.ticketing.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TicketCommentDto {
    @NotBlank
    private String authorUserId;

    @NotBlank
    private String content;
}
