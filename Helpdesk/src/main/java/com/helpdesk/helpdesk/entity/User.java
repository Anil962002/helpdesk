package com.helpdesk.helpdesk.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    @Column(unique = true, nullable = false)
    private String email;   // 🔥 REQUIRED for login

    @Column(nullable = false)
    private String password; // 🔐 REQUIRED for JWT

    private String role;

    private Long tenantId;
}