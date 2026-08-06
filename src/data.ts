/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MonthlySummary, Transaction } from './types';

const BUDGET = 3500000;

const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    amount: 45000,
    category: 'Alimentación',
    date: '2026-06-23',
    description: "Casa McDonald's",
    type: 'expense'
  },
  {
    id: '2',
    amount: 12000,
    category: 'Transporte',
    date: '2026-06-22',
    description: 'Pasaje Transmilenio',
    type: 'expense'
  },
  {
    id: '3',
    amount: 150000,
    category: 'Servicios públicos',
    date: '2026-06-21',
    description: 'Pago Energía Codensa',
    type: 'expense'
  },
  {
    id: '4',
    amount: 35000,
    category: 'Entretenimiento',
    date: '2026-06-20',
    description: 'Suscripción Netflix',
    type: 'expense'
  },
  {
    id: '5',
    amount: 120000,
    category: 'Ropa y compras',
    date: '2026-06-19',
    description: 'Camiseta Zara',
    type: 'expense'
  }
];

const DAILY_EXPENSES = [
  { day: 1, amount: 85000 },
  { day: 3, amount: 65000 },
  { day: 5, amount: 110000 },
  { day: 7, amount: 95000 },
  { day: 9, amount: 150000 },
  { day: 11, amount: 120000 },
  { day: 13, amount: 135000 },
  { day: 15, amount: 145000 },
  { day: 17, amount: 185000 },
  { day: 19, amount: 210000 },
  { day: 21, amount: 250000 },
  { day: 23, amount: 150000 },
  { day: 25, amount: 120000 },
  { day: 27, amount: 110000 },
  { day: 29, amount: 125000 },
];

const TOTAL_SPENT = 2150000;

export const mockSummary: MonthlySummary = {
  budget: BUDGET,
  spent: TOTAL_SPENT,
  balance: BUDGET - TOTAL_SPENT,
  dailyExpenses: DAILY_EXPENSES,
  recentTransactions: RECENT_TRANSACTIONS
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' COP';
};
