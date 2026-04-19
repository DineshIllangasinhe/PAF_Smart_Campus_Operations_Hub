package com.smartcampus.modules.ticketing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.List;

@Document(collection = "tickets")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Ticket {
    @Id
    private String id;

    @Indexed
    private String createdByUserId;

    private String resourceId;
    private String location;
    private TicketCategory category;
    private String description;
    private TicketPriority priority;
    private String preferredContact;
    private List<String> attachments;
    private TicketStatus status;
    private String assignedTechnicianId;
    private String resolutionNotes;
    private String rejectionReason;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
