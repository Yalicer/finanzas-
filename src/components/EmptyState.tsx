/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Plus, ReceiptText, MousePointer2 } from 'lucide-react';

interface Props {
  title: string;
  subtitle: string;
  buttonLabel?: string;
  onAction?: () => void;
  variant?: 'dashboard' | 'movements' | 'detail';
}

export function EmptyState({ title, subtitle, buttonLabel, onAction, variant = 'dashboard' }: Props) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex flex-col items-center justify-center text-center p-12 bg-card-dark rounded-3xl border border-dashed border-slate-800 transition-all ${
        variant === 'detail' ? 'h-[300px]' : 'h-[450px]'
      }`}
    >
      <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
        variant === 'detail' ? 'bg-slate-800 text-slate-500' : 'bg-brand-primary/10 text-brand-primary'
      }`}>
        {variant === 'movements' ? <ReceiptText size={32} /> : variant === 'detail' ? <MousePointer2 size={32} /> : <Plus size={32} />}
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-xs mb-8 leading-relaxed">
        {subtitle}
      </p>

      {buttonLabel && onAction && (
        <button 
          onClick={onAction}
          className="px-6 py-3 bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
        >
          <Plus size={14} />
          {buttonLabel}
        </button>
      )}
    </motion.div>
  );
}
