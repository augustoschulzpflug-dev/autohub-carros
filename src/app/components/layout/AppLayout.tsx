import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { Car, Settings, HeartPulse, ShieldAlert, Wrench, Menu, X, LayoutGrid } from 'lucide-react';

export function AppLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Marcas & Modelos', icon: LayoutGrid },
    { path: '/diagnostic', label: 'Diagnóstico IA', icon: HeartPulse },
    { path: '/recalls', label: 'Hub de Recalls', icon: ShieldAlert },
    { path: '/maintenance', label: 'Manutenção', icon: Wrench },
  ];

  const isCarrosActive = location.pathname === '/' || location.pathname.startsWith('/carros');

  return (
    <div className="flex h-screen bg-[#07090E] overflow-hidden selection:bg-blue-500/30">

      {/* Sidebar — Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-[#0b0e14] border-r border-white/5">
        <div className="p-6">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Car className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-widest">AUTOHUB</span>
          </NavLink>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
          <div className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-4 px-4">Plataforma</div>

          {navItems.map(item => {
            const isActive = item.path === '/' ? isCarrosActive : location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-blue-600/10 text-blue-400'
                    : 'text-white/60 hover:text-white hover:bg-white/5'}
                `}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            );
          })}

          <div className="mt-8 text-xs font-semibold text-white/30 uppercase tracking-wider mb-4 px-4">Gestão</div>

          <NavLink
            to="/admin"
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
              ${isActive
                ? 'bg-rose-500/10 text-rose-400'
                : 'text-white/60 hover:text-white hover:bg-white/5'}
            `}
          >
            <Settings className="w-5 h-5" />
            Painel Admin
          </NavLink>
        </div>

        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
              <span className="text-sm font-bold text-white">AD</span>
            </div>
            <div>
              <div className="text-sm font-medium text-white">Admin System</div>
              <div className="text-xs text-white/40">admin@autohub.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">

        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-[#0b0e14] border-b border-white/5 z-50">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center">
              <Car className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-widest">AUTOHUB</span>
          </NavLink>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white/70 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </header>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-[73px] inset-x-0 bottom-0 bg-[#07090E] z-40 p-4 flex flex-col gap-2">
            {navItems.map(item => {
              const isActive = item.path === '/' ? isCarrosActive : location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium transition-all
                    ${isActive ? 'bg-blue-600/10 text-blue-400' : 'text-white/60 bg-white/5'}
                  `}
                >
                  <item.icon className="w-6 h-6" />
                  {item.label}
                </NavLink>
              );
            })}
            <NavLink
              to="/admin"
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-4 rounded-xl text-base font-medium transition-all mt-4
                ${isActive ? 'bg-rose-500/10 text-rose-400' : 'text-white/60 bg-white/5'}
              `}
            >
              <Settings className="w-6 h-6" />
              Painel Admin
            </NavLink>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
