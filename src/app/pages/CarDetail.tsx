import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, Car, Info, Zap, Fuel, GaugeCircle, Navigation, Wrench, Activity, ExternalLink, ChevronRight, Pencil } from 'lucide-react';
import { models, brands } from '../data/carData';
import { VehiclePriceDisplay } from '../components/pricing/VehiclePriceDisplay';
import { PriceHistoryChart } from '../components/pricing/PriceHistoryChart';
import { generateMockHistory } from '../services/pricingService';
import { derivePriceType, PRICE_TYPE_CONFIG } from '../types/pricing';
import { useAdmin } from '../context/AdminContext';
import { CarEditModal } from '../components/admin/CarEditModal';

export function CarDetail() {
  const { brandId, carId } = useParams<{ brandId: string; carId: string }>();
  const navigate = useNavigate();
  const { isAdmin, applyOverrides, overrides } = useAdmin();
  const [editOpen, setEditOpen] = useState(false);

  const baseCar = models.find(m => m.id === carId);
  const brand = baseCar ? brands.find(b => b.id === baseCar.brandId) : brands.find(b => b.id === brandId);

  if (!baseCar) {
    return (
      <div className="p-8 text-center pt-24">
        <Car className="w-16 h-16 text-white/10 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Veículo não encontrado</h2>
        <p className="text-white/40 mb-6">O veículo que você procura não está cadastrado.</p>
        <button onClick={() => navigate('/')} className="text-blue-400 hover:text-blue-300 underline underline-offset-4">
          Voltar ao catálogo
        </button>
      </div>
    );
  }

  const car = applyOverrides([baseCar])[0];
  const hasOverride = !!overrides[car.id];

  const history = generateMockHistory(car.id, car.price);
  const priceType = derivePriceType(car.dataConfidence, car.priceType);
  const ptConfig = PRICE_TYPE_CONFIG[priceType];

  const fmt = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">

      {editOpen && (
        <CarEditModal
          car={car}
          hasOverride={hasOverride}
          onClose={() => setEditOpen(false)}
        />
      )}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-white/35">
        <Link to="/" className="hover:text-white/70 transition-colors">Marcas</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/carros/${car.brandId}`} className="hover:text-white/70 transition-colors">
          {brand?.name ?? car.brandId}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white/60">{car.name}</span>
      </nav>

      {/* Back */}
      <button
        onClick={() => navigate(`/carros/${car.brandId}`)}
        className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-medium w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para {brand?.name}
      </button>

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap mb-3">
            <span className="text-sm font-bold tracking-widest uppercase text-blue-400">
              {brand?.name}
            </span>
            <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10 text-xs text-white/50">
              {car.year}
            </span>
            <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10 text-xs text-white/40">
              {car.type}
            </span>
            <span className={`flex items-center gap-1 px-2 py-0.5 rounded border text-xs font-medium ${ptConfig.bg} ${ptConfig.border} ${ptConfig.color}`}
              title={ptConfig.description}
            >
              {ptConfig.label}
            </span>
            {hasOverride && (
              <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded text-[10px] text-amber-400 font-medium">
                editado
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            {car.name}
          </h1>
          {car.lastUpdated && (
            <p className="text-white/30 text-sm mt-2">
              Última verificação:{' '}
              {new Date(car.lastUpdated).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
          )}
        </div>

        <div className="flex gap-3 flex-wrap">
          {isAdmin && (
            <button
              onClick={() => setEditOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-500/50 rounded-xl text-sm text-amber-400 font-medium transition-all"
            >
              <Pencil className="w-4 h-4" />
              Editar dados
            </button>
          )}
          {car.officialUrl && (
            <a
              href={car.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl text-sm text-white transition-all"
            >
              <Info className="w-4 h-4 text-blue-400" />
              Ver fonte do preço
              <ExternalLink className="w-3 h-3 text-white/30" />
            </a>
          )}
          {car.dealerSearchUrl && (
            <a
              href={car.dealerSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 accent-gradient hover:opacity-90 rounded-xl text-sm text-white font-semibold transition-all shadow-lg shadow-blue-500/20"
            >
              Buscar Concessionária
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {priceType === 'NAO_CONFIRMADO' && (
        <div className="flex items-start gap-3 p-4 bg-white/3 border border-white/8 rounded-xl">
          <Info className="w-4 h-4 text-white/40 mt-0.5 shrink-0" />
          <p className="text-sm text-white/50 leading-relaxed">
            <span className="text-white/70 font-medium">Preço não confirmado em fonte oficial.</span>{' '}
            O valor exibido é uma referência estimada e pode não corresponder ao preço atual de venda.
            Para o valor exato, consulte o site oficial da montadora ou uma concessionária autorizada.
          </p>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <VehiclePriceDisplay carId={car.id} currentPrice={car.price} />
          <PriceHistoryChart history={history} />
          {car.priceSource && (
            <div className="bg-[#0b0e14] border border-white/8 rounded-xl p-5">
              <p className="text-xs text-white/30 uppercase tracking-wider mb-2 font-semibold">Fonte dos dados</p>
              <p className="text-sm text-white/60 leading-relaxed">{car.priceSource}</p>
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/5">
                <div className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded border ${ptConfig.bg} ${ptConfig.border} ${ptConfig.color}`}>
                  {ptConfig.label}
                </div>
                <span className="text-xs text-white/30">·</span>
                <p className="text-xs text-white/30">{ptConfig.description}</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-[#0b0e14] border border-white/10 rounded-2xl p-6">
            <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Preço 0km</p>
            {priceType === 'NAO_CONFIRMADO' ? (
              <p className="text-white/40 italic text-sm">Preço não confirmado atualmente.</p>
            ) : (
              <div>
                {priceType === 'A_PARTIR_DE' && <p className="text-[11px] text-amber-400 mb-1">A partir de</p>}
                <p className="text-3xl font-bold text-white tracking-tight">{fmt(car.price)}</p>
              </div>
            )}
          </div>

          <div className="bg-[#0b0e14] border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-400" />
              Especificações
            </h3>
            {car.specs ? (
              <div className="space-y-4">
                <SpecRow icon={Zap}         label="Motor"         value={car.specs.engine} />
                <SpecRow icon={Activity}    label="Potência"      value={car.specs.horsepower} />
                <SpecRow icon={Zap}         label="Torque"        value={car.specs.torque} />
                <SpecRow icon={Wrench}      label="Câmbio"        value={car.specs.transmission} />
                <SpecRow icon={Fuel}        label="Combustível"   value={car.specs.fuelType} />
                <SpecRow icon={GaugeCircle} label="Consumo"       value={car.specs.consumption} />
                <SpecRow icon={Navigation}  label="0–100 km/h"    value={car.specs.acceleration} />
                <SpecRow icon={GaugeCircle} label="Vel. Máxima"   value={car.specs.topSpeed} />
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <SpecRow icon={Car} label="Capacidade"  value={`${car.specs.seatingCapacity} lugares`} />
                  <SpecRow icon={Car} label="Porta-malas" value={car.specs.trunkCapacity} />
                </div>
              </div>
            ) : (
              <p className="text-white/30 text-sm italic">Especificações não disponíveis.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-2.5 text-white/40 shrink-0">
        <Icon className="w-4 h-4" />
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-sm font-medium text-white text-right break-words max-w-[55%]">{value}</span>
    </div>
  );
}
