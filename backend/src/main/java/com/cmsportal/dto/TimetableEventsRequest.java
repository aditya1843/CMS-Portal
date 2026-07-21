package com.cmsportal.dto;

import lombok.Data;
import java.util.List;

@Data
public class TimetableEventsRequest {
    private List<TimetableEventDTO> events;

    @Data
    public static class TimetableEventDTO {
        private Long id;
        private String day;
        private String period;
        private String subject;
        private String teacher;
        private String room;
        private String color;
    }
}
