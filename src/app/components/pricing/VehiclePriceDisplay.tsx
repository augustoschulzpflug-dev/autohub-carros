import React, { useEffect, useState } from 'react';
import { PriceHistoryRecord, PriceStatus } from '../../types/pricing';
import { getPriceHistory, getPriceStatus } from '../../services/pricingService';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Clock, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

interface VehiclePriceDisplayProps {
  carId: string;
  currentPrice: number;
}

export function VehiclePriceDisplay({ carId, currentPrice }: VehiclePriceDisplayProps) {
  const [history, setHistory] = useState<PriceHistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getPriceHistory(carId, currentPrice).then(data => {
      setHistory(data);
      setLoading(false);
    });
  }, [carId, currentPrice]);

  if (loading) {
    return (
      <div className="bg-[#0b0e14] border border-white/10 rounded-2xl p-6 space-y-4 animate-pulse">
        <div className="h-5 w-32 bg-white/5 rounded" />
        <div className="h-10 w-48 bg-white/5 rounded" />
        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/10">
          {[...Array(4)].map((_, i) => <div key={i} className="h-12 bg-white/5 rounded" />)}
        </div>
      </div>
    );
  }

  if (history.length < 2) return null;

  const latest = history[history.length - 1];
  const previous = history[history.length - 2];
  const sixMonthsAgo = history[Math.max(0, history.length - 7)];

  const diff = latest.price - previous.price;
  const percentage = (diff / previous.price) * 100;
  const totalVariation = latest.price - sixMonthsAgo.price;
  const totalPercentage = (totalVariation / sixMonthsAgo.price) * 100;
  const status = getPriceStatus(latest.date);

  const fmt = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-[#0b0e14] border border-white/10 rounded-2xl p-6 backdrop-blur-md">

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-white/40 text-xs font-semibold uppercase tracking-widest">Preço 0km Atual</span>
          <h2 className="text-4xl font-bold text-white mt-1.5 tracking-tight">
            {fmt(latest.price)}
          </h2>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium
            ${status === 'updated_today' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
              status === 'updated_recently' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
              'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}
          >
            {status === 'updated_today' && <CheckCircle2 className="w-3.5 h-3.5" />}
            {status === 'updated_recently' && <Clock className="w-3.5 h-3.5" />}
            {status === 'outdated' && <AlertTriangle className="w-3.5 h-3.5" />}
            {status === 'updated_today' ? 'Atualizado hoje' :
             status === 'updated_recently' ? 'Atualizado recentemente' : 'Verificação pendente'}
          </div>
          <span className="text-[10px] text-white/30">Fonte: {latest.source}</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/10">
        <div className="space-y-1">
          <span className="block text-xs text-white/40 uppercase tracking-wider">Mês anterior</span>
          <span className="text-sm text-white/60 line-through">{fmt(previous.price)}</span>
        </div>

        <div className="space-y-1">
          <span className="block text-xs text-white/40 uppercase tracking-wider">Variação mensal</span>
          <div className={`flex items-center gap-1 text-sm font-semibold ${diff >= 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {diff >= 0
              ? <ArrowUpRight className="w-4 h-4" />
              : <ArrowDownRight className="w-4 h-4" />}
            {diff >= 0 ? '+' : ''}{percentage.toFixed(2)}%
          </div>
          <span className="text-xs text-white/30">{diff >= 0 ? '+' : ''}{fmt(diff)}</span>
        </div>

        <div className="space-y-1">
          <span className="block text-xs text-white/40 uppercase tracking-wider">Variação 6 meses</span>
          <div className={`flex items-center gap-1 text-sm font-semibold ${totalVariation >= 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {totalVariation >= 0
              ? <TrendingUp className="w-4 h-4" />
              : <TrendingDown className="w-4 h-4" />}
            {totalVariation >= 0 ? '+' : ''}{totalPercentage.toFixed(1)}%
          </div>
        </div>

        <div className="space-y-1">
          <span className="block text-xs text-white/40 uppercase tracking-wider">Última verificação</span>
          <span className="text-sm text-white/70">
            {new Date(latest.date).toLocaleDateString('pt-BR')}
          </span>
          <span className="block text-xs text-white/30">
            {new Date(latest.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}
