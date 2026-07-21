package com.cmsportal.controller;

import com.cmsportal.entity.Student;
import com.cmsportal.service.AttendanceService;
import com.cmsportal.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final StudentService studentService;

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> getMyAttendance() {
        Student student = studentService.getMyProfile();
        return ResponseEntity.ok(attendanceService.getAttendanceForStudent(student));
    }
}
