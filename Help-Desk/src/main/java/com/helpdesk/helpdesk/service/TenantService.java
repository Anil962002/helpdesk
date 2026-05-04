package com.helpdesk.helpdesk.service;

import com.helpdesk.helpdesk.entity.Tenant;
import com.helpdesk.helpdesk.repository.TenantRepository;
import org.springframework.stereotype.Service;

@Service
public class TenantService {

    private final TenantRepository repository;

    public TenantService(TenantRepository repository) {

        this.repository = repository;
    }

    public Tenant createTenant(Tenant tenant) {

        return repository.save(tenant);
    }
}