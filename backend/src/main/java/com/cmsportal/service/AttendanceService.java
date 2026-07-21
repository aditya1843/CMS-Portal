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
     * { overall_percentage, subjects: [ { subject, totalClasses, attendedClasses, percentage } ] }
     */
    public Map<String, Object> getAttendanceForStudent(Student student) {
        List<Attendance> records = attendanceRepository.findByStudent(student);

        double overall = records.isEmpty() ? 0 :
                records.stream().mapToDouble(Attendance::getPercentage).average().orElse(0);

        Map<String, Object> result = new HashMap<>();
        result.put("overall_percentage", Math.round(overall * 10.0) / 10.0);
        result.put("subjects", records);
        return result;
    }
}
