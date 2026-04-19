package com.smartcampus.modules.notification.service;

import com.smartcampus.modules.notification.domain.NotificationType;
import com.smartcampus.modules.notification.dto.NotificationResponseDto;

import java.util.List;

public interface NotificationService {
    void notifyUser(
            String userId,
            NotificationType type,
            String title,
            String message,
            String referenceType,
            String referenceId
    );

    List<NotificationResponseDto> getUserNotifications(String userId);

    NotificationResponseDto markAsRead(String notificationId, String userId);

    void markAllAsRead(String userId);
}
