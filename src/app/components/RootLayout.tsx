import { Outlet, Link, useLocation } from "react-router";
import {
  Car,
  Calculator,
  FileText,
  HelpCircle,
  Menu,
  X,
  Activity,
  ShieldAlert,
  Wrench,
  LayoutGrid,
  Gauge,
} from "lucide-react";
import { useState } from "react";
import { ToastProvider } from "./ui-kit";

export function RootLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navGroups = [
    {
      title: "Explorar",
      items: [
        { path: "/brands", label: "Marcas", icon: Car },
        { path: "/specs", label: "Especificações", icon: FileText },
        { path: "/tax-calculator", label: "Calculadora", icon: Calculator },
      ],
    },
    {
      title: "Inteligência",
      items: [
        { path: "/diagnostics", label: "Diagnóstico IA", icon: Activity },
        { path: "/recalls", label: "Problemas & Recalls", icon: ShieldAlert },
        { path: "/maintenance", label: "Manutenção", icon: Wrench },
      ],
    },
    {
      title: "Sistema",
      items: [
        { path: "/help", label: "Central de Ajuda", icon: HelpCircle },
        { path: "/design-system", label: "Design System", icon: LayoutGrid },
      ],
    },
  ];

  return (
    <ToastProvider>
      <div className="flex h-screen overflow-hidden bg-background text-foreground">
        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="glass-strong fixed left-4 top-4 z-50 rounded-xl p-2.5 lg:hidden"
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 lg:static lg:translate-x-0 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ background: "var(--sidebar)", backdropFilter: "blur(24px)", borderRight: "1px solid var(--sidebar-border)" }}
        >
          <div className="flex h-full flex-col p-5">
            <Link to="/" onClick={() => setMenuOpen(false)} className="mb-8 flex items-center gap-3 px-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl accent-gradient shadow-[0_10px_30px_-10px_rgba(59,110,255,0.8)]">
                <Gauge size={24} className="text-white" />
              </span>
              <div>
                <div className="text-lg font-extrabold tracking-tight">AUTOHUB</div>
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Auto Portal</div>
              </div>
            </Link>

            <nav className="flex-1 space-y-6 overflow-y-auto">
              {navGroups.map((group) => (
                <div key={group.title}>
                  <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
                    {group.title}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive =
                        item.path === "/"
                          ? location.pathname === "/"
                          : location.pathname.startsWith(item.path);
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMenuOpen(false)}
                          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                            isActive
                              ? "bg-[rgba(59,110,255,0.14)] text-foreground ring-1 ring-[rgba(59,110,255,0.35)]"
                              : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                          }`}
                        >
                          <Icon
                            size={18}
                            className={isActive ? "text-[var(--accent)]" : "text-muted-foreground group-hover:text-foreground"}
                          />
                          <span>{item.label}</span>
                          {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="glass mt-4 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Activity size={16} className="text-[var(--accent)]" />
                Assistente Ana
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                IA disponível 24/7 para diagnósticos e dúvidas técnicas.
              </p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="relative flex-1 overflow-y-auto">
          <div className="pointer-events-none fixed inset-0 z-0">
            <div className="glow-orb h-[500px] w-[500px] -left-40 -top-40" style={{ background: "#3B6EFF", opacity: 0.18 }} />
            <div className="glow-orb h-[420px] w-[420px] right-0 top-1/3" style={{ background: "#00D4FF", opacity: 0.12 }} />
          </div>
          <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-8 pt-16 lg:px-10 lg:py-10">
            <Outlet />
          </div>
        </main>

        {menuOpen && (
          <div className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMenuOpen(false)} />
        )}
      </div>
    </ToastProvider>
  );
}
