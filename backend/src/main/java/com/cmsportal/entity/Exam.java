package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity representing an exam (upcoming or past) for a student.
 *
 * <p>Schema: {@code exams} table</p>
 * <ul>
 *   <li>Type "upcoming": only subject, examDate, examTime, and venue are populated</li>
 *   <li>Type "past": additionally includes marksObtained, totalMarks, grade, and remarks</li>
 *   <li>Grade values: "A+", "A", "B+", "B", "C", "D", "F", etc.</li>
 * </ul>
 */
@Entity
@Table(name = "exams")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The student this exam record is associated with. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    /** Subject name e.g. "Operating Systems". */
    @Column(nullable = false, length = 100)
    private String subject;

    /** Exam date in "YYYY-MM-DD" format. */
    @Column(length = 10)
    private String examDate;

    /** Exam time in "HH:mm" format e.g. "09:30". */
    @Column(length = 10)
    private String examTime;

    /** Venue / hall name e.g. "Block A - Hall 101". */
    @Column(length = 150)
    private String venue;

    /** Exam classification: "upcoming" or "past". */
    @Column(nullable = false, length = 10)
    private String type;

    // ── Past exam result fields ─────────────────────────────────────────────

    /** Marks scored by the student (populated for past exams only). */
    private Integer marksObtained;

    /** Maximum marks for the exam (populated for past exams only). */
    private Integer totalMarks;

    /** Letter grade awarded e.g. "A+", "B" (populated for past exams only). */
    @Column(length = 5)
    private String grade;

    /** Instructor remarks or feedback (populated for past exams only). */
    @Column(columnDefinition = "TEXT")
    private String remarks;
}
