package com.helpdesk.helpdesk.controller;

import com.helpdesk.helpdesk.Dto.TicketDto;
import com.helpdesk.helpdesk.Dto.TicketDto;   // ✅ ADD THIS
import com.helpdesk.helpdesk.entity.Tenant;
import com.helpdesk.helpdesk.entity.User;
import com.helpdesk.helpdesk.service.UserService;
import com.helpdesk.helpdesk.service.TicketClientService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class UserController {

    private final UserService service;
    private final TicketClientService ticketClientService;

    public UserController(UserService service, TicketClientService ticketClientService) {
        this.service = service;
        this.ticketClientService = ticketClientService;
    }

    @PostMapping("/master/tenant")
    public Tenant createTenant(@RequestBody Tenant tenant) {
        return service.createTenant(tenant);
    }

    @PostMapping("/mssp/user")
    public User createUser(@RequestBody User user) {
        return service.createUser(user);
    }

    @GetMapping("/users/{tenantId}")
    public List<User> getUsers(@PathVariable Long tenantId) {
        return service.getUsersByTenant(tenantId);
    }

    // 🔥 Clean API (DTO used)
    @GetMapping("/tickets/{tenantId}")
    public List<TicketDto> getTickets(@PathVariable Long tenantId) {
        return ticketClientService.getTickets(tenantId);
    }
}