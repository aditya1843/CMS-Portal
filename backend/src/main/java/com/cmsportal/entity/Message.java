package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String senderName;
    private String senderAvatar;

    @Column(columnDefinition = "TEXT")
    private String lastMessage;

    private LocalDateTime timestamp;
    private int unreadCount;
    private String tag; // parent / student / faculty
}
