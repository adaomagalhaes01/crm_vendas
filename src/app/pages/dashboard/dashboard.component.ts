import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, NgApexchartsModule],
  template: `
    <div class="flex flex-col gap-6 page-transition" style="height: calc(100vh - 88px)">

      <!-- Header Row -->
      <div class="flex items-center justify-between flex-shrink-0">
        <div>
          <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{{ today | date:'EEEE, d MMMM yyyy' }}</p>
          <h1 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
            {{ greeting() }}, <span class="text-gradient">{{ user()?.nome?.split(' ')![0] }}</span> 👋
          </h1>
        </div>
        <div class="flex items-center gap-3">
          <button class="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-semibold text-sm text-slate-600 hover:border-primary/30 hover:text-primary transition-all shadow-sm">
            <lucide-icon name="download" [size]="16"></lucide-icon>
            Exportar
          </button>
          <button class="flex items-center gap-2 px-5 py-2.5 bg-gradient-premium text-white rounded-xl font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
            <lucide-icon name="plus" [size]="16"></lucide-icon>
            Novo Lead
          </button>
        </div>
      </div>

      <!-- KPI Cards Row -->
      <div class="grid grid-cols-4 gap-5 flex-shrink-0">
        <div *ngFor="let stat of stats()" 
             class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:shadow-slate-200/60 transition-all duration-300 group relative overflow-hidden cursor-pointer">
          
          <!-- Accent line top -->
          <div class="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity" [style.background]="stat.color"></div>

          <div class="flex items-start justify-between mb-4">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center" [style.backgroundColor]="stat.bgColor">
              <lucide-icon [name]="stat.icon" [size]="20" [style.color]="stat.color"></lucide-icon>
            </div>
            <span class="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full"
                  [class.bg-emerald-50]="stat.trend > 0" [class.text-emerald-600]="stat.trend > 0"
                  [class.bg-rose-50]="stat.trend < 0" [class.text-rose-500]="stat.trend < 0">
              <lucide-icon [name]="stat.trend > 0 ? 'trending-up' : 'trending-down'" [size]="11"></lucide-icon>
              {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
            </span>
          </div>

          <p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{{ stat.label }}</p>
          <h3 class="text-2xl font-black text-slate-800">{{ stat.value }}</h3>

          <!-- Mini sparkline area -->
          <div class="h-10 mt-3 -mx-5 -mb-5 opacity-60 group-hover:opacity-100 transition-opacity">
            <apx-chart
              [series]="stat.chartSeries"
              [chart]="{ type: 'area', sparkline: { enabled: true }, animations: { enabled: false } }"
              [stroke]="{ curve: 'smooth', width: 2, colors: [stat.color] }"
              [fill]="{ type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.25, opacityTo: 0, stops: [0, 100] }, colors: [stat.color] }"
              [tooltip]="{ enabled: false }"
            ></apx-chart>
          </div>
        </div>
      </div>

      <!-- Charts Row — fills remaining space -->
      <div class="grid grid-cols-3 gap-5 min-h-0 flex-1">

        <!-- Main Area Chart (2 cols) -->
        <div class="col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col min-h-0">
          <div class="flex items-center justify-between mb-4 flex-shrink-0">
            <div>
              <h3 class="text-base font-bold text-slate-800">Fluxo de Aquisição</h3>
              <p class="text-xs text-slate-400 mt-0.5">Novos leads vs. conversões nos últimos 7 dias</p>
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded-full bg-indigo-500"></span>
                <span class="text-xs font-semibold text-slate-500">Leads</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="w-3 h-3 rounded-full bg-purple-400"></span>
                <span class="text-xs font-semibold text-slate-500">Convertidos</span>
              </div>
            </div>
          </div>
          <div class="flex-1 min-h-0">
            <apx-chart
              [series]="mainChartSeries"
              [chart]="mainChartOptions"
              [xaxis]="mainChartXAxis"
              [yaxis]="{ labels: { style: { colors: '#94a3b8', fontSize: '11px', fontFamily: 'Outfit, sans-serif', fontWeight: 600 } } }"
              [stroke]="{ curve: 'smooth', width: 3 }"
              [colors]="['#6366f1', '#a78bfa']"
              [grid]="{ borderColor: '#f1f5f9', strokeDashArray: 4 }"
              [dataLabels]="{ enabled: false }"
              [fill]="{ type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.25, opacityTo: 0.02, stops: [0, 100] } }"
              [markers]="{ size: 0, hover: { size: 5 } }"
              [tooltip]="mainChartTooltip"
            ></apx-chart>
          </div>
        </div>

        <!-- Source Channels (1 col) -->
        <div class="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col min-h-0">
          <h3 class="text-base font-bold text-slate-800 mb-1 flex-shrink-0">Canais de Origem</h3>
          <p class="text-xs text-slate-400 mb-6 flex-shrink-0">Distribuição de leads por plataforma</p>

          <div class="space-y-5 flex-1 overflow-y-auto scrollbar-hide">
            <div *ngFor="let source of sources()" class="group">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                    <lucide-icon [name]="source.icon" [size]="15"></lucide-icon>
                  </div>
                  <span class="text-sm font-semibold text-slate-700">{{ source.name }}</span>
                </div>
                <span class="text-sm font-black text-slate-800">{{ source.percentage }}%</span>
              </div>
              <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-700"
                     [style.width]="source.percentage + '%'"
                     [style.background]="source.color"></div>
              </div>
              <p class="text-[10px] font-semibold text-slate-400 mt-1 text-right">{{ source.count }} leads</p>
            </div>
          </div>

          <!-- Insight Card -->
          <div class="mt-4 flex-shrink-0 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
            <div class="flex gap-3">
              <div class="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <lucide-icon name="trending-up" [size]="15"></lucide-icon>
              </div>
              <div>
                <p class="text-xs font-bold text-indigo-800 mb-0.5">Insight do Dia</p>
                <p class="text-[11px] text-indigo-600 leading-relaxed">WhatsApp teve <strong>+15%</strong> na conversão esta semana.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class DashboardComponent {
  private mockData = inject(MockDataService);
  user = this.mockData.currentUser;
  leads = this.mockData.leads;
  today = new Date();

  greeting = computed(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  });

  stats = computed(() => [
    {
      label: 'Leads Ativos', value: this.leads().length, trend: 12.4, icon: 'users',
      color: '#6366f1', bgColor: '#eef2ff',
      chartSeries: [{ data: [31, 40, 28, 51, 42, 65, 55] }]
    },
    {
      label: 'Compromissos', value: 8, trend: -2.1, icon: 'calendar',
      color: '#a855f7', bgColor: '#faf5ff',
      chartSeries: [{ data: [11, 32, 45, 32, 34, 52, 41] }]
    },
    {
      label: 'Taxa de Conversão', value: '24.8%', trend: 5.2, icon: 'trending-up',
      color: '#10b981', bgColor: '#ecfdf5',
      chartSeries: [{ data: [15, 25, 18, 30, 22, 28, 35] }]
    },
    {
      label: 'Faturamento Est.', value: 'R$ 48k', trend: 18.1, icon: 'bar-chart-3',
      color: '#f43f5e', bgColor: '#fff1f2',
      chartSeries: [{ data: [10, 15, 8, 20, 18, 25, 30] }]
    },
  ]);

  sources = computed(() => [
    { name: 'WhatsApp', count: 45, percentage: 42, icon: 'message-circle', color: '#6366f1' },
    { name: 'Instagram', count: 28, percentage: 28, icon: 'instagram', color: '#a855f7' },
    { name: 'Website', count: 22, percentage: 18, icon: 'globe', color: '#10b981' },
    { name: 'LinkedIn', count: 17, percentage: 12, icon: 'linkedin', color: '#f59e0b' },
  ]);

  mainChartSeries = [
    { name: 'Novos Leads', data: [45, 52, 38, 65, 48, 82, 70] },
    { name: 'Convertidos', data: [20, 28, 25, 32, 30, 42, 38] }
  ];

  mainChartOptions: any = {
    chart: {
      type: 'area',
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: true, easing: 'easeout', speed: 800 },
      fontFamily: 'Outfit, sans-serif',
      height: 260,
    },
    dataLabels: { enabled: false },
    legend: { show: false },
  };

  mainChartXAxis = {
    categories: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: '#94a3b8', fontSize: '11px', fontFamily: 'Outfit, sans-serif', fontWeight: '600' } }
  };

  mainChartTooltip = {
    theme: 'light',
    x: { show: true },
    y: { formatter: (v: number) => v + ' leads' }
  };
}
