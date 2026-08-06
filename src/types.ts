/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type View = 'dashboard' | 'movements' | 'detail' | 'add' | 'add_income';

export type Category = 'Alimentación' | 'Transporte' | 'Servicios públicos' | 'Ropa y compras' | 'Entretenimiento' | 'Salario' | 'Trabajo independiente' | 'Negocio' | 'Inversiones' | 'Regalo' | 'Bonificación' | 'Reembolso' | 'Otro';

export interface Transaction {
  id: string;
  amount: number;
  category: Category;
  date: string;
  description: string;
  type: 'expense' | 'income';
  paymentMethod?: string;
  observations?: string;
}

export interface MonthlySummary {
  budget: number;
  spent: number;
  balance: number;
  dailyExpenses: { day: number; amount: number }[];
  recentTransactions: Transaction[];
}
