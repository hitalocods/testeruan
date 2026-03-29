export interface Cobranca {
  id: string;
  userId: string;
  nome: string;
  dataPegou: string; // ISO date string
  dataVencimento: string; // ISO date string
  valorOriginal: number;
  taxaJuros: number; // percentage (e.g., 20 for 20%)
  valorComJuros: number;
  status: 'ativo' | 'vencido' | 'pago';
  criadoEm: string; // ISO date string
  atualizadoEm: string; // ISO date string
}

export interface Usuario {
  id: string;
  email: string;
  nome?: string;
  criadoEm: string;
}

export interface CalculoJuros {
  valorOriginal: number;
  taxaJuros: number;
  diasDecorridos: number;
  diasTotais: number;
  valorComJuros: number;
}
