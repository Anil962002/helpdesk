package com.helpdesk.helpdesk.dto;

import lombok.Data;

@Data
public class TicketDto {

    private Long id;
    private Long tenantId;
    private String title;
    private String description;
    private String status;
    private String createdBy;
    private String assignedTo;
}