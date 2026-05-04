package com.helpdesk.helpdesk.client;

import com.helpdesk.helpdesk.dto.TicketDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@FeignClient(name = "ticket-service",url = "http://localhost:8085")
public interface TicketClient {

    @GetMapping("/tickets/{tenantId}")
    List<TicketDto> getTickets(@PathVariable("tenantId") Long tenantId);

    @PostMapping("/tickets")
    TicketDto createTicket(@RequestBody TicketDto ticketDto);

    @PutMapping("/tickets/{id}")
    TicketDto resolveTicket(@PathVariable("id") Long id,
                            @RequestParam("status") String status);

    @PutMapping("/tickets/{id}/assign")
    TicketDto assignTicket(@PathVariable("id") Long id,
                           @RequestParam("userId") String userId);
}