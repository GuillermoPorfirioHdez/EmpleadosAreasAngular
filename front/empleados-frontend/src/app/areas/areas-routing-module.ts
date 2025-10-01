// areas-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarAreasComponent } from './listar-areas/listar-areas';
import { CrearAreasComponent } from './crear-areas/crear-areas';
import { EditarAreasComponent } from './editar-areas/editar-areas';

const routes: Routes = [
  // ruta base para /areas
  { path: '', component: ListarAreasComponent },

  // /areas/crear
  { path: 'crear', component: CrearAreasComponent },

  // /areas/editar/:id
  { path: 'editar/:id', component: EditarAreasComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AreasRoutingModule {}
