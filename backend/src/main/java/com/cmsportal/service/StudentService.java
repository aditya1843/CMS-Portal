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
        // Create a linked User account for the student (username = full email, default password = email prefix + "123")
        String defaultUsername = req.getEmail();
        String emailPrefix = req.getEmail().split("@")[0];
        String defaultPassword = passwordEncoder.encode(emailPrefix + "123");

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

        Student savedStudent = studentRepository.save(student);

        // Auto-seed default attendance records
        String[] subjects = {"Data Structures", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"};
        int[] total = {60, 55, 58, 50, 52};
        int[] attended = {52, 46, 50, 41, 48};
        for (int i = 0; i < subjects.length; i++) {
            double pct = Math.round((double) attended[i] / total[i] * 1000.0) / 10.0;
            attendanceRepository.save(com.cmsportal.entity.Attendance.builder()
                    .student(savedStudent)
                    .subject(subjects[i])
                    .totalClasses(total[i])
                    .attendedClasses(attended[i])
                    .percentage(pct)
                    .build());
        }

        // Auto-seed default exams
        examRepository.save(com.cmsportal.entity.Exam.builder().student(savedStudent).subject("Data Structures").examDate("2025-08-10")
                .examTime("09:00 AM").venue("Hall A").type("upcoming").build());
        examRepository.save(com.cmsportal.entity.Exam.builder().student(savedStudent).subject("Operating Systems").examDate("2025-08-12")
                .examTime("09:00 AM").venue("Hall B").type("upcoming").build());
        examRepository.save(com.cmsportal.entity.Exam.builder().student(savedStudent).subject("Mathematics").examDate("2025-05-20")
                .type("past").marksObtained(82).totalMarks(100).grade("B+").remarks("Good").build());
        examRepository.save(com.cmsportal.entity.Exam.builder().student(savedStudent).subject("Physics").examDate("2025-05-18")
                .type("past").marksObtained(75).totalMarks(100).grade("B").remarks("Average").build());

        // Auto-seed default pending fee transactions
        String[] feeTypes = {"Tuition Fee", "Lab Fee", "Hostel Fee", "Exam Fee"};
        double[] feeAmounts = {80000.0, 15000.0, 20000.0, 10000.0};
        for (int i = 0; i < feeTypes.length; i++) {
            feeTransactionRepository.save(com.cmsportal.entity.FeeTransaction.builder()
                    .student(savedStudent)
                    .description(feeTypes[i])
                    .amount(feeAmounts[i])
                    .mode("Online")
                    .status("Pending")
                    .transactionDate(java.time.LocalDateTime.now())
                    .build());
        }

        return savedStudent;
    }

    public Student updateStudent(Long id, StudentRequest req) {
        Student student = studentRepository.findById(id).orElseThrow();
        if (req.getName() != null) student.setName(req.getName());
        if (req.getEmail() != null) {
            student.setEmail(req.getEmail());
            if (student.getUser() != null) {
                student.getUser().setUsername(req.getEmail());
                userRepository.save(student.getUser());
            }
        }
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
