// empleados-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarEmpleadoComponent } from './listar-empleados/listar-empleados';
import { CrearEmpleadoComponent } from './crear-empleado/crear-empleado';
import { EditarEmpleadoComponent } from './editar-empleado/editar-empleado';

const routes: Routes = [
  // ruta base para /empleados
  { path: '', component: ListarEmpleadoComponent },

  // /empleados/crear
  { path: 'crear', component: CrearEmpleadoComponent },

  // /empleados/editar/:id
  { path: 'editar/:id', component: EditarEmpleadoComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmpleadosRoutingModule {}
