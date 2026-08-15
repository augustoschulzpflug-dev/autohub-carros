import React, { useState, useMemo, useId } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PriceHistoryRecord } from '../../types/pricing';

export function PriceHistoryChart({ history }: { history: PriceHistoryRecord[] }) {
  const uid = useId();
  const gradientId = `priceGrad${uid.replace(/:/g, '')}`;
  const [period, setPeriod] = useState<'6m' | '1y' | 'all'>('1y');

  const filteredHistory = useMemo(() => {
    if (period === 'all') return history;
    const months = period === '6m' ? 6 : 12;
    return history.slice(-months);
  }, [history, period]);

  const stats = useMemo(() => {
    if (!history.length) return { max: 0, min: 0, avg: 0 };
    const prices = history.map(h => h.price);
    return {
      max: Math.max(...prices),
      min: Math.min(...prices),
      avg: prices.reduce((a, b) => a + b, 0) / prices.length,
    };
  }, [history]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);

  const formatAxisDate = (isoString: string) =>
    new Date(isoString).toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' });

  return (
    <div className="bg-[#0b0e14] border border-white/10 rounded-xl p-6">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-semibold text-white">Histórico de Preços</h3>

        <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/5">
          {(['6m', '1y', 'all'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                period === p
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {p === '6m' ? '6 Meses' : p === '1y' ? '1 Ano' : 'Tudo'}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-lg bg-white/5 border border-white/5">
          <span className="block text-xs text-white/50 mb-1">Maior Preço</span>
          <span className="text-lg font-semibold text-white">{formatCurrency(stats.max)}</span>
        </div>
        <div className="p-4 rounded-lg bg-white/5 border border-white/5">
          <span className="block text-xs text-white/50 mb-1">Menor Preço</span>
          <span className="text-lg font-semibold text-white">{formatCurrency(stats.min)}</span>
        </div>
        <div className="p-4 rounded-lg bg-white/5 border border-white/5">
          <span className="block text-xs text-white/50 mb-1">Valor Médio</span>
          <span className="text-lg font-semibold text-white">{formatCurrency(stats.avg)}</span>
        </div>
      </div>

      {/* Gradient defined outside Recharts to avoid the internal <defs> key collision */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B6EFF" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3B6EFF" stopOpacity={0} />
          </linearGradient>
        </defs>
      </svg>

      {/* Fixed pixel height prevents the 0×0 collapse inside the Make iframe */}
      <div style={{ width: '100%', minHeight: 288 }}>
        <ResponsiveContainer width="100%" height={288}>
          <AreaChart
            data={filteredHistory}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              key="grid"
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              key="xaxis"
              dataKey="date"
              tickFormatter={formatAxisDate}
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              key="yaxis"
              tickFormatter={(val) => `R$ ${(val / 1000).toFixed(0)}k`}
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
              dx={-10}
              domain={['auto', 'auto']}
            />
            <Tooltip
              key="tooltip"
              contentStyle={{
                backgroundColor: '#1A1D24',
                borderColor: 'rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff',
              }}
              itemStyle={{ color: '#00D4FF' }}
              labelFormatter={formatAxisDate}
              formatter={(value: number) => [formatCurrency(value), 'Preço']}
            />
            <Area
              key="area"
              type="monotone"
              dataKey="price"
              stroke="#3B6EFF"
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              activeDot={{ r: 6, fill: '#00D4FF', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
