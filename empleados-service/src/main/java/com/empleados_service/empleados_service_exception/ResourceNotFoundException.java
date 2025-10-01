package com.empleados_service.empleados_service_exception;


/**
 * Excepción personalizada que se lanza cuando un recurso no se encuentra.
 * Ejemplo: Buscar un empleado por ID y que no exista en la BD.
 */
public class ResourceNotFoundException extends RuntimeException {

    /**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public ResourceNotFoundException(String mensaje) {
        super(mensaje);
    }
}
