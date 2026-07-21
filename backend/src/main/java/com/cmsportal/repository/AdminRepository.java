package com.cmsportal.repository;

import com.cmsportal.entity.Admin;
import com.cmsportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByUser(User user);
    Optional<Admin> findByEmail(String email);
}
