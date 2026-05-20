import { Injectable, signal, computed } from '@angular/core';
import { Lead, Status, Followup, Origem, User } from '../models/crm.models';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  // States
  private _leads = signal<Lead[]>([]);
  private _status = signal<Status[]>([]);
  private _origens = signal<Origem[]>([]);
  private _followups = signal<Followup[]>([]);
  private _currentUser = signal<User | null>(null);

  // Selectors
  leads = computed(() => this._leads());
  status = computed(() => this._status());
  origens = computed(() => this._origens());
  followups = computed(() => this._followups());
  currentUser = computed(() => this._currentUser());

  constructor() {
    this.seedData();
  }

  private seedData() {
    const status: Status[] = [
      { id: 1, nome: 'Novo', cor: '#3b82f6', ordem: 1 },
      { id: 2, nome: 'Quente', cor: '#ef4444', ordem: 2 },
      { id: 3, nome: 'Negociando', cor: '#f59e0b', ordem: 3 },
      { id: 4, nome: 'Fechando', cor: '#8b5cf6', ordem: 4 },
      { id: 5, nome: 'Perdido', cor: '#64748b', ordem: 5 },
      { id: 6, nome: 'Fechado', cor: '#10b981', ordem: 6 },
    ];

    const origens: Origem[] = [
      { id: 1, nome: 'Facebook', icone: 'facebook' },
      { id: 2, nome: 'Instagram', icone: 'instagram' },
      { id: 3, nome: 'WhatsApp', icone: 'message-circle' },
      { id: 4, nome: 'Website', icone: 'globe' },
      { id: 5, nome: 'LinkedIn', icone: 'linkedin' },
      { id: 6, nome: 'Indicação', icone: 'user-plus' },
    ];

    const leads: Lead[] = [
      { id: 1, nome: 'João Silva', email: 'joao@example.com', telefone: '(11) 98888-7777', id_origem: 3, prioridade: 1, nota: 'Interessado no plano premium', status_id: 1, data_de_entrada: new Date(), link_origem: '' },
      { id: 2, nome: 'Maria Oliveira', email: 'maria@example.com', telefone: '(21) 97777-6666', id_origem: 2, prioridade: 2, nota: 'Perguntou sobre descontos', status_id: 2, data_de_entrada: new Date(Date.now() - 86400000), link_origem: '' },
      { id: 3, nome: 'Tech Solution', email: 'contato@tech.com', telefone: '(31) 3333-2222', id_origem: 5, prioridade: 1, nota: 'Empresa grande, potencial alto', status_id: 3, data_de_entrada: new Date(Date.now() - 172800000), link_origem: '' },
      { id: 4, nome: 'Roberto Carlos', email: 'roberto@example.com', telefone: '(11) 96666-5555', id_origem: 4, prioridade: 3, nota: 'Lead vindo do formulário de contato', status_id: 1, data_de_entrada: new Date(), link_origem: '' },
      { id: 5, nome: 'Ana Costa', email: 'ana@example.com', telefone: '(41) 95555-4444', id_origem: 1, prioridade: 2, nota: 'Agendar call para semana que vem', status_id: 4, data_de_entrada: new Date(Date.now() - 259200000), link_origem: '' },
      { id: 6, nome: 'Pedro Santos', email: 'pedro@example.com', telefone: '(11) 94444-3333', id_origem: 6, prioridade: 1, nota: 'Indicação do cliente antigo', status_id: 6, data_de_entrada: new Date(Date.now() - 604800000), link_origem: '' },
    ];

    const followups: Followup[] = [
      { id: 1, id_lead: 1, data_execucao: new Date(), status: 'pendente', nota: 'Ligar para confirmar interesse' },
      { id: 2, id_lead: 2, data_execucao: new Date(), status: 'feito', nota: 'Enviado apresentação por WhatsApp' },
      { id: 3, id_lead: 3, data_execucao: new Date(Date.now() + 86400000), status: 'pendente', nota: 'Reunião de negociação' },
    ];

    this._status.set(status);
    this._origens.set(origens);
    this._leads.set(leads);
    this._followups.set(followups);
    this._currentUser.set({
      id: 1,
      nome: 'Admin User',
      email: 'admin@crm.com',
      avatar: 'https://i.pravatar.cc/150?u=admin',
      data_de_criacao: new Date()
    });
  }

  // Actions
  updateLeadStatus(leadId: number, statusId: number) {
    this._leads.update(leads => 
      leads.map(l => l.id === leadId ? { ...l, status_id: statusId } : l)
    );
  }

  addLead(lead: Partial<Lead>) {
    const newLead: Lead = {
      id: Math.max(...this._leads().map(l => l.id), 0) + 1,
      nome: lead.nome || '',
      email: lead.email || '',
      telefone: lead.telefone || '',
      id_origem: lead.id_origem || 1,
      prioridade: lead.prioridade || 2,
      nota: lead.nota || '',
      status_id: lead.status_id || 1,
      data_de_entrada: new Date(),
      link_origem: lead.link_origem || ''
    };
    this._leads.update(leads => [...leads, newLead]);
  }

  addFollowup(followup: Partial<Followup>) {
    const newFollowup: Followup = {
      id: Math.max(...this._followups().map(f => f.id), 0) + 1,
      id_lead: followup.id_lead || 0,
      data_execucao: followup.data_execucao || new Date(),
      status: followup.status || 'pendente',
      nota: followup.nota || ''
    };
    this._followups.update(f => [...f, newFollowup]);
  }

  updateFollowupStatus(id: number, status: 'pendente' | 'feito') {
    this._followups.update(fs => fs.map(f => f.id === id ? { ...f, status } : f));
  }

  markFollowupDone(id: number) {
    this.updateFollowupStatus(id, 'feito');
  }
}
