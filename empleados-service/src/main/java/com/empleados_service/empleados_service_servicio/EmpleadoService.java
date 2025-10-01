package com.empleados_service.empleados_service_servicio;

import com.empleados_service.empleados_service_entity.Empleado; // CORREGIDO
import java.util.List;
import java.util.Optional;

public interface EmpleadoService {
	
    Empleado crearEmpleado(Empleado empleado);
    
    List<Empleado> listarEmpleados();
    
    Optional<Empleado> obtenerEmpleadoPorId(Long id);
    
    Empleado actualizarEmpleado(Long id, Empleado empleadoActualizado);
    
    void eliminarEmpleado(Long id);
}
