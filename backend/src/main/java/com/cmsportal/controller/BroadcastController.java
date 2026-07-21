package com.cmsportal.controller;

import com.cmsportal.dto.BroadcastRequest;
import com.cmsportal.entity.Broadcast;
import com.cmsportal.service.BroadcastService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/broadcasts")
@RequiredArgsConstructor
public class BroadcastController {

    private final BroadcastService broadcastService;

    @GetMapping
    public ResponseEntity<List<Broadcast>> getAll() {
        return ResponseEntity.ok(broadcastService.getAll());
    }

    @PostMapping
    public ResponseEntity<Broadcast> send(@RequestBody BroadcastRequest req) {
        return ResponseEntity.ok(broadcastService.send(req));
    }
}
