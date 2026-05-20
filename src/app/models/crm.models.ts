export interface Lead {
  id: number;
  nome: string;
  id_origem: number;
  email: string;
  telefone: string;
  link_origem: string;
  prioridade: 1 | 2 | 3; // 1-alta | 2-media | 3-baixa
  nota: string;
  data_de_entrada: Date;
  status_id: number;
  responsavel_id?: number;
}

export interface Status {
  id: number;
  nome: string;
  cor: string;
  ordem: number;
}

export interface Followup {
  id: number;
  id_lead: number;
  data_execucao: Date;
  status: 'pendente' | 'feito';
  nota: string;
}

export interface Origem {
  id: number;
  nome: string;
  icone: string;
}

export interface User {
  id: number;
  nome: string;
  email: string;
  senha?: string;
  avatar?: string;
  data_de_criacao: Date;
}

export interface Permission {
  id: number;
  nome: string;
}

export interface UserPermission {
  id: number;
  id_user: number;
  id_permission: number;
}
