import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AreasService, Area } from '../../servicios/areas.service';

@Component({
  selector: 'app-listar-areas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listar-areas.html',
  styleUrls: ['./listar-areas.css']
})
export class ListarAreasComponent implements OnInit {

  areas: Area[] = [];

  constructor(private areasService: AreasService, private router: Router) { }

  ngOnInit(): void {
    this.cargarAreas();
  }

  cargarAreas() {
    this.areasService.getAllAreas().subscribe({
      next: (data: Area[]) => this.areas = data,
      error: () => this.mostrarAlerta('Error al cargar áreas ')
    });
  }

  eliminarArea(id?: number) {
    if (!id) return;

    // Alerta de confirmación estilo neon
    const alertaConfirm = document.createElement('div');
    alertaConfirm.className = 'alert-neon';
    alertaConfirm.style.display = 'flex';
    alertaConfirm.style.flexDirection = 'column';
    alertaConfirm.style.alignItems = 'center';
    alertaConfirm.innerHTML = `
      <p>¿Está seguro de eliminar esta área?</p>
      <div style="margin-top: 10px;">
        <button id="aceptar" class="btn crear">Aceptar</button>
        <button id="cancelar" class="btn eliminar">Cancelar</button>
      </div>
    `;
    document.body.appendChild(alertaConfirm);

    const btnAceptar = alertaConfirm.querySelector('#aceptar') as HTMLButtonElement;
    const btnCancelar = alertaConfirm.querySelector('#cancelar') as HTMLButtonElement;

    btnAceptar.onclick = () => {
      this.areasService.deleteArea(id).subscribe({
        next: () => {
          this.mostrarAlerta('Área eliminada con éxito ');
          this.cargarAreas();
        },
        error: () => this.mostrarAlerta('Error al eliminar área ')
      });
      alertaConfirm.remove();
    };

    btnCancelar.onclick = () => alertaConfirm.remove();
  }

  editarArea(id?: number) {
    if (id) this.router.navigate(['/areas/editar', id]);
  }

  crearArea() {
    this.router.navigate(['/areas/crear']);
  }

  mostrarAlerta(mensaje: string) {
    const alerta = document.createElement('div');
    alerta.innerText = mensaje;
    alerta.className = 'alert-neon';
    document.body.appendChild(alerta);
    setTimeout(() => alerta.remove(), 2500);
  }
}
