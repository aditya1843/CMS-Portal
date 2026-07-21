package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity representing a student enrolled in the institution.
 *
 * <p>Schema: {@code students} table</p>
 * <ul>
 *   <li>Linked one-to-one with a {@link User} account for login</li>
 *   <li>Grade format: "BRANCH-SECTION-BATCH" e.g. "CSE-A-2024"</li>
 *   <li>Status values: "active" | "inactive"</li>
 *   <li>GPA range: 0.0 – 10.0 (or 0.0 – 4.0 based on institution scale)</li>
 *   <li>Attendance: aggregate percentage stored as a double</li>
 * </ul>
 */
@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Full name of the student. */
    @Column(nullable = false, length = 150)
    private String name;

    /** Unique institutional email address. */
    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @Column(length = 15)
    private String phone;

    @Column(length = 255)
    private String address;

    /** Name of the parent or legal guardian. */
    @Column(length = 150)
    private String guardian;

    @Column(length = 15)
    private String guardianPhone;

    /** Date of birth in "YYYY-MM-DD" format. */
    @Column(length = 10)
    private String dob;

    /** Profile photo URL or file path. */
    @Column(length = 500)
    private String photo;

    /**
     * Academic grade/section/batch stored as a compound string.
     * Format: "BRANCH-SECTION-BATCH" e.g. "CSE-A-2024".
     */
    @Column(length = 50)
    private String grade;

    /** Enrollment status: "active" or "inactive". */
    @Column(length = 20)
    private String status;

    /** Cumulative GPA on the institution's grading scale. */
    private Double gpa;

    /** Overall attendance percentage (0.0 to 100.0). */
    private Double attendance;

    /** The linked User account used for portal login. */
    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;
}
