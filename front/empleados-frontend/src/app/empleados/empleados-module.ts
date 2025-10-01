import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EmpleadosRoutingModule } from './empleados-routing-module';
import { ListarEmpleadoComponent } from './listar-empleados/listar-empleados';
import { CrearEmpleadoComponent } from './crear-empleado/crear-empleado';
import { EditarEmpleadoComponent } from './editar-empleado/editar-empleado';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    EmpleadosRoutingModule,
    ListarEmpleadoComponent,
    CrearEmpleadoComponent,
    EditarEmpleadoComponent
  ]
})
export class EmpleadosModule {}
