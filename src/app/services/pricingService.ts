import { PriceHistoryRecord, SyncLog, PriceStatus } from '../types/pricing';

let priceHistoryDB: PriceHistoryRecord[] = [];
let syncLogsDB: SyncLog[] = [];

export const generateMockHistory = (carId: string, currentPrice: number): PriceHistoryRecord[] => {
  const history: PriceHistoryRecord[] = [];
  const sources = ['API Oficial FIPE', 'API Oficial Montadora', 'KBB Brasil'];
  let simulatedPrice = currentPrice * 0.85;

  for (let i = 12; i >= 0; i--) {
    const date = new Date();
    date.setDate(1); // pin to 1st to prevent month overflow (e.g. Jan 31 → Mar 3)
    date.setMonth(date.getMonth() - i);
    simulatedPrice = simulatedPrice * (1 + (Math.random() * 0.04 - 0.01));
    if (i === 0) simulatedPrice = currentPrice;

    history.push({
      id: `hist_${carId}_${i}`,
      carId,
      price: Math.round(simulatedPrice),
      date: date.toISOString(),
      source: sources[Math.floor(Math.random() * sources.length)],
      updatedBy: 'system'
    });
  }
  return history;
};

export const getPriceHistory = async (carId: string, basePrice?: number): Promise<PriceHistoryRecord[]> => {
  await new Promise(resolve => setTimeout(resolve, 250));
  let history = priceHistoryDB.filter(h => h.carId === carId);
  if (history.length === 0) {
    history = generateMockHistory(carId, basePrice ?? 200000);
  }
  return history.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const getPriceStatus = (lastUpdateDate: string): PriceStatus => {
  const diffDays = (new Date().getTime() - new Date(lastUpdateDate).getTime()) / (1000 * 3600 * 24);
  if (diffDays < 1) return 'updated_today';
  if (diffDays <= 7) return 'updated_recently';
  return 'outdated';
};

export const syncPrices = async (type: 'all' | 'brand' | 'model', target?: string) => {
  const log: SyncLog = {
    id: `sync_${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: 'in_progress',
    type,
    target: target || 'all',
    carsUpdated: 0,
    errorsFound: 0
  };
  syncLogsDB.unshift(log);
  await new Promise(resolve => setTimeout(resolve, 2000));

  log.status = 'success';
  log.carsUpdated = type === 'all' ? 924 : type === 'brand' ? 45 : 1;
  log.errorsFound = Math.floor(Math.random() * 3);
  if (log.errorsFound > 0) {
    log.details = 'Timeout ao acessar endpoint da API Oficial KBB.';
  }
  return log;
};

export const getRecentLogs = async (): Promise<SyncLog[]> => {
  return syncLogsDB;
};
