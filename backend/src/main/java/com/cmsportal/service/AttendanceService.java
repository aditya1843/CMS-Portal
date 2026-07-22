package com.cmsportal.service;

import com.cmsportal.entity.Attendance;
import com.cmsportal.entity.Student;
import com.cmsportal.repository.AttendanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    /**
     * Returns attendance data shaped for the frontend:
     * { overall_percentage, subjects: [ { name, code, attended, total, percentage } ] }
     */
    public Map<String, Object> getAttendanceForStudent(Student student) {
        List<Attendance> records = attendanceRepository.findByStudent(student);

        double overall = records.isEmpty() ? 0 :
                records.stream().mapToDouble(Attendance::getPercentage).average().orElse(0);

        List<Map<String, Object>> mappedSubjects = records.stream().map(r -> {
            Map<String, Object> m = new HashMap<>();
            m.put("name", r.getSubject());
            m.put("code", generateSubjectCode(r.getSubject()));
            m.put("attended", r.getAttendedClasses());
            m.put("total", r.getTotalClasses());
            m.put("percentage", r.getPercentage());
            return m;
        }).toList();

        Map<String, Object> result = new HashMap<>();
        result.put("overall_percentage", Math.round(overall * 10.0) / 10.0);
        result.put("subjects", mappedSubjects);
        return result;
    }

    private String generateSubjectCode(String subject) {
        if (subject == null) return "SUB101";
        switch (subject) {
            case "Data Structures": return "CS201";
            case "Operating Systems": return "CS202";
            case "DBMS": return "CS203";
            case "Computer Networks": return "CS204";
            case "Software Engineering": return "CS205";
            default:
                StringBuilder code = new StringBuilder();
                for (String word : subject.split(" ")) {
                    if (!word.isEmpty()) {
                        code.append(Character.toUpperCase(word.charAt(0)));
                    }
                }
                if (code.length() < 2) code.append("SUB");
                code.append("101");
                return code.toString();
        }
    }
}
