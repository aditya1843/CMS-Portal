package com.cmsportal.service;

import com.cmsportal.dto.BroadcastRequest;
import com.cmsportal.entity.Broadcast;
import com.cmsportal.repository.BroadcastRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BroadcastService {

    private final BroadcastRepository broadcastRepository;

    public List<Broadcast> getAll() {
        return broadcastRepository.findAllByOrderBySentAtDesc();
    }

    public Broadcast send(BroadcastRequest req) {
        String sentBy = SecurityContextHolder.getContext().getAuthentication().getName();
        Broadcast broadcast = Broadcast.builder()
                .title(req.getTitle())
                .message(req.getMessage())
                .channel(req.getChannel())
                .audience(req.getAudience())
                .status("Sent")
                .sentAt(LocalDateTime.now())
                .sentBy(sentBy)
                .build();
        return broadcastRepository.save(broadcast);
    }
}
