package com.helpdesk.ticketservice.service;

import com.helpdesk.ticketservice.entity.Ticket;
import com.helpdesk.ticketservice.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketService {

    private final TicketRepository repo;

    public TicketService(TicketRepository repo) {

        this.repo = repo;
    }

    public Ticket createTicket(Ticket ticket) {

        ticket.setStatus("OPEN");
        ticket.setTenantId(1L);

        if (ticket.getCreatedBy() == null || ticket.getCreatedBy().trim().isEmpty()) {
            throw new RuntimeException("createdBy is required");
        }

        return repo.save(ticket);
    }
    public List<Ticket> getTickets(Long tenantId) {
        return repo.findByTenantId(tenantId);
    }
    public Ticket updateStatus(Long id, String status) {
        Ticket t = repo.findById(id).orElseThrow();
        t.setStatus(status);
        return repo.save(t);
    }
    public Ticket assignTicket(Long id, String userId) {
        Ticket t = repo.findById(id).orElseThrow();
        t.setAssignedTo(userId);
        return repo.save(t);
    }
}