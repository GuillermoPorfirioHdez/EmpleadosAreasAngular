package com.areas_service.areas_service_feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@FeignClient(name = "api-gateway", url = "http://localhost:9999")
public interface EmpleadoClient {

    // Obtener empleado por ID a través del Gateway
    @GetMapping("/empleados/{id}")
    EmpleadoResponse obtenerEmpleadoPorId(@PathVariable("id") Long id);

    // Obtener empleados de un área específica a través del Gateway
    @GetMapping("/empleados/area/{idArea}")
    List<EmpleadoResponse> obtenerEmpleadosPorArea(@PathVariable("idArea") Long idArea);

    // Clase interna para mapear la respuesta del servicio de empleados
    class EmpleadoResponse {
        private Long id;
        private String nombreCompleto;
        private Integer idEmpleado;
        private Long areaId;

        // Getters y Setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public String getNombreCompleto() { return nombreCompleto; }
        public void setNombreCompleto(String nombreCompleto) { this.nombreCompleto = nombreCompleto; }

        public Integer getIdEmpleado() { return idEmpleado; }
        public void setIdEmpleado(Integer idEmpleado) { this.idEmpleado = idEmpleado; }

        public Long getAreaId() { return areaId; }
        public void setAreaId(Long areaId) { this.areaId = areaId; }
    }
}
