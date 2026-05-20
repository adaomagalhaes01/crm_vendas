import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CdkDragDrop, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { MockDataService } from '../../services/mock-data.service';
import { Lead } from '../../models/crm.models';

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, DragDropModule, FormsModule],
  template: `
<div class="flex flex-col gap-5 page-transition" style="height: calc(100vh - 88px)">

  <!-- Header -->
  <div class="flex items-center justify-between flex-shrink-0">
    <div>
      <div class="flex items-center gap-2 mb-1">
        <span class="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full uppercase tracking-widest border border-indigo-100">Pipeline</span>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ leads().length }} leads</span>
      </div>
      <h1 class="text-xl font-black text-slate-800 tracking-tight">Gestão de Leads</h1>
    </div>
    <div class="flex items-center gap-3">
      <!-- View toggle -->
      <div class="flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <button (click)="view.set('kanban')"
                class="flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-all"
                [class.bg-indigo-600]="view()==='kanban'" [class.text-white]="view()==='kanban'"
                [class.text-slate-400]="view()!=='kanban'">
          <lucide-icon name="layout-dashboard" [size]="13"></lucide-icon> Kanban
        </button>
        <button (click)="view.set('list')"
                class="flex items-center gap-1.5 px-3 py-2 text-xs font-bold transition-all border-l border-slate-100"
                [class.bg-indigo-600]="view()==='list'" [class.text-white]="view()==='list'"
                [class.text-slate-400]="view()!=='list'">
          <lucide-icon name="bar-chart-3" [size]="13"></lucide-icon> Lista
        </button>
      </div>
      <!-- Search -->
      <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 shadow-sm">
        <lucide-icon name="search" [size]="13" class="text-slate-400"></lucide-icon>
        <input [(ngModel)]="search" placeholder="Buscar lead..." class="text-xs font-medium text-slate-600 placeholder-slate-300 outline-none bg-transparent w-32">
      </div>
      <button (click)="showModal.set(true)"
              class="flex items-center gap-1.5 px-4 py-2 bg-gradient-premium text-white rounded-xl font-bold text-xs shadow-md shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
        <lucide-icon name="plus" [size]="13"></lucide-icon> Novo Lead
      </button>
    </div>
  </div>

  <!-- ════ KANBAN ════ -->
  <div *ngIf="view()==='kanban'" class="flex gap-4 overflow-x-auto scrollbar-hide flex-1 min-h-0 pb-2">
    <div *ngFor="let s of status()" class="flex flex-col w-56 shrink-0 min-h-0">
      <!-- Column header -->
      <div class="flex items-center justify-between px-3 py-2 mb-3 bg-white border border-slate-200 rounded-xl shadow-sm">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full" [style.backgroundColor]="s.cor"></div>
          <span class="text-[10px] font-black text-slate-600 uppercase tracking-widest">{{ s.nome }}</span>
          <span class="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{{ getByStatus(s.id).length }}</span>
        </div>
        <button (click)="openNew(s.id)" class="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
          <lucide-icon name="plus" [size]="12"></lucide-icon>
        </button>
      </div>

      <!-- Cards drop zone -->
      <div cdkDropList
           [id]="'col-'+s.id"
           [cdkDropListData]="getByStatus(s.id)"
           [cdkDropListConnectedTo]="connectedTo"
           (cdkDropListDropped)="drop($event)"
           class="flex-1 space-y-3 overflow-y-auto scrollbar-hide min-h-[80px] pr-0.5">

        <div *ngFor="let lead of filterLeads(getByStatus(s.id))" cdkDrag
             class="bg-white border border-slate-100 rounded-xl p-3.5 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all group relative overflow-hidden">
          <div class="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl" [style.backgroundColor]="s.cor"></div>

          <div class="flex items-start justify-between mb-2 pl-1.5">
            <span [class]="priorityChip(lead.prioridade)" class="text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
              {{ lead.prioridade===1?'Alta':lead.prioridade===2?'Média':'Baixa' }}
            </span>
            <div class="flex items-center gap-1">
              <lucide-icon [name]="getOrigemIcon(lead.id_origem)" [size]="12" class="text-slate-300 group-hover:text-indigo-400 transition-colors"></lucide-icon>
              <button class="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-slate-50 rounded transition-all">
                <lucide-icon name="more-vertical" [size]="12" class="text-slate-400"></lucide-icon>
              </button>
            </div>
          </div>

          <h4 class="text-sm font-bold text-slate-800 pl-1.5 mb-1 group-hover:text-indigo-600 transition-colors leading-tight truncate">{{ lead.nome }}</h4>
          <p class="text-[10px] text-slate-400 pl-1.5 line-clamp-2 mb-3 leading-relaxed">{{ lead.nota }}</p>

          <div class="flex items-center justify-between pt-2.5 border-t border-slate-50 pl-1.5">
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{{ lead.data_de_entrada | date:'dd MMM' }}</span>
            <img src="https://i.pravatar.cc/40?u={{lead.id}}" class="w-5 h-5 rounded-full border border-white shadow-sm">
          </div>

          <div *cdkDragPlaceholder class="h-24 bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-xl"></div>
        </div>

        <!-- Empty state -->
        <div *ngIf="filterLeads(getByStatus(s.id)).length===0"
             (click)="openNew(s.id)"
             class="h-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-xl text-slate-200 hover:border-indigo-200 hover:text-indigo-300 transition-all cursor-pointer">
          <lucide-icon name="plus" [size]="16"></lucide-icon>
        </div>
      </div>
    </div>
  </div>

  <!-- ════ LIST ════ -->
  <div *ngIf="view()==='list'" class="flex-1 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-0">
    <div class="overflow-y-auto flex-1 scrollbar-hide">
      <table class="w-full text-left">
        <thead class="sticky top-0 z-10">
          <tr>
            <th>Lead</th><th>Status</th><th>Origem</th><th>Prioridade</th><th>Entrada</th><th class="text-right">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let lead of filteredLeads()" class="group">
            <td>
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-sm shrink-0">
                  {{ lead.nome.charAt(0) }}
                </div>
                <div>
                  <p class="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{{ lead.nome }}</p>
                  <p class="text-[10px] text-slate-400 font-medium">{{ lead.email }}</p>
                </div>
              </div>
            </td>
            <td>
              <div class="flex items-center gap-1.5 w-fit px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-100">
                <div class="w-1.5 h-1.5 rounded-full" [style.backgroundColor]="getStatusColor(lead.status_id)"></div>
                <span class="text-[10px] font-bold text-slate-600 uppercase tracking-wide">{{ getStatusName(lead.status_id) }}</span>
              </div>
            </td>
            <td>
              <div class="flex items-center gap-1.5 text-slate-500">
                <lucide-icon [name]="getOrigemIcon(lead.id_origem)" [size]="14"></lucide-icon>
                <span class="text-xs font-medium">{{ getOrigemName(lead.id_origem) }}</span>
              </div>
            </td>
            <td>
              <span [class]="priorityChip(lead.prioridade)" class="text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                {{ lead.prioridade===1?'Alta':lead.prioridade===2?'Média':'Baixa' }}
              </span>
            </td>
            <td>
              <p class="text-xs font-bold text-slate-700">{{ lead.data_de_entrada | date:'dd/MM/yyyy' }}</p>
              <p class="text-[10px] text-slate-400">{{ lead.data_de_entrada | date:'HH:mm' }}</p>
            </td>
            <td class="text-right">
              <button class="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-indigo-600 transition-all">
                <lucide-icon name="more-vertical" [size]="16"></lucide-icon>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- ════ ADD LEAD MODAL ════ -->
<div *ngIf="showModal()" class="fixed inset-0 z-[100] flex items-center justify-center p-6" (click)="showModal.set(false)">
  <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
  <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in" (click)="$event.stopPropagation()">
    <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <lucide-icon name="user" [size]="16"></lucide-icon>
        </div>
        <div>
          <h2 class="text-sm font-black text-slate-800">Novo Lead</h2>
          <p class="text-[11px] text-slate-400">Preencha as informações do contato</p>
        </div>
      </div>
      <button (click)="showModal.set(false)" class="w-7 h-7 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all">
        <lucide-icon name="x" [size]="16"></lucide-icon>
      </button>
    </div>

    <div class="px-6 py-5 space-y-4">
      <div class="grid grid-cols-2 gap-3">
        <div class="col-span-2 space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nome completo</label>
          <input [(ngModel)]="newLead.nome" placeholder="Ex: João Silva" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
        </div>
        <div class="space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail</label>
          <input [(ngModel)]="newLead.email" type="email" placeholder="email@empresa.com" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
        </div>
        <div class="space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Telefone</label>
          <input [(ngModel)]="newLead.telefone" placeholder="(11) 99999-0000" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
        </div>
        <div class="space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Origem</label>
          <select [(ngModel)]="newLead.id_origem" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
            <option *ngFor="let o of origens()" [value]="o.id">{{ o.nome }}</option>
          </select>
        </div>
        <div class="space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prioridade</label>
          <select [(ngModel)]="newLead.prioridade" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
            <option [value]="1">🔴 Alta</option>
            <option [value]="2">🟡 Média</option>
            <option [value]="3">🔵 Baixa</option>
          </select>
        </div>
        <div class="col-span-2 space-y-1.5">
          <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nota inicial</label>
          <textarea [(ngModel)]="newLead.nota" rows="2" placeholder="Observações sobre o lead..." class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all resize-none"></textarea>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
      <button (click)="showModal.set(false)" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 transition-all">Cancelar</button>
      <button (click)="saveLead()" [disabled]="!newLead.nome"
              class="px-5 py-2 bg-gradient-premium text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100">
        Adicionar Lead
      </button>
    </div>
  </div>
</div>
  `,
  styles: [`:host { display: block; }`]
})
export class LeadsComponent {
  private mockData = inject(MockDataService);
  view = signal<'kanban'|'list'>('kanban');
  showModal = signal(false);
  search = '';

