package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity tracking per-subject attendance for each student.
 *
 * <p>Schema: {@code attendance_records} table</p>
 * <ul>
 *   <li>Each row represents one subject's attendance record for a student</li>
 *   <li>Percentage is calculated as: (attendedClasses / totalClasses) * 100</li>
 * </ul>
 */
@Entity
@Table(name = "attendance_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The student this attendance record belongs to. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    /** Name of the subject e.g. "Data Structures". */
    @Column(nullable = false, length = 100)
    private String subject;

    /** Total number of classes conducted for this subject. */
    @Column(nullable = false)
    private int totalClasses;

    /** Number of classes attended by the student. */
    @Column(nullable = false)
    private int attendedClasses;

    /** Attendance percentage = (attendedClasses / totalClasses) * 100. */
    @Column(nullable = false)
    private double percentage;
}
