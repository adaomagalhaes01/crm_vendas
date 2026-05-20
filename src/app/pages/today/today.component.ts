import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-today',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="space-y-12 page-transition">
      <!-- Header Section -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div class="flex items-center space-x-2 mb-2">
            <span class="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black rounded-full uppercase tracking-widest">Prioridade Diária</span>
            <span class="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ today | date:'EEEE, d MMMM' }}</span>
          </div>
          <h1 class="text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">Foco Operacional</h1>
          <p class="text-slate-500 mt-2 font-medium">Tudo o que você precisa resolver para bater sua meta de hoje.</p>
        </div>
      </div>

      <!-- Impact Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-primary p-8 rounded-[32px] text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
          <div class="relative z-10">
            <div class="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <lucide-icon name="check-square" [size]="22"></lucide-icon>
            </div>
            <p class="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-1">Tarefas Pendentes</p>
            <h3 class="text-4xl font-black">{{ pendingFollowups().length }}</h3>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 group relative">
          <div class="w-12 h-12 bg-amber-50 dark:bg-amber-900/20 rounded-2xl flex items-center justify-center mb-6 text-amber-600">
            <lucide-icon name="users" [size]="22"></lucide-icon>
          </div>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Novos Leads (24h)</p>
          <h3 class="text-4xl font-black text-slate-800 dark:text-white">05</h3>
          <div class="mt-4 flex items-center text-[10px] font-bold text-green-500">
            <lucide-icon name="trending-up" [size]="12" class="mr-1"></lucide-icon>
            +15% em relação a ontem
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 group relative">
          <div class="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
            <lucide-icon name="trending-up" [size]="22"></lucide-icon>
          </div>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Conversões Hoje</p>
          <h3 class="text-4xl font-black text-slate-800 dark:text-white">02</h3>
          <div class="mt-4 flex items-center text-[10px] font-bold text-slate-400">
            Meta diária: 03
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        <!-- Actionable Tasks -->
        <div class="space-y-6">
          <div class="flex items-center justify-between px-2">
            <h2 class="text-2xl font-extrabold text-slate-800 dark:text-white">Próximos Passos</h2>
            <button class="text-xs font-black text-primary uppercase tracking-widest hover:underline">Ver Todos</button>
          </div>

          <div class="space-y-4">
            <div *ngFor="let f of pendingFollowups()" 
                 class="bg-white dark:bg-slate-900 p-6 rounded-[28px] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group">
              <div class="flex items-start justify-between">
                <div class="flex items-start space-x-5">
                  <div class="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex flex-col items-center justify-center shrink-0 border border-slate-100 dark:border-slate-700 shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <span class="text-[9px] font-black uppercase opacity-60">{{ f.data_execucao | date:'MMM' }}</span>
                    <span class="text-xl font-black leading-none">{{ f.data_execucao | date:'dd' }}</span>
                  </div>
                  <div>
                    <h4 class="font-black text-lg text-slate-800 dark:text-white group-hover:text-primary transition-colors leading-tight">{{ getLeadName(f.id_lead) }}</h4>
                    <p class="text-xs text-slate-500 mt-2 font-medium leading-relaxed italic border-l-2 border-slate-100 dark:border-slate-700 pl-4">"{{ f.nota }}"</p>
                    <div class="flex items-center space-x-4 mt-5">
                       <span class="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                         <lucide-icon name="clock" [size]="12" class="mr-1.5 text-primary"></lucide-icon>
                         {{ f.data_execucao | date:'HH:mm' }}
                       </span>
                       <span class="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black rounded-lg uppercase tracking-widest">Ação: Ligar</span>
                    </div>
                  </div>
                </div>
                <button (click)="markDone(f.id)" 
                        class="w-12 h-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 hover:bg-green-500 hover:text-white rounded-2xl transition-all duration-300 shadow-sm active:scale-90">
                  <lucide-icon name="check-square" [size]="20"></lucide-icon>
                </button>
              </div>
            </div>

            <!-- Empty State -->
            <div *ngIf="pendingFollowups().length === 0" class="py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[32px] border-2 border-dashed border-slate-200 dark:border-slate-800">
              <div class="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <lucide-icon name="check-square" [size]="24" class="text-green-500"></lucide-icon>
              </div>
              <h4 class="font-black text-slate-800 dark:text-white text-xl">Tudo limpo por hoje!</h4>
              <p class="text-slate-500 mt-2 font-medium">Você concluiu todas as suas tarefas pendentes.</p>
            </div>
          </div>
        </div>

        <!-- Recent Activity Feed -->
        <div class="space-y-6">
           <div class="flex items-center justify-between px-2">
             <h2 class="text-2xl font-extrabold text-slate-800 dark:text-white">Novos Leads</h2>
             <lucide-icon name="trending-up" [size]="18" class="text-slate-400"></lucide-icon>
           </div>

           <div class="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
             <div *ngFor="let lead of recentLeads()" class="p-6 border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300 flex items-center justify-between group">
               <div class="flex items-center space-x-5">
                 <div class="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300 border border-slate-100 dark:border-slate-700 shadow-inner">
                   <lucide-icon [name]="getOrigemIcon(lead.id_origem)" [size]="20"></lucide-icon>
                 </div>
                 <div>
                    <p class="text-sm font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors leading-none mb-1.5">{{ lead.nome }}</p>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Entrou há {{ getTimeAgo(lead.data_de_entrada) }}</p>
                 </div>
               </div>
               <div class="flex items-center space-x-3">
                 <span [class]="getPriorityClass(lead.prioridade)" class="text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                   {{ lead.prioridade === 1 ? 'Alta' : 'Média' }}
                 </span>
                 <button class="w-10 h-10 flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 rounded-xl shadow-sm text-slate-300 hover:text-primary transition-all">
                    <lucide-icon name="chevron-right" [size]="18"></lucide-icon>
                 </button>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class TodayComponent {
  private mockData = inject(MockDataService);
  today = new Date();
  
  pendingFollowups = computed(() => this.mockData.followups().filter(f => f.status === 'pendente'));
  recentLeads = computed(() => [...this.leads()].sort((a, b) => b.data_de_entrada.getTime() - a.data_de_entrada.getTime()).slice(0, 5));
  
  leads = this.mockData.leads;
  origens = this.mockData.origens;

  getLeadName(id: number) {
    return this.leads().find(l => l.id === id)?.nome || 'Lead Desconhecido';
  }

  getOrigemIcon(id: number) {
    return this.origens().find(o => o.id === id)?.icone || 'globe';
  }

  getPriorityClass(priority: number) {
    switch (priority) {
      case 1: return 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50';
      case 2: return 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50';
      default: return 'bg-slate-50 text-slate-600';
    }
  }

  getTimeAgo(date: Date) {
    const diff = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (diff < 60) return `${diff} min`;
    const hours = Math.floor(diff / 60);
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  }

  markDone(id: number) {
    this.mockData.updateFollowupStatus(id, 'feito');
  }
}
