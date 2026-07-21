package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Entity representing a broadcast message sent to one or more audiences.
 *
 * <p>Schema: {@code broadcasts} table</p>
 * <ul>
 *   <li>Channel values: "SMS" | "Email" | "WhatsApp" | "Push"</li>
 *   <li>Audience values: "All" | "Students" | "Admins" | "Year-1" | "Branch-CSE"</li>
 *   <li>Status values: "Sent" | "Scheduled" | "Draft"</li>
 *   <li>SentAt records when the broadcast was dispatched or scheduled for</li>
 * </ul>
 */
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

    /** Headline/subject of the broadcast. */
    @Column(nullable = false, length = 200)
    private String title;

    /** Full body content of the broadcast message. */
    @Column(columnDefinition = "TEXT", nullable = false)
    private String message;

    /**
     * Delivery channel.
     * Values: "SMS" | "Email" | "WhatsApp" | "Push"
     */
    @Column(nullable = false, length = 20)
    private String channel;

    /**
     * Target audience group.
     * Values: "All" | "Students" | "Admins" | "Year-X" | "Branch-Y"
     */
    @Column(nullable = false, length = 50)
    private String audience;

    /**
     * Current status of the broadcast.
     * Values: "Sent" | "Scheduled" | "Draft"
     */
    @Column(nullable = false, length = 20)
    private String status;

    /** Timestamp when the broadcast was sent or is scheduled to be sent. */
    @Column(nullable = false)
    private LocalDateTime sentAt;

    /** Name of the admin who initiated the broadcast. */
    @Column(length = 150)
    private String sentBy;
}
