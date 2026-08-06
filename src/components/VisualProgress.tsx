/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../data';

interface Props {
  spent: number;
  budget: number;
}

export function VisualProgress({ spent, budget }: Props) {
  const percentage = Math.round((spent / budget) * 100);
  
  const data = [
    { name: 'Spent', value: spent },
    { name: 'Remaining', value: Math.max(budget - spent, 0) },
  ];

  return (
    <div className="bg-card-dark p-6 rounded-3xl border border-slate-800/50 shadow-xl h-full flex flex-col">
      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-6">Progreso del Mes</h4>
      
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={35}
                outerRadius={45}
                startAngle={90}
                endAngle={-270}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                <Cell fill="#6366f1" />
                <Cell fill="#1e293b" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-slate-100">{percentage}%</span>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">Gastado</span>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="text-xs font-bold text-slate-100">{formatCurrency(spent).split(' ')[0]} <span className="text-[10px] text-slate-500">COP</span></span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium">de {formatCurrency(budget)}</p>
          </div>
          
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-1000" 
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-[10px] text-slate-500 leading-relaxed italic">
            Se ha usado el {percentage}% de tu presupuesto de gastos los últimos días.
          </p>
        </div>
      </div>
    </div>
  );
}
