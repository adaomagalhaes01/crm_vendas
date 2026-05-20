import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <aside [class]="isCollapsed() ? 'w-[72px]' : 'w-64'"
           class="h-screen bg-white border-r border-slate-100 transition-all duration-300 flex flex-col fixed left-0 top-0 z-50 shadow-sm">

      <!-- Logo -->
      <div class="h-16 flex items-center px-5 border-b border-slate-100 gap-3">
        <div class="w-9 h-9 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 shrink-0">
          <lucide-icon name="layout-dashboard" [size]="18"></lucide-icon>
        </div>
        <div *ngIf="!isCollapsed()" class="overflow-hidden">
          <h2 class="font-black text-slate-800 text-lg leading-none">NeoCRM</h2>
          <p class="text-[10px] font-bold text-indigo-500 tracking-widest uppercase mt-0.5">Enterprise</p>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto py-5 px-3 scrollbar-hide space-y-0.5">

        <div *ngFor="let item of menuItems">
          <!-- Section header -->
          <p *ngIf="!isCollapsed() && item.header"
             class="px-3 mt-5 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            {{ item.header }}
          </p>
          <div *ngIf="isCollapsed() && item.header" class="my-3 mx-2 border-t border-slate-100"></div>

          <a [routerLink]="item.path"
             routerLinkActive="bg-indigo-50 text-indigo-600 font-bold"
             [routerLinkActiveOptions]="{ exact: item.path === '/dashboard' }"
             class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-all duration-200 group relative"
             [class.justify-center]="isCollapsed()">

            <div class="w-8 h-8 flex items-center justify-center shrink-0 rounded-lg group-[.bg-indigo-50]:bg-white group-[.bg-indigo-50]:shadow-sm transition-all">
              <lucide-icon [name]="item.icon" [size]="18" class="transition-transform group-hover:scale-110"></lucide-icon>
            </div>

            <span *ngIf="!isCollapsed()" class="text-sm whitespace-nowrap">{{ item.label }}</span>

            <!-- Badge -->
            <span *ngIf="!isCollapsed() && item.badge"
                  class="ml-auto text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">
              {{ item.badge }}
            </span>

            <!-- Collapsed tooltip -->
            <div *ngIf="isCollapsed()"
                 class="absolute left-16 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-50 shadow-xl font-semibold">
              {{ item.label }}
            </div>
          </a>
        </div>
      </nav>

      <!-- Footer -->
      <div class="p-3 border-t border-slate-100 space-y-3">
        <!-- Progress bar (only when expanded) -->
        <div *ngIf="!isCollapsed()" class="px-3 py-3 bg-slate-50 rounded-xl">
          <div class="flex justify-between items-center mb-2">
            <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Meta Mensal</span>
            <span class="text-[11px] font-black text-indigo-600">75%</span>
          </div>
          <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style="width: 75%"></div>
          </div>
        </div>

        <!-- Collapse Toggle -->
        <button (click)="toggleSidebar()"
                class="w-full flex items-center justify-center p-2.5 rounded-xl text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all">
          <lucide-icon [name]="isCollapsed() ? 'chevron-right' : 'chevron-left'" [size]="18"></lucide-icon>
        </button>
      </div>
    </aside>
  `,
  styles: [`:host { display: block; }`]
})
export class SidebarComponent {
  isCollapsed = signal(false);

  menuItems = [
    { header: 'Principal', label: 'Dashboard', icon: 'layout-dashboard', path: '/dashboard', badge: '' },
    { label: 'Leads', icon: 'users', path: '/leads', badge: '6' },
    { header: 'Operacional', label: 'Hoje', icon: 'clock', path: '/today', badge: '' },
    { label: 'Agenda', icon: 'calendar', path: '/agenda', badge: '' },
    { label: 'Followups', icon: 'check-square', path: '/followups', badge: '3' },
    { header: 'Relatórios', label: 'Relatórios', icon: 'bar-chart-3', path: '/reports', badge: '' },
    { label: 'Configurações', icon: 'settings', path: '/settings', badge: '' },
  ];

  toggleSidebar() {
    this.isCollapsed.update(v => !v);
  }
}
