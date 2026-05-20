import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { MockDataService } from '../../services/mock-data.service';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, addMonths, subMonths, format, isSameDay, isSameMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface CalEvent { id: number; time: string; leadName: string; note: string; status: string; color: string; }

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, FormsModule],
  template: `
    <div class="flex gap-5 page-transition" style="height: calc(100vh - 88px)">

      <!-- ══ LEFT: Calendar ══════════════════════════════════════════ -->
      <div class="flex-1 flex flex-col min-w-0 min-h-0">

        <!-- Header -->
        <div class="flex items-center justify-between mb-4 flex-shrink-0">
          <div>
            <h1 class="text-xl font-black text-slate-800 tracking-tight">{{ currentMonthLabel() }}</h1>
            <p class="text-xs text-slate-400 font-medium mt-0.5">{{ followups().length }} compromissos neste mês</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <button (click)="prevMonth()" class="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-indigo-600 transition-all border-r border-slate-100">
                <lucide-icon name="chevron-left" [size]="14"></lucide-icon>
              </button>
              <button (click)="goToday()" class="px-3 text-[11px] font-black text-indigo-600 uppercase tracking-widest">Hoje</button>
              <button (click)="nextMonth()" class="w-8 h-8 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-indigo-600 transition-all border-l border-slate-100">
                <lucide-icon name="chevron-right" [size]="14"></lucide-icon>
              </button>
            </div>
            <button (click)="openModal(null)"
                    class="flex items-center gap-1.5 px-3 py-2 bg-gradient-premium text-white rounded-xl font-bold text-xs shadow-md shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <lucide-icon name="plus" [size]="13"></lucide-icon>
              Novo Plano
            </button>
          </div>
        </div>

        <!-- Day-of-week labels -->
        <div class="grid grid-cols-7 mb-1 flex-shrink-0">
          <div *ngFor="let d of dayLabels" class="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest py-1">{{ d }}</div>
        </div>

        <!-- Calendar grid — fills remaining height -->
        <div class="flex-1 grid grid-cols-7 min-h-0 border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm"
             [style.grid-template-rows]="'repeat(' + calendarWeeks().length + ', 1fr)'">

          <div *ngFor="let cell of calendarCells()"
               class="border-r border-b border-slate-50 p-1.5 flex flex-col cursor-pointer transition-all hover:bg-indigo-50/30 group relative"
               [class.bg-slate-50]="!cell.inMonth"
               [class.ring-2]="cell.isToday"
               [class.ring-indigo-500]="cell.isToday"
               [class.ring-inset]="cell.isToday"
               (click)="openModal(cell.date)">

            <!-- Day number -->
            <div class="flex justify-end mb-1">
              <span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black leading-none transition-all"
                    [class.bg-indigo-600]="cell.isToday"
                    [class.text-white]="cell.isToday"
                    [class.text-slate-700]="!cell.isToday && cell.inMonth"
                    [class.text-slate-300]="!cell.inMonth">
                {{ cell.day }}
              </span>
            </div>

            <!-- Event chips (max 2 visible) -->
            <div class="space-y-0.5 flex-1 overflow-hidden">
              <div *ngFor="let ev of cell.events.slice(0, 2)"
                   class="text-[9px] font-bold px-1.5 py-0.5 rounded-md truncate leading-tight"
                   [class]="ev.status === 'feito'
                     ? 'bg-slate-100 text-slate-400 line-through'
                     : ev.color"
                   (click)="$event.stopPropagation(); selectEvent(ev)">
                {{ ev.time }} · {{ ev.leadName }}
              </div>
              <div *ngIf="cell.events.length > 2"
                   class="text-[9px] font-bold text-indigo-400 pl-1">
                +{{ cell.events.length - 2 }} mais
              </div>
            </div>

            <!-- Add hover hint -->
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" *ngIf="cell.events.length === 0 && cell.inMonth">
              <lucide-icon name="plus" [size]="14" class="text-indigo-300"></lucide-icon>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ RIGHT: Sidebar panel ════════════════════════════════════ -->
      <div class="w-60 shrink-0 flex flex-col gap-4">

        <!-- Selected event detail OR today's events -->
        <div class="flex-1 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col gap-4 overflow-hidden">

          <!-- If event selected -->
          <div *ngIf="selectedEvent()">
            <!-- Pill header -->
            <div class="w-full rounded-xl p-4 mb-4 relative" style="background: linear-gradient(135deg,#6366f1,#a855f7)">
              <button (click)="selectedEvent.set(null)" class="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                <lucide-icon name="x" [size]="12"></lucide-icon>
              </button>
              <p class="text-white/70 text-[10px] font-bold uppercase tracking-widest mb-1">Compromisso</p>
              <p class="text-white font-black text-sm leading-tight">{{ selectedEvent()!.leadName }}</p>
            </div>

            <div class="space-y-3">
              <div class="flex items-center gap-3 text-xs text-slate-600">
                <div class="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                  <lucide-icon name="clock" [size]="13"></lucide-icon>
                </div>
                <span class="font-semibold">{{ selectedEvent()!.time }}</span>
              </div>
              <div class="flex items-start gap-3 text-xs text-slate-600">
                <div class="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-purple-500 shrink-0 mt-0.5">
                  <lucide-icon name="align-left" [size]="13"></lucide-icon>
                </div>
                <p class="font-medium leading-relaxed text-slate-500 italic">"{{ selectedEvent()!.note }}"</p>
              </div>
              <div class="flex items-center gap-3 text-xs">
                <div class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                     [class.bg-green-50]="selectedEvent()!.status === 'feito'"
                     [class.text-green-500]="selectedEvent()!.status === 'feito'"
                     [class.bg-amber-50]="selectedEvent()!.status !== 'feito'"
                     [class.text-amber-500]="selectedEvent()!.status !== 'feito'">
                  <lucide-icon [name]="selectedEvent()!.status === 'feito' ? 'check-square' : 'clock'" [size]="13"></lucide-icon>
                </div>
                <span class="font-black uppercase tracking-wider"
                      [class.text-green-600]="selectedEvent()!.status === 'feito'"
                      [class.text-amber-600]="selectedEvent()!.status !== 'feito'">
                  {{ selectedEvent()!.status === 'feito' ? 'Concluído' : 'Pendente' }}
                </span>
              </div>
            </div>

            <button *ngIf="selectedEvent()!.status !== 'feito'"
                    (click)="markDone(selectedEvent()!.id)"
                    class="w-full mt-5 py-2.5 bg-green-500 text-white text-xs font-black rounded-xl hover:bg-green-600 transition-all shadow-sm shadow-green-500/25">
              ✓ Marcar como Feito
            </button>
          </div>

          <!-- Default: Today's agenda -->
          <div *ngIf="!selectedEvent()">
            <div class="flex items-center justify-between mb-4">
              <p class="text-xs font-black text-slate-700 uppercase tracking-widest">Hoje</p>
              <span class="text-[10px] font-black text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">{{ todayEvents().length }} eventos</span>
            </div>

            <div class="space-y-2 overflow-y-auto scrollbar-hide" style="max-height: 280px">
              <div *ngFor="let ev of todayEvents()"
                   (click)="selectEvent(ev)"
                   class="flex items-start gap-2.5 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-indigo-50 hover:border-indigo-100 border border-transparent transition-all group">
                <div class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-indigo-500" [class.bg-slate-300]="ev.status === 'feito'"></div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-bold text-slate-700 truncate group-hover:text-indigo-600">{{ ev.leadName }}</p>
                  <p class="text-[10px] text-slate-400 font-medium">{{ ev.time }}</p>
                </div>
              </div>

              <div *ngIf="todayEvents().length === 0" class="flex flex-col items-center justify-center py-8 text-slate-300">
                <lucide-icon name="calendar" [size]="28"></lucide-icon>
                <p class="text-[10px] font-bold mt-2 uppercase tracking-widest">Dia livre</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Upcoming mini-list -->
        <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Próximos</p>
          <div class="space-y-2">
            <div *ngFor="let ev of upcomingEvents()" class="flex items-center gap-2.5 group cursor-pointer" (click)="selectEvent(ev)">
              <div class="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-xs font-black text-slate-500 shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                {{ ev.dayNum }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-bold text-slate-700 truncate group-hover:text-indigo-600">{{ ev.leadName }}</p>
                <p class="text-[10px] text-slate-400">{{ ev.dateLabel }}</p>
              </div>
            </div>
            <div *ngIf="upcomingEvents().length === 0" class="text-[10px] text-slate-300 font-medium text-center py-2">Sem próximos eventos</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ══ ADD PLAN MODAL ══════════════════════════════════════════════ -->
    <div *ngIf="showModal()" class="fixed inset-0 z-[100] flex items-center justify-center p-6" (click)="closeModal()">
      <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in" (click)="$event.stopPropagation()">
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <lucide-icon name="calendar" [size]="16"></lucide-icon>
            </div>
            <div>
              <h2 class="text-sm font-black text-slate-800">Novo Plano</h2>
              <p class="text-[11px] text-slate-400">Agende um follow-up ou reunião</p>
            </div>
          </div>
          <button (click)="closeModal()" class="w-7 h-7 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all">
            <lucide-icon name="x" [size]="16"></lucide-icon>
          </button>
        </div>
        <div class="px-6 py-5 space-y-4">
          <div class="space-y-1.5">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead</label>
            <select [(ngModel)]="form.leadId" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
              <option value="" disabled selected>Selecione um lead...</option>
              <option *ngFor="let lead of leads()" [value]="lead.id">{{ lead.nome }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="space-y-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Data</label>
              <input type="date" [(ngModel)]="form.date" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
            </div>
            <div class="space-y-1.5">
              <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hora</label>
              <input type="time" [(ngModel)]="form.time" class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all">
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nota</label>
            <textarea [(ngModel)]="form.note" rows="2" placeholder="Ex: Confirmar interesse, enviar proposta..." class="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 placeholder-slate-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all resize-none"></textarea>
          </div>
        </div>
        <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
          <button (click)="closeModal()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 transition-all">Cancelar</button>
          <button (click)="savePlan()" [disabled]="!form.leadId || !form.date || !form.time"
                  class="px-5 py-2 bg-gradient-premium text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100">
            Salvar Plano
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; }`]
})
export class AgendaComponent {
  private mockData = inject(MockDataService);
  baseDate = signal(new Date());
  showModal = signal(false);
  selectedEvent = signal<CalEvent | null>(null);

