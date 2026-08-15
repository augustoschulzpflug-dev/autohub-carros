import React, { useState, useEffect, useMemo } from 'react';
import { RefreshCw, Database, AlertCircle, CheckCircle, Clock, Activity, Search, Pencil, Filter, ChevronDown, Car, BarChart2 } from 'lucide-react';
import { SyncLog } from '../../types/pricing';
import { syncPrices, getRecentLogs } from '../../services/pricingService';
import { brands, models } from '../../data/carData';
import { useAdmin } from '../../context/AdminContext';
import { CarEditModal } from './CarEditModal';

type Tab = 'cars' | 'sync';

export function AdminPricingPanel() {
  const [tab, setTab] = useState<Tab>('cars');
  const [isSyncing, setIsSyncing] = useState(false);
  const [logs, setLogs] = useState<SyncLog[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  const [search, setSearch] = useState('');
  const [filterBrand, setFilterBrand] = useState('all');
  const [filterConf, setFilterConf] = useState('all');
  const [editingCar, setEditingCar] = useState<string | null>(null);

  const { applyOverrides, overrides } = useAdmin();

  const totalVehicles = models.length;
  const officialCount = models.filter(m => m.dataConfidence === 'oficial').length;
  const referencialCount = models.filter(m => m.dataConfidence === 'referencial' || m.dataConfidence === 'estimado').length;

  const fetchLogs = async () => { setLogs(await getRecentLogs()); };
  useEffect(() => { fetchLogs(); }, []);

  const handleSync = async (type: 'all' | 'brand' | 'model', target?: string) => {
    setIsSyncing(true);
    await syncPrices(type, target);
    await fetchLogs();
    setIsSyncing(false);
  };

  const allModels = useMemo(() => applyOverrides(models), [applyOverrides, overrides]);

  const filtered = useMemo(() => {
    return allModels.filter(car => {
      if (filterBrand !== 'all' && car.brandId !== filterBrand) return false;
      if (filterConf !== 'all' && (car.dataConfidence ?? 'referencial') !== filterConf) return false;
      if (search) {
        const q = search.toLowerCase();
        const brandName = brands.find(b => b.id === car.brandId)?.name ?? '';
        if (!car.name.toLowerCase().includes(q) && !brandName.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [allModels, filterBrand, filterConf, search]);

  const editingCarObj = editingCar ? allModels.find(m => m.id === editingCar) ?? null : null;

  const fmt = (n: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(n);

  const confBadge = (conf?: string) => {
    if (conf === 'oficial') return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    if (conf === 'referencial') return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
    return 'bg-white/5 border-white/10 text-white/40';
  };

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-6">

      {editingCarObj && (
        <CarEditModal
          car={editingCarObj}
          hasOverride={!!overrides[editingCarObj.id]}
          onClose={() => setEditingCar(null)}
        />
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Painel de Administração</h1>
        <p className="text-white/50 mt-1.5">
          <span className="text-white font-medium">{totalVehicles}</span> veículos cadastrados
          {Object.keys(overrides).length > 0 && (
            <span className="ml-2 text-amber-400">· {Object.keys(overrides).length} editados manualmente</span>
          )}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-blue-600/20 to-cyan-400/10 border border-blue-500/20 p-5 rounded-2xl">
          <Database className="w-7 h-7 text-blue-400 mb-3" />
          <h3 className="text-2xl font-bold text-white">{totalVehicles}</h3>
          <p className="text-sm text-blue-200/60 mt-0.5">Total de veículos</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
          <CheckCircle className="w-7 h-7 text-emerald-400 mb-3" />
          <h3 className="text-2xl font-bold text-white">{officialCount}</h3>
          <p className="text-sm text-white/50 mt-0.5">Preços oficiais</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
          <Clock className="w-7 h-7 text-amber-400 mb-3" />
          <h3 className="text-2xl font-bold text-white">{referencialCount}</h3>
          <p className="text-sm text-white/50 mt-0.5">Referenciais</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
          <Pencil className="w-7 h-7 text-purple-400 mb-3" />
          <h3 className="text-2xl font-bold text-white">{Object.keys(overrides).length}</h3>
          <p className="text-sm text-white/50 mt-0.5">Editados manualmente</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-white/5 border border-white/8 rounded-xl w-fit">
        <button
          onClick={() => setTab('cars')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'cars'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <Car className="w-4 h-4" />
          Editar Veículos
        </button>
        <button
          onClick={() => setTab('sync')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'sync'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
              : 'text-white/50 hover:text-white hover:bg-white/5'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          Sincronização
        </button>
      </div>

      {/* ── TAB: Editar Veículos ── */}
      {tab === 'cars' && (
        <div className="bg-[#0b0e14] border border-white/10 rounded-2xl overflow-hidden">
          {/* Filters */}
          <div className="p-6 border-b border-white/8">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Buscar por nome ou marca..."
                  className="w-full bg-[#0d1117] border border-white/10 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-500/50 placeholder:text-white/20"
                />
              </div>
              <div className="relative">
                <select
                  value={filterBrand}
                  onChange={e => setFilterBrand(e.target.value)}
                  className="bg-[#0d1117] border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm appearance-none outline-none focus:border-blue-500/50 pr-9 cursor-pointer min-w-[160px]"
                >
                  <option value="all">Todas as marcas</option>
                  {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 pointer-events-none" />
              </div>
              <div className="relative">
                <select
                  value={filterConf}
                  onChange={e => setFilterConf(e.target.value)}
                  className="bg-[#0d1117] border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm appearance-none outline-none focus:border-blue-500/50 pr-9 cursor-pointer min-w-[150px]"
                >
                  <option value="all">Todos os tipos</option>
                  <option value="oficial">Oficial</option>
                  <option value="referencial">Referencial</option>
                  <option value="estimado">Estimado</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30 pointer-events-none" />
              </div>
            </div>
            <p className="text-xs text-white/30 mt-3">
              {filtered.length === totalVehicles
                ? `${totalVehicles} veículos`
                : `${filtered.length} de ${totalVehicles} veículos`}
              {search || filterBrand !== 'all' || filterConf !== 'all' ? ' com filtros aplicados' : ''}
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/3 text-white/40 text-xs uppercase tracking-wider border-b border-white/5">
                  <th className="px-6 py-3 font-semibold">Veículo</th>
                  <th className="px-6 py-3 font-semibold">Preço</th>
                  <th className="px-6 py-3 font-semibold hidden md:table-cell">Confiança</th>
                  <th className="px-6 py-3 font-semibold hidden lg:table-cell">Atualizado</th>
                  <th className="px-6 py-3 font-semibold text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(car => {
                  const brand = brands.find(b => b.id === car.brandId);
                  const hasOv = !!overrides[car.id];
                  const conf = car.dataConfidence ?? 'referencial';
                  return (
                    <tr
                      key={car.id}
                      className={`hover:bg-white/[0.03] transition-colors group ${hasOv ? 'bg-amber-500/[0.02]' : ''}`}
                    >
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-white leading-tight flex items-center gap-2">
                          {car.name}
                          {hasOv && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/15 border border-amber-500/25 text-amber-400 rounded font-semibold">
                              editado
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-white/40 mt-0.5">{brand?.name} · {car.year} · {car.type}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-white font-medium">{fmt(car.price)}</span>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className={`px-2 py-0.5 border rounded text-xs font-medium ${confBadge(conf)}`}>
                          {conf}
                        </span>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell text-xs text-white/40">
                        {car.lastUpdated
                          ? new Date(car.lastUpdated).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })
                          : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setEditingCar(car.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 group-hover:bg-amber-500/10 border border-white/10 group-hover:border-amber-500/30 rounded-lg text-xs text-white/50 group-hover:text-amber-400 transition-all"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Editar
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-white/30">
                      <Filter className="w-8 h-8 mx-auto mb-3 opacity-20" />
                      Nenhum veículo encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB: Sincronização ── */}
      {tab === 'sync' && (
        <div className="space-y-6">
          <div className="bg-[#0b0e14] border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Sincronização de Preços</h2>
                <p className="text-white/40 text-sm mt-0.5">Dispare atualizações manuais por marca ou para todos</p>
              </div>
              {isSyncing && (
                <div className="flex items-center gap-2 text-blue-400 text-sm">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Sincronizando...
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col md:flex-row gap-4">
              <button
                onClick={() => handleSync('all')}
                disabled={isSyncing}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
              >
                <RefreshCw className={`w-5 h-5 ${isSyncing ? 'animate-spin' : ''}`} />
                Sincronizar Todos ({totalVehicles} veículos)
              </button>
              <div className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <select
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 appearance-none outline-none focus:border-blue-500 cursor-pointer"
                    value={selectedBrand}
                    onChange={e => setSelectedBrand(e.target.value)}
                  >
                    <option value="all">Selecione uma Marca...</option>
                    {brands.map(b => (
                      <option key={b.id} value={b.id}>{b.name} ({b.country})</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => handleSync('brand', selectedBrand)}
                  disabled={isSyncing || selectedBrand === 'all'}
                  className="bg-white/10 hover:bg-white/15 text-white font-semibold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Sync Marca
                </button>
              </div>
            </div>
            <div className="px-6 pb-6">
              <div className="rounded-xl border border-white/5 bg-white/3 p-4">
                <div className="flex justify-between text-xs text-white/50 mb-3">
                  <span>Cobertura por confiabilidade</span>
                  <span>{((officialCount / totalVehicles) * 100).toFixed(0)}% confirmados</span>
                </div>
                <div className="flex rounded-full overflow-hidden h-2 bg-white/5">
                  <div className="bg-emerald-500 transition-all" style={{ width: `${(officialCount / totalVehicles) * 100}%` }} />
                  <div className="bg-amber-500/70 transition-all" style={{ width: `${(referencialCount / totalVehicles) * 100}%` }} />
                </div>
                <div className="flex gap-4 mt-3 text-xs text-white/40">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Oficial</span>
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500/70 inline-block" />Referencial/Estimado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Log table */}
          <div className="bg-[#0b0e14] border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white">Últimas Execuções</h2>
              <button onClick={fetchLogs} className="text-white/40 hover:text-white/80 text-sm flex items-center gap-1.5 transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Atualizar
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/3 text-white/40 text-xs uppercase tracking-wider">
                    <th className="p-4 font-semibold">Data / Hora</th>
                    <th className="p-4 font-semibold">Tipo</th>
                    <th className="p-4 font-semibold">Alvo</th>
                    <th className="p-4 font-semibold">Veículos</th>
                    <th className="p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {logs.map(log => (
                    <tr key={log.id} className="hover:bg-white/3 transition-colors">
                      <td className="p-4 text-white/70 font-mono text-xs">{new Date(log.timestamp).toLocaleString('pt-BR')}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          log.type === 'all' ? 'bg-blue-500/15 text-blue-300' :
                          log.type === 'brand' ? 'bg-purple-500/15 text-purple-300' :
                          'bg-white/10 text-white/60'
                        }`}>
                          {log.type === 'all' ? 'Todos' : log.type === 'brand' ? 'Marca' : 'Modelo'}
                        </span>
                      </td>
                      <td className="p-4 text-white/70 capitalize">{log.target}</td>
                      <td className="p-4 text-white font-medium">{log.carsUpdated}</td>
                      <td className="p-4">
                        {log.status === 'in_progress' ? (
                          <span className="flex items-center gap-2 text-blue-400"><RefreshCw className="w-4 h-4 animate-spin" /> Em andamento</span>
                        ) : log.errorsFound > 0 ? (
                          <span className="flex items-center gap-2 text-rose-400"><AlertCircle className="w-4 h-4" /> {log.errorsFound} erro{log.errorsFound > 1 ? 's' : ''}</span>
                        ) : (
                          <span className="flex items-center gap-2 text-emerald-400"><CheckCircle className="w-4 h-4" /> Sucesso</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {logs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-white/30">
                        <Activity className="w-8 h-8 mx-auto mb-3 opacity-30" />
                        Nenhuma execução registrada ainda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
