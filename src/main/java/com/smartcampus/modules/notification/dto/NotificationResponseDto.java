package com.smartcampus.modules.notification.dto;

import com.smartcampus.modules.notification.domain.NotificationType;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;

@Data
@Builder
public class NotificationResponseDto {
    private String id;
    private String userId;
    private NotificationType type;
    private String title;
    private String message;
    private String referenceType;
    private String referenceId;
    private boolean read;
    private Instant readAt;
    private Instant createdAt;
}
