package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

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

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String phone;
    private String address;
    private String guardian;
    private String guardianPhone;
    private String dob;
    private String photo;

    // Academic details - stored as "BRANCH-SECTION-BATCH" e.g. "CSE-A-2024"
    private String grade;

    private String status; // active / inactive

    private Double gpa;
    private Double attendance;

    // The linked User account for login
    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}