  form = { leadId: '', date: '', time: '', note: '' };

  dayLabels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  eventColors = [
    'bg-indigo-100 text-indigo-700',
    'bg-purple-100 text-purple-700',
    'bg-pink-100 text-pink-700',
    'bg-amber-100 text-amber-700',
    'bg-teal-100 text-teal-700',
  ];

  leads = this.mockData.leads;
  followups = this.mockData.followups;

  currentMonthLabel = computed(() => format(this.baseDate(), 'MMMM yyyy', { locale: ptBR }));

  calendarWeeks = computed(() => {
    const start = startOfWeek(startOfMonth(this.baseDate()), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(this.baseDate()), { weekStartsOn: 0 });
    const weeks: Date[][] = [];
    let current = start;
    let week: Date[] = [];
    while (current <= end) {
      week.push(current);
      if (week.length === 7) { weeks.push(week); week = []; }
      current = addDays(current, 1);
    }
    return weeks;
  });

  calendarCells = computed(() => {
    const start = startOfWeek(startOfMonth(this.baseDate()), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(this.baseDate()), { weekStartsOn: 0 });
    const cells = [];
    let d = start;
    let colorIdx = 0;
    while (d <= end) {
      const date = d;
      const events = this.followups()
        .filter(f => isSameDay(new Date(f.data_execucao), date))
        .map(f => ({
          id: f.id,
          time: format(new Date(f.data_execucao), 'HH:mm'),
          leadName: this.leads().find(l => l.id === f.id_lead)?.nome || '—',
          note: f.nota,
          status: f.status,
          color: this.eventColors[colorIdx++ % this.eventColors.length]
        }));
      cells.push({
        date,
        day: format(date, 'd'),
        inMonth: isSameMonth(date, this.baseDate()),
        isToday: isSameDay(date, new Date()),
        events
      });
      d = addDays(d, 1);
    }
    return cells;
  });

