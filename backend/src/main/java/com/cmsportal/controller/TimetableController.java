package com.cmsportal.controller;

import com.cmsportal.dto.TimetableEventsRequest;
import com.cmsportal.entity.TimetableEvent;
import com.cmsportal.service.TimetableService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timetable")
@RequiredArgsConstructor
public class TimetableController {

    private final TimetableService timetableService;

    /** Student view — returns simple event list */
    @GetMapping("/")
    public ResponseEntity<List<TimetableEvent>> getTimetable() {
        return ResponseEntity.ok(timetableService.getAll());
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
