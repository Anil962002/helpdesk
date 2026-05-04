package com.helpdesk.helpdesk.service;

import com.helpdesk.helpdesk.entity.Tenant;
import com.helpdesk.helpdesk.entity.User;
import com.helpdesk.helpdesk.repository.TenantRepository;
import com.helpdesk.helpdesk.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepo;
    private final TenantRepository tenantRepo;
    private final PasswordEncoder passwordEncoder;

    // ✅ Create Tenant
    public Tenant createTenant(Tenant tenant) {
        return tenantRepo.save(tenant);
    }

    // ✅ Create User (FIXED)
    public User createUser(User user) {

        // 🔹 Validate tenant using tenantId
        tenantRepo.findById(user.getTenantId())
                .orElseThrow(() -> new RuntimeException("Tenant not found"));

        // 🔐 Encode password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepo.save(user);
    }

    // ✅ Get users by tenant
    public List<User> getUsersByTenant(Long tenantId) {
        return userRepo.findByTenantId(tenantId);
    }
}