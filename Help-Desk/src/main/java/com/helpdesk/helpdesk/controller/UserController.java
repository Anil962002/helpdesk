package com.helpdesk.helpdesk.controller;

import com.helpdesk.helpdesk.dto.TicketDto;
import com.helpdesk.helpdesk.entity.Tenant;
import com.helpdesk.helpdesk.entity.User;
import com.helpdesk.helpdesk.service.TenantService;
import com.helpdesk.helpdesk.service.TicketClientService;
import com.helpdesk.helpdesk.service.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class UserController {

    private final TenantService tenantService;
    private final UserService userService;
    private final TicketClientService ticketClientService;

    public UserController(TenantService tenantService,
                          UserService userService,
                          TicketClientService ticketClientService) {
        this.tenantService = tenantService;
        this.userService = userService;
        this.ticketClientService = ticketClientService;
    }

    @PostMapping("/tickets")
    @PreAuthorize("hasAnyRole('USER','MSSP','ADMIN')")
    public TicketDto createTicket(@RequestBody TicketDto ticketDto) {
        return ticketClientService.createTicket(ticketDto);
    }

    @GetMapping("/tickets/{tenantId}")
    @PreAuthorize("hasAnyRole('USER','MSSP','ADMIN')")
    public List<TicketDto> getTickets(@PathVariable Long tenantId) {
        return ticketClientService.getTickets(tenantId);
    }

    @PutMapping("/tickets/{id}/resolve")
    @PreAuthorize("hasRole('ADMIN')")
    public TicketDto resolveTicket(@PathVariable Long id) {
        return ticketClientService.resolveTicket(id);
    }

    @PutMapping("/tickets/{id}/assign")
    @PreAuthorize("hasAnyRole('USER','MSSP','ADMIN')")
    public TicketDto assignTicket(@PathVariable Long id,
                                  @RequestParam String userId) {
        return ticketClientService.assignTicket(id, userId);
    }

    @PostMapping("/master/tenant")
    @PreAuthorize("hasRole('ADMIN')")
    public Tenant createTenant(@RequestBody Tenant tenant) {
        return tenantService.createTenant(tenant);
    }

    @PostMapping("/mssp/user")
    @PreAuthorize("hasAnyRole('MSSP','ADMIN')")
    public User createUser(@RequestBody User user) {
        return userService.createUser(user);
    }

    @GetMapping("/users/{tenantId}")
    @PreAuthorize("hasAnyRole('USER','MSSP','ADMIN')")
    public List<User> getUsers(@PathVariable Long tenantId) {
        return userService.getUsersByTenant(tenantId);
    }
}

