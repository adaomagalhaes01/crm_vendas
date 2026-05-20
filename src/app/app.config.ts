import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LUCIDE_ICONS, LucideIconProvider, 
  LayoutDashboard, Users, Clock, Calendar, CheckSquare, Settings, 
  BarChart3, ChevronLeft, ChevronRight, LogOut, Search, Bell, 
  Moon, Sun, ChevronDown, MessageCircle, Globe, Linkedin, UserPlus,
  TrendingUp, TrendingDown, MoreVertical, Filter, Download, Plus, Instagram, ListTodo,
  X, Tag, AlignLeft, User
} from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), 
    provideRouter(routes),
    provideAnimationsAsync(),
    {
      provide: LUCIDE_ICONS,
      multi: true,
      useValue: new LucideIconProvider({ 
        LayoutDashboard, Users, Clock, Calendar, CheckSquare, Settings, 
        BarChart3, ChevronLeft, ChevronRight, LogOut, Search, Bell, 
        Moon, Sun, ChevronDown, MessageCircle, Globe, Linkedin, UserPlus,
        TrendingUp, TrendingDown, MoreVertical, Filter, Download, Plus, Instagram, ListTodo,
        X, Tag, AlignLeft, User
      })
    }
  ],
};
