import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // Para *ngIf
import { FormsModule } from '@angular/forms';     // Para [(ngModel)]
import { RouterModule, ActivatedRoute, Router } from '@angular/router';

import { AreasService, Area } from '../../servicios/areas.service';

@Component({
  selector: 'app-editar-areas',
  standalone: true,
  templateUrl: './editar-areas.html',
  imports: [
    CommonModule,
    FormsModule,    // 🔹 obligatorio para [(ngModel)]
    RouterModule
  ]
})
export class EditarAreasComponent implements OnInit {

  area: Area = { id: 0, nombre: '' }; // 🔹 inicializamos para evitar undefined

  constructor(
    private areasService: AreasService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      alert('ID no proporcionado');
      this.router.navigate(['/areas']);
      return;
    }

    const id = Number(idParam);
    this.areasService.getAreaById(id).subscribe({
      next: (data) => this.area = data,
      error: () => alert('Error al cargar área')
    });
  }

  actualizarArea() {
    if (!this.area.id) return;
    this.areasService.updateArea(this.area.id, this.area).subscribe({
      next: () => this.router.navigate(['/areas']),
      error: () => alert('Error al actualizar área')
    });
  }
}