  leads = this.mockData.leads;
  status = this.mockData.status;
  origens = this.mockData.origens;
  get connectedTo() { return this.status().map(s => 'col-' + s.id); }

  newLead = this.emptyLead();
  emptyLead() { return { nome:'', email:'', telefone:'', id_origem:1, prioridade:2 as 1|2|3, nota:'' }; }

  getByStatus(id: number): Lead[] { return this.leads().filter(l => l.status_id === id); }

  filteredLeads() {
    const q = this.search.toLowerCase();
    return q ? this.leads().filter(l => l.nome.toLowerCase().includes(q) || l.email.toLowerCase().includes(q)) : this.leads();
  }

  filterLeads(list: Lead[]) {
    const q = this.search.toLowerCase();
    return q ? list.filter(l => l.nome.toLowerCase().includes(q)) : list;
  }

  getStatusName(id: number) { return this.status().find(s => s.id === id)?.nome || ''; }
  getStatusColor(id: number) { return this.status().find(s => s.id === id)?.cor || '#ccc'; }
  getOrigemName(id: number) { return this.origens().find(o => o.id === id)?.nome || ''; }
  getOrigemIcon(id: number) { return this.origens().find(o => o.id === id)?.icone || 'globe'; }

  priorityChip(p: number) {
    if (p === 1) return 'bg-rose-50 text-rose-600 border border-rose-100';
    if (p === 2) return 'bg-amber-50 text-amber-600 border border-amber-100';
    return 'bg-indigo-50 text-indigo-600 border border-indigo-100';
  }

  openNew(statusId: number) {
    this.newLead = this.emptyLead();
    (this.newLead as any).status_id = statusId;
    this.showModal.set(true);
  }

  saveLead() {
    if (!this.newLead.nome) return;
    this.mockData.addLead({ ...this.newLead, status_id: (this.newLead as any).status_id || 1 });
    this.showModal.set(false);
    this.newLead = this.emptyLead();
  }

  drop(event: CdkDragDrop<Lead[]>) {
    if (event.previousContainer !== event.container) {
      const statusId = parseInt(event.container.id.replace('col-', ''));
      const lead = event.previousContainer.data[event.previousIndex];
      this.mockData.updateLeadStatus(lead.id, statusId);
    }
  }
}
