package com.cmsportal.dto;

import lombok.Data;

@Data
public class BroadcastRequest {
    private String title;
    private String message;
    private String channel;
    private String audience;
}
