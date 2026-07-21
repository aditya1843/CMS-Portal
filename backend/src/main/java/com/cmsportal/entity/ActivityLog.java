package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Entity that audits admin actions performed in the CMS Portal.
 *
 * <p>Schema: {@code activity_logs} table</p>
 * <ul>
 *   <li>Every significant admin action (create/update/delete) is logged here</li>
 *   <li>IP address is captured from the HTTP request for audit trails</li>
 *   <li>Timestamp is recorded at the moment the action occurs</li>
 * </ul>
 */
@Entity
@Table(name = "activity_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ActivityLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Name of the admin who performed the action. */
    @Column(nullable = false, length = 150)
    private String adminName;

    /** Short action verb e.g. "CREATED_STUDENT", "UPDATED_TIMETABLE". */
    @Column(nullable = false, length = 100)
    private String action;

    /** Human-readable description with context/details of the action. */
    @Column(columnDefinition = "TEXT")
    private String details;

    /** Exact date-time when the action was performed. */
    @Column(nullable = false)
    private LocalDateTime timestamp;

    /** IPv4 or IPv6 address of the admin client at the time of action. */
    @Column(length = 50)
    private String ipAddress;
}
