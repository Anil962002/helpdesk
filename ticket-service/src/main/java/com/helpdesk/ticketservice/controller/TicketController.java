package com.helpdesk.ticketservice.controller;

import com.helpdesk.ticketservice.entity.Ticket;
import com.helpdesk.ticketservice.service.TicketService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    private final TicketService service;

    public TicketController(TicketService service) {
        this.service = service;
    }

    @PostMapping
    public Ticket create(@RequestBody Ticket ticket) {
        return service.createTicket(ticket);
    }

    @GetMapping("/{tenantId}")
    public List<Ticket> getTickets(@PathVariable Long tenantId) {
        return service.getTickets(tenantId);
    }

    @PutMapping("/{id}")
    public Ticket updateStatus(@PathVariable Long id,
                               @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    @PutMapping("/{id}/resolve")
    public Ticket resolve(@PathVariable Long id) {
        return service.updateStatus(id, "RESOLVED");
    }

    @PutMapping("/{id}/assign")
    public Ticket assign(@PathVariable Long id,
                         @RequestParam String userId) {
        return service.assignTicket(id, userId);
    }
}