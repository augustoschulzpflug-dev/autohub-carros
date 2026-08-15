import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Search, SlidersHorizontal, Car, Activity, ChevronRight, ArrowUpDown, X, Fuel, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { brands, models } from '../data/carData';
import { derivePriceType, PRICE_TYPE_CONFIG } from '../types/pricing';
import { useAdmin } from '../context/AdminContext';

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'year-desc' | 'year-asc';

const SORT_LABELS: Record<SortOption, string> = {
  'name-asc':   'A → Z',
  'name-desc':  'Z → A',
  'price-asc':  'Menor preço',
  'price-desc': 'Maior preço',
  'year-desc':  'Mais recentes',
  'year-asc':   'Mais antigos',
};

const fmt = (price: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(price);

function PriceCell({ price, dataConfidence, priceType: rawPriceType }: {
  price: number;
  dataConfidence?: 'oficial' | 'referencial' | 'estimado';
  priceType?: string;
}) {
  const pt = derivePriceType(dataConfidence, rawPriceType as any);
  const cfg = PRICE_TYPE_CONFIG[pt];

  if (pt === 'NAO_CONFIRMADO') {
    return (
      <div>
        <span className="text-sm text-white/30 italic">Preço não confirmado</span>
        <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded border ${cfg.bg} ${cfg.border} ${cfg.color}`}>
          {cfg.shortLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-lg font-bold text-white">
        {pt === 'A_PARTIR_DE' ? 'a partir de ' : ''}{fmt(price)}
      </span>
      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${cfg.bg} ${cfg.border} ${cfg.color}`}>
        {cfg.shortLabel}
      </span>
    </div>
  );
}

export function BrandDetail() {
  const { brandId } = useParams<{ brandId: string }>();
  const navigate = useNavigate();

  const { applyOverrides } = useAdmin();
  const brand = brands.find(b => b.id === brandId);
  const brandModels = useMemo(
    () => applyOverrides(models.filter(m => m.brandId === brandId)),
    [brandId, applyOverrides],
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedFuel, setSelectedFuel] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const allTypes = useMemo(() => Array.from(new Set(brandModels.map(m => m.type))).sort(), [brandModels]);
  const allFuels = useMemo(() =>
    Array.from(new Set(brandModels.flatMap(m => m.specs?.fuelType ? [m.specs.fuelType] : []))).sort(),
    [brandModels],
  );

  const filtered = useMemo(() => {
    const q = searchTerm.toLowerCase();
    const min = minPrice ? Number(minPrice) : 0;
    const max = maxPrice ? Number(maxPrice) : Infinity;

    let result = brandModels.filter(car => {
      const matchesSearch = !q || car.name.toLowerCase().includes(q) || car.type.toLowerCase().includes(q);
      const matchesType = selectedType === 'all' || car.type === selectedType;
      const matchesFuel = selectedFuel === 'all' || car.specs?.fuelType === selectedFuel;
      const matchesPrice = car.price >= min && car.price <= max;
      return matchesSearch && matchesType && matchesFuel && matchesPrice;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':  return b.name.localeCompare(a.name, 'pt-BR');
        case 'price-asc':  return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'year-desc':  return b.year - a.year;
        case 'year-asc':   return a.year - b.year;
        case 'name-asc':
        default:           return a.name.localeCompare(b.name, 'pt-BR');
      }
    });
  }, [brandModels, searchTerm, selectedType, selectedFuel, sortBy, minPrice, maxPrice]);

  const hasFilters = searchTerm || selectedType !== 'all' || selectedFuel !== 'all' || minPrice || maxPrice;

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedType('all');
    setSelectedFuel('all');
    setMinPrice('');
    setMaxPrice('');
  };

  if (!brand) {
    return (
      <div className="p-8 text-center pt-24">
        <Car className="w-16 h-16 text-white/10 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Marca não encontrada</h2>
        <button onClick={() => navigate('/')} className="text-blue-400 hover:underline">Voltar ao catálogo</button>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-400 pb-24">

      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Todas as marcas
      </button>

      {/* Brand Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-blue-400 mb-1">{brand.country} · Est. {brand.founded}</p>
          <h1 className="text-4xl font-bold text-white tracking-tight">{brand.name}</h1>
          <p className="text-white/40 mt-1">
            <span className="text-white font-semibold">{brandModels.length}</span> modelo{brandModels.length !== 1 ? 's' : ''} cadastrado{brandModels.length !== 1 ? 's' : ''}
          </p>
        </div>
        {brand.website && (
          <a
            href={brand.website}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-white transition-all w-fit"
          >
            Site Oficial
          </a>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder={`Pesquisar modelo ${brand.name}...`}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-10 outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 transition-all placeholder:text-white/25 text-sm"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative w-full sm:w-44">
            <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map(k => (
                <option key={k} value={k}>{SORT_LABELS[k]}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              <option value="all">Todos os tipos</option>
              {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="relative flex-1">
            <Fuel className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={selectedFuel}
              onChange={e => setSelectedFuel(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              <option value="all">Todos os combustíveis</option>
              {allFuels.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="flex gap-2 flex-1">
            <input
              type="number"
              placeholder="Preço mín."
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              className="flex-1 bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 px-4 outline-none focus:border-blue-500/60 text-sm placeholder:text-white/25"
            />
            <input
              type="number"
              placeholder="Preço máx."
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              className="flex-1 bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 px-4 outline-none focus:border-blue-500/60 text-sm placeholder:text-white/25"
            />
          </div>
        </div>
      </div>

      {/* Results bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/40">
          {filtered.length === brandModels.length
            ? `${filtered.length} modelo${filtered.length !== 1 ? 's' : ''}`
            : <><span className="text-white font-semibold">{filtered.length}</span> de {brandModels.length} modelos encontrados</>}
        </p>
        {hasFilters && (
          <button onClick={clearFilters} className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors">
            <X className="w-3.5 h-3.5" />
            Limpar filtros
          </button>
        )}
      </div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {filtered.map(car => (
          <div
            key={car.id}
            onClick={() => navigate(`/carros/${car.brandId}/${car.id}`)}
            className="group glass card-hover rounded-2xl p-5 cursor-pointer flex flex-col gap-4"
          >
            {/* Top */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-widest uppercase text-blue-400">{brand.name}</p>
                <h3 className="text-lg font-bold text-white mt-0.5 leading-snug">{car.name}</h3>
              </div>
              <span className="text-[10px] bg-white/5 border border-white/8 px-2 py-0.5 rounded text-white/40 font-medium shrink-0">
                {car.year}
              </span>
            </div>

            {/* Type + Specs */}
            <div className="space-y-1.5">
              <span className="inline-block text-[10px] text-white/30 bg-white/4 border border-white/5 px-2 py-0.5 rounded-md">
                {car.type}
              </span>
              {car.specs && (
                <div className="flex items-center gap-2.5 text-xs text-white/35">
                  <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> {car.specs.horsepower}</span>
                  <span className="text-white/15">•</span>
                  <span>{car.specs.fuelType}</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="mt-auto pt-4 border-t border-white/6">
              <PriceCell
                price={car.price}
                dataConfidence={car.dataConfidence}
                priceType={car.priceType}
              />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/20">
                {car.lastUpdated
                  ? `Atualizado ${new Date(car.lastUpdated).toLocaleDateString('pt-BR')}`
                  : 'Data não registrada'}
              </span>
              <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-200">
                <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white" />
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-24 text-center border border-dashed border-white/8 rounded-3xl">
            <Car className="w-12 h-12 text-white/8 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white/50 mb-2">Nenhum modelo encontrado</h3>
            <p className="text-white/30 text-sm mb-5">Ajuste os filtros para ver resultados.</p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 rounded-lg text-sm transition-all"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
