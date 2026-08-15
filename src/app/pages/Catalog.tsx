import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Search, SlidersHorizontal, ChevronRight, Activity, Car, ArrowUpDown, CheckCircle2, X } from 'lucide-react';
import { brands, models } from '../data/carData';

type SortOption = 'name-asc' | 'price-asc' | 'price-desc' | 'year-desc';

const SORT_LABELS: Record<SortOption, string> = {
  'name-asc': 'Nome A→Z',
  'price-asc': 'Menor preço',
  'price-desc': 'Maior preço',
  'year-desc': 'Mais novo',
};

const fmt = (price: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(price);

export function Catalog() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const allTypes = useMemo(() => {
    const types = Array.from(new Set(models.map(m => m.type))).sort();
    return types;
  }, []);

  const filteredCars = useMemo(() => {
    const q = searchTerm.toLowerCase();
    let result = models.filter(car => {
      const brand = brands.find(b => b.id === car.brandId);
      const matchesSearch =
        car.name.toLowerCase().includes(q) ||
        (brand?.name.toLowerCase().includes(q) ?? false) ||
        car.type.toLowerCase().includes(q);
      const matchesBrand = selectedBrand === 'all' || car.brandId === selectedBrand;
      const matchesType = selectedType === 'all' || car.type === selectedType;
      return matchesSearch && matchesBrand && matchesType;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'year-desc': return b.year - a.year;
        case 'name-asc':
        default: return a.name.localeCompare(b.name, 'pt-BR');
      }
    });

    return result;
  }, [searchTerm, selectedBrand, selectedType, sortBy]);

  const hasFilters = searchTerm || selectedBrand !== 'all' || selectedType !== 'all';

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedBrand('all');
    setSelectedType('all');
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Catálogo de Preços</h1>
          <p className="text-white/40 mt-1.5 text-base">
            Acompanhe os valores de mercado de{' '}
            <span className="text-white/70 font-medium">{models.length}</span>{' '}
            veículos 0km atualizados.
          </p>
        </div>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white/80 transition-colors self-start sm:self-auto"
          >
            <X className="w-4 h-4" />
            Limpar filtros
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3">
        {/* Search + Sort row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Pesquisar por marca, modelo ou tipo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition-all placeholder:text-white/25 text-sm"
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
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              {(Object.keys(SORT_LABELS) as SortOption[]).map(k => (
                <option key={k} value={k}>{SORT_LABELS[k]}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Brand + Type row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              <option value="all">Todas as Marcas</option>
              {brands.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
          <div className="relative flex-1">
            <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
            >
              <option value="all">Todos os Tipos</option>
              {allTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/40">
          {filteredCars.length === models.length
            ? `Exibindo todos os ${models.length} veículos`
            : (
              <>
                <span className="text-white font-semibold">{filteredCars.length}</span>
                {' '}de{' '}
                <span className="text-white/60">{models.length}</span>
                {' '}veículos encontrados
              </>
            )}
        </p>
        {selectedType !== 'all' && (
          <span className="text-xs px-2.5 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full">
            {selectedType}
          </span>
        )}
      </div>

      {/* Vehicle Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {filteredCars.map(car => {
          const brand = brands.find(b => b.id === car.brandId);
          return (
            <div
              key={car.id}
              onClick={() => navigate(`/carros/${car.brandId}/${car.id}`)}
              className="group glass card-hover rounded-2xl p-5 cursor-pointer flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <div className="flex justify-between items-start mb-2.5">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400">
                    {brand?.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {car.dataConfidence === 'oficial' && (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 opacity-70" />
                    )}
                    <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/40 font-medium">
                      {car.year}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug line-clamp-2">
                  {car.name}
                </h3>
                <span className="inline-block mt-1.5 text-[10px] text-white/30 bg-white/4 border border-white/5 px-2 py-0.5 rounded-md">
                  {car.type}
                </span>
                {car.specs && (
                  <div className="mt-3 flex items-center gap-2.5 text-xs text-white/35 font-medium">
                    <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> {car.specs.horsepower}</span>
                    <span className="text-white/15">•</span>
                    <span>{car.specs.acceleration}</span>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-white/6 flex items-center justify-between">
                <span className="text-lg font-bold text-white">
                  {fmt(car.price)}
                </span>
                <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-200">
                  <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          );
        })}

        {filteredCars.length === 0 && (
          <div className="col-span-full py-28 text-center border border-dashed border-white/8 rounded-3xl">
            <Car className="w-14 h-14 text-white/8 mx-auto mb-5" />
            <h3 className="text-xl font-semibold text-white/60 mb-2">Nenhum veículo encontrado</h3>
            <p className="text-white/30 text-sm mb-6">
              Tente ajustar os filtros ou termos de pesquisa.
            </p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 rounded-lg text-sm transition-all"
            >
              Limpar todos os filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
