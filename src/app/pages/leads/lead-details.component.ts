import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { MockDataService } from '../../services/mock-data.service';
import { Lead } from '../../models/crm.models';

@Component({
  selector: 'app-lead-details',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <div class="space-y-10 page-transition" *ngIf="lead()">
      <!-- Header / Profile Section -->
      <div class="bg-white dark:bg-slate-900 rounded-[40px] p-10 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden group">
        <!-- Background Decor -->
        <div class="absolute -right-20 -top-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] group-hover:scale-150 transition-transform duration-1000"></div>
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div class="flex items-center space-x-8">
            <div class="relative">
              <div class="w-24 h-24 rounded-[32px] bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-primary/20 transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                {{ lead()?.nome?.charAt(0) }}
              </div>
              <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-lg border border-slate-50 dark:border-slate-700">
                 <lucide-icon [name]="getOrigemIcon(lead()!.id_origem)" [size]="16" class="text-primary"></lucide-icon>
              </div>
            </div>

            <div>
              <div class="flex items-center space-x-3 mb-2">
                <h1 class="text-4xl font-black text-slate-800 dark:text-white tracking-tight">{{ lead()?.nome }}</h1>
                <span [class]="getPriorityClass(lead()!.prioridade)" class="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                  {{ lead()!.prioridade === 1 ? 'Alta Prioridade' : 'Normal' }}
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-4">
                <div class="flex items-center space-x-2 text-slate-500 font-medium">
                  <lucide-icon name="message-circle" [size]="16" class="text-primary"></lucide-icon>
                  <span class="text-sm">{{ lead()?.email }}</span>
                </div>
                <div class="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                <div class="flex items-center space-x-2 text-slate-500 font-medium">
                  <lucide-icon name="globe" [size]="16" class="text-primary"></lucide-icon>
                  <span class="text-sm">{{ lead()?.telefone }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center space-x-3">
             <button class="w-12 h-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-2xl text-slate-400 hover:text-primary transition-all shadow-sm border border-slate-100 dark:border-slate-700">
               <lucide-icon name="more-vertical" [size]="20"></lucide-icon>
             </button>
             <button class="px-8 py-4 bg-gradient-premium text-white rounded-2xl font-black text-sm shadow-xl shadow-primary/30 hover:scale-[1.03] active:scale-[0.97] transition-all">
               Falar com Lead
             </button>
          </div>
        </div>
      </div>

      <!-- Detail Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        <!-- Activity Timeline -->
        <div class="lg:col-span-2 space-y-8">
           <div class="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
             <div class="flex items-center justify-between mb-10 px-2">
               <h3 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Timeline de Atividade</h3>
               <div class="flex items-center space-x-2">
                 <button class="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-all">Filtrar</button>
               </div>
             </div>

             <div class="space-y-12 relative before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-[2px] before:bg-slate-50 dark:before:bg-slate-800 ml-4">
               <!-- Timeline Entry -->
               <div class="relative pl-12 group/entry">
                  <div class="absolute left-[-11px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-[3px] border-primary shadow-lg shadow-primary/30 z-10 group-hover/entry:scale-125 transition-transform duration-500"></div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hoje, às 14:30</span>
                    <span class="px-3 py-1 bg-primary/10 text-primary text-[9px] font-black rounded-lg uppercase tracking-widest">Follow-up</span>
                  </div>
                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary/20 transition-all">
                    <p class="text-sm font-bold text-slate-700 dark:text-slate-200 leading-relaxed italic">
                      "Reunião inicial produtiva. Lead demonstrou interesse no módulo de CRM e automação. Próximo passo: Enviar proposta técnica na segunda."
                    </p>
                    <div class="flex items-center mt-4 space-x-2">
                      <img src="https://i.pravatar.cc/100?u=1" class="w-6 h-6 rounded-full border border-white">
                      <span class="text-[10px] font-bold text-slate-400">Escrito por Você</span>
                    </div>
                  </div>
               </div>

               <!-- Timeline Entry -->
               <div class="relative pl-12 group/entry">
                  <div class="absolute left-[-11px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-[3px] border-emerald-500 shadow-lg shadow-emerald-500/30 z-10 group-hover/entry:scale-125 transition-transform duration-500"></div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ontem, às 10:15</span>
                    <span class="px-3 py-1 bg-emerald-500/10 text-emerald-600 text-[9px] font-black rounded-lg uppercase tracking-widest">Conversão</span>
                  </div>
                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <p class="text-sm font-bold text-slate-700 dark:text-slate-200">
                      Lead avançou para o estágio <span class="text-emerald-500 font-black uppercase">Negociação</span>.
                    </p>
                  </div>
               </div>
             </div>
           </div>
        </div>

        <!-- Sidebar Details -->
        <div class="space-y-8">
          <!-- Metadata Card -->
          <div class="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 class="text-xl font-black text-slate-800 dark:text-white mb-8 tracking-tight uppercase text-xs tracking-widest text-slate-400">Informações Adicionais</h3>
            
            <div class="space-y-6">
              <div class="flex flex-col space-y-1.5">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Data de Entrada</span>
                <span class="text-sm font-bold text-slate-700 dark:text-slate-200">{{ lead()?.data_de_entrada | date:'dd MMMM, yyyy' }}</span>
              </div>
              <div class="flex flex-col space-y-1.5">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Origem do Lead</span>
                <span class="text-sm font-bold text-slate-700 dark:text-slate-200">{{ getOrigemName(lead()!.id_origem) }}</span>
              </div>
              <div class="flex flex-col space-y-1.5">
                <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status Atual</span>
                <div class="flex items-center space-x-2 mt-1">
                  <div class="w-3 h-3 rounded-full" [style.backgroundColor]="getStatusColor(lead()!.status_id)"></div>
                  <span class="text-sm font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight">{{ getStatusName(lead()!.status_id) }}</span>
                </div>
              </div>
            </div>
            
            <div class="mt-10 pt-8 border-t border-slate-50 dark:border-slate-800">
              <button class="w-full py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-[10px] font-black text-slate-500 hover:text-primary hover:bg-primary/5 transition-all uppercase tracking-widest border border-slate-100 dark:border-slate-700">
                Editar Lead
              </button>
            </div>
          </div>

          <!-- Tags/Labels -->
          <div class="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Marcadores</h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-black uppercase tracking-wider">Enterprise</span>
              <span class="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-black uppercase tracking-wider">SaaS</span>
              <span class="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-black uppercase tracking-wider">+ Novos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LeadDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private mockData = inject(MockDataService);
  
  lead = signal<Lead | null>(null);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const lead = this.mockData.leads().find(l => l.id === id);
    if (lead) {
      this.lead.set(lead);
    }
  }

  getOrigemName(id: number) {
    return this.mockData.origens().find(o => o.id === id)?.nome || '';
  }

  getOrigemIcon(id: number) {
    return this.mockData.origens().find(o => o.id === id)?.icone || 'globe';
  }

  getStatusName(id: number) {
    return this.mockData.status().find(s => s.id === id)?.nome || '';
  }

  getStatusColor(id: number) {
    return this.mockData.status().find(s => s.id === id)?.cor || '#ccc';
  }

  getPriorityClass(priority: number) {
    switch (priority) {
      case 1: return 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50';
      case 2: return 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50';
      default: return 'bg-slate-50 text-slate-600';
    }
  }
}
