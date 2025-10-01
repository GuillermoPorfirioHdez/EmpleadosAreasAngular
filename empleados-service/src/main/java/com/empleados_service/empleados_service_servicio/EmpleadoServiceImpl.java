package com.empleados_service.empleados_service_servicio;

import com.empleados_service.empleados_service_entity.Empleado; // CORREGIDO
import com.empleados_service.empleados_service_exception.ResourceNotFoundException; // CORREGIDO
import com.empleados_service.empleados_service_repository.EmpleadoRepository; // CORREGIDO
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EmpleadoServiceImpl implements EmpleadoService {

    private final EmpleadoRepository empleadoRepository;

    @Override
    public Empleado crearEmpleado(Empleado empleado) {
        return empleadoRepository.save(empleado);
    }

    @Override
    public List<Empleado> listarEmpleados() {
        return empleadoRepository.findAll();
    }

    @Override
    public Optional<Empleado> obtenerEmpleadoPorId(Long id) {
        return empleadoRepository.findById(id);
    }

    @Override
    public Empleado actualizarEmpleado(Long id, Empleado empleadoActualizado) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Empleado no encontrado con id: " + id));

        empleado.setNombreCompleto(empleadoActualizado.getNombreCompleto());
        empleado.setIdEmpleado(empleadoActualizado.getIdEmpleado());
        empleado.setAreaId(empleadoActualizado.getAreaId());

        return empleadoRepository.save(empleado);
    }

    @Override
    public void eliminarEmpleado(Long id) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Empleado no encontrado con id: " + id));
        empleadoRepository.delete(empleado);
    }
}
