package com.cmsportal.repository;

import com.cmsportal.entity.Attendance;
import com.cmsportal.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudent(Student student);
}