  todayEvents = computed(() =>
    this.followups()
      .filter(f => isSameDay(new Date(f.data_execucao), new Date()))
      .map((f, i) => ({
        id: f.id,
        time: format(new Date(f.data_execucao), 'HH:mm'),
        leadName: this.leads().find(l => l.id === f.id_lead)?.nome || '—',
        note: f.nota,
        status: f.status,
        color: this.eventColors[i % this.eventColors.length]
      }))
  );

  upcomingEvents = computed(() => {
    const now = new Date();
    return this.followups()
      .filter(f => new Date(f.data_execucao) > now && f.status === 'pendente')
      .sort((a, b) => new Date(a.data_execucao).getTime() - new Date(b.data_execucao).getTime())
      .slice(0, 4)
      .map((f, i) => ({
        id: f.id,
        dayNum: format(new Date(f.data_execucao), 'dd'),
        dateLabel: format(new Date(f.data_execucao), "dd 'de' MMM", { locale: ptBR }),
        leadName: this.leads().find(l => l.id === f.id_lead)?.nome || '—',
        note: f.nota,
        status: f.status,
        time: format(new Date(f.data_execucao), 'HH:mm'),
        color: this.eventColors[i % this.eventColors.length]
      }));
  });

  prevMonth() { this.baseDate.update(d => subMonths(d, 1)); }
  nextMonth() { this.baseDate.update(d => addMonths(d, 1)); }
  goToday() { this.baseDate.set(new Date()); }

  openModal(date: Date | null) {
    this.form = { leadId: '', date: date ? format(date, 'yyyy-MM-dd') : '', time: '', note: '' };
    this.showModal.set(true);
  }

  closeModal() { this.showModal.set(false); }

  selectEvent(ev: CalEvent) { this.selectedEvent.set(ev); }

  savePlan() {
    if (!this.form.leadId || !this.form.date || !this.form.time) return;
    this.mockData.addFollowup({
      id_lead: Number(this.form.leadId),
      data_execucao: new Date(`${this.form.date}T${this.form.time}:00`),
      status: 'pendente',
      nota: this.form.note || 'Follow-up agendado'
    });
    this.closeModal();
  }

  markDone(id: number) {
    this.mockData.updateFollowupStatus(id, 'feito');
    this.selectedEvent.set(null);
  }
}
