package com.cmsportal.controller;

import com.cmsportal.dto.AdminRequest;
import com.cmsportal.entity.Admin;
import com.cmsportal.entity.ActivityLog;
import com.cmsportal.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/superadmin")
@RequiredArgsConstructor
public class SuperAdminController {

    private final AdminService adminService;

    @GetMapping("/admins")
    public ResponseEntity<List<Admin>> getAllAdmins() {
        return ResponseEntity.ok(adminService.getAll());
    }

    @PostMapping("/admins")
    public ResponseEntity<Admin> createAdmin(@RequestBody AdminRequest req) {
        return ResponseEntity.ok(adminService.create(req));
    }

    @PutMapping("/admins/{id}")
    public ResponseEntity<Admin> updateAdmin(@PathVariable Long id, @RequestBody AdminRequest req) {
        return ResponseEntity.ok(adminService.update(id, req));
    }

    @DeleteMapping("/admins/{id}")
    public ResponseEntity<Void> deleteAdmin(@PathVariable Long id) {
        adminService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/activity")
    public ResponseEntity<List<ActivityLog>> getActivityLog() {
        return ResponseEntity.ok(adminService.getActivityLog());
    }
}
