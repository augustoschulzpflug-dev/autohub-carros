import { useState, useMemo, useRef, useEffect } from "react";
import {
  Wrench,
  Droplet,
  Disc,
  Battery,
  Gauge,
  Calendar,
  CircleDollarSign,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import {
  GlowField,
  GlassCard,
  SectionHeading,
  Badge,
  StatCard,
  Progress,
  Input,
  Breadcrumbs,
} from "./ui-kit";
import { models, brands } from "../data/carData";

/* ─────────────────────────────────────────────────────────────
   Types
───────────────────────────────────────────────────────────── */

interface MilestoneService {
  name: string;
  cost: number;
}

interface Milestone {
  km: number;
  services: MilestoneService[];
}

interface WearPartDef {
  name: string;
  intervalKm: number;
  costEstimate: number;
}

/* ─────────────────────────────────────────────────────────────
   Static milestone schedule (shared across all vehicles)
───────────────────────────────────────────────────────────── */

const BASE_MILESTONES: Milestone[] = [
  {
    km: 10000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Inspeção geral", cost: 180 },
    ],
  },
  {
    km: 20000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Filtro de ar", cost: 150 },
      { name: "Alinhamento e balanceamento", cost: 220 },
    ],
  },
  {
    km: 30000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Pastilhas de freio (dianteiras)", cost: 480 },
      { name: "Filtro de cabine", cost: 120 },
      { name: "Velas de ignição", cost: 380 },
    ],
  },
  {
    km: 40000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Filtro de ar", cost: 150 },
      { name: "Fluido de arrefecimento", cost: 280 },
      { name: "Alinhamento e balanceamento", cost: 220 },
    ],
  },
  {
    km: 50000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Correia dentada + tensor", cost: 1200 },
      { name: "Pastilhas de freio (traseiras)", cost: 420 },
      { name: "Filtro de combustível", cost: 210 },
    ],
  },
  {
    km: 60000,
    services: [
      { name: "Troca de óleo e filtro", cost: 320 },
      { name: "Filtro de ar", cost: 150 },
      { name: "Velas de ignição", cost: 380 },
      { name: "Fluido de freio", cost: 190 },
      { name: "Alinhamento e balanceamento", cost: 220 },
      { name: "Revisão completa", cost: 650 },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   Wear parts templates per fuel type
───────────────────────────────────────────────────────────── */

const WEAR_FLEX: WearPartDef[] = [
  { name: "Óleo do motor",           intervalKm: 10000, costEstimate: 320 },
  { name: "Filtro de ar",            intervalKm: 20000, costEstimate: 150 },
  { name: "Pastilhas de freio",      intervalKm: 30000, costEstimate: 480 },
  { name: "Correia dentada",         intervalKm: 50000, costEstimate: 1200 },
  { name: "Pneus",                   intervalKm: 40000, costEstimate: 2400 },
  { name: "Bateria",                 intervalKm: 60000, costEstimate: 680 },
  { name: "Fluido de arrefecimento", intervalKm: 40000, costEstimate: 280 },
  { name: "Velas de ignição",        intervalKm: 30000, costEstimate: 380 },
];

const WEAR_DIESEL: WearPartDef[] = [
  { name: "Óleo do motor",           intervalKm: 15000, costEstimate: 480 },
  { name: "Filtro de ar",            intervalKm: 20000, costEstimate: 180 },
  { name: "Filtro de diesel",        intervalKm: 20000, costEstimate: 260 },
  { name: "Pastilhas de freio",      intervalKm: 35000, costEstimate: 560 },
  { name: "Correia dentada",         intervalKm: 60000, costEstimate: 1600 },
  { name: "Pneus",                   intervalKm: 50000, costEstimate: 3000 },
  { name: "Bateria",                 intervalKm: 60000, costEstimate: 720 },
  { name: "Fluido de arrefecimento", intervalKm: 40000, costEstimate: 320 },
];

const WEAR_HYBRID: WearPartDef[] = [
  { name: "Óleo do motor",           intervalKm: 10000, costEstimate: 360 },
  { name: "Filtro de ar",            intervalKm: 20000, costEstimate: 160 },
  { name: "Pastilhas de freio",      intervalKm: 40000, costEstimate: 520 },
  { name: "Pneus",                   intervalKm: 40000, costEstimate: 2800 },
  { name: "Bateria híbrida",         intervalKm: 120000,costEstimate: 4200 },
  { name: "Fluido de arrefecimento", intervalKm: 40000, costEstimate: 280 },
  { name: "Velas de ignição",        intervalKm: 40000, costEstimate: 420 },
];

const WEAR_ELECTRIC: WearPartDef[] = [
  { name: "Pneus",                   intervalKm: 40000, costEstimate: 2800 },
  { name: "Pastilhas de freio",      intervalKm: 60000, costEstimate: 420 },
  { name: "Fluido de arrefecimento", intervalKm: 40000, costEstimate: 300 },
  { name: "Bateria de 12V",          intervalKm: 50000, costEstimate: 580 },
  { name: "Bateria de tração (EV)",  intervalKm: 160000,costEstimate: 18000 },
  { name: "Palhetas do limpador",    intervalKm: 20000, costEstimate: 80 },
];

function wearPartsForFuel(fuelType: string): WearPartDef[] {
  const f = fuelType.toLowerCase();
  if (f.includes("elétri") || f.includes("eletri") || f.includes("ev")) return WEAR_ELECTRIC;
  if (f.includes("híbrido") || f.includes("hibrido") || f.includes("hybrid")) return WEAR_HYBRID;
  if (f.includes("diesel")) return WEAR_DIESEL;
  return WEAR_FLEX;
}

/* ─────────────────────────────────────────────────────────────
   Brand color palette
───────────────────────────────────────────────────────────── */

const BRAND_COLORS: Record<string, string> = {
  volkswagen: "#3B6EFF",
  fiat: "#FF4D5E",
  toyota: "#22D39A",
  jeep: "#FFB020",
  hyundai: "#8B7BFF",
  honda: "#00D4FF",
  chevrolet: "#FF6B35",
  renault: "#FFDE03",
  ford: "#1E90FF",
  bmw: "#1ABCFE",
  mercedes: "#C0C0C0",
  audi: "#E0E0E0",
  "alfa-romeo": "#E8002D",
  porsche: "#A8834E",
  nissan: "#C3002F",
  mitsubishi: "#E4002B",
  mazda: "#910A2D",
  subaru: "#003399",
  kia: "#BB162B",
  peugeot: "#003F93",
  citroen: "#CF0A2C",
  volvo: "#003057",
  byd: "#1DB954",
  tesla: "#E82127",
  "land-rover": "#005A2B",
  jaguar: "#C9A84C",
  lexus: "#1A1A1A",
  chery: "#E4002B",
  gwm: "#C8102E",
  haval: "#C8102E",
  mg: "#BB162B",
};

function brandColor(brandId: string): string {
  return BRAND_COLORS[brandId] ?? "#6366F1";
}

/* ─────────────────────────────────────────────────────────────
   Deterministic default mileage from model id
───────────────────────────────────────────────────────────── */

function defaultMileage(modelId: string): number {
  let h = 0;
  for (const c of modelId) h = (h * 31 + c.charCodeAt(0)) & 0xffff;
  // steps of 5000, range 5000–90000
  return 5000 + (h % 18) * 5000;
}

/* ─────────────────────────────────────────────────────────────
   Last install km (simulate realistic history)
───────────────────────────────────────────────────────────── */

function lastInstall(currentKm: number, intervalKm: number): number {
  return Math.floor(currentKm / intervalKm) * intervalKm;
}

/* ─────────────────────────────────────────────────────────────
   Build a brand lookup map
───────────────────────────────────────────────────────────── */

const brandMap = Object.fromEntries(brands.map((b) => [b.id, b.name]));

/* ─────────────────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────────────────── */

function fmt(n: number) {
  return n.toLocaleString("pt-BR");
}

function fmtBrl(n: number) {
  return n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function milestoneStatus(km: number, current: number): "done" | "near" | "future" {
  if (current >= km) return "done";
  if (current >= km - 5000) return "near";
  return "future";
}

function wearPartIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("óleo") || n.includes("fluido")) return <Droplet size={16} />;
  if (n.includes("freio") || n.includes("disco"))  return <Disc size={16} />;
  if (n.includes("bateria"))                        return <Battery size={16} />;
  if (n.includes("pneu"))                           return <Gauge size={16} />;
  return <Wrench size={16} />;
}

/* ─────────────────────────────────────────────────────────────
   Searchable Vehicle Picker
───────────────────────────────────────────────────────────── */

interface SelectedCar {
  modelId: string;
  brandId: string;
  brandName: string;
  modelName: string;
  year: number;
  engine: string;
  fuelType: string;
  type: string;
  color: string;
}

function VehiclePicker({
  selected,
  onChange,
}: {
  selected: SelectedCar;
  onChange: (car: SelectedCar) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return models
      .filter((m) => m.specs)
      .filter((m) => {
        if (!q) return true;
        const brand = brandMap[m.brandId]?.toLowerCase() ?? "";
        return brand.includes(q) || m.name.toLowerCase().includes(q) || String(m.year).includes(q);
      })
      .slice(0, 80);
  }, [query]);

  const color = selected.color;

  return (
    <div className="relative" ref={dropdownRef}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Selecionar veículo
      </p>

      {/* Trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 rounded-xl border border-border bg-white/[0.04] px-4 py-3 text-left transition-all hover:bg-white/[0.07] hover:border-[rgba(59,110,255,0.4)]"
      >
        <span
          className="h-3 w-3 rounded-full shrink-0"
          style={{ background: color, boxShadow: `0 0 8px ${color}` }}
        />
        <span className="flex-1 text-sm font-semibold truncate">
          {selected.brandName} {selected.modelName}{" "}
          <span className="font-normal text-muted-foreground">{selected.year}</span>
        </span>
        <span className="hidden sm:block text-xs text-muted-foreground truncate max-w-[160px]">
          {selected.engine}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-2xl border border-border bg-[#0e1117] shadow-2xl overflow-hidden flex flex-col max-h-[420px]">
          {/* Search */}
          <div className="p-3 border-b border-border flex items-center gap-2">
            <Search size={14} className="text-muted-foreground shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por marca ou modelo..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-muted-foreground hover:text-foreground">
                <X size={13} />
              </button>
            )}
          </div>

          {/* Results count */}
          <div className="px-4 py-2 text-[11px] text-muted-foreground border-b border-border">
            {filtered.length} modelo{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
            {filtered.length === 80 ? " (refinando a busca…)" : ""}
          </div>

          {/* List */}
          <div className="overflow-y-auto flex-1">
            {filtered.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                Nenhum modelo encontrado
              </div>
            ) : (
              filtered.map((m) => {
                const bName = brandMap[m.brandId] ?? m.brandId;
                const bColor = brandColor(m.brandId);
                const isSelected = m.id === selected.modelId;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      const fuel = m.specs?.fuelType ?? "Flex";
                      onChange({
                        modelId: m.id,
                        brandId: m.brandId,
                        brandName: bName,
                        modelName: m.name,
                        year: m.year,
                        engine: m.specs?.engine ?? "—",
                        fuelType: fuel,
                        type: m.type,
                        color: bColor,
                      });
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors border-b border-white/[0.03] last:border-0
                      ${isSelected
                        ? "bg-[rgba(59,110,255,0.10)] text-foreground"
                        : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                      }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ background: bColor, boxShadow: isSelected ? `0 0 6px ${bColor}` : "none" }}
                    />
                    <span className="font-semibold text-foreground">{bName}</span>
                    <span className="flex-1 truncate">{m.name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{m.year}</span>
                    <span className="hidden sm:block text-xs text-muted-foreground truncate max-w-[140px]">
                      {m.specs?.fuelType}
                    </span>
                    {isSelected && (
                      <CheckCircle2 size={13} className="shrink-0" style={{ color: bColor }} />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MilestoneCard
───────────────────────────────────────────────────────────── */

function MilestoneCard({
  milestone,
  current,
  isLast,
}: {
  milestone: Milestone;
  current: number;
  isLast: boolean;
}) {
  const status = milestoneStatus(milestone.km, current);
  const total = milestone.services.reduce((s, svc) => s + svc.cost, 0);

  const statusMap = {
    done:   { badge: <Badge tone="success" icon={<CheckCircle2 size={12} />}>Concluído</Badge>, dot: "#22D39A" },
    near:   { badge: <Badge tone="warning" icon={<AlertTriangle size={12} />}>Em breve</Badge>, dot: "#FFB020" },
    future: { badge: <Badge tone="neutral"  icon={<Clock size={12} />}>Agendado</Badge>,         dot: "rgba(255,255,255,0.2)" },
  };

  const { badge, dot } = statusMap[status];

  return (
    <div className="relative flex gap-6">
      <div className="flex flex-col items-center">
        <div
          className="mt-1 h-4 w-4 rounded-full border-2 shrink-0 transition-all duration-500"
          style={{
            borderColor: dot,
            backgroundColor: status === "future" ? "transparent" : dot,
            boxShadow: status !== "future" ? `0 0 12px ${dot}` : "none",
          }}
        />
        {!isLast && (
          <div
            className="mt-1 w-px flex-1"
            style={{
              background:
                status === "done"
                  ? "linear-gradient(to bottom,#22D39A,rgba(34,211,154,0.1))"
                  : "linear-gradient(to bottom,rgba(255,255,255,0.08),rgba(255,255,255,0.04))",
              minHeight: 48,
            }}
          />
        )}
      </div>

      <GlassCard
        hover
        className={`mb-6 flex-1 p-5 transition-all duration-300 ${
          status === "near" ? "ring-1 ring-[rgba(255,176,32,0.3)]" : ""
        } ${status === "done" ? "opacity-70" : ""}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-2xl font-bold text-[var(--primary)]">{fmt(milestone.km)}</span>
            <span className="ml-1 text-sm text-muted-foreground">km</span>
          </div>
          {badge}
        </div>

        <div className="mt-4 space-y-2">
          {milestone.services.map((svc) => (
            <div key={svc.name} className="flex items-center justify-between text-sm">
              <span className={status === "done" ? "text-muted-foreground line-through" : "text-foreground"}>
                {svc.name}
              </span>
              <span className="font-mono text-xs text-muted-foreground">R$ {fmt(svc.cost)}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
          <span className="text-xs text-muted-foreground">Custo estimado</span>
          <span className="font-mono font-bold text-[var(--accent)]">R$ {fmtBrl(total)}</span>
        </div>
      </GlassCard>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

function buildInitialCar(): SelectedCar {
  const m = models.find((x) => x.id === "polo") ?? models[0];
  return {
    modelId: m.id,
    brandId: m.brandId,
    brandName: brandMap[m.brandId] ?? m.brandId,
    modelName: m.name,
    year: m.year,
    engine: m.specs?.engine ?? "—",
    fuelType: m.specs?.fuelType ?? "Flex",
    type: m.type,
    color: brandColor(m.brandId),
  };
}

export function Maintenance() {
  const [car, setCar] = useState<SelectedCar>(buildInitialCar);
  const [mileageStr, setMileageStr] = useState(() => String(defaultMileage(buildInitialCar().modelId)));

  function handleCarChange(c: SelectedCar) {
    setCar(c);
    setMileageStr(String(defaultMileage(c.modelId)));
  }

  const current = useMemo(() => {
    const v = parseInt(mileageStr.replace(/\D/g, ""), 10);
    return isNaN(v) ? 0 : v;
  }, [mileageStr]);

  const wearParts = useMemo(() => {
    const defs = wearPartsForFuel(car.fuelType);
    return defs.map((p) => {
      const installKm   = lastInstall(current, p.intervalKm);
      const kmSince     = current - installKm;
      const remaining   = Math.max(0, p.intervalKm - kmSince);
      const lifePercent = Math.max(0, Math.min(100, (remaining / p.intervalKm) * 100));
      const tone: "success" | "warning" | "danger" =
        lifePercent < 25 ? "danger" : lifePercent < 50 ? "warning" : "success";
      const kmToReplace = installKm + p.intervalKm;
      return { ...p, installKm, remaining, lifePercent, tone, kmToReplace };
    });
  }, [car, current]);

  const nextMilestone = BASE_MILESTONES.find((m) => m.km > current);
  const doneCount     = BASE_MILESTONES.filter((m) => current >= m.km).length;
  const nearCount     = BASE_MILESTONES.filter((m) => milestoneStatus(m.km, current) === "near").length;
  const totalCost     = BASE_MILESTONES.reduce((s, m) => s + m.services.reduce((a, b) => a + b.cost, 0), 0);

  const color = car.color;

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GlowField />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-10 sm:px-8">
        <Breadcrumbs
          items={[
            { label: "AUTOHUB", to: "/" },
            { label: "Manutenção" },
          ]}
        />

        <SectionHeading
          eyebrow="PREVENÇÃO"
          title="Manutenção Preventiva"
          description="Acompanhe o histórico, intervalos e custos de manutenção do seu veículo em tempo real."
        />

        {/* Vehicle selector card */}
        <GlassCard className="mt-8 p-6 space-y-5">
          <VehiclePicker selected={car} onChange={handleCarChange} />

          <div className="h-px bg-white/[0.06]" />

          {/* Active vehicle info + mileage input */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl shrink-0"
                style={{ background: `${color}22`, border: `1px solid ${color}55` }}
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ background: color, boxShadow: `0 0 12px ${color}` }}
                />
              </span>
              <div>
                <p className="text-lg font-bold">
                  {car.brandName} {car.modelName}{" "}
                  <span className="text-muted-foreground font-normal">{car.year}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {car.engine} · {car.type}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Quilometragem atual</p>
                <p className="font-mono text-2xl font-bold" style={{ color }}>
                  {fmt(current)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">km</span>
                </p>
              </div>
              <div className="w-44">
                <Input
                  icon={<Gauge size={15} />}
                  placeholder="Km atual"
                  value={mileageStr}
                  onChange={(e) => setMileageStr(e.target.value)}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* KPI row */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="Próxima revisão"
            value={
              nextMilestone ? (
                <span className="font-mono">{fmt(nextMilestone.km)} km</span>
              ) : "—"
            }
            sub={
              nextMilestone
                ? `Faltam ${fmt(nextMilestone.km - current)} km`
                : "Todas concluídas"
            }
            icon={<Calendar size={18} />}
          />
          <StatCard
            label="Itens em dia"
            value={<span className="font-mono text-[var(--success)]">{doneCount}</span>}
            sub={`de ${BASE_MILESTONES.length} revisões`}
            icon={<CheckCircle2 size={18} />}
          />
          <StatCard
            label="Itens de atenção"
            value={
              <span className={`font-mono ${nearCount > 0 ? "text-[var(--warning)]" : "text-muted-foreground"}`}>
                {nearCount}
              </span>
            }
            sub="próximos 5.000 km"
            icon={<AlertTriangle size={18} />}
          />
          <StatCard
            label="Custo estimado total"
            value={<span className="font-mono">R$ {fmt(totalCost)}</span>}
            sub="todas as revisões"
            icon={<CircleDollarSign size={18} />}
          />
        </div>

        {/* Timeline */}
        <div className="mt-10">
          <h2 className="mb-6 text-lg font-bold">
            <span className="text-gradient">Cronograma por Quilometragem</span>
          </h2>
          <div>
            {BASE_MILESTONES.map((m, i) => (
              <MilestoneCard
                key={m.km}
                milestone={m}
                current={current}
                isLast={i === BASE_MILESTONES.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Wear parts checklist */}
        <GlassCard className="mt-10 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">
                <span className="text-gradient">Vida útil dos componentes</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {car.brandName} {car.modelName} · {fmt(current)} km rodados
              </p>
            </div>
            <Wrench size={22} className="text-[var(--primary)]" />
          </div>

          <div className="space-y-5">
            {wearParts.map((p) => (
              <div key={p.name} className="group/row rounded-xl p-4 transition-colors hover:bg-white/[0.03]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className="text-[var(--accent)]">{wearPartIcon(p.name)}</span>
                    {p.name}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>
                      Trocar em:{" "}
                      <span className="font-mono font-semibold text-foreground">{fmt(p.kmToReplace)} km</span>
                    </span>
                    <span>
                      Restam:{" "}
                      <span className="font-mono font-semibold text-foreground">{fmt(p.remaining)} km</span>
                    </span>
                    <span>
                      Custo:{" "}
                      <span className="font-mono font-semibold text-[var(--accent)]">
                        R$ {fmt(p.costEstimate)}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="mt-3">
                  <Progress value={p.lifePercent} tone={p.tone} label="Vida útil restante" />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Valores estimados com base em tabela de referência. Consulte um mecânico homologado para confirmação.
        </p>
      </div>
    </div>
  );
}
