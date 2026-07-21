package com.cmsportal.service;

import com.cmsportal.entity.Exam;
import com.cmsportal.entity.Student;
import com.cmsportal.repository.ExamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ExamService {

    private final ExamRepository examRepository;

    /**
     * Returns exams shaped for the frontend:
     * { upcoming: [...], past: [...] }
     */
    public Map<String, Object> getExamsForStudent(Student student) {
        List<Exam> upcoming = examRepository.findByStudentAndType(student, "upcoming");
        List<Exam> past     = examRepository.findByStudentAndType(student, "past");

        Map<String, Object> result = new HashMap<>();
        result.put("upcoming", upcoming);
        result.put("past", past);
        return result;
    }
}
