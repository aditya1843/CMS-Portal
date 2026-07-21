package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Entity representing a messaging thread / conversation entry in the portal.
 *
 * <p>Schema: {@code messages} table</p>
 * <ul>
 *   <li>Stores the most recent message in a conversation thread</li>
 *   <li>Tag values: "parent" | "student" | "faculty" — identifies the sender role</li>
 *   <li>UnreadCount tracks how many messages in the thread are unread</li>
 *   <li>SenderAvatar is a URL or base64 image reference</li>
 * </ul>
 */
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

    /** Display name of the message sender. */
    @Column(nullable = false, length = 150)
    private String senderName;

    /** URL or base64 reference to the sender's avatar image. */
    @Column(length = 500)
    private String senderAvatar;

    /** Preview text of the last message in the thread. */
    @Column(columnDefinition = "TEXT")
    private String lastMessage;

    /** Timestamp of the most recent message in this thread. */
    @Column(nullable = false)
    private LocalDateTime timestamp;

    /** Number of unread messages in this conversation thread. */
    @Column(nullable = false)
    private int unreadCount;

    /**
     * Role tag of the sender.
     * Values: "parent" | "student" | "faculty"
     */
    @Column(length = 20)
    private String tag;
}
