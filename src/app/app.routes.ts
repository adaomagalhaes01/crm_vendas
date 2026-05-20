import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layouts/dashboard-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      },
      { 
        path: 'leads', 
        loadComponent: () => import('./pages/leads/leads.component').then(m => m.LeadsComponent) 
      },
      { 
        path: 'today', 
        loadComponent: () => import('./pages/today/today.component').then(m => m.TodayComponent) 
      },
      { 
        path: 'agenda', 
        loadComponent: () => import('./pages/agenda/agenda.component').then(m => m.AgendaComponent) 
      },
      { 
        path: 'leads/:id', 
        loadComponent: () => import('./pages/leads/lead-details.component').then(m => m.LeadDetailsComponent) 
      },
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  }
];
