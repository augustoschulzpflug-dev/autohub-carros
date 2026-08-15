import { useState } from "react";
import {
  GlassCard,
  SectionHeading,
  Badge,
  StatCard,
  Progress,
  Tabs,
  Breadcrumbs,
} from "./ui-kit";
import {
  AlertTriangle,
  FileWarning,
  CheckCircle2,
  Clock,
  Car,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

/* ══ MOCK DATA ══ */

type Severity = "Alto" | "Médio" | "Baixo";
type Risk = "Alto" | "Médio" | "Baixo";
type RecallStatus = "Resolvido" | "Pendente";

interface ProblemReport {
  id: number;
  brand: string;
  model: string;
  problem: string;
  category: string;
  severity: Severity;
  frequency: number; // 0-100
  reports: number;
}

interface RecallEntry {
  id: number;
  brand: string;
  model: string;
  year: string;
  date: string; // ISO
  title: string;
  component: string;
  risk: Risk;
  status: RecallStatus;
  chassisAffected: number;
}

const problemReports: ProblemReport[] = [
  {
    id: 1,
    brand: "Volkswagen",
    model: "Polo",
    problem: "Marcha lenta oscilante em temperatura de operação, causando solavanco ao engatar.",
    category: "Motor / Injeção",
    severity: "Médio",
    frequency: 71,
    reports: 3842,
  },
  {
    id: 2,
    brand: "Fiat",
    model: "Toro",
    problem: "Caixa de câmbio automático apresentando tranco nas trocas de 1ª para 2ª marcha.",
    category: "Transmissão",
    severity: "Alto",
    frequency: 85,
    reports: 5210,
  },
  {
    id: 3,
    brand: "Jeep",
    model: "Compass",
    problem: "Consumo de óleo acima do especificado (>400 ml/1000 km) sem presença de fumaça.",
    category: "Motor",
    severity: "Alto",
    frequency: 78,
    reports: 4931,
  },
  {
    id: 4,
    brand: "Hyundai",
    model: "HB20",
    problem: "Superaquecimento esporádico do motor em tráfego lento com AC ligado.",
    category: "Arrefecimento",
    severity: "Médio",
    frequency: 55,
    reports: 2100,
  },
  {
    id: 5,
    brand: "Chevrolet",
    model: "Onix",
    problem: "Barulho de estalos na suspensão dianteira em piso irregular, especialmente a frio.",
    category: "Suspensão",
    severity: "Baixo",
    frequency: 42,
    reports: 1870,
  },
  {
    id: 6,
    brand: "Honda",
    model: "Civic",
    problem: "Sistema de infotainment reiniciando espontaneamente durante uso do CarPlay.",
    category: "Elétrico / Multimídia",
    severity: "Baixo",
    frequency: 39,
    reports: 1540,
  },
  {
    id: 7,
    brand: "Toyota",
    model: "Corolla",
    problem: "Falha no sensor de estacionamento traseiro causando alarme falso.",
    category: "Elétrico / Sensores",
    severity: "Baixo",
    frequency: 33,
    reports: 990,
  },
  {
    id: 8,
    brand: "Renault",
    model: "Kwid",
    problem: "Porta-malas não vedando completamente, permitindo entrada de água em chuva forte.",
    category: "Carroceria",
    severity: "Médio",
    frequency: 61,
    reports: 2740,
  },
  {
    id: 9,
    brand: "Fiat",
    model: "Toro",
    problem: "Pedaleira do freio com curso excessivo, exigindo maior força para frenagem plena.",
    category: "Freios",
    severity: "Alto",
    frequency: 68,
    reports: 3100,
  },
  {
    id: 10,
    brand: "Volkswagen",
    model: "Polo",
    problem: "Ar-condicionado deixando de refrigerar após ~20 min de uso em dias quentes.",
    category: "Climatização",
    severity: "Médio",
    frequency: 58,
    reports: 2390,
  },
];

const recallData: RecallEntry[] = [
  {
    id: 1,
    brand: "Jeep",
    model: "Compass",
    year: "2021–2023",
    date: "2024-11-20",
    title: "Risco de incêndio no módulo de controle da transmissão",
    component: "Transmissão",
    risk: "Alto",
    status: "Pendente",
    chassisAffected: 18420,
  },
  {
    id: 2,
    brand: "Chevrolet",
    model: "Onix Plus",
    year: "2020–2022",
    date: "2024-09-05",
    title: "Airbag do passageiro pode não inflar no impacto frontal",
    component: "Airbag",
    risk: "Alto",
    status: "Pendente",
    chassisAffected: 32100,
  },
  {
    id: 3,
    brand: "Fiat",
    model: "Toro",
    year: "2019–2021",
    date: "2024-07-18",
    title: "Falha no sensor de pressão dos pneus (TPMS) com alerta incorreto",
    component: "TPMS",
    risk: "Médio",
    status: "Resolvido",
    chassisAffected: 9870,
  },
  {
    id: 4,
    brand: "Toyota",
    model: "Corolla",
    year: "2022–2023",
    date: "2024-05-30",
    title: "Software do ABS pode causar atraso na resposta de frenagem",
    component: "ABS / Software",
    risk: "Alto",
    status: "Resolvido",
    chassisAffected: 14500,
  },
  {
    id: 5,
    brand: "Volkswagen",
    model: "Polo",
    year: "2020–2022",
    date: "2024-04-12",
    title: "Correia do alternador com risco de ruptura prematura",
    component: "Motor / Correia",
    risk: "Médio",
    status: "Resolvido",
    chassisAffected: 6200,
  },
  {
    id: 6,
    brand: "Hyundai",
    model: "Creta",
    year: "2021–2023",
    date: "2024-03-01",
    title: "Botão de ignição pode prender e impedir desligamento do motor",
    component: "Ignição",
    risk: "Médio",
    status: "Pendente",
    chassisAffected: 7830,
  },
  {
    id: 7,
    brand: "Honda",
    model: "HR-V",
    year: "2019–2020",
    date: "2023-11-15",
    title: "Possível contato elétrico no módulo de rádio causando fumaça",
    component: "Elétrico / Multimídia",
    risk: "Alto",
    status: "Resolvido",
    chassisAffected: 4100,
  },
  {
    id: 8,
    brand: "Renault",
    model: "Duster",
    year: "2022",
    date: "2023-08-22",
    title: "Válvula EGR com risco de entupimento causando falha no motor",
    component: "Motor / EGR",
    risk: "Médio",
    status: "Resolvido",
    chassisAffected: 3260,
  },
];

/* ══ HELPERS ══ */

function severityTone(s: Severity): "high" | "medium" | "low" {
  return s === "Alto" ? "high" : s === "Médio" ? "medium" : "low";
}

function riskTone(r: Risk): "high" | "medium" | "low" {
  return r === "Alto" ? "high" : r === "Médio" ? "medium" : "low";
}

function progressToneFromSeverity(s: Severity): "danger" | "warning" | "primary" {
  return s === "Alto" ? "danger" : s === "Médio" ? "warning" : "primary";
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

/* ══ CHART COLORS ══ */
const SEVERITY_COLOR: Record<Severity, string> = {
  Alto: "#FF4D5E",
  Médio: "#FFB020",
  Baixo: "#22D39A",
};

/* ══ RELATOS TAB ══ */

function RelatosTab() {
  const [filter, setFilter] = useState<Severity | "Todos">("Todos");

  const filtered =
    filter === "Todos" ? problemReports : problemReports.filter((r) => r.severity === filter);

  // Chart data — top 6 unique brand+model by highest frequency
  const seen = new Set<string>();
  const chartData = [...problemReports]
    .sort((a, b) => b.frequency - a.frequency)
    .reduce<{ name: string; frequency: number; severity: Severity }[]>((acc, r) => {
      const key = `${r.brand} ${r.model}`;
      if (!seen.has(key)) {
        seen.add(key);
        acc.push({ name: key, frequency: r.frequency, severity: r.severity });
      }
      return acc;
    }, [])
    .slice(0, 6);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl px-3 py-2 text-xs border border-border">
          <p className="font-semibold text-foreground">{label}</p>
          <p className="text-muted-foreground">Freq: <span className="font-mono text-foreground">{payload[0].value}%</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Summary chart */}
      <GlassCard className="p-5 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Frequência por Modelo — Top 6
        </p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} barSize={28} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }}
              tickFormatter={(v: string) => (v.length > 16 ? `${v.slice(0, 15)}…` : v)}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              domain={[0, 100]}
            />
            <ReTooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="frequency" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={SEVERITY_COLOR[entry.severity as Severity]} opacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Filter chips */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground mr-1">Filtrar:</span>
        {(["Todos", "Alto", "Médio", "Baixo"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={[
              "rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
              filter === s
                ? s === "Todos"
                  ? "border-[rgba(59,110,255,0.5)] bg-[rgba(59,110,255,0.15)] text-[#9FC0FF]"
                  : s === "Alto"
                  ? "border-[rgba(255,77,94,0.5)] bg-[rgba(255,77,94,0.15)] text-[#FF98A2]"
                  : s === "Médio"
                  ? "border-[rgba(255,176,32,0.5)] bg-[rgba(255,176,32,0.15)] text-[#FFD27A]"
                  : "border-[rgba(34,211,154,0.5)] bg-[rgba(34,211,154,0.15)] text-[#7FE8C6]"
                : "border-border text-muted-foreground hover:text-foreground hover:bg-white/[0.05]",
            ].join(" ")}
          >
            {s}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground font-mono">
          {filtered.length} relato{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Report cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((r) => (
          <GlassCard key={r.id} hover className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">{r.brand}</p>
                <p className="text-base font-bold">{r.model}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <Badge tone={severityTone(r.severity)}>{r.severity}</Badge>
                <Badge tone="neutral">{r.category}</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.problem}</p>
            <div className="space-y-2">
              <Progress
                value={r.frequency}
                tone={progressToneFromSeverity(r.severity)}
                label="Frequência"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Relatos registrados</span>
              <span className="font-mono text-sm font-bold">
                {r.reports.toLocaleString("pt-BR")}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

/* ══ RECALLS TIMELINE TAB ══ */

const RISK_DOT_COLOR: Record<Risk, string> = {
  Alto: "#FF4D5E",
  Médio: "#FFB020",
  Baixo: "#22D39A",
};

function RecallsTab() {
  const sorted = [...recallData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-6">
      {/* Timeline */}
      <div className="relative">
        {/* Vertical gradient line */}
        <div
          className="absolute left-[19px] top-4 bottom-4 w-0.5 rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,212,255,0.6) 0%, rgba(59,110,255,0.4) 50%, rgba(139,123,255,0.2) 100%)",
          }}
        />

        <div className="space-y-6 pl-12">
          {sorted.map((recall, idx) => {
            const dotColor = RISK_DOT_COLOR[recall.risk];
            const isPending = recall.status === "Pendente";

            return (
              <div key={recall.id} className="relative">
                {/* Timeline dot */}
                <div
                  className="absolute -left-[30px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2"
                  style={{
                    borderColor: dotColor,
                    background: `${dotColor}22`,
                    boxShadow: `0 0 10px 2px ${dotColor}55`,
                  }}
                >
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ background: dotColor }}
                  />
                </div>

                <GlassCard hover className="p-5 space-y-4">
                  {/* Date + status */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock size={12} />
                      <span className="font-mono">{formatDate(recall.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge tone={riskTone(recall.risk)}>Risco: {recall.risk}</Badge>
                      <Badge tone={isPending ? "warning" : "success"}>
                        {isPending ? (
                          <span className="flex items-center gap-1">
                            <Clock size={10} />
                            {recall.status}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 size={10} />
                            {recall.status}
                          </span>
                        )}
                      </Badge>
                    </div>
                  </div>

                  {/* Brand + model */}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Car size={14} className="text-[var(--accent)]" />
                      <span className="text-sm font-bold">
                        {recall.brand} {recall.model}
                      </span>
                      <span className="text-xs text-muted-foreground">{recall.year}</span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-foreground">{recall.title}</p>
                  </div>

                  {/* Component + chassis */}
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <Badge tone="accent">{recall.component}</Badge>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Chassis afetados</p>
                      <p className="font-mono text-base font-bold">
                        {recall.chassisAffected.toLocaleString("pt-BR")}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══ MAIN COMPONENT ══ */
export function Recalls() {
  const [activeTab, setActiveTab] = useState("relatos");

  // KPI calculations
  const totalRelatos = problemReports.reduce((s, r) => s + r.reports, 0);
  const pendingRecalls = recallData.filter((r) => r.status === "Pendente").length;
  const resolvedRecalls = recallData.filter((r) => r.status === "Resolvido").length;
  const resolutionRate = Math.round((resolvedRecalls / recallData.length) * 100);

  return (
    <div className="relative min-h-screen space-y-10 pb-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div
          className="glow-orb"
          style={{ width: 480, height: 480, right: -100, top: -60, background: "#FFB020", opacity: 0.12 }}
        />
        <div
          className="glow-orb"
          style={{ width: 360, height: 360, left: -80, bottom: 60, background: "#3B6EFF", opacity: 0.18 }}
        />
      </div>

      <Breadcrumbs items={[{ label: "AutoHub", to: "/" }, { label: "Recalls & Problemas" }]} />

      <SectionHeading
        eyebrow="CONFIABILIDADE"
        title="Problemas Reais & Recalls"
        description="Acompanhe relatos frequentes da comunidade e histórico de recalls oficiais do mercado brasileiro."
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total de Relatos"
          value={
            <span className="font-mono">
              {totalRelatos.toLocaleString("pt-BR")}
            </span>
          }
          sub="em todos os modelos"
          icon={<FileWarning size={18} />}
          trend={{ value: "12% este mês", positive: false }}
        />
        <StatCard
          label="Recalls Ativos"
          value={<span className="font-mono">{pendingRecalls}</span>}
          sub="campanhas pendentes"
          icon={<AlertTriangle size={18} />}
        />
        <StatCard
          label="Taxa de Resolução"
          value={<span className="font-mono">{resolutionRate}%</span>}
          sub={`${resolvedRecalls} de ${recallData.length} campanhas`}
          icon={<TrendingUp size={18} />}
          trend={{ value: "bom desempenho", positive: true }}
        />
      </div>

      {/* Tabs */}
      <div className="space-y-8">
        <Tabs
          tabs={[
            { id: "relatos", label: "Relatos Frequentes", icon: <BarChart3 size={15} /> },
            { id: "recalls", label: "Histórico de Recalls", icon: <AlertTriangle size={15} /> },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === "relatos" ? <RelatosTab /> : <RecallsTab />}
      </div>
    </div>
  );
}
