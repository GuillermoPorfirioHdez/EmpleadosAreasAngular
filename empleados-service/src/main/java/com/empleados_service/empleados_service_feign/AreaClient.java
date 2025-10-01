package com.empleados_service.empleados_service_feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

// Ahora se conecta al API Gateway
@FeignClient(name = "api-gateway", url = "http://localhost:9999")
public interface AreaClient {

    // Endpoint que pasa por el Gateway
    @GetMapping("/areas/{id}")
    AreaResponse obtenerAreaPorId(@PathVariable("id") Long id);

    // Clase interna para mapear la respuesta del microservicio Áreas
    class AreaResponse {
        private Long id;
        private String nombre;

        // Getters y setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public String getNombre() { return nombre; }
        public void setNombre(String nombre) { this.nombre = nombre; }
    }
}
