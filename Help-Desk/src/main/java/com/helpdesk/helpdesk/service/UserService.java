package com.helpdesk.helpdesk.service;

import com.helpdesk.helpdesk.entity.User;
import com.helpdesk.helpdesk.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {

        this.repository = repository;
    }

    public User createUser(User user) {

        return repository.save(user);
    }

    public List<User> getUsersByTenant(Long tenantId) {

        return repository.findByTenantId(tenantId);
    }
}