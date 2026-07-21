package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "broadcasts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Broadcast {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String message;

    private String channel;     // SMS / Email / WhatsApp / Push
    private String audience;    // All / Students / Admins / Year-X / Branch-Y
    private String status;      // Sent / Scheduled / Draft

    @Column(nullable = false)
    private LocalDateTime sentAt;

    private String sentBy;
}
