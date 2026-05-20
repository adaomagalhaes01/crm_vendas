import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-[#fdfdff] dark:bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      
      <!-- Animated Background Shapes -->
      <div class="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px] animate-pulse"></div>
      <div class="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[140px] animate-pulse delay-700"></div>
      <div class="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-accent/5 rounded-full blur-[100px] animate-bounce-slow"></div>

      <div class="w-full max-w-6xl bg-white dark:bg-slate-900 rounded-[40px] shadow-[0_32px_80px_rgba(0,0,0,0.06)] border border-slate-100 dark:border-slate-800 flex overflow-hidden relative z-10 min-h-[700px]">
        
        <!-- Left Side: Immersive Branding -->
        <div class="hidden lg:flex w-[45%] bg-primary p-16 flex-col justify-between relative overflow-hidden">
           <!-- Gradient Overlay -->
           <div class="absolute inset-0 bg-gradient-to-br from-indigo-600 via-primary to-purple-600 opacity-95"></div>
           
           <!-- Geometric Decor -->
           <svg class="absolute top-0 right-0 opacity-10" width="400" height="400" viewBox="0 0 400 400">
             <circle cx="400" cy="0" r="300" fill="white" />
           </svg>
           <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>

           <div class="relative z-10">
             <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-12 shadow-2xl shadow-black/10 transform -rotate-6">
               <lucide-icon name="layout-dashboard" [size]="32"></lucide-icon>
             </div>
             <h1 class="text-5xl font-black text-white leading-[1.1] tracking-tight">
               Evolua sua <br> 
               <span class="text-white/60">Gestão Comercial</span>
             </h1>
             <p class="text-white/80 mt-8 text-xl font-medium leading-relaxed max-w-sm">
               A ferramenta definitiva para quem busca alta performance e resultados exponenciais.
             </p>
           </div>

           <div class="relative z-10">
             <div class="flex items-center space-x-4 mb-8">
               <div class="flex -space-x-3">
                 <img *ngFor="let i of [1,2,3,4]" [src]="'https://i.pravatar.cc/100?u=' + i" class="w-10 h-10 rounded-full border-2 border-white/20 shadow-lg">
               </div>
               <div class="text-xs font-bold text-white/70 uppercase tracking-widest">
                 Aprovado por <span class="text-white">10k+</span> consultores
               </div>
             </div>
             <div class="h-px w-full bg-white/20 mb-8"></div>
             <p class="text-white/50 text-[10px] font-black uppercase tracking-[0.3em]">NeoCRM Platform © 2026</p>
           </div>
        </div>

        <!-- Right Side: Clean Login Form -->
        <div class="w-full lg:w-[55%] p-12 sm:p-20 flex flex-col justify-center bg-white dark:bg-slate-900">
           <div class="max-w-md mx-auto w-full">
             <div class="mb-12">
               <h2 class="text-4xl font-black text-slate-800 dark:text-white tracking-tight">Entrar</h2>
               <p class="text-slate-500 mt-3 font-medium text-lg">Acesse sua conta para continuar.</p>
             </div>

             <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-8">
               <div class="space-y-3">
                 <label class="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">E-mail Corporativo</label>
                 <div class="relative group">
                   <lucide-icon name="search" [size]="20" class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors"></lucide-icon>
                   <input type="email" 
                          formControlName="email"
                          placeholder="seu@email.com" 
                          class="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none transition-all duration-300 font-bold text-slate-700 dark:text-white">
                 </div>
               </div>

               <div class="space-y-3">
                 <div class="flex justify-between items-center px-1">
                   <label class="text-xs font-black text-slate-400 uppercase tracking-widest">Sua Senha</label>
                   <a href="#" class="text-[11px] font-black text-primary hover:underline uppercase tracking-wider">Esqueceu?</a>
                 </div>
                 <div class="relative group">
                   <lucide-icon name="check-square" [size]="20" class="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors"></lucide-icon>
                   <input type="password" 
                          formControlName="password"
                          placeholder="••••••••" 
                          class="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-800/50 border border-transparent focus:border-primary/20 rounded-2xl focus:ring-4 focus:ring-primary/5 outline-none transition-all duration-300 font-bold text-slate-700 dark:text-white">
                 </div>
               </div>

               <div class="flex items-center justify-between px-1">
                 <label class="flex items-center cursor-pointer group">
                   <div class="relative">
                     <input type="checkbox" class="sr-only peer">
                     <div class="w-5 h-5 border-2 border-slate-200 dark:border-slate-700 rounded-md peer-checked:bg-primary peer-checked:border-primary transition-all"></div>
                     <lucide-icon name="check-square" [size]="12" class="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 transition-opacity"></lucide-icon>
                   </div>
                   <span class="ml-3 text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Manter conectado</span>
                 </label>
               </div>

               <button type="submit" 
                       class="w-full py-5 bg-primary text-white rounded-[20px] font-black text-base shadow-[0_20px_40px_rgba(99,102,241,0.25)] hover:shadow-[0_25px_50px_rgba(99,102,241,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-3">
                 <span>Acessar Painel</span>
                 <lucide-icon name="chevron-right" [size]="20"></lucide-icon>
               </button>
             </form>

             <div class="mt-14">
               <div class="relative flex items-center">
                 <div class="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
                 <span class="flex-shrink mx-6 text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">Logar com</span>
                 <div class="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
               </div>

               <div class="grid grid-cols-3 gap-5 mt-10">
                 <button *ngFor="let s of ['google', 'facebook', 'linkedin']" 
                         class="flex items-center justify-center p-4 border border-slate-100 dark:border-slate-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                   <img [src]="'https://www.svgrepo.com/show/475656/' + s + '-color.svg'" class="w-6 h-6 grayscale hover:grayscale-0 transition-all duration-500">
                 </button>
               </div>
             </div>

             <p class="mt-12 text-center text-sm font-bold text-slate-400">
               Novo por aqui? <a href="#" class="text-primary hover:underline ml-1">Criar conta gratuita</a>
             </p>
           </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes bounce-slow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-30px); }
    }
    .animate-bounce-slow {
      animation: bounce-slow 5s ease-in-out infinite;
    }
    :host {
      display: block;
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['admin@crm.com', [Validators.required, Validators.email]],
    password: ['123456', [Validators.required]]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      this.router.navigate(['/dashboard']);
    }
  }
}
