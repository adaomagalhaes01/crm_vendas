import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <header class="h-16 bg-white border-b border-slate-100 flex items-center px-6 gap-5 sticky top-0 z-40">
      <!-- Search -->
      <div class="flex-1 max-w-md">
        <div class="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 focus-within:border-indigo-300 focus-within:bg-white transition-all">
          <lucide-icon name="search" [size]="16" class="text-slate-400 shrink-0"></lucide-icon>
          <input type="text" placeholder="Buscar leads, compromissos..."
                 class="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none w-full font-medium">
          <span class="text-[10px] font-bold text-slate-300 border border-slate-200 rounded-md px-1.5 py-0.5 shrink-0">⌘K</span>
        </div>
      </div>

      <div class="flex items-center gap-2 ml-auto">
        <!-- Dark mode toggle -->
        <button (click)="darkMode.update(v => !v)"
                class="w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all">
          <lucide-icon [name]="darkMode() ? 'sun' : 'moon'" [size]="18"></lucide-icon>
        </button>

        <!-- Notifications -->
        <button class="w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition-all relative">
          <lucide-icon name="bell" [size]="18"></lucide-icon>
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
        </button>

        <!-- Divider -->
        <div class="w-px h-8 bg-slate-100 mx-1"></div>

        <!-- User Profile -->
        <button class="flex items-center gap-3 pl-1 pr-3 py-1.5 rounded-xl hover:bg-slate-50 transition-all">
          <img [src]="user()?.avatar || 'https://i.pravatar.cc/100?u=admin'"
               class="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-100">
          <div class="text-left">
            <p class="text-xs font-bold text-slate-800 leading-none">{{ user()?.nome?.split(' ')![0] }}</p>
            <p class="text-[10px] text-slate-400 font-medium mt-0.5">Administrator</p>
          </div>
          <lucide-icon name="chevron-down" [size]="14" class="text-slate-400 ml-1"></lucide-icon>
        </button>
      </div>
    </header>
  `,
  styles: [`:host { display: block; }`]
})
export class TopbarComponent {
  darkMode = signal(false);
  private mockData = inject(MockDataService);
  user = this.mockData.currentUser;
}
