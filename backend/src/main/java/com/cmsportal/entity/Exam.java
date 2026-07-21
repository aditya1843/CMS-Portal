package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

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

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    private String subject;
    private String examDate;
    private String examTime;
    private String venue;
    private String type; // upcoming / past

    // Past exam fields
    private Integer marksObtained;
    private Integer totalMarks;
    private String grade;
    private String remarks;
}
