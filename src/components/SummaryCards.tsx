/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Wallet, TrendingDown, Landmark, Edit2, Check, X } from 'lucide-react';
import { formatCurrency } from '../data';

interface Props {
  budget: number;
  spent: number;
  balance: number;
  onBudgetChange?: (value: number) => void;
}

export function SummaryCards({ budget, spent, balance, onBudgetChange }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(budget.toString());

  const handleSave = () => {
    const newVal = parseInt(editValue.replace(/\D/g, ''));
    if (!isNaN(newVal) && onBudgetChange) {
      onBudgetChange(newVal);
    }
    setIsEditing(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-card-dark p-6 rounded-3xl border border-slate-800/50 shadow-lg group">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-slate-800 text-brand-primary rounded-2xl">
              <Landmark size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] mb-1">Presupuesto Mensual</p>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    autoFocus
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value.replace(/\D/g, ''))}
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                    className="bg-slate-800 border border-brand-primary rounded-lg px-2 py-1 text-lg font-bold text-slate-100 w-32 focus:outline-none"
                  />
                  <div className="flex gap-1">
                    <button onClick={handleSave} className="p-1 bg-brand-primary rounded-md text-white">
                      <Check size={14} />
                    </button>
                    <button onClick={() => setIsEditing(false)} className="p-1 bg-slate-700 rounded-md text-slate-400">
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <h3 className="text-2xl font-bold text-slate-100 flex items-baseline gap-1">
                  {formatCurrency(budget).split(' ')[0]} 
                  <span className="text-xs text-slate-500 font-medium">COP</span>
                </h3>
              )}
            </div>
          </div>
          {!isEditing && onBudgetChange && (
            <button 
              onClick={() => setIsEditing(true)}
              className="p-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 rounded-xl text-slate-500 hover:text-brand-primary hover:bg-slate-700"
            >
              <Edit2 size={16} />
            </button>
          )}
        </div>
      </div>

      <div className={`bg-card-dark p-6 rounded-3xl border border-slate-800/50 shadow-lg border-l-4 transition-colors ${balance < 0 ? 'border-l-rose-500 bg-rose-500/5' : 'border-l-emerald-500/50'}`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-2xl">
            <TrendingDown size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.1em] mb-1">Total Gastado</p>
            <h3 className="text-2xl font-bold text-rose-500 flex items-baseline gap-1">
              {formatCurrency(spent).split(' ')[0]} 
              <span className="text-xs text-rose-500/50 font-medium">COP</span>
            </h3>
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-3xl shadow-xl border transition-all duration-500 ${
        balance >= 0 
          ? 'bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-400/20' 
          : 'bg-gradient-to-br from-rose-600 to-rose-800 border-rose-400/20 animate-pulse shadow-rose-500/20'
      }`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 text-white rounded-2xl">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-blue-100 uppercase tracking-[0.1em] mb-1">Saldo Disponible</p>
            <h3 className="text-2xl font-bold text-white flex items-baseline gap-1">
              {formatCurrency(balance).split(' ')[0]} 
              <span className="text-xs text-blue-200 font-medium">COP</span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
