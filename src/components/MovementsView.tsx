/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Utensils, Bus, Lightbulb, ShoppingBag, Clapperboard, ChevronRight, Banknote, Briefcase, TrendingUp, Gift, Zap, RotateCcw, HelpCircle, Building2 } from 'lucide-react';
import { Transaction, Category } from '../types';
import { formatCurrency } from '../data';
import { EmptyState } from './EmptyState';

const categoryIcons: Record<Category, ReactNode> = {
  'Alimentación': <Utensils size={18} />,
  'Transporte': <Bus size={18} />,
  'Servicios públicos': <Lightbulb size={18} />,
  'Ropa y compras': <ShoppingBag size={18} />,
  'Entretenimiento': <Clapperboard size={18} />,
  'Salario': <Banknote size={18} />,
  'Trabajo independiente': <Briefcase size={18} />,
  'Negocio': <Building2 size={18} />,
  'Inversiones': <TrendingUp size={18} />,
  'Regalo': <Gift size={18} />,
  'Bonificación': <Zap size={18} />,
  'Reembolso': <RotateCcw size={18} />,
  'Otro': <HelpCircle size={18} />
};

const categoryColors: Record<Category, string> = {
  'Alimentación': 'bg-orange-500/20 text-orange-400',
  'Transporte': 'bg-blue-500/20 text-blue-400',
  'Servicios públicos': 'bg-yellow-500/20 text-yellow-400',
  'Ropa y compras': 'bg-purple-500/20 text-purple-400',
  'Entretenimiento': 'bg-pink-500/20 text-pink-400',
  'Salario': 'bg-emerald-500/20 text-emerald-400',
  'Trabajo independiente': 'bg-blue-500/20 text-blue-400',
  'Negocio': 'bg-purple-500/20 text-purple-400',
  'Inversiones': 'bg-yellow-500/20 text-yellow-400',
  'Regalo': 'bg-pink-500/20 text-pink-400',
  'Bonificación': 'bg-orange-500/20 text-orange-400',
  'Reembolso': 'bg-cyan-500/20 text-cyan-400',
  'Otro': 'bg-slate-500/20 text-slate-400'
};

interface Props {
  transactions: Transaction[];
  onBack: () => void;
  onSelect: (transaction: Transaction) => void;
  onAddExpense: () => void;
}

export function MovementsView({ transactions, onBack, onSelect, onAddExpense }: Props) {
  // Group by date
  const grouped = transactions.reduce((acc, t) => {
    const date = new Date(t.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'long' });
    if (!acc[date]) acc[date] = [];
    acc[date].push(t);
    return acc;
  }, {} as Record<string, Transaction[]>);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="fixed inset-0 z-50 bg-bg-dark flex flex-col"
    >
      <div className="p-6 bg-card-dark border-b border-slate-800/50 flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-slate-800 rounded-full text-slate-400">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-white">Todos los Movimientos</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {transactions.length > 0 ? (
          <div className="space-y-8">
            {Object.entries(grouped).map(([date, items]) => (
              <div key={date}>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 pl-2">{date}</h3>
                <div className="space-y-3">
                  {items.map((t) => (
                    <button 
                      key={t.id} 
                      onClick={() => onSelect(t)}
                      className="w-full flex items-center justify-between p-4 bg-card-dark rounded-2xl border border-slate-800/30 transition-all active:scale-[0.98] hover:border-slate-700"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl ${categoryColors[t.category]}`}>
                          {categoryIcons[t.category]}
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-slate-100 text-sm leading-tight">{t.description}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tight">{t.type === 'income' ? 'Ingreso' : t.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-slate-100'}`}>
                          {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount).split(' ')[0]}
                        </p>
                        <ChevronRight size={16} className="text-slate-600" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState 
            title="Tus gastos van a vivir aquí"
            subtitle="Cada vez que pagues algo, lo registras y aparece en esta lista"
            buttonLabel="Registrar gasto"
            onAction={onAddExpense}
            variant="movements"
          />
        )}
      </div>
    </motion.div>
  );
}
