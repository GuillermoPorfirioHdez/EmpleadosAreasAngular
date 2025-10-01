package com.empleados_service.empleados_service_entity;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "EMPLEADOS", uniqueConstraints = {
        @UniqueConstraint(columnNames = "ID_EMPLEADO")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Empleado {

    // ID generado automáticamente por Oracle
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="ID")
    private Long id; 

    @NotNull(message = "El nombre completo es obligatorio")
    @Column(name="NOMBRE_COMPLETO", nullable = false, length = 150)
    private String nombreCompleto;

    @NotNull(message = "El ID de empleado es obligatorio")
    @Column(name="ID_EMPLEADO", nullable = false, unique = true)
    private Integer idEmpleado;

    @NotNull(message = "El área es obligatoria")
    @Column(name="AREA_ID", nullable = false)
    private Integer areaId;
}
