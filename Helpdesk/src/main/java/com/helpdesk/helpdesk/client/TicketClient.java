package com.helpdesk.helpdesk.client;

import com.helpdesk.helpdesk.dto.TicketDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@FeignClient(name = "ticket-service", url = "http://localhost:8082")
public interface TicketClient {

    @GetMapping("/tickets/{tenantId}")
    List<TicketDTO> getTickets(@PathVariable Long tenantId);
}