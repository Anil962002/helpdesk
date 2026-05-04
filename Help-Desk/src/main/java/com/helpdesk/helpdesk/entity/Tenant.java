package com.helpdesk.helpdesk.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Tenant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private String name;
}