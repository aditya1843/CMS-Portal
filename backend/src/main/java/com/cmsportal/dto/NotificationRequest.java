package com.cmsportal.dto;

import lombok.Data;

@Data
public class NotificationRequest {
    private String title;
    private String message;
    private String type;
    private String targetAudience;
}
