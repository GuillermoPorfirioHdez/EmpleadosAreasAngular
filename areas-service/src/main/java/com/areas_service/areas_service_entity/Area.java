package com.areas_service.areas_service_entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "AREA")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Area {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String nombre;
}
