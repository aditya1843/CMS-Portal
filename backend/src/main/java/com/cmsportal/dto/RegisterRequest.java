package com.cmsportal.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String username;
    private String password;
    private String name;
    private String role; // "admin", "superadmin", "student"
    
    // Additional info for Admin or Student profiles
    private String email;
    private String phone;
    private String department;
}
