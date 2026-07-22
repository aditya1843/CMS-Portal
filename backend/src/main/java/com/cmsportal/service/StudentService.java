package com.cmsportal.service;

import com.cmsportal.dto.StudentRequest;
import com.cmsportal.entity.Student;
import com.cmsportal.entity.User;
import com.cmsportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AttendanceRepository attendanceRepository;
    private final ExamRepository examRepository;
    private final FeeTransactionRepository feeTransactionRepository;

    /** Get the student profile for the currently authenticated user */
    public Student getMyProfile() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username).orElseThrow();
        return studentRepository.findByUser(user).orElseThrow();
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id).orElseThrow();
    }

    public Student createStudent(StudentRequest req) {
        // Create a linked User account for the student (default password = email prefix)
        String defaultUsername = req.getEmail().split("@")[0];
        String defaultPassword = passwordEncoder.encode(defaultUsername + "123");

        User user = User.builder()
                .username(defaultUsername)
                .password(defaultPassword)
                .name(req.getName())
                .role(User.Role.STUDENT)
                .build();
        userRepository.save(user);

        Student student = Student.builder()
                .name(req.getName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .address(req.getAddress())
                .guardian(req.getGuardian())
                .guardianPhone(req.getGuardianPhone())
                .dob(req.getDob())
                .grade(req.getGrade())
                .status(req.getStatus() != null ? req.getStatus() : "active")
                .gpa(req.getGpa() != null ? req.getGpa() : 0.0)
                .attendance(req.getAttendance() != null ? req.getAttendance() : 100.0)
                .photo(req.getPhoto() != null ? req.getPhoto() :
                        req.getName().chars().filter(c -> c == ' ').count() > 0 ?
                                req.getName().substring(0, 1).toUpperCase() + req.getName().substring(req.getName().lastIndexOf(' ') + 1, req.getName().lastIndexOf(' ') + 2).toUpperCase() :
                                req.getName().substring(0, 2).toUpperCase())
                .user(user)
                .build();

        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, StudentRequest req) {
        Student student = studentRepository.findById(id).orElseThrow();
        if (req.getName() != null) student.setName(req.getName());
        if (req.getEmail() != null) student.setEmail(req.getEmail());
        if (req.getPhone() != null) student.setPhone(req.getPhone());
        if (req.getAddress() != null) student.setAddress(req.getAddress());
        if (req.getGuardian() != null) student.setGuardian(req.getGuardian());
        if (req.getGuardianPhone() != null) student.setGuardianPhone(req.getGuardianPhone());
        if (req.getDob() != null) student.setDob(req.getDob());
        if (req.getGrade() != null) student.setGrade(req.getGrade());
        if (req.getStatus() != null) student.setStatus(req.getStatus());
        if (req.getGpa() != null) student.setGpa(req.getGpa());
        if (req.getAttendance() != null) student.setAttendance(req.getAttendance());
        return studentRepository.save(student);
    }

    @Transactional
    public void deleteStudent(Long id) {
        Student student = studentRepository.findById(id).orElseThrow();
        attendanceRepository.deleteAll(attendanceRepository.findByStudent(student));
        examRepository.deleteAll(examRepository.findByStudent(student));
        feeTransactionRepository.deleteAll(feeTransactionRepository.findByStudentOrderByTransactionDateDesc(student));
        studentRepository.delete(student);
        if (student.getUser() != null) {
            userRepository.delete(student.getUser());
        }
    }
}
