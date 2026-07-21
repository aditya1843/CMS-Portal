package com.cmsportal.controller;

import com.cmsportal.entity.Student;
import com.cmsportal.service.ExamService;
import com.cmsportal.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/exams")
@RequiredArgsConstructor
public class ExamController {

    private final ExamService examService;
    private final StudentService studentService;

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> getMyExams() {
        Student student = studentService.getMyProfile();
        return ResponseEntity.ok(examService.getExamsForStudent(student));
    }
}
