/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { Utensils, Bus, Lightbulb, ShoppingBag, Clapperboard, Banknote, Briefcase, TrendingUp, Gift, Zap, RotateCcw, HelpCircle, Building2, Plus, Minus } from 'lucide-react';
import { Transaction, Category } from '../types';
import { formatCurrency } from '../data';

const categoryIcons: Record<Category, ReactNode> = {
  'Alimentación': <Utensils size={16} />,
  'Transporte': <Bus size={16} />,
  'Servicios públicos': <Lightbulb size={16} />,
  'Ropa y compras': <ShoppingBag size={16} />,
  'Entretenimiento': <Clapperboard size={16} />,
  'Salario': <Banknote size={16} />,
  'Trabajo independiente': <Briefcase size={16} />,
  'Negocio': <Building2 size={16} />,
  'Inversiones': <TrendingUp size={16} />,
  'Regalo': <Gift size={16} />,
  'Bonificación': <Zap size={16} />,
  'Reembolso': <RotateCcw size={16} />,
  'Otro': <HelpCircle size={16} />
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
  onSelect: (transaction: Transaction) => void;
  onSeeAll: () => void;
}

export function RecentMoves({ transactions, onSelect, onSeeAll }: Props) {
  return (
    <div className="bg-card-dark p-6 rounded-3xl border border-slate-800/50 shadow-xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Últimos Movimientos</h4>
        <button onClick={onSeeAll} className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] hover:opacity-80 transition-opacity">Ver Todos</button>
      </div>
      <div className="space-y-2 flex-1">
        {transactions.map((t) => (
          <button 
            key={t.id} 
            onClick={() => onSelect(t)}
            className="w-full flex items-center justify-between p-3 rounded-2xl transition-all hover:bg-slate-800/50 active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-full ${categoryColors[t.category]}`}>
                {categoryIcons[t.category]}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-100">{t.description}</p>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                  {new Date(t.date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })} • {t.type === 'income' ? 'Ingreso' : t.category}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-xs font-bold flex items-center justify-end gap-1 ${t.type === 'income' ? 'text-emerald-400' : 'text-slate-100'}`}>
                {t.type === 'income' ? <Plus size={10} /> : <Minus size={10} className="text-slate-500" />}
                {formatCurrency(t.amount).split(' ')[0]}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
