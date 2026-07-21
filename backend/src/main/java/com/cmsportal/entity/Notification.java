package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Entity representing a system or admin-generated notification.
 *
 * <p>Schema: {@code notifications} table</p>
 * <ul>
 *   <li>Type values: "info" | "warning" | "success" | "alert" | "announcement"</li>
 *   <li>Target audience: "All" | "Students" | "Admins"</li>
 *   <li>Unread flag defaults to {@code true}; marked false after user reads it</li>
 *   <li>CreatedAt is set at the time of notification creation</li>
 * </ul>
 */
@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Short title headline of the notification. */
    @Column(nullable = false, length = 200)
    private String title;

    /** Full notification body/message content. */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    /**
     * Visual type for UI rendering.
     * Values: "info" | "warning" | "success" | "alert" | "announcement"
     */
    @Column(nullable = false, length = 20)
    private String type;

    /**
     * Intended recipient group.
     * Values: "All" | "Students" | "Admins"
     */
    @Column(nullable = false, length = 20)
    private String targetAudience;

    /** Timestamp when this notification was created. */
    @Column(nullable = false)
    private LocalDateTime createdAt;

    /** Read/unread state; defaults to {@code true} (unread) on creation. */
    @Builder.Default
    @Column(nullable = false)
    private boolean unread = true;
}
