package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity representing a single period/slot in the weekly class timetable.
 *
 * <p>Schema: {@code timetable_events} table</p>
 * <ul>
 *   <li>Day values: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday"</li>
 *   <li>Period values: "1" through "8" (or as configured per institution)</li>
 *   <li>Color is a hex code used for UI rendering e.g. "#4F46E5"</li>
 *   <li>Each (day, period) pair should be unique per grade/section</li>
 * </ul>
 */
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

    /**
     * Day of the week.
     * Values: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday"
     */
    @Column(nullable = false, length = 15)
    private String day;

    /**
     * Period number within the day.
     * Values: "1", "2", "3", ... "8"
     */
    @Column(nullable = false, length = 5)
    private String period;

    /** Subject name taught in this slot e.g. "Algorithms". */
    @Column(nullable = false, length = 100)
    private String subject;

    /** Faculty name teaching this period. */
    @Column(nullable = false, length = 150)
    private String teacher;

    /** Classroom or lab room identifier e.g. "CS-Lab-2". */
    @Column(length = 50)
    private String room;

    /** Hex color code for UI calendar rendering e.g. "#4F46E5". */
    @Column(length = 10)
    private String color;
}
