import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { EmpleadoService, Empleado } from '../../servicios/empleado.service';

@Component({
  selector: 'app-listar-empleados',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar-empleados.html',
  styleUrls: ['./listar-empleados.css']
})
export class ListarEmpleadoComponent implements OnInit {
  empleados: Empleado[] = [];

  constructor(private empleadoService: EmpleadoService, private router: Router) {}

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados() {
    this.empleadoService.listarEmpleados().subscribe({
      next: (data: Empleado[]) => this.empleados = data,
      error: () => this.mostrarAlerta('Error al cargar empleados ')
    });
  }

  eliminarEmpleado(id?: number) {
    if (!id) return;

    // Crear alerta de confirmación 
    const alertaConfirm = document.createElement('div');
    alertaConfirm.className = 'alert-neon';
    alertaConfirm.style.display = 'flex';
    alertaConfirm.style.flexDirection = 'column';
    alertaConfirm.style.alignItems = 'center';
    alertaConfirm.innerHTML = `
      <p>¿Está seguro de eliminar este empleado?</p>
      <div style="margin-top: 10px;">
        <button id="aceptar" class="btn crear">Aceptar</button>
        <button id="cancelar" class="btn eliminar">Cancelar</button>
      </div>
    `;
    document.body.appendChild(alertaConfirm);

    // Manejo de botones
    const btnAceptar = alertaConfirm.querySelector('#aceptar') as HTMLButtonElement;
    const btnCancelar = alertaConfirm.querySelector('#cancelar') as HTMLButtonElement;

    btnAceptar.onclick = () => {
      this.empleadoService.eliminarEmpleado(id).subscribe({
        next: () => {
          this.mostrarAlerta('Empleado eliminado con éxito ');
          this.cargarEmpleados();
        },
        error: () => this.mostrarAlerta('Error al eliminar empleado ')
      });
      alertaConfirm.remove();
    };

    btnCancelar.onclick = () => alertaConfirm.remove();
  }

  editarEmpleado(id?: number) {
    if (id) {
      this.router.navigate(['/empleados/editar', id]);
    }
  }

  crearEmpleado() {
    this.router.navigate(['/empleados/crear']);
  }

  mostrarAlerta(mensaje: string) {
    const alerta = document.createElement('div');
    alerta.innerText = mensaje;
    alerta.className = 'alert-neon';
    document.body.appendChild(alerta);
    setTimeout(() => alerta.remove(), 2500);
  }
}
