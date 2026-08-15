import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Search, Car, Globe, ChevronRight, X, LayoutGrid, Flag } from 'lucide-react';
import { brands, models } from '../data/carData';

const COUNTRY_STYLES: Record<string, { from: string; to: string; text: string }> = {
  'Alemanha':         { from: '#1e3a8a', to: '#3b82f6', text: '#93c5fd' },
  'Japão':            { from: '#7f1d1d', to: '#ef4444', text: '#fca5a5' },
  'EUA':              { from: '#1e3a5a', to: '#6366f1', text: '#a5b4fc' },
  'Itália':           { from: '#14532d', to: '#22c55e', text: '#86efac' },
  'França':           { from: '#1e3a8a', to: '#60a5fa', text: '#bfdbfe' },
  'Coreia do Sul':    { from: '#1e3a8a', to: '#818cf8', text: '#c7d2fe' },
  'Reino Unido':      { from: '#1e2a5a', to: '#475569', text: '#94a3b8' },
  'China':            { from: '#7f1d1d', to: '#dc2626', text: '#fca5a5' },
  'Suécia':           { from: '#713f12', to: '#f59e0b', text: '#fde68a' },
  'Espanha':          { from: '#7c2d12', to: '#f97316', text: '#fed7aa' },
  'República Tcheca': { from: '#1e3a8a', to: '#3b82f6', text: '#93c5fd' },
  'Romênia':          { from: '#713f12', to: '#f59e0b', text: '#fde68a' },
  'Malásia':          { from: '#14532d', to: '#16a34a', text: '#86efac' },
  'Índia':            { from: '#7c2d12', to: '#f97316', text: '#fed7aa' },
  'Austrália':        { from: '#7c2d12', to: '#ef4444', text: '#fca5a5' },
};
const DEFAULT_STYLE = { from: '#1e3a8a', to: '#3b82f6', text: '#93c5fd' };

function BrandInitial({ name, country }: { name: string; country: string }) {
  const style = COUNTRY_STYLES[country] ?? DEFAULT_STYLE;
  const initial = name.replace(/[^A-Za-z]/g, '')[0]?.toUpperCase() ?? '?';
  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg select-none"
      style={{
        background: `linear-gradient(135deg, ${style.from}, ${style.to})`,
        color: style.text,
        boxShadow: `0 8px 24px -8px ${style.to}55`,
      }}
    >
      {initial}
    </div>
  );
}

export function BrandCatalog() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');

  const countries = useMemo(() => {
    const set = new Set(brands.map(b => b.country));
    return Array.from(set).sort();
  }, []);

  const brandStats = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    return brands
      .map(brand => {
        const allModels = models.filter(m => m.brandId === brand.id);
        const matchingModels = q
          ? allModels.filter(m =>
              m.name.toLowerCase().includes(q) ||
              m.type.toLowerCase().includes(q)
            )
          : allModels;
        return { ...brand, totalCount: allModels.length, matchingCount: matchingModels.length };
      })
      .filter(b => {
        if (selectedCountry !== 'all' && b.country !== selectedCountry) return false;
        if (!q) return b.totalCount > 0;
        return b.name.toLowerCase().includes(q) || b.matchingCount > 0;
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  }, [searchTerm, selectedCountry]);

  const totalModels = models.length;
  const totalBrandsWithCars = brands.filter(b => models.some(m => m.brandId === b.id)).length;
  const hasSearch = searchTerm.trim().length > 0;

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">

      {/* Hero Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <LayoutGrid className="w-5 h-5 text-blue-400" />
            <span className="text-xs font-bold tracking-widest uppercase text-blue-400">Catálogo</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Marcas & Modelos</h1>
          <p className="text-white/40 mt-1.5 text-base">
            Selecione uma marca para explorar os modelos disponíveis.
          </p>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-5 shrink-0">
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{totalBrandsWithCars}</p>
            <p className="text-xs text-white/40 uppercase tracking-wider">marcas</p>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-right">
            <p className="text-2xl font-bold text-white">{totalModels}</p>
            <p className="text-xs text-white/40 uppercase tracking-wider">veículos cadastrados</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Pesquisar marca ou modelo..."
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
        <div className="relative w-full sm:w-56">
          <Flag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          <select
            value={selectedCountry}
            onChange={e => setSelectedCountry(e.target.value)}
            className="w-full bg-[#0b0e14] border border-white/8 text-white rounded-xl py-3.5 pl-11 pr-4 outline-none focus:border-blue-500/60 appearance-none text-sm cursor-pointer"
          >
            <option value="all">Todos os Países</option>
            {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Results summary */}
      <p className="text-sm text-white/40">
        {hasSearch
          ? <><span className="text-white font-medium">{brandStats.length}</span> marca{brandStats.length !== 1 ? 's' : ''} encontrada{brandStats.length !== 1 ? 's' : ''}</>
          : `Exibindo todas as ${brandStats.length} marcas`}
      </p>

      {/* Brands Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {brandStats.map(brand => (
          <button
            key={brand.id}
            onClick={() => navigate(`/carros/${brand.id}`)}
            className="group glass card-hover rounded-2xl p-5 text-left flex flex-col gap-4 cursor-pointer"
          >
            <BrandInitial name={brand.name} country={brand.country} />

            <div className="flex-1">
              <p className="font-bold text-white text-sm leading-snug group-hover:text-blue-300 transition-colors">
                {brand.name}
              </p>
              <p className="text-[11px] text-white/35 mt-0.5 flex items-center gap-1">
                <Globe className="w-3 h-3" />
                {brand.country}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                {hasSearch && brand.matchingCount !== brand.totalCount ? (
                  <p className="text-xs text-blue-400 font-medium">
                    {brand.matchingCount} de {brand.totalCount} modelos
                  </p>
                ) : (
                  <p className="text-xs text-white/40">
                    {brand.totalCount} modelo{brand.totalCount !== 1 ? 's' : ''}
                  </p>
                )}
              </div>
              <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-200 shrink-0">
                <ChevronRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
              </div>
            </div>
          </button>
        ))}

        {brandStats.length === 0 && (
          <div className="col-span-full py-28 text-center border border-dashed border-white/8 rounded-3xl">
            <Car className="w-14 h-14 text-white/8 mx-auto mb-5" />
            <h3 className="text-xl font-semibold text-white/50 mb-2">Nenhuma marca encontrada</h3>
            <p className="text-white/30 text-sm mb-6">Tente ajustar o termo de pesquisa.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCountry('all'); }}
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
