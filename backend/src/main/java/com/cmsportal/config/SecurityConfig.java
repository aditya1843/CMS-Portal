package com.cmsportal.config;

import com.cmsportal.security.JwtFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                        // Public
                        .requestMatchers("/api/auth/**").permitAll()
                        // Student routes
                        .requestMatchers("/api/student/**").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/attendance/**").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/exams/**").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/fees/**").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/timetable/**").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        .requestMatchers(HttpMethod.GET, "/api/notifications").hasAnyRole("STUDENT", "ADMIN", "SUPERADMIN")
                        // Admin routes
                        .requestMatchers("/api/students/**", "/api/students").hasAnyRole("ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/messages/**", "/api/messages").hasAnyRole("ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/notifications/**", "/api/notifications").hasAnyRole("ADMIN", "SUPERADMIN")
                        .requestMatchers("/api/broadcasts/**", "/api/broadcasts").hasAnyRole("ADMIN", "SUPERADMIN")
                        // SuperAdmin routes
                        .requestMatchers("/api/superadmin/**", "/api/superadmin").hasRole("SUPERADMIN")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173", "http://127.0.0.1:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
