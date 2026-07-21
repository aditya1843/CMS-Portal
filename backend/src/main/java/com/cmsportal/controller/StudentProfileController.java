package com.cmsportal.controller;

import com.cmsportal.entity.Student;
import com.cmsportal.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentProfileController {

    private final StudentService studentService;

    @GetMapping("/profile")
    public ResponseEntity<Student> getMyProfile() {
        return ResponseEntity.ok(studentService.getMyProfile());
    }
}
