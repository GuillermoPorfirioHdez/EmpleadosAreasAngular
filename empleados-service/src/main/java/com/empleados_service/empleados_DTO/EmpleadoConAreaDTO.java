package com.empleados_service.empleados_DTO;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// ===========================
// DTO EMPLEADO CON ÁREA
// ===========================
// Este objeto junta datos del empleado con el nombre del área
@Data
@AllArgsConstructor
@NoArgsConstructor
public class EmpleadoConAreaDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String email;
    private String puesto;
    private String areaNombre; // 
}
