import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   
import { FormsModule } from '@angular/forms';     
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AreasService, Area } from '../../servicios/areas.service';

@Component({
  selector: 'app-crear-areas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './crear-areas.html'
})
export class CrearAreasComponent implements OnInit {

  area: Area = { nombre: '', descripcion: '' };
  mensajeExito: string | null = null;

  constructor(
    private areasService: AreasService, 
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Mostrar mensaje de éxito si venimos de creación previa
    this.route.queryParams.subscribe(params => {
      if (params['nuevo'] === 'true') {
        this.mensajeExito = 'Área creada con éxito';
        setTimeout(() => this.mensajeExito = null, 4000);
      }
    });
  }

  guardarArea() {
    if (!this.area.nombre.trim() || !this.area.descripcion?.trim()) {
      alert('Todos los campos son obligatorios.');
      return;
    }

    this.areasService.createArea(this.area).subscribe({
      next: () => this.router.navigate(['/areas'], { queryParams: { nuevo: 'true' } }),
      error: () => alert('Error al crear área')
    });
  }
}
