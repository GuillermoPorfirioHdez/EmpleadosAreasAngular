import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmpleadoService, Empleado } from '../../servicios/empleado.service';

@Component({
  selector: 'app-editar-empleado',
  templateUrl: './editar-empleado.html',
  styleUrls: ['./editar-empleado.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class EditarEmpleadoComponent implements OnInit {
  empleado: Empleado = { nombreCompleto: '', idEmpleado: 0, areaId: 0 };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private empleadoService: EmpleadoService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.empleadoService.obtenerEmpleadoPorId(id).subscribe({
      next: (data: Empleado) => this.empleado = data,
      error: () => this.mostrarAlerta('Error al cargar empleado ')
    });
  }

  actualizarEmpleado() {
    if (!this.empleado.id) return;

    this.empleadoService.actualizarEmpleado(this.empleado.id, this.empleado).subscribe({
      next: () => {
        this.mostrarAlerta('Empleado actualizado con éxito ');
        this.router.navigate(['/empleados']);
      },
      error: () => this.mostrarAlerta('Error al actualizar empleado ')
    });
  }

  mostrarAlerta(mensaje: string) {
    const alerta = document.createElement('div');
    alerta.innerText = mensaje;
    alerta.className = 'alert-neon'; 
    document.body.appendChild(alerta);
    setTimeout(() => alerta.remove(), 2500);
  }
}
