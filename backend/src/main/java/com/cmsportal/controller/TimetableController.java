package com.cmsportal.controller;

import com.cmsportal.dto.TimetableEventsRequest;
import com.cmsportal.entity.TimetableEvent;
import com.cmsportal.service.TimetableService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/timetable")
@RequiredArgsConstructor
public class TimetableController {

    private final TimetableService timetableService;

    /** Student view — returns simple event list grouped for the frontend */
    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> getTimetable() {
        List<TimetableEvent> events = timetableService.getAll();
        
        java.util.List<String> daysOrder = java.util.List.of("Monday", "Tuesday", "Wednesday", "Thursday", "Friday");
        java.util.List<Map<String, Object>> schedule = new java.util.ArrayList<>();
        
        for (String day : daysOrder) {
            java.util.List<TimetableEvent> dayEvents = events.stream()
                .filter(e -> day.equalsIgnoreCase(e.getDay()))
                .sorted(java.util.Comparator.comparingInt(e -> safeParseInt(e.getPeriod())))
                .toList();
            
            java.util.List<Map<String, Object>> slots = dayEvents.stream().map(e -> {
                Map<String, Object> s = new HashMap<>();
                s.put("time", getPeriodTime(safeParseInt(e.getPeriod())));
                s.put("subject", e.getSubject());
                s.put("faculty", e.getTeacher());
                s.put("room", e.getRoom() != null ? e.getRoom() : "N/A");
                return s;
            }).toList();

            Map<String, Object> dayMap = new HashMap<>();
            dayMap.put("day", day);
            dayMap.put("slots", slots);
            schedule.add(dayMap);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("schedule", schedule);
        return ResponseEntity.ok(response);
    }

    private int safeParseInt(String s) {
        if (s == null) return 0;
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private String getPeriodTime(int period) {
        switch (period) {
            case 0: return "08:00 AM - 09:00 AM";
            case 1: return "09:00 AM - 10:00 AM";
            case 2: return "10:00 AM - 11:00 AM";
            case 3: return "11:00 AM - 12:00 PM";
            case 4: return "12:00 PM - 01:00 PM";
            default: return "09:00 AM - 10:00 AM";
        }
    }

    /** Admin view — same data */
    @GetMapping("/events")
    public ResponseEntity<List<TimetableEvent>> getEvents() {
        return ResponseEntity.ok(timetableService.getAll());
    }

    @PostMapping("/events")
    public ResponseEntity<List<TimetableEvent>> saveEvents(@RequestBody TimetableEventsRequest req) {
        return ResponseEntity.ok(timetableService.saveAll(req));
    }
}
