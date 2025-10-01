import { Component } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmpleadoService, Empleado } from '../../servicios/empleado.service';

@Component({
  selector: 'app-crear-empleado',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIf], 
  templateUrl: './crear-empleado.html'
})
export class CrearEmpleadoComponent {
  empleado: Empleado = { nombreCompleto: '', idEmpleado: 0, areaId: 0 };
  mensajeExito = '';

  constructor(private empleadoService: EmpleadoService, private router: Router) {}

  guardarEmpleado() {
    if (!this.empleado.nombreCompleto || !this.empleado.idEmpleado || !this.empleado.areaId) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.empleadoService.crearEmpleado(this.empleado).subscribe({
      next: () => {
        this.mensajeExito = 'Empleado creado con éxito ';
        setTimeout(() => this.router.navigate(['/empleados']), 1500);
      },
      error: (err) => {
        console.error('Error al crear empleado:', err);
        alert('Hubo un error al crear el empleado ');
      }
    });
  }
}
