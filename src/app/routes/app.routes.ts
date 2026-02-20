import { Routes } from '@angular/router';
import { ShellComponent } from '../layout/shell/shell.component';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { ClientsComponent } from '../pages/clients/clients.component';
import { SalesComponent } from '../pages/sales/sales.component';
import { ClientDetailComponent } from '../pages/client-detail/client-detail.component';
import { ClientCreateComponent } from '../pages/client-create/client-create.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'clients', component: ClientsComponent },
      { path: 'clients/new', component: ClientCreateComponent },
      { path: 'clients/:id', component: ClientDetailComponent },
      { path: 'sales', component: SalesComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
