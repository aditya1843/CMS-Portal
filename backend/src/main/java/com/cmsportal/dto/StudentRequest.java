package com.cmsportal.dto;

import lombok.Data;

@Data
public class StudentRequest {
    private String name;
    private String email;
    private String phone;
    private String address;
    private String guardian;
    private String guardianPhone;
    private String dob;
    private String grade;   // "BRANCH-SECTION-BATCH"
    private String status;
    private Double gpa;
    private Double attendance;
    private String photo;
}
