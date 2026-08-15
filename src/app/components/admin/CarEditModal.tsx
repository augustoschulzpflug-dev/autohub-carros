import React, { useState } from 'react';
import { X, Save, Trash2, AlertCircle, CheckCircle, RotateCcw } from 'lucide-react';
import { CarModel } from '../../data/carData';
import { CarOverride } from '../../services/adminService';
import { useAdmin } from '../../context/AdminContext';

interface Props {
  car: CarModel;
  hasOverride: boolean;
  onClose: () => void;
}

type PriceType = 'CONFIRMADO' | 'OFERTA' | 'A_PARTIR_DE' | 'VENDA_DIRETA' | 'NAO_CONFIRMADO' | 'DESATUALIZADO';
type Confidence = 'oficial' | 'referencial' | 'estimado';

export function CarEditModal({ car, hasOverride, onClose }: Props) {
  const { saveCarOverride, removeCarOverride } = useAdmin();

  const [price, setPrice] = useState(String(car.price));
  const [confidence, setConfidence] = useState<Confidence>(car.dataConfidence ?? 'referencial');
  const [priceType, setPriceType] = useState<PriceType>(car.priceType ?? 'A_PARTIR_DE');
  const [officialUrl, setOfficialUrl] = useState(car.officialUrl ?? '');
  const [dealerUrl, setDealerUrl] = useState(car.dealerSearchUrl ?? '');
  const [priceSource, setPriceSource] = useState(car.priceSource ?? '');
  const [lastUpdated, setLastUpdated] = useState(car.lastUpdated ?? new Date().toISOString().slice(0, 10));

  const [engine, setEngine] = useState(car.specs?.engine ?? '');
  const [horsepower, setHorsepower] = useState(car.specs?.horsepower ?? '');
  const [torque, setTorque] = useState(car.specs?.torque ?? '');
  const [transmission, setTransmission] = useState(car.specs?.transmission ?? '');
  const [fuelType, setFuelType] = useState(car.specs?.fuelType ?? '');
  const [consumption, setConsumption] = useState(car.specs?.consumption ?? '');
  const [acceleration, setAcceleration] = useState(car.specs?.acceleration ?? '');
  const [topSpeed, setTopSpeed] = useState(car.specs?.topSpeed ?? '');
  const [seats, setSeats] = useState(String(car.specs?.seatingCapacity ?? ''));
  const [trunk, setTrunk] = useState(car.specs?.trunkCapacity ?? '');

  const [saving, setSaving] = useState(false);
  const [reverting, setReverting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    const parsedPrice = Number(price.replace(/\D/g, ''));
    if (!parsedPrice || parsedPrice <= 0) {
      setError('Preço inválido');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const override: CarOverride = {
        price: parsedPrice,
        dataConfidence: confidence,
        priceType,
        lastUpdated,
        ...(officialUrl && { officialUrl }),
        ...(dealerUrl && { dealerSearchUrl: dealerUrl }),
        ...(priceSource && { priceSource }),
        specs: {
          ...(engine && { engine }),
          ...(horsepower && { horsepower }),
          ...(torque && { torque }),
          ...(transmission && { transmission }),
          ...(fuelType && { fuelType }),
          ...(consumption && { consumption }),
          ...(acceleration && { acceleration }),
          ...(topSpeed && { topSpeed }),
          ...(seats && { seatingCapacity: Number(seats) }),
          ...(trunk && { trunkCapacity: trunk }),
        },
      };
      await saveCarOverride(car.id, override);
      setSuccess(true);
      setTimeout(onClose, 900);
    } catch (e: any) {
      setError(e.message ?? 'Erro ao salvar');
    } finally {
      setSaving(false);
    }
  };

  const handleRevert = async () => {
    setReverting(true);
    setError('');
    try {
      await removeCarOverride(car.id);
      setSuccess(true);
      setTimeout(onClose, 900);
    } catch (e: any) {
      setError(e.message ?? 'Erro ao reverter');
    } finally {
      setReverting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d1117] border border-white/10 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0d1117] border-b border-white/8">
          <div>
            <p className="text-xs text-blue-400 font-bold uppercase tracking-widest">Editar dados</p>
            <h2 className="text-lg font-bold text-white">{car.name}</h2>
          </div>
          <button onClick={onClose} className="p-2 text-white/40 hover:text-white rounded-lg hover:bg-white/5 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Price & classification */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3">Preço & Classificação</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Preço (R$)</label>
                <input
                  type="text"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  placeholder="150000"
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Última atualização</label>
                <input
                  type="date"
                  value={lastUpdated}
                  onChange={e => setLastUpdated(e.target.value)}
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Confiança do dado</label>
                <select
                  value={confidence}
                  onChange={e => setConfidence(e.target.value as Confidence)}
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 appearance-none"
                >
                  <option value="oficial">oficial — Preço confirmado</option>
                  <option value="referencial">referencial — A partir de</option>
                  <option value="estimado">estimado — Não confirmado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Tipo de preço</label>
                <select
                  value={priceType}
                  onChange={e => setPriceType(e.target.value as PriceType)}
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 appearance-none"
                >
                  <option value="CONFIRMADO">CONFIRMADO</option>
                  <option value="A_PARTIR_DE">A_PARTIR_DE</option>
                  <option value="OFERTA">OFERTA</option>
                  <option value="VENDA_DIRETA">VENDA_DIRETA</option>
                  <option value="NAO_CONFIRMADO">NAO_CONFIRMADO</option>
                  <option value="DESATUALIZADO">DESATUALIZADO</option>
                </select>
              </div>
            </div>
          </section>

          {/* Source URLs */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3">URLs & Fonte</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-white/50 mb-1.5">URL oficial da montadora</label>
                <input
                  type="url"
                  value={officialUrl}
                  onChange={e => setOfficialUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">URL busca concessionária</label>
                <input
                  type="url"
                  value={dealerUrl}
                  onChange={e => setDealerUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Descrição da fonte</label>
                <input
                  type="text"
                  value={priceSource}
                  onChange={e => setPriceSource(e.target.value)}
                  placeholder="Ex: Site oficial Fiat Brasil – junho 2026"
                  className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                />
              </div>
            </div>
          </section>

          {/* Specs */}
          <section>
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3">Especificações Técnicas</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Motor', engine, setEngine, '1.4L Turbo'],
                ['Potência', horsepower, setHorsepower, '153 cv'],
                ['Torque', torque, setTorque, '24,5 kgfm'],
                ['Câmbio', transmission, setTransmission, 'Automático 6 marchas'],
                ['Combustível', fuelType, setFuelType, 'Flex'],
                ['Consumo', consumption, setConsumption, '11,5 km/l (cidade)'],
                ['0–100 km/h', acceleration, setAcceleration, '9.8s'],
                ['Vel. Máxima', topSpeed, setTopSpeed, '210 km/h'],
                ['Lugares', seats, setSeats, '5'],
                ['Porta-malas', trunk, setTrunk, '480 litros'],
              ].map(([label, val, setter, placeholder]) => (
                <div key={label as string}>
                  <label className="block text-xs text-white/50 mb-1.5">{label as string}</label>
                  <input
                    type="text"
                    value={val as string}
                    onChange={e => (setter as (v: string) => void)(e.target.value)}
                    placeholder={placeholder as string}
                    className="w-full bg-[#0b0e14] border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Feedback */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-sm text-emerald-400">
              <CheckCircle className="w-4 h-4 shrink-0" />
              Salvo com sucesso!
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            {hasOverride ? (
              <button
                onClick={handleRevert}
                disabled={reverting || saving}
                className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20 rounded-lg transition-all disabled:opacity-40"
              >
                <RotateCcw className="w-4 h-4" />
                {reverting ? 'Revertendo...' : 'Reverter para dados originais'}
              </button>
            ) : (
              <div />
            )}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2.5 text-sm text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={saving || success}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Salvando...' : 'Salvar alterações'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
