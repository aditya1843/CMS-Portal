package com.cmsportal.repository;

import com.cmsportal.entity.Exam;
import com.cmsportal.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExamRepository extends JpaRepository<Exam, Long> {
    List<Exam> findByStudent(Student student);
    List<Exam> findByStudentAndType(Student student, String type);
}
