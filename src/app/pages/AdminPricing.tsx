import React, { useState } from 'react';
import { Lock, LogOut, Shield, Mail } from 'lucide-react';
import { AdminPricingPanel } from '../components/admin/AdminPricingPanel';
import { useAdmin } from '../context/AdminContext';

export function AdminPricing() {
  const { isAdmin, isCheckingAuth, login, logout } = useAdmin();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message ?? 'Credenciais inválidas');
    } finally {
      setLoading(false);
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex items-center gap-3 text-white/40">
          <div className="w-5 h-5 border-2 border-white/20 border-t-blue-400 rounded-full animate-spin" />
          Verificando autenticação...
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] px-4 animate-in fade-in duration-500">
        <div className="w-full max-w-sm">
          <div className="bg-[#0b0e14] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-white/[0.08] text-center">
              <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-blue-400" />
              </div>
              <h1 className="text-xl font-bold text-white">Acesso restrito</h1>
              <p className="text-sm text-white/40 mt-1.5">
                Área exclusiva para administradores.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Email */}
              <div>
                <label className="block text-xs text-white/50 mb-1.5">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    autoFocus
                    required
                    className="w-full bg-[#0d1117] border border-white/10 text-white rounded-xl pl-9 pr-4 py-3 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs text-white/50 mb-1.5">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-[#0d1117] border border-white/10 text-white rounded-xl pl-9 pr-4 py-3 text-sm outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/20"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 flex items-center gap-2">
                  <span className="text-red-400">⚠</span> {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !email || !password}
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all disabled:opacity-40 shadow-lg shadow-blue-500/20"
              >
                <Lock className="w-4 h-4" />
                {loading ? 'Verificando...' : 'Entrar'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500 pb-24">
      {/* Admin header bar */}
      <div className="flex items-center justify-between px-6 lg:px-8 py-4 border-b border-white/5 mb-2">
        <div className="flex items-center gap-2 text-sm">
          <Shield className="w-4 h-4 text-blue-400" />
          <span className="text-blue-400 font-semibold">Modo Admin</span>
          <span className="text-white/30">· Você tem permissão para editar dados de qualquer veículo</span>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-1.5 text-sm text-white/40 hover:text-white/80 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sair
        </button>
      </div>
      <AdminPricingPanel />
    </div>
  );
}
