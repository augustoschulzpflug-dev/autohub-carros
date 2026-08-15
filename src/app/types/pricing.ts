export interface PriceHistoryRecord {
  id: string;
  carId: string;
  price: number;
  date: string;
  source: string;
  updatedBy: string;
  priceType?: PriceType;
  reason?: string;
}

export interface SyncLog {
  id: string;
  timestamp: string;
  status: 'success' | 'error' | 'in_progress';
  type: 'all' | 'brand' | 'model';
  target: string;
  carsUpdated: number;
  errorsFound: number;
  details?: string;
}

export type PriceStatus = 'updated_today' | 'updated_recently' | 'outdated';

export type PriceType =
  | 'CONFIRMADO'
  | 'OFERTA'
  | 'A_PARTIR_DE'
  | 'VENDA_DIRETA'
  | 'NAO_CONFIRMADO'
  | 'DESATUALIZADO';

export interface PriceTypeConfig {
  label: string;
  shortLabel: string;
  color: string;
  bg: string;
  border: string;
  description: string;
}

export const PRICE_TYPE_CONFIG: Record<PriceType, PriceTypeConfig> = {
  CONFIRMADO: {
    label: 'Preço Confirmado',
    shortLabel: 'Confirmado',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/25',
    description: 'Verificado no site oficial da montadora',
  },
  OFERTA: {
    label: 'Oferta',
    shortLabel: 'Oferta',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/25',
    description: 'Promoção temporária da montadora ou concessionária',
  },
  A_PARTIR_DE: {
    label: 'A partir de',
    shortLabel: 'A partir de',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/25',
    description: 'Preço inicial — versões superiores custam mais',
  },
  VENDA_DIRETA: {
    label: 'Venda Direta',
    shortLabel: 'Venda Direta',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/25',
    description: 'Preço PCD ou condição especial de venda direta',
  },
  NAO_CONFIRMADO: {
    label: 'Não confirmado',
    shortLabel: 'Não confirmado',
    color: 'text-white/40',
    bg: 'bg-white/5',
    border: 'border-white/10',
    description: 'Preço não verificado em fonte oficial',
  },
  DESATUALIZADO: {
    label: 'Desatualizado',
    shortLabel: 'Desatualizado',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    description: 'Último preço registrado pode não refletir o valor atual',
  },
};

export function derivePriceType(
  dataConfidence?: 'oficial' | 'referencial' | 'estimado',
  priceType?: PriceType,
): PriceType {
  if (priceType) return priceType;
  if (dataConfidence === 'oficial') return 'CONFIRMADO';
  if (dataConfidence === 'referencial') return 'A_PARTIR_DE';
  return 'NAO_CONFIRMADO';
}
