// app.routes.ts
import { Routes } from '@angular/router';

// empleados
import { ListarEmpleadoComponent } from './empleados/listar-empleados/listar-empleados';
import { CrearEmpleadoComponent } from './empleados/crear-empleado/crear-empleado';
import { EditarEmpleadoComponent } from './empleados/editar-empleado/editar-empleado';

// áreas
import { ListarAreasComponent } from './areas/listar-areas/listar-areas';
import { CrearAreasComponent } from './areas/crear-areas/crear-areas';
import { EditarAreasComponent } from './areas/editar-areas/editar-areas';

export const routes: Routes = [
  { path: 'empleados', component: ListarEmpleadoComponent },
  { path: 'empleados/crear', component: CrearEmpleadoComponent },
  { path: 'empleados/editar/:id', component: EditarEmpleadoComponent },

  { path: 'areas', component: ListarAreasComponent },
  { path: 'areas/crear', component: CrearAreasComponent },
  { path: 'areas/editar/:id', component: EditarAreasComponent },

  { path: '', redirectTo: '/empleados', pathMatch: 'full' }
];
