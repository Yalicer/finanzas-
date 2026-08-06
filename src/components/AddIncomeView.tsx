/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ReactNode } from 'react';
import { motion } from 'motion/react';
import { X, Check, Banknote, Briefcase, TrendingUp, Gift, Zap, RotateCcw, HelpCircle, Building2 } from 'lucide-react';
import { Category, Transaction } from '../types';

const incomeCategories: { label: Category; icon: ReactNode; color: string }[] = [
  { label: 'Salario', icon: <Banknote size={20} />, color: 'bg-emerald-500/20 text-emerald-400' },
  { label: 'Trabajo independiente', icon: <Briefcase size={20} />, color: 'bg-blue-500/20 text-blue-400' },
  { label: 'Negocio', icon: <Building2 size={20} />, color: 'bg-purple-500/20 text-purple-400' },
  { label: 'Inversiones', icon: <TrendingUp size={20} />, color: 'bg-yellow-500/20 text-yellow-400' },
  { label: 'Regalo', icon: <Gift size={20} />, color: 'bg-pink-500/20 text-pink-400' },
  { label: 'Bonificación', icon: <Zap size={20} />, color: 'bg-orange-500/20 text-orange-400' },
  { label: 'Reembolso', icon: <RotateCcw size={20} />, color: 'bg-cyan-500/20 text-cyan-400' },
  { label: 'Otro', icon: <HelpCircle size={20} />, color: 'bg-slate-500/20 text-slate-400' },
];

const paymentMethods = ['Efectivo', 'Cuenta bancaria', 'Nequi', 'Daviplata', 'Tarjeta', 'Otro'];

interface Props {
  onSave: (transaction: Omit<Transaction, 'id' | 'date' | 'type'>) => void;
  onClose: () => void;
}

export function AddIncomeView({ onSave, onClose }: Props) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [observations, setObservations] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseInt(amount.replace(/\D/g, ''));
    if (!numericAmount || numericAmount <= 0 || !category || !description) return;
    
    onSave({
      amount: numericAmount,
      category,
      description,
      paymentMethod,
      observations
    });

    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (showSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[60] bg-bg-dark flex items-center justify-center p-6 text-center"
      >
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="bg-card-dark p-8 rounded-3xl border border-emerald-500/30 shadow-2xl shadow-emerald-500/10"
        >
          <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">¡Ingreso registrado!</h2>
          <p className="text-slate-400">Tu presupuesto se ha actualizado correctamente.</p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-50 bg-bg-dark flex flex-col p-6 overflow-y-auto"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-white">Registrar Nuevo Ingreso</h2>
        <button onClick={onClose} className="p-2 bg-slate-800 rounded-full text-slate-400">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6 max-w-2xl mx-auto w-full">
        {/* Amount Input */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Valor del ingreso (COP)</label>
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
              className="w-full bg-transparent border-b border-slate-800 py-4 pl-6 text-4xl font-bold text-white focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Descripción</label>
          <input 
            type="text" 
            placeholder="Ej: Salario, Freelance..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-card-dark border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Category Picker */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Categoría</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {incomeCategories.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => setCategory(c.label)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
                  category === c.label 
                    ? 'bg-slate-800 border-emerald-500 ring-1 ring-emerald-500' 
                    : 'bg-card-dark border-slate-800 text-slate-500'
                }`}
              >
                <div className={`p-2 rounded-xl ${category === c.label ? c.color : 'bg-slate-800/50 text-slate-600'}`}>{c.icon}</div>
                <span className="text-[9px] font-bold tracking-tight text-center">{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Date */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fecha</label>
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-card-dark border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Medio de Pago</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full bg-card-dark border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-emerald-500 appearance-none"
            >
              {paymentMethods.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>

        {/* Observations */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Observaciones (Opcional)</label>
          <textarea 
            placeholder="Notas adicionales..."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            rows={3}
            className="w-full bg-card-dark border border-slate-800 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-emerald-500 resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-auto pt-8">
          <button 
            type="button"
            onClick={onClose}
            className="flex-1 bg-slate-800 text-slate-400 py-4 rounded-2xl font-bold transition-all active:scale-95"
          >
            Cancelar
          </button>
          <button 
            type="submit"
            disabled={!amount || !category || !description}
            className="flex-[2] bg-emerald-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
          >
            <Check size={20} />
            Guardar Ingreso
          </button>
        </div>
      </form>
    </motion.div>
  );
}
