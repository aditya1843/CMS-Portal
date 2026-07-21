package com.cmsportal.service;

import com.cmsportal.dto.NotificationRequest;
import com.cmsportal.entity.Notification;
import com.cmsportal.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public List<Notification> getAll() {
        return notificationRepository.findAllByOrderByCreatedAtDesc();
    }

    public Notification create(NotificationRequest req) {
        Notification notification = Notification.builder()
                .title(req.getTitle())
                .message(req.getMessage())
                .type(req.getType() != null ? req.getType() : "info")
                .targetAudience(req.getTargetAudience() != null ? req.getTargetAudience() : "All")
                .createdAt(LocalDateTime.now())
                .unread(true)
                .build();
        return notificationRepository.save(notification);
    }

    public void delete(Long id) {
        notificationRepository.deleteById(id);
    }
}
