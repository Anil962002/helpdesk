package com.helpdesk.helpdesk.repository;

import com.helpdesk.helpdesk.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    List<User> findByTenantId(Long tenantId);
}