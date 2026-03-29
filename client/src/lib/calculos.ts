import type { CalculoJuros } from './types';

/**
 * Calcula o valor com juros simples
 * Fórmula: M = P * (1 + (i * t))
 * Onde:
 * - M = Montante (valor final)
 * - P = Principal (valor inicial)
 * - i = Taxa de juros (em decimal, ex: 0.20 para 20%)
 * - t = Tempo em dias / 365
 */
export function calcularJuros(
  valorOriginal: number,
  taxaJuros: number,
  dataPegou: Date,
  dataVencimento: Date
): CalculoJuros {
  // Garantir que a taxa mínima é 20%
  const taxaEfetiva = Math.max(taxaJuros, 20);
  
  // Calcular dias decorridos
  const diasDecorridos = Math.floor(
    (dataVencimento.getTime() - dataPegou.getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // Usar dias decorridos para o cálculo, mas não permitir negativo
  const diasParaCalculo = Math.max(diasDecorridos, 0);
  
  // Calcular juros: J = P * i * t (onde t é em anos)
  const juros = valorOriginal * (taxaEfetiva / 100) * (diasParaCalculo / 365);
  
  // Valor final
  const valorComJuros = valorOriginal + juros;
  
  return {
    valorOriginal,
    taxaJuros: taxaEfetiva,
    diasDecorridos,
    diasTotais: diasParaCalculo,
    valorComJuros: Math.round(valorComJuros * 100) / 100, // Arredondar para 2 casas decimais
  };
}

/**
 * Determina o status da cobrança baseado na data de vencimento
 */
export function determinarStatus(dataVencimento: Date): 'ativo' | 'vencido' {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  
  const vencimento = new Date(dataVencimento);
  vencimento.setHours(0, 0, 0, 0);
  
  return vencimento < hoje ? 'vencido' : 'ativo';
}

/**
 * Formata um valor monetário em Real
 */
export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

/**
 * Formata uma data para formato brasileiro
 */
export function formatarData(data: string | Date): string {
  const d = typeof data === 'string' ? new Date(data) : data;
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
}

/**
 * Calcula dias restantes até o vencimento
 */
export function diasRestantes(dataVencimento: Date): number {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  
  const vencimento = new Date(dataVencimento);
  vencimento.setHours(0, 0, 0, 0);
  
  const diferenca = vencimento.getTime() - hoje.getTime();
  return Math.floor(diferenca / (1000 * 60 * 60 * 24));
}
