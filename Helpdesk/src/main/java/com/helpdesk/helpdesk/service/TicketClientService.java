package com.helpdesk.helpdesk.service;

import com.helpdesk.helpdesk.Dto.TicketDto;
import com.helpdesk.helpdesk.Dto.TicketDto;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class TicketClientService {

    private final RestTemplate restTemplate;

    public TicketClientService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public List<TicketDto> getTickets(Long tenantId) {

        String url = "http://localhost:8082/tickets/" + tenantId;

        return restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<List<TicketDto>>() {}
        ).getBody();
    }
}