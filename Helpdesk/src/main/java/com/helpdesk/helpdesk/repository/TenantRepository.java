package com.helpdesk.helpdesk.repository;

import com.helpdesk.helpdesk.entity.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TenantRepository extends JpaRepository<Tenant, Long> {
}