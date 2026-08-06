/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { SummaryCards } from './components/SummaryCards';
import { VisualProgress } from './components/VisualProgress';
import { DailyChart } from './components/DailyChart';
import { RecentMoves } from './components/RecentMoves';
import { AddExpenseView } from './components/AddExpenseView';
import { AddIncomeView } from './components/AddIncomeView';
import { TransactionDetailView } from './components/TransactionDetailView';
import { MovementsView } from './components/MovementsView';
import { EmptyState } from './components/EmptyState';
import { mockSummary } from './data';
import { Plus, LayoutGrid, List, ArrowUpRight } from 'lucide-react';
import { View, Transaction } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [initialBudget, setInitialBudget] = useState(mockSummary.budget);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const spent = useMemo(() => 
    transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0), 
    [transactions]
  );

  const totalIncomes = useMemo(() => 
    transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0), 
    [transactions]
  );

  const currentBudget = initialBudget + totalIncomes;
  const balance = currentBudget - spent;
  const isPositive = balance >= 0;

  const handleSaveExpense = (data: Omit<Transaction, 'id' | 'date' | 'type'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      type: 'expense'
    };
    setTransactions([newTransaction, ...transactions]);
    setCurrentView('dashboard');
  };

  const handleSaveIncome = (data: Omit<Transaction, 'id' | 'date' | 'type'>) => {
    const newTransaction: Transaction = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      type: 'income'
    };
    setTransactions([newTransaction, ...transactions]);
    // Note: The requirement says "increase the available budget". 
    // In our logic, balance = (initialBudget + totalIncomes) - spent, so it works.
    setCurrentView('dashboard');
  };

  const handleSelectTransaction = (t: Transaction) => {
    setSelectedTransaction(t);
    setCurrentView('detail');
  };

  return (
    <div className="min-h-screen bg-bg-dark text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Header Area */}
      <header className="max-w-7xl mx-auto px-6 pt-12 pb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-black tracking-tight text-white">Mi Presupuesto</h1>
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border transition-colors ${
              isPositive 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isPositive ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'}`} />
              {isPositive ? 'Saludable' : 'Crítico'}
            </div>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Resumen de Junio 2026</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentView('movements')}
            className="p-2.5 bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-700/50 transition-all active:scale-95"
            title="Ver Movimientos"
          >
            <List size={20} />
          </button>
          
          <div className="h-8 w-px bg-slate-800 mx-1 hidden md:block" />

          <button 
            onClick={() => setCurrentView('add_income')}
            className="px-4 py-2.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all active:scale-95"
          >
            <Plus size={14} />
            Ingreso
          </button>

          <button 
            onClick={() => setCurrentView('add')}
            className="px-5 py-2.5 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <Plus size={14} />
            Registrar Gasto
          </button>
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        
        {/* Summary Row */}
        <div className="mb-10">
          <SummaryCards 
            budget={currentBudget} 
            spent={spent} 
            balance={balance} 
            onBudgetChange={setInitialBudget}
          />
        </div>

        {/* Content Section */}
        {transactions.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Chart (8/12) */}
            <div className="lg:col-span-8">
              <DailyChart data={
                transactions
                  .filter(t => t.type === 'expense')
                  .map(t => ({ day: new Date(t.date).getDate(), amount: t.amount }))
                  .sort((a, b) => a.day - b.day)
              } />
            </div>

            {/* Right Column: Progress + Moves (4/12) */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              <div className="flex-none">
                <VisualProgress spent={spent} budget={currentBudget} />
              </div>
              <div className="flex-1">
                <RecentMoves 
                  transactions={transactions.slice(0, 5)} 
                  onSelect={handleSelectTransaction}
                  onSeeAll={() => setCurrentView('movements')}
                />
              </div>
            </div>
          </div>
        ) : (
          <EmptyState 
            title="Aún no hay gastos este mes"
            subtitle="Registra el primero y empieza a ver en qué se va la plata"
            buttonLabel="Registrar tu primer gasto"
            onAction={() => setCurrentView('add')}
            variant="dashboard"
          />
        )}
      </main>

      {/* Overlay Views */}
      <AnimatePresence>
        {currentView === 'add' && (
          <AddExpenseView 
            onSave={handleSaveExpense}
            onClose={() => setCurrentView('dashboard')}
          />
        )}
        {currentView === 'add_income' && (
          <AddIncomeView 
            onSave={handleSaveIncome}
            onClose={() => setCurrentView('dashboard')}
          />
        )}
        {currentView === 'movements' && (
          <MovementsView 
            transactions={transactions}
            onBack={() => setCurrentView('dashboard')}
            onSelect={handleSelectTransaction}
            onAddExpense={() => setCurrentView('add')}
          />
        )}
        {currentView === 'detail' && selectedTransaction && (
          <TransactionDetailView 
            transaction={selectedTransaction}
            onBack={() => setCurrentView('dashboard')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
