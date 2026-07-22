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

        List<Map<String, Object>> formattedUpcoming = upcoming.stream().map(e -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", e.getId());
            m.put("name", e.getSubject());
            m.put("type", e.getType());
            m.put("status", "Scheduled");
            m.put("date", e.getExamDate());
            m.put("time", e.getExamTime());
            m.put("venue", e.getVenue());
            return m;
        }).toList();

        List<Map<String, Object>> formattedPast = past.stream().map(e -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", e.getId());
            m.put("name", e.getSubject());
            m.put("type", e.getType());
            m.put("date", e.getExamDate());
            m.put("marksObtained", e.getMarksObtained());
            m.put("totalMarks", e.getTotalMarks());
            m.put("grade", e.getGrade());
            m.put("remarks", e.getRemarks());
            return m;
        }).toList();

        Map<String, Object> result = new HashMap<>();
        result.put("upcoming", formattedUpcoming);
        result.put("past", formattedPast);
        return result;
    }
}
