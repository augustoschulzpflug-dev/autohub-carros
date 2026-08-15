import { Link } from "react-router";
import {
  Car,
  Calculator,
  FileText,
  Brain,
  Wrench,
  AlertTriangle,
  BarChart3,
  Shield,
  Zap,
  ArrowRight,
  Layers,
} from "lucide-react";
import {
  GlassCard,
  SectionHeading,
  Button,
  StatCard,
  GlowField,
} from "./ui-kit";
import { AIAssistant } from "./AIAssistant";

const features = [
  {
    icon: Car,
    title: "Marcas de Carros",
    description: "78 marcas globais com histórico, modelos e especificações completas.",
    link: "/brands",
    accent: "var(--primary)",
  },
  {
    icon: Brain,
    title: "Diagnóstico IA",
    description: "Análise inteligente de problemas mecânicos e recomendações personalizadas.",
    link: "/diagnostics",
    accent: "var(--accent)",
  },
  {
    icon: AlertTriangle,
    title: "Recalls Ativos",
    description: "Acompanhe campanhas de recall e avisos de segurança do seu veículo.",
    link: "/recalls",
    accent: "#FFB020",
  },
  {
    icon: Wrench,
    title: "Manutenção",
    description: "Cronograma de revisões e intervalos de manutenção preventiva.",
    link: "/maintenance",
    accent: "#22D39A",
  },
  {
    icon: Calculator,
    title: "Calculadora de Impostos",
    description: "Calcule IPVA, DPVAT e taxas automotivas com precisão por estado.",
    link: "/tax-calculator",
    accent: "#8B7BFF",
  },
  {
    icon: FileText,
    title: "Especificações Técnicas",
    description: "Dados de motor, desempenho, consumo e dimensões de todos os modelos.",
    link: "/specs",
    accent: "#FF6B6B",
  },
];

export function Home() {
  return (
    <>
      <div className="space-y-20 pb-20">
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden rounded-3xl px-8 py-24 text-center sm:px-16">
          {/* Glow field */}
          <GlowField />
          {/* ring-glow border overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-glow opacity-30" />

          <div className="relative z-10 mx-auto max-w-3xl">
            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(0,212,255,0.25)] bg-[rgba(0,212,255,0.07)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
              Portal Automotivo Premium
            </div>

            <h1
              className="text-gradient mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl"
              style={{ letterSpacing: "-0.03em" }}
            >
              Tudo sobre o seu carro em um só lugar
            </h1>

            <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Explore marcas, diagnostique problemas com IA e consulte especificações técnicas com confiança — cobertura completa do mercado brasileiro.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/brands">
                <Button variant="primary" size="lg" icon={<Car size={18} />}>
                  Explorar Marcas
                </Button>
              </Link>
              <Link to="/diagnostics">
                <Button variant="secondary" size="lg" icon={<Brain size={18} />}>
                  Diagnóstico IA
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Stats row ────────────────────────────────────────────── */}
        <section>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="Marcas"
              value={<span className="font-mono">78</span>}
              sub="de 24 países"
              icon={<Car size={18} />}
            />
            <StatCard
              label="Modelos"
              value={<span className="font-mono">691</span>}
              sub="catalogados"
              icon={<Layers size={18} />}
            />
            <StatCard
              label="IA Diagnóstico"
              value="24/7"
              sub="disponível"
              icon={<Brain size={18} />}
            />
            <StatCard
              label="Problemas Mapeados"
              value={<span className="font-mono">22</span>}
              sub="categorias"
              icon={<Shield size={18} />}
            />
          </div>
        </section>

        {/* ── Feature grid ─────────────────────────────────────────── */}
        <section>
          <SectionHeading
            eyebrow="PLATAFORMA"
            title="Recursos Principais"
            description="Tudo que você precisa para tomar as melhores decisões sobre seu veículo."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Link key={feat.link} to={feat.link} className="group block">
                  <GlassCard hover className="flex h-full flex-col p-6">
                    {/* Icon */}
                    <div
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${feat.accent}18`,
                        color: feat.accent,
                        boxShadow: `0 0 24px -8px ${feat.accent}60`,
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      {feat.title}
                    </h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {feat.description}
                    </p>

                    <div
                      className="inline-flex items-center gap-1 text-xs font-semibold transition-all duration-200 group-hover:gap-2"
                      style={{ color: feat.accent }}
                    >
                      Acessar
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── Why AUTOHUB ──────────────────────────────────────────── */}
        <section>
          <GlassCard className="relative overflow-hidden px-8 py-12 sm:px-12">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--primary)] opacity-10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -translate-x-1/3 translate-y-1/3 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />

            <div className="relative mx-auto max-w-3xl text-center">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                <Zap size={13} />
                Por que AUTOHUB
              </div>
              <h2 className="text-gradient mb-4 text-3xl font-bold" style={{ letterSpacing: "-0.02em" }}>
                O portal automotivo mais completo do Brasil
              </h2>
              <p className="mb-10 text-muted-foreground">
                Dados verificados, calculadoras precisas e diagnóstico com IA — tudo integrado numa plataforma premium.
              </p>

              <div className="grid gap-4 text-left sm:grid-cols-2">
                {[
                  { icon: BarChart3, text: "Base de dados com 691 modelos de 78 marcas globais" },
                  { icon: Calculator, text: "Calculadora precisa de impostos e taxas automotivas" },
                  { icon: FileText, text: "Especificações técnicas detalhadas com dados de performance" },
                  { icon: Shield, text: "Alertas de recall e central de segurança veicular" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 rounded-xl border border-border bg-white/[0.03] px-4 py-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(59,110,255,0.14)] text-[var(--primary)]">
                        <Icon size={14} />
                      </span>
                      <span className="text-sm text-muted-foreground">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </section>
      </div>

      <AIAssistant />
    </>
  );
}
