package com.cmsportal.dto;

import lombok.Data;

@Data
public class AdminRequest {
    private String name;
    private String email;
    private String phone;
    private String department;
    private String status;
    private String password; // only for create
}
