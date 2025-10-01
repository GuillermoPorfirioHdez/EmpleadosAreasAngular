import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AreasRoutingModule } from './areas-routing-module';

import { ListarAreasComponent } from './listar-areas/listar-areas';
import { CrearAreasComponent } from './crear-areas/crear-areas';
import { EditarAreasComponent } from './editar-areas/editar-areas';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    AreasRoutingModule,
    ListarAreasComponent,
    CrearAreasComponent,
    EditarAreasComponent
  ]
})
export class AreasModule { }
