package com.cmsportal.controller;

import com.cmsportal.entity.Student;
import com.cmsportal.service.FeeService;
import com.cmsportal.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/fees")
@RequiredArgsConstructor
public class FeeController {

    private final FeeService feeService;
    private final StudentService studentService;

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> getMyFees() {
        Student student = studentService.getMyProfile();
        return ResponseEntity.ok(feeService.getFeesForStudent(student));
    }

    @PostMapping("/pay")
    public ResponseEntity<?> payFees(@RequestBody Map<String, Object> paymentData) {
        Student student = studentService.getMyProfile();
        return ResponseEntity.ok(feeService.recordPayment(student, paymentData));
    }
}
