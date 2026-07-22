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

        log.info("✅ Database seeded successfully!");
        log.info("──────────────────────────────────────────");
        log.info("  SuperAdmin → username: superadmin  password: superadmin123");
        log.info("  Admin      → username: admin       password: admin123");
        log.info("──────────────────────────────────────────");
    }
}
