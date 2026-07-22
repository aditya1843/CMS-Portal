package com.cmsportal.config;

import com.cmsportal.entity.*;
import com.cmsportal.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final AdminRepository adminRepository;
    private final AttendanceRepository attendanceRepository;
    private final ExamRepository examRepository;
    private final FeeTransactionRepository feeTransactionRepository;
    private final MessageRepository messageRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            log.info("Database already seeded — skipping initialization.");
            return;
        }

        log.info("Seeding database with initial data...");

        // ── SuperAdmin ──────────────────────────────────────────────────────
        User superAdminUser = userRepository.save(User.builder()
                .username("superadmin")
                .password(passwordEncoder.encode("superadmin123"))
                .name("Super Admin")
                .role(User.Role.SUPERADMIN)
                .build());

        // ── Admin ────────────────────────────────────────────────────────────
        User adminUser = userRepository.save(User.builder()
                .username("admin")
                .password(passwordEncoder.encode("admin123"))
                .name("Dr. Priya Sharma")
                .role(User.Role.ADMIN)
                .build());

        adminRepository.save(Admin.builder()
                .name("Dr. Priya Sharma")
                .email("priya.sharma@cms.edu")
                .phone("+91 98400 11111")
                .department("Computer Science")
                .status("Active")
                .user(adminUser)
                .build());

        // ── Student 1 ────────────────────────────────────────────────────────
        User studentUser1 = userRepository.save(User.builder()
                .username("arjun.kumar")
                .password(passwordEncoder.encode("student123"))
                .name("Arjun Kumar")
                .role(User.Role.STUDENT)
                .build());

        Student student1 = studentRepository.save(Student.builder()
                .name("Arjun Kumar")
                .email("arjun.kumar@student.cms.edu")
                .phone("+91 98765 43210")
                .address("12, Gandhi Nagar, Chennai - 600042")
                .guardian("Rajesh Kumar")
                .guardianPhone("+91 98400 22222")
                .dob("2003-08-15")
                .grade("CSE-A-2024")
                .status("active")
                .gpa(8.7)
                .attendance(85.0)
                .photo("AK")
                .user(studentUser1)
                .build());

        // Attendance records for student1
        String[] subjects = {"Data Structures", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"};
        int[] total = {60, 55, 58, 50, 52};
        int[] attended = {52, 46, 50, 41, 48};
        for (int i = 0; i < subjects.length; i++) {
            double pct = Math.round((double) attended[i] / total[i] * 1000.0) / 10.0;
            attendanceRepository.save(Attendance.builder()
                    .student(student1)
                    .subject(subjects[i])
                    .totalClasses(total[i])
                    .attendedClasses(attended[i])
                    .percentage(pct)
                    .build());
        }

        // Exams for student1
        examRepository.save(Exam.builder().student(student1).subject("Data Structures").examDate("2025-08-10")
                .examTime("09:00 AM").venue("Hall A").type("upcoming").build());
        examRepository.save(Exam.builder().student(student1).subject("Operating Systems").examDate("2025-08-12")
                .examTime("09:00 AM").venue("Hall B").type("upcoming").build());
        examRepository.save(Exam.builder().student(student1).subject("Mathematics").examDate("2025-05-20")
                .type("past").marksObtained(82).totalMarks(100).grade("B+").remarks("Good").build());
        examRepository.save(Exam.builder().student(student1).subject("Physics").examDate("2025-05-18")
                .type("past").marksObtained(75).totalMarks(100).grade("B").remarks("Average").build());

        // Fee transaction for student1
        feeTransactionRepository.save(FeeTransaction.builder()
                .student(student1).description("Semester Fee - I").amount(62500.0)
                .mode("Online").status("Success").transactionDate(LocalDateTime.now().minusMonths(3))
                .receiptNumber("RCP20250001").build());

        // ── Student 2 ────────────────────────────────────────────────────────
        User studentUser2 = userRepository.save(User.builder()
                .username("priya.nair")
                .password(passwordEncoder.encode("student123"))
                .name("Priya Nair")
                .role(User.Role.STUDENT)
                .build());

        studentRepository.save(Student.builder()
                .name("Priya Nair")
                .email("priya.nair@student.cms.edu")
                .phone("+91 91234 56789")
                .address("45, Anna Salai, Chennai - 600018")
                .guardian("Suresh Nair")
                .guardianPhone("+91 97000 12345")
                .dob("2003-03-22")
                .grade("CSE-B-2024")
                .status("active")
                .gpa(9.1)
                .attendance(92.0)
                .photo("PN")
                .user(studentUser2)
                .build());

        // ── Student 3 ────────────────────────────────────────────────────────
        User studentUser3 = userRepository.save(User.builder()
                .username("rohan.sharma")
                .password(passwordEncoder.encode("student123"))
                .name("Rohan Sharma")
                .role(User.Role.STUDENT)
                .build());

        Student student3 = studentRepository.save(Student.builder()
                .name("Rohan Sharma")
                .email("rohan.sharma@student.cms.edu")
                .phone("+91 98400 33333")
                .address("78, Lake View Road, Chennai - 600096")
                .guardian("Anoop Sharma")
                .guardianPhone("+91 98400 44444")
                .dob("2003-11-05")
                .grade("CSE-A-2024")
                .status("active")
                .gpa(8.2)
                .attendance(88.0)
                .photo("RS")
                .user(studentUser3)
                .build());

        // Attendance records for student3
        for (int i = 0; i < subjects.length; i++) {
            double pct = Math.round((double) (attended[i] - 2) / total[i] * 1000.0) / 10.0;
            attendanceRepository.save(Attendance.builder()
                    .student(student3)
                    .subject(subjects[i])
                    .totalClasses(total[i])
                    .attendedClasses(attended[i] - 2)
                    .percentage(pct)
                    .build());
        }

        // ── Messages ─────────────────────────────────────────────────────────
        messageRepository.save(Message.builder().senderName("Rajesh Kumar (Parent)").senderAvatar("RK")
                .lastMessage("Regarding Arjun's semester fees").timestamp(LocalDateTime.now().minusHours(2))
                .unreadCount(1).tag("parent").build());
        messageRepository.save(Message.builder().senderName("Arjun Kumar").senderAvatar("AK")
                .lastMessage("Sir, my attendance report please").timestamp(LocalDateTime.now().minusDays(1))
                .unreadCount(0).tag("student").build());

        // ── Notifications ────────────────────────────────────────────────────
        notificationRepository.save(Notification.builder()
                .title("Semester Exams Schedule Released")
                .message("The timetable for Semester 5 exams has been published. Please check the portal.")
                .type("announcement").targetAudience("All").createdAt(LocalDateTime.now().minusHours(1)).unread(true).build());
        notificationRepository.save(Notification.builder()
                .title("Fee Payment Reminder")
                .message("Last date to pay semester fees without fine is July 31st.")
                .type("warning").targetAudience("Students").createdAt(LocalDateTime.now().minusDays(1)).unread(true).build());
        notificationRepository.save(Notification.builder()
                .title("Library Books Return")
                .message("Please return all issued library books before the semester ends.")
                .type("info").targetAudience("All").createdAt(LocalDateTime.now().minusDays(2)).unread(false).build());

        log.info("✅ Database seeded successfully!");
        log.info("──────────────────────────────────────────");
        log.info("  SuperAdmin → username: superadmin  password: superadmin123");
        log.info("  Admin      → username: admin       password: admin123");
        log.info("  Student 1  → username: arjun.kumar password: student123");
        log.info("  Student 2  → username: priya.nair  password: student123");
        log.info("  Student 3  → username: rohan.sharma password: student123");
        log.info("──────────────────────────────────────────");
    }
}
