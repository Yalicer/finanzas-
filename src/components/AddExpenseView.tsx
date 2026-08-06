/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ReactNode } from 'react';
import { motion } from 'motion/react';
import { X, Check, Utensils, Bus, Lightbulb, ShoppingBag, Clapperboard } from 'lucide-react';
import { Category, Transaction } from '../types';

const categories: { label: Category; icon: ReactNode; color: string }[] = [
  { label: 'Alimentación', icon: <Utensils size={20} />, color: 'bg-orange-500/20 text-orange-400' },
  { label: 'Transporte', icon: <Bus size={20} />, color: 'bg-blue-500/20 text-blue-400' },
  { label: 'Servicios públicos', icon: <Lightbulb size={20} />, color: 'bg-yellow-500/20 text-yellow-400' },
  { label: 'Ropa y compras', icon: <ShoppingBag size={20} />, color: 'bg-purple-500/20 text-purple-400' },
  { label: 'Entretenimiento', icon: <Clapperboard size={20} />, color: 'bg-pink-500/20 text-pink-400' },
];

interface Props {
  onSave: (transaction: Omit<Transaction, 'id' | 'date' | 'type'>) => void;
  onClose: () => void;
}

export function AddExpenseView({ onSave, onClose }: Props) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!amount || !category || !description) return;
    
    onSave({
      amount: parseInt(amount.replace(/\D/g, '')),
      category,
      description,
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-50 bg-bg-dark flex flex-col p-6 overflow-y-auto"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-white">Nuevo Gasto</h2>
        <button onClick={onClose} className="p-2 bg-slate-800 rounded-full text-slate-400">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-8">
        {/* Amount Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Monto (COP)</label>
          <div className="relative">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">$</span>
            <input 
              autoFocus
              type="text" 
              placeholder="0"
              value={amount}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setAmount(val ? parseInt(val).toLocaleString('es-CO') : '');
              }}
              className="w-full bg-transparent border-b border-slate-800 py-4 pl-6 text-4xl font-bold text-white focus:outline-none focus:border-brand-primary transition-colors"
            />
          </div>
        </div>

        {/* Category Picker */}
        <div className="space-y-4">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Categoría</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setCategory(c.label)}
                className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                  category === c.label 
                    ? 'bg-slate-800 border-brand-primary ring-1 ring-brand-primary' 
                    : 'bg-card-dark border-slate-800 text-slate-500 grayscale'
                }`}
              >
                <div className={`p-2 rounded-xl ${c.color}`}>{c.icon}</div>
                <span className="text-[11px] font-bold tracking-tight">{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Descripción</label>
          <input 
            type="text" 
            placeholder="¿En qué gastaste?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-card-dark border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-brand-primary"
          />
        </div>

        {/* Action Button */}
        <div className="mt-auto pt-8">
          <button 
            type="submit"
            disabled={!amount || !category || !description}
            className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
          >
            <Check size={20} />
            Guardar Gasto
          </button>
        </div>
      </form>
    </motion.div>
  );
}
