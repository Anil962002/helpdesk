package com.helpdesk.helpdesk.repository;

import com.helpdesk.helpdesk.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    List<User> findByTenantId(Long tenantId);

    // 🔥 ADD THIS (VERY IMPORTANT)
    Optional<User> findByEmail(String email);
}