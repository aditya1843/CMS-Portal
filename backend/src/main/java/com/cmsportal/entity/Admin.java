package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity representing an admin user with departmental access.
 *
 * <p>Schema: {@code admins} table</p>
 * <ul>
 *   <li>Each Admin is linked one-to-one with a {@link User} account for login</li>
 *   <li>Status values: "Active" | "Inactive"</li>
 *   <li>Department is a free-text field e.g. "Computer Science", "Finance"</li>
 * </ul>
 */
@Entity
@Table(name = "admins")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Full name of the admin. */
    @Column(nullable = false, length = 150)
    private String name;

    /** Unique institutional email address. */
    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @Column(length = 15)
    private String phone;

    /** Department the admin manages e.g. "Computer Science". */
    @Column(length = 100)
    private String department;

    /** Account status: "Active" or "Inactive". */
    @Column(nullable = false, length = 20)
    private String status;

    /** The linked User account used for portal login. */
    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;
}
