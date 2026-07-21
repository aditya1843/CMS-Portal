package com.cmsportal.service;

import com.cmsportal.dto.TimetableEventsRequest;
import com.cmsportal.entity.TimetableEvent;
import com.cmsportal.repository.TimetableEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TimetableService {

    private final TimetableEventRepository timetableEventRepository;

    public List<TimetableEvent> getAll() {
        return timetableEventRepository.findAll();
    }

    @Transactional
    public List<TimetableEvent> saveAll(TimetableEventsRequest req) {
        // Replace all events with the new set
        timetableEventRepository.deleteAll();
        List<TimetableEvent> events = req.getEvents().stream()
                .map(dto -> TimetableEvent.builder()
                        .day(dto.getDay())
                        .period(dto.getPeriod())
                        .subject(dto.getSubject())
                        .teacher(dto.getTeacher())
                        .room(dto.getRoom())
                        .color(dto.getColor())
                        .build())
                .collect(Collectors.toList());
        return timetableEventRepository.saveAll(events);
    }
}
