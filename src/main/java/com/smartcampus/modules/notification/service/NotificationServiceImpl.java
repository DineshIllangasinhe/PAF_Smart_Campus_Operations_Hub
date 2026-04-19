package com.smartcampus.modules.notification.service;

import com.smartcampus.modules.notification.domain.Notification;
import com.smartcampus.modules.notification.domain.NotificationType;
import com.smartcampus.modules.notification.dto.NotificationResponseDto;
import com.smartcampus.modules.notification.persistence.NotificationRepository;
import com.smartcampus.common.exception.BusinessValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;

    @Override
    public void notifyUser(
            String userId,
            NotificationType type,
            String title,
            String message,
            String referenceType,
            String referenceId) {
        Notification notification = Notification.builder()
                .userId(userId)
                .type(type)
                .title(title)
                .message(message)
                .referenceType(referenceType)
                .referenceId(referenceId)
                .isRead(false)
                .build();
        notificationRepository.save(notification);
    }

    @Override
    public List<NotificationResponseDto> getUserNotifications(String userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public NotificationResponseDto markAsRead(String notificationId, String userId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new BusinessValidationException("Notification not found: " + notificationId));
        if (!notification.getUserId().equals(userId)) {
            throw new BusinessValidationException("Cannot mark another user's notification as read.");
        }
        notification.setRead(true);
        notification.setReadAt(Instant.now());
        return toDto(notificationRepository.save(notification));
    }

    @Override
    public void markAllAsRead(String userId) {
        List<Notification> notifications = notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
        Instant now = Instant.now();
        notifications.forEach(n -> {
            n.setRead(true);
            n.setReadAt(now);
        });
        notificationRepository.saveAll(notifications);
    }

    private NotificationResponseDto toDto(Notification n) {
        return NotificationResponseDto.builder()
                .id(n.getId())
                .userId(n.getUserId())
                .type(n.getType())
                .title(n.getTitle())
                .message(n.getMessage())
                .referenceType(n.getReferenceType())
                .referenceId(n.getReferenceId())
                .read(n.isRead())
                .readAt(n.getReadAt())
                .createdAt(n.getCreatedAt())
                .build();
    }
}
