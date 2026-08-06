/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Edit2, Utensils, Bus, Lightbulb, ShoppingBag, Clapperboard, Calendar, Tag, CreditCard, Banknote, Briefcase, TrendingUp, Gift, Zap, RotateCcw, HelpCircle, Building2 } from 'lucide-react';
import { Transaction, Category } from '../types';
import { formatCurrency } from '../data';
import { EmptyState } from './EmptyState';

const categoryIcons: Record<Category, ReactNode> = {
  'Alimentación': <Utensils size={24} />,
  'Transporte': <Bus size={24} />,
  'Servicios públicos': <Lightbulb size={24} />,
  'Ropa y compras': <ShoppingBag size={24} />,
  'Entretenimiento': <Clapperboard size={24} />,
  'Salario': <Banknote size={24} />,
  'Trabajo independiente': <Briefcase size={24} />,
  'Negocio': <Building2 size={24} />,
  'Inversiones': <TrendingUp size={24} />,
  'Regalo': <Gift size={24} />,
  'Bonificación': <Zap size={24} />,
  'Reembolso': <RotateCcw size={24} />,
  'Otro': <HelpCircle size={24} />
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
  transaction: Transaction | null;
  onBack: () => void;
}

export function TransactionDetailView({ transaction, onBack }: Props) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="fixed inset-0 z-50 bg-bg-dark flex flex-col"
    >
      {/* Top Header */}
      <div className="p-6 flex items-center justify-between">
        <button onClick={onBack} className="p-2 bg-slate-800 rounded-full text-slate-400">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold text-white">Detalle del Gasto</h2>
        <button className={`p-2 bg-slate-800 rounded-full text-slate-400 ${!transaction ? 'opacity-20 cursor-not-allowed' : 'opacity-50'}`}>
          <Edit2 size={20} />
        </button>
      </div>

      <main className="flex-1 px-6 pt-10">
        {transaction ? (
          <>
            {/* Main Amount Card */}
            <div className="flex flex-col items-center mb-12 text-center">
              <div className={`p-6 rounded-3xl mb-6 shadow-xl ${categoryColors[transaction.category]}`}>
                {categoryIcons[transaction.category]}
              </div>
              <h1 className={`text-4xl font-black mb-2 ${transaction.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                {transaction.type === 'income' ? '+' : ''}{formatCurrency(transaction.amount)}
              </h1>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">{transaction.type === 'income' ? 'Ingreso' : transaction.category}</p>
            </div>

            {/* Details List */}
            <div className="bg-card-dark rounded-3xl border border-slate-800/50 overflow-hidden shadow-2xl">
              <div className="p-6 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-800 rounded-xl text-slate-500">
                    <Tag size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Descripción</p>
                    <p className="text-sm font-bold text-white">{transaction.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-800 rounded-xl text-slate-500">
                    <Calendar size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Fecha de Registro</p>
                    <p className="text-sm font-bold text-white">
                      {new Date(transaction.date).toLocaleDateString('es-CO', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-2 bg-slate-800 rounded-xl text-slate-500">
                    <CreditCard size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Medio de Pago</p>
                    <p className="text-sm font-bold text-white">{transaction.paymentMethod || 'Efectivo'}</p>
                  </div>
                </div>

                {transaction.observations && (
                  <div className="flex items-center gap-4 border-t border-slate-800/50 pt-6">
                    <div className="flex-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Observaciones</p>
                      <p className="text-sm text-slate-400 leading-relaxed italic">{transaction.observations}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <EmptyState 
            title="Selecciona un gasto"
            subtitle="Selecciona un gasto en Movimientos para ver el detalle"
            variant="detail"
          />
        )}

        <div className="mt-12">
          <button 
            onClick={onBack}
            className="w-full bg-slate-800 text-slate-300 py-4 rounded-2xl font-bold transition-all active:scale-95"
          >
            Volver al Dashboard
          </button>
        </div>
      </main>
    </motion.div>
  );
}
