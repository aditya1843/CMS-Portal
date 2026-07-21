package com.cmsportal.service;

import com.cmsportal.dto.AdminRequest;
import com.cmsportal.entity.Admin;
import com.cmsportal.entity.ActivityLog;
import com.cmsportal.entity.User;
import com.cmsportal.repository.AdminRepository;
import com.cmsportal.repository.ActivityLogRepository;
import com.cmsportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminRepository adminRepository;
    private final UserRepository userRepository;
    private final ActivityLogRepository activityLogRepository;
    private final PasswordEncoder passwordEncoder;

    public List<Admin> getAll() {
        return adminRepository.findAll();
    }

    public Admin create(AdminRequest req) {
        String username = req.getEmail().split("@")[0];
        String rawPw = req.getPassword() != null ? req.getPassword() : username + "@CMS";
        User user = User.builder()
                .username(username)
                .password(passwordEncoder.encode(rawPw))
                .name(req.getName())
                .role(User.Role.ADMIN)
                .build();
        userRepository.save(user);

        Admin admin = Admin.builder()
                .name(req.getName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .department(req.getDepartment())
                .status(req.getStatus() != null ? req.getStatus() : "Active")
                .user(user)
                .build();
        Admin saved = adminRepository.save(admin);
        logActivity("Created admin account: " + req.getName());
        return saved;
    }

    public Admin update(Long id, AdminRequest req) {
        Admin admin = adminRepository.findById(id).orElseThrow();
        if (req.getName() != null) admin.setName(req.getName());
        if (req.getPhone() != null) admin.setPhone(req.getPhone());
        if (req.getDepartment() != null) admin.setDepartment(req.getDepartment());
        if (req.getStatus() != null) admin.setStatus(req.getStatus());
        Admin saved = adminRepository.save(admin);
        logActivity("Updated admin account: " + admin.getName());
        return saved;
    }

    public void delete(Long id) {
        Admin admin = adminRepository.findById(id).orElseThrow();
        adminRepository.deleteById(id);
        logActivity("Deleted admin account: " + admin.getName());
    }

    public List<ActivityLog> getActivityLog() {
        return activityLogRepository.findAllByOrderByTimestampDesc();
    }

    private void logActivity(String action) {
        String actor = SecurityContextHolder.getContext().getAuthentication().getName();
        activityLogRepository.save(ActivityLog.builder()
                .adminName(actor)
                .action(action)
                .details("")
                .timestamp(LocalDateTime.now())
                .build());
    }
}
