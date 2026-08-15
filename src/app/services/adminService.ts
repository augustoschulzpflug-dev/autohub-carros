import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey,
);

// ─── types ────────────────────────────────────────────────────────────────────

export type CarOverride = {
  price?: number;
  year?: number;
  type?: string;
  dataConfidence?: 'oficial' | 'referencial' | 'estimado';
  priceType?: 'CONFIRMADO' | 'OFERTA' | 'A_PARTIR_DE' | 'VENDA_DIRETA' | 'NAO_CONFIRMADO' | 'DESATUALIZADO';
  officialUrl?: string;
  dealerSearchUrl?: string;
  priceSource?: string;
  lastUpdated?: string;
  specs?: {
    engine?: string;
    horsepower?: string;
    torque?: string;
    transmission?: string;
    fuelType?: string;
    consumption?: string;
    acceleration?: string;
    topSpeed?: string;
    seatingCapacity?: number;
    trunkCapacity?: string;
  };
  updatedAt?: string;
};

// ─── car overrides ────────────────────────────────────────────────────────────

export async function getOverridesMap(): Promise<Record<string, CarOverride>> {
  const { data, error } = await supabase
    .from('car_overrides')
    .select('car_id, data');

  if (error) throw new Error(error.message);

  const map: Record<string, CarOverride> = {};
  for (const row of data ?? []) {
    map[row.car_id] = row.data;
  }
  return map;
}

export async function saveOverride(carId: string, override: CarOverride): Promise<void> {
  const payload = { ...override, updatedAt: new Date().toISOString() };
  const { error } = await supabase
    .from('car_overrides')
    .upsert({ car_id: carId, data: payload, updated_at: new Date().toISOString() });

  if (error) throw new Error(error.message);
}

export async function deleteOverride(carId: string): Promise<void> {
  const { error } = await supabase
    .from('car_overrides')
    .delete()
    .eq('car_id', carId);

  if (error) throw new Error(error.message);
}
