package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity representing an authenticated user in the CMS Portal.
 *
 * <p>Schema: {@code users} table</p>
 * <ul>
 *   <li>Supports three roles: STUDENT, ADMIN, SUPERADMIN</li>
 *   <li>Username must be unique (typically email or roll number)</li>
 *   <li>Password is stored as a BCrypt hash</li>
 * </ul>
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Unique login identifier (email or roll number). */
    @Column(unique = true, nullable = false, length = 100)
    private String username;

    /** BCrypt-hashed password. Never stored in plain text. */
    @Column(nullable = false)
    private String password;

    /** Full name of the user. */
    @Column(nullable = false, length = 150)
    private String name;

    /** Role-based access control: STUDENT, ADMIN, or SUPERADMIN. */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    public enum Role {
        STUDENT, ADMIN, SUPERADMIN
    }
}
