import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getOverridesMap, saveOverride, deleteOverride, CarOverride } from '../services/adminService';
import { CarModel } from '../data/carData';

const ADMIN_EMAIL    = 'augustopflug@mx2.unisc.br';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD ?? '123456';
const AUTH_KEY       = 'autohub_admin_auth';
const OVERRIDES_KEY  = 'autohub_overrides';

function loadLocalOverrides(): Record<string, CarOverride> {
  try {
    const raw = localStorage.getItem(OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalOverrides(overrides: Record<string, CarOverride>) {
  try {
    localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {}
}

interface AdminContextValue {
  isAdmin: boolean;
  isCheckingAuth: boolean;
  isSetupRequired: boolean;
  overrides: Record<string, CarOverride>;
  applyOverrides: (models: CarModel[]) => CarModel[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setup: (password: string) => Promise<void>;
  saveCarOverride: (carId: string, data: CarOverride) => Promise<void>;
  removeCarOverride: (carId: string) => Promise<void>;
  refreshOverrides: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  // Start with localStorage overrides so they're available immediately on first render
  const [overrides, setOverrides] = useState<Record<string, CarOverride>>(loadLocalOverrides);

  const refreshOverrides = useCallback(async () => {
    try {
      const remote = await getOverridesMap();
      // Merge: remote wins over local for same keys
      const local = loadLocalOverrides();
      const merged = { ...local, ...remote };
      setOverrides(merged);
      saveLocalOverrides(merged);
    } catch {
      // Supabase not deployed — stay with local data
    }
  }, []);

  useEffect(() => {
    const storedAuth = localStorage.getItem(AUTH_KEY);
    if (storedAuth === 'true') setIsAdmin(true);
    setIsCheckingAuth(false);
    // Try to sync with Supabase in background
    refreshOverrides();
  }, [refreshOverrides]);

  const login = async (email: string, password: string) => {
    if (email.trim().toLowerCase() !== ADMIN_EMAIL.toLowerCase())
      throw new Error('E-mail não autorizado');
    if (password !== ADMIN_PASSWORD)
      throw new Error('Senha incorreta');
    localStorage.setItem(AUTH_KEY, 'true');
    setIsAdmin(true);
  };

  const logout = async () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAdmin(false);
  };

  const setup = (password: string) => login(ADMIN_EMAIL, password);

  const saveCarOverride = async (carId: string, data: CarOverride) => {
    const updated = (prev: Record<string, CarOverride>) => ({
      ...prev,
      [carId]: { ...(prev[carId] ?? {}), ...data, updatedAt: new Date().toISOString() },
    });
    setOverrides(prev => {
      const next = updated(prev);
      saveLocalOverrides(next); // persist locally immediately
      return next;
    });
    // Best-effort sync to Supabase
    try { await saveOverride(carId, data); } catch {}
  };

  const removeCarOverride = async (carId: string) => {
    setOverrides(prev => {
      const next = { ...prev };
      delete next[carId];
      saveLocalOverrides(next);
      return next;
    });
    try { await deleteOverride(carId); } catch {}
  };

  const applyOverrides = useCallback((models: CarModel[]): CarModel[] => {
    if (Object.keys(overrides).length === 0) return models;
    return models.map(car => {
      const ov = overrides[car.id];
      if (!ov) return car;
      const { specs: ovSpecs, updatedAt: _ignored, ...ovRest } = ov;
      return {
        ...car,
        ...ovRest,
        specs: ovSpecs ? { ...car.specs, ...ovSpecs } as any : car.specs,
        lastUpdated: ov.updatedAt ?? car.lastUpdated,
      };
    });
  }, [overrides]);

  return (
    <AdminContext.Provider value={{
      isAdmin, isCheckingAuth,
      isSetupRequired: false,
      overrides, applyOverrides,
      login, logout, setup,
      saveCarOverride, removeCarOverride, refreshOverrides,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
