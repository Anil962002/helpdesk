package com.helpdesk.helpdesk.service;

import com.helpdesk.helpdesk.client.TicketClient;
import com.helpdesk.helpdesk.dto.TicketDto;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketClientService {

    private final TicketClient client;

    public TicketClientService(TicketClient client) {

        this.client = client;
    }

    public List<TicketDto> getTickets(Long tenantId) {

        return client.getTickets(tenantId);
    }

    public TicketDto createTicket(TicketDto ticketDto) {

        return client.createTicket(ticketDto);
    }

    public TicketDto resolveTicket(Long id) {

        return client.resolveTicket(id, "RESOLVED");
    }

    public TicketDto assignTicket(Long id, String userId) {

        return client.assignTicket(id, userId);
    }
}