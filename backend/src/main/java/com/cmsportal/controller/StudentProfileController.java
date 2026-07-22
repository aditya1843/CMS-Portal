package com.cmsportal.controller;

import com.cmsportal.entity.Student;
import com.cmsportal.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentProfileController {

    private final StudentService studentService;

    @GetMapping("/profile")
    public ResponseEntity<Map<String, Object>> getMyProfile() {
        Student s = studentService.getMyProfile();
        Map<String, Object> m = new HashMap<>();
        m.put("id", s.getId());
        m.put("name", s.getName());
        m.put("email", s.getEmail());
        m.put("phone", s.getPhone());
        m.put("address", s.getAddress());
        m.put("guardian", s.getGuardian());
        m.put("guardianPhone", s.getGuardianPhone());
        m.put("dob", s.getDob());
        m.put("photo", s.getPhoto());
        m.put("grade", s.getGrade());
        m.put("status", s.getStatus());
        
        m.put("cgpa", s.getGpa());
        m.put("roll_number", "CMS" + String.format("%04d", s.getId()));
        
        String branch = "Computer Science";
        String semester = "6";
        if (s.getGrade() != null) {
            String[] parts = s.getGrade().split("-");
            if (parts.length > 0) {
                branch = parts[0];
            }
        }
        m.put("branch", branch);
        m.put("semester", semester);
        
        return ResponseEntity.ok(m);
    }
}
