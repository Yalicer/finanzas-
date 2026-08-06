/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../data';

interface Props {
  data: { day: number; amount: number }[];
}

export function DailyChart({ data }: Props) {
  // Pad data with day labels
  const chartData = data.map(d => ({
    ...d,
    label: `${d.day} Jun`
  }));

  return (
    <div className="bg-card-dark p-8 rounded-3xl border border-slate-800/50 shadow-xl h-[450px] flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h4 className="text-lg font-bold text-slate-100">Comportamiento de Gastos Diarios</h4>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-brand-secondary" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Gastos Diarios</span>
        </div>
      </div>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis 
              dataKey="label" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
              interval={Math.floor(chartData.length / 5)}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-2xl">
                      <p className="text-[10px] font-bold text-slate-400 mb-1">{payload[0].payload.label}</p>
                      <p className="text-sm font-bold text-white">{formatCurrency(payload[0].value as number)}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area 
              type="monotone" 
              dataKey="amount" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorAmount)" 
              activeDot={{ r: 6, fill: '#fff', stroke: '#6366f1', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-800/50">
        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Gastos del mes</span>
        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Hoy</span>
      </div>
    </div>
  );
}
