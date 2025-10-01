package com.empleados_service.empleados_service_repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.empleados_service.empleados_service_entity.Empleado; // CORREGIDO
import java.util.List;

@Repository
public interface EmpleadoRepository extends JpaRepository<Empleado, Long> {
    List<Empleado> findByAreaId(Integer areaId);
}
