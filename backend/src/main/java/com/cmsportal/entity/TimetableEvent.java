package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "timetable_events")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TimetableEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String day;     // Monday, Tuesday, etc.
    private String period;  // "1", "2", etc.
    private String subject;
    private String teacher;
    private String room;
    private String color;
}
