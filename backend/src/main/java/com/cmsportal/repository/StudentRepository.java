package com.cmsportal.repository;

import com.cmsportal.entity.Student;
import com.cmsportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUser(User user);
    Optional<Student> findByEmail(String email);
}
