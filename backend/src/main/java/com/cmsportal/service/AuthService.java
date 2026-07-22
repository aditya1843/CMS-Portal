package com.cmsportal.service;

import com.cmsportal.dto.LoginRequest;
import com.cmsportal.dto.LoginResponse;
import com.cmsportal.dto.RegisterRequest;
import com.cmsportal.entity.Admin;
import com.cmsportal.entity.Student;
import com.cmsportal.entity.User;
import com.cmsportal.repository.AdminRepository;
import com.cmsportal.repository.StudentRepository;
import com.cmsportal.repository.UserRepository;
import com.cmsportal.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminRepository adminRepository;
    private final StudentRepository studentRepository;

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
        User user = userRepository.findByUsername(request.getUsername()).orElseThrow();

        String token = jwtUtil.generateToken(userDetails, user.getRole().name());

        LoginResponse.UserInfo userInfo = new LoginResponse.UserInfo(
                user.getId(),
                user.getName(),
                user.getUsername(),
                user.getRole().name().toLowerCase());

        return new LoginResponse(token, userInfo);
    }

    public User register(RegisterRequest request) {
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new IllegalArgumentException("Username already exists");
        }

        User.Role role;
        try {
            role = User.Role.valueOf(request.getRole().toUpperCase());
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid role. Must be SUPERADMIN, ADMIN");
        }

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .role(role)
                .build();
        User savedUser = userRepository.save(user);

        if (role == User.Role.ADMIN) {
            Admin admin = Admin.builder()
                    .name(request.getName())
                    .email(request.getEmail() != null ? request.getEmail() : request.getUsername() + "@cms.edu")
                    .phone(request.getPhone() != null ? request.getPhone() : "")
                    .department(request.getDepartment() != null ? request.getDepartment() : "General")
                    .status("Active")
                    .user(savedUser)
                    .build();
            adminRepository.save(admin);
        }

        return savedUser;
    }
}
