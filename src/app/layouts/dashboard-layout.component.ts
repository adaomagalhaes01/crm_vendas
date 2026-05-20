import { Component, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, TopbarComponent],
  template: `
    <div class="min-h-screen bg-slate-50 flex font-sans">
      <app-sidebar #sidebar></app-sidebar>

      <!-- Main content shifts right based on sidebar width -->
      <div class="flex-1 flex flex-col transition-all duration-300"
           [class.ml-64]="!sidebar.isCollapsed()"
           [class.ml-[72px]]="sidebar.isCollapsed()">

        <app-topbar></app-topbar>

        <main class="flex-1 p-6 overflow-hidden">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class DashboardLayoutComponent {
  @ViewChild('sidebar') sidebar!: SidebarComponent;
}
