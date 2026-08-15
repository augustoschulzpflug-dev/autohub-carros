import { useState } from "react";
import {
  Palette,
  Type,
  Square,
  Tag,
  FormInput,
  Bell,
  BarChart3,
  Navigation,
  Zap,
  Car,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  GlowField,
  GlassCard,
  SectionHeading,
  Button,
  Badge,
  StatCard,
  Progress,
  Input,
  Tabs,
  Breadcrumbs,
  Avatar,
  Modal,
  Tooltip,
  Toggle,
  useToast,
} from "./ui-kit";

/* ─────────────────────────────────────────────────────────────
   Color tokens
───────────────────────────────────────────────────────────── */

const COLOR_TOKENS = [
  { name: "Background", hex: "#07090E", var: "--background" },
  { name: "Card", hex: "#0D1117", var: "--card" },
  { name: "Primary", hex: "#3B6EFF", var: "--primary" },
  { name: "Accent / Cyan", hex: "#00D4FF", var: "--accent" },
  { name: "Success", hex: "#22D39A", var: "--success" },
  { name: "Warning", hex: "#FFB020", var: "--warning" },
  { name: "Danger", hex: "#FF4D5E", var: "--destructive" },
  { name: "Foreground", hex: "#F3F6FC", var: "--foreground" },
  { name: "Muted", hex: "#64748B", var: "--muted-foreground" },
  { name: "Border", hex: "#1E2430", var: "--border" },
];

/* ─────────────────────────────────────────────────────────────
   Typography samples
───────────────────────────────────────────────────────────── */

const TYPO_SCALE = [
  { label: "Display / H1", usage: "Page titles", size: "text-4xl font-bold", sample: "Manutenção Preventiva" },
  { label: "H2", usage: "Section headings", size: "text-2xl font-bold", sample: "Cronograma do Veículo" },
  { label: "H3", usage: "Card headings", size: "text-xl font-semibold", sample: "Volkswagen Polo 2024" },
  { label: "Body", usage: "Default copy", size: "text-base", sample: "Acompanhe o histórico e os intervalos de manutenção do seu veículo em tempo real com precisão." },
  { label: "Caption", usage: "Labels, hints", size: "text-xs text-muted-foreground", sample: "Atualizado em 17 de julho de 2026" },
];

/* ─────────────────────────────────────────────────────────────
   Table mock data
───────────────────────────────────────────────────────────── */

const TABLE_ROWS = [
  { id: 1, vehicle: "VW Polo 2024", service: "Troca de óleo", date: "12/07/2026", km: "32.500", status: "Concluído", cost: "R$ 320" },
  { id: 2, vehicle: "VW Polo 2024", service: "Filtro de ar", date: "12/07/2026", km: "32.500", status: "Concluído", cost: "R$ 150" },
  { id: 3, vehicle: "BMW X3 2023", service: "Pastilhas de freio", date: "08/07/2026", km: "48.200", status: "Agendado", cost: "R$ 680" },
  { id: 4, vehicle: "BMW X3 2023", service: "Revisão 50k", date: "15/07/2026", km: "50.000", status: "Em breve", cost: "R$ 1.800" },
  { id: 5, vehicle: "Porsche 911", service: "Correia dentada", date: "01/06/2026", km: "21.000", status: "Concluído", cost: "R$ 3.200" },
  { id: 6, vehicle: "Porsche 911", service: "Alinhamento", date: "20/06/2026", km: "22.500", status: "Concluído", cost: "R$ 380" },
  { id: 7, vehicle: "Tesla Model 3", service: "Fluido de freio", date: "10/07/2026", km: "61.000", status: "Em breve", cost: "R$ 190" },
  { id: 8, vehicle: "Tesla Model 3", service: "Revisão anual", date: "30/07/2026", km: "65.000", status: "Agendado", cost: "R$ 520" },
  { id: 9, vehicle: "Toyota Corolla", service: "Velas de ignição", date: "05/07/2026", km: "29.800", status: "Concluído", cost: "R$ 380" },
  { id: 10, vehicle: "Toyota Corolla", service: "Pneus (4 un)", date: "22/07/2026", km: "31.000", status: "Agendado", cost: "R$ 2.400" },
  { id: 11, vehicle: "Honda Civic", service: "Bateria", date: "18/07/2026", km: "58.000", status: "Em breve", cost: "R$ 680" },
  { id: 12, vehicle: "Honda Civic", service: "Arrefecimento", date: "25/07/2026", km: "60.000", status: "Agendado", cost: "R$ 280" },
];

const PAGE_SIZE = 5;

const statusBadge = (status: string) => {
  if (status === "Concluído") return <Badge tone="success">{status}</Badge>;
  if (status === "Em breve") return <Badge tone="warning">{status}</Badge>;
  return <Badge tone="neutral">{status}</Badge>;
};

/* ─────────────────────────────────────────────────────────────
   Section wrapper
───────────────────────────────────────────────────────────── */

function DSSection({ id, title, icon, children }: { id: string; title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(59,110,255,0.14)] text-[var(--primary)]">
          {icon}
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export function DesignSystem() {
  // Tabs state
  const [activeTab, setActiveTab] = useState("overview");

  // Toggle state
  const [toggleA, setToggleA] = useState(true);
  const [toggleB, setToggleB] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);

  // Table pagination
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(TABLE_ROWS.length / PAGE_SIZE);
  const pageRows = TABLE_ROWS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  // Toast
  const toast = useToast();

  // Select state
  const [selectVal, setSelectVal] = useState("polo");

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Hero glow */}
      <div className="relative overflow-hidden">
        <GlowField />
        <div className="relative z-10 mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-8">
          <Breadcrumbs
            items={[
              { label: "AUTOHUB", to: "/" },
              { label: "Design System" },
            ]}
          />

          {/* ── Hero ── */}
          <SectionHeading
            eyebrow="FUNDAÇÃO"
            title="Design System"
            description="O AUTOHUB Design System é a camada de linguagem visual do produto — tokens, componentes e padrões de interação que garantem consistência, acessibilidade e excelência estética em toda a plataforma."
          />

          <div className="mt-6 flex flex-wrap gap-3">
            <Badge tone="primary" icon={<Zap size={12} />}>React + Tailwind v4</Badge>
            <Badge tone="accent">Dark-first</Badge>
            <Badge tone="success">Acessível</Badge>
            <Badge tone="neutral">Typeface: Inter + JetBrains Mono</Badge>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-14 px-4 pb-20 sm:px-8">

        {/* ═══════════════════════════════════════════════════
            1. COLOR TOKENS
        ═══════════════════════════════════════════════════ */}
        <DSSection id="colors" title="Color Tokens" icon={<Palette size={18} />}>
          <GlassCard className="p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {COLOR_TOKENS.map((t) => (
                <div key={t.var} className="group flex flex-col gap-2">
                  <div
                    className="h-16 w-full rounded-xl border border-white/[0.06] transition-transform group-hover:scale-105"
                    style={{ background: t.hex }}
                  />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{t.hex}</p>
                    <p className="font-mono text-[10px] text-muted-foreground opacity-60">{t.var}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Gradient showcase */}
            <div className="mt-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Gradients</p>
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[160px]">
                  <div className="h-10 rounded-xl accent-gradient" />
                  <p className="mt-1 font-mono text-xs text-muted-foreground">accent-gradient (Primary → Cyan)</p>
                </div>
                <div className="flex-1 min-w-[160px]">
                  <div className="h-10 rounded-xl" style={{ background: "linear-gradient(90deg,#22D39A,#00D4FF)" }} />
                  <p className="mt-1 font-mono text-xs text-muted-foreground">Success gradient</p>
                </div>
                <div className="flex-1 min-w-[160px]">
                  <div className="h-10 rounded-xl" style={{ background: "linear-gradient(90deg,#FF4D5E,#FF7A45)" }} />
                  <p className="mt-1 font-mono text-xs text-muted-foreground">Danger gradient</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            2. TYPOGRAPHY
        ═══════════════════════════════════════════════════ */}
        <DSSection id="typography" title="Typography Scale" icon={<Type size={18} />}>
          <GlassCard className="divide-y divide-white/[0.04] p-6">
            {TYPO_SCALE.map((t) => (
              <div key={t.label} className="flex flex-col gap-1 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6">
                <div className="w-32 shrink-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">{t.label}</p>
                  <p className="text-[10px] text-muted-foreground">{t.usage}</p>
                </div>
                <p className={`flex-1 ${t.size}`}>{t.sample}</p>
              </div>
            ))}

            {/* Mono sample */}
            <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6">
              <div className="w-32 shrink-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">Mono</p>
                <p className="text-[10px] text-muted-foreground">Numbers, code</p>
              </div>
              <p className="flex-1 font-mono text-2xl font-bold text-[var(--primary)]">32.500 km · R$ 1.280,00</p>
            </div>
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            3. BUTTONS
        ═══════════════════════════════════════════════════ */}
        <DSSection id="buttons" title="Buttons" icon={<Square size={18} />}>
          <GlassCard className="space-y-6 p-6">
            {/* Variants × sizes */}
            {(["primary", "secondary", "ghost", "danger"] as const).map((variant) => (
              <div key={variant}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{variant}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant={variant} size="sm">Small</Button>
                  <Button variant={variant} size="md">Medium</Button>
                  <Button variant={variant} size="lg">Large</Button>
                  <Button variant={variant} size="md" icon={<Car size={16} />}>Com ícone</Button>
                  <Button variant={variant} size="md" loading>Carregando</Button>
                  <Button variant={variant} size="md" disabled>Desabilitado</Button>
                </div>
              </div>
            ))}
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            4. BADGES
        ═══════════════════════════════════════════════════ */}
        <DSSection id="badges" title="Badges" icon={<Tag size={18} />}>
          <GlassCard className="p-6">
            <div className="mb-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Status</p>
              <div className="flex flex-wrap gap-3">
                <Badge tone="neutral">Neutral</Badge>
                <Badge tone="primary">Primary</Badge>
                <Badge tone="accent">Accent</Badge>
                <Badge tone="success">Success</Badge>
                <Badge tone="warning">Warning</Badge>
                <Badge tone="danger">Danger</Badge>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Severity</p>
              <div className="flex flex-wrap gap-3">
                <Badge tone="high">Alta prioridade</Badge>
                <Badge tone="medium">Média prioridade</Badge>
                <Badge tone="low">Baixa prioridade</Badge>
              </div>
            </div>
            <div className="mt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Com ícones</p>
              <div className="flex flex-wrap gap-3">
                <Badge tone="success" icon={<Car size={12} />}>Veículo em dia</Badge>
                <Badge tone="warning" icon={<Car size={12} />}>Revisão próxima</Badge>
                <Badge tone="danger" icon={<Car size={12} />}>Atenção urgente</Badge>
              </div>
            </div>
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            5. FORM CONTROLS
        ═══════════════════════════════════════════════════ */}
        <DSSection id="forms" title="Form Controls" icon={<FormInput size={18} />}>
          <GlassCard className="space-y-6 p-6">
            {/* Inputs */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Input</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input placeholder="Buscar veículo..." />
                <Input icon={<Car size={16} />} placeholder="Placa do veículo" />
                <Input icon={<Car size={16} />} placeholder="Campo de foco" defaultValue="ABC-1234" />
                <Input placeholder="Desabilitado" disabled />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Focus: <span className="font-mono">border-[rgba(59,110,255,0.5)]</span> + ring <span className="font-mono">ring-[rgba(59,110,255,0.25)]</span>
              </p>
            </div>

            {/* Select */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Select</p>
              <select
                value={selectVal}
                onChange={(e) => setSelectVal(e.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-[var(--input)] px-4 text-foreground transition-all focus:border-[rgba(59,110,255,0.5)] focus:outline-none focus:ring-2 focus:ring-[rgba(59,110,255,0.25)] sm:w-64"
              >
                <option value="polo">Volkswagen Polo 2024</option>
                <option value="bmw">BMW X3 2023</option>
                <option value="porsche">Porsche 911</option>
                <option value="tesla">Tesla Model 3</option>
              </select>
            </div>

            {/* Toggles */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Toggle</p>
              <div className="flex flex-wrap gap-6">
                <Toggle checked={toggleA} onChange={setToggleA} label="Notificações ativas" />
                <Toggle checked={toggleB} onChange={setToggleB} label="Modo offline" />
              </div>
            </div>
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            6. FEEDBACK & OVERLAY
        ═══════════════════════════════════════════════════ */}
        <DSSection id="feedback" title="Feedback & Overlay" icon={<Bell size={18} />}>
          <GlassCard className="space-y-6 p-6">
            {/* Modal */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Modal</p>
              <Button variant="secondary" onClick={() => setModalOpen(true)}>
                Abrir Modal
              </Button>
              <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Confirmar revisão"
                footer={
                  <>
                    <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
                      Cancelar
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
                      Confirmar
                    </Button>
                  </>
                }
              >
                <p className="text-muted-foreground">
                  Deseja confirmar o agendamento da revisão dos 40.000 km para o Volkswagen Polo 2024?
                  O custo estimado é de{" "}
                  <span className="font-mono font-bold text-[var(--accent)]">R$ 970,00</span>.
                </p>
              </Modal>
            </div>

            {/* Toasts */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Toast</p>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toast.push({ message: "Revisão agendada com sucesso!", tone: "success" })}
                >
                  Toast success
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toast.push({ message: "Falha ao sincronizar dados.", tone: "error" })}
                >
                  Toast error
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toast.push({ message: "Revisão se aproxima em 500 km.", tone: "warning" })}
                >
                  Toast warning
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => toast.push({ message: "Backup de dados realizado.", tone: "info" })}
                >
                  Toast info
                </Button>
              </div>
            </div>

            {/* Tooltip */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tooltip</p>
              <div className="flex flex-wrap gap-4">
                <Tooltip label="Volkswagen Polo 2024 · 1.0 TSI Flex">
                  <Button variant="secondary" size="sm" icon={<Car size={15} />}>
                    Hover para detalhe
                  </Button>
                </Tooltip>
                <Tooltip label="Próxima revisão: 40.000 km">
                  <Badge tone="warning">Em breve</Badge>
                </Tooltip>
              </div>
            </div>
          </GlassCard>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            7. DATA DISPLAY
        ═══════════════════════════════════════════════════ */}
        <DSSection id="data" title="Data Display" icon={<BarChart3 size={18} />}>
          <div className="space-y-6">
            {/* StatCards */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">StatCard</p>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCard
                  label="Revisões concluídas"
                  value={<span className="font-mono">24</span>}
                  sub="desde 2021"
                  icon={<Car size={18} />}
                  trend={{ value: "+3 este mês", positive: true }}
                />
                <StatCard
                  label="Km totais rodados"
                  value={<span className="font-mono">32.500</span>}
                  sub="km"
                  icon={<Car size={18} />}
                />
                <StatCard
                  label="Custo acumulado"
                  value={<span className="font-mono">R$ 8.420</span>}
                  sub="último ano"
                  icon={<Car size={18} />}
                  trend={{ value: "12% vs anterior", positive: false }}
                />
                <StatCard
                  label="Veículos ativos"
                  value={<span className="font-mono">5</span>}
                  sub="na garagem"
                  icon={<Car size={18} />}
                />
              </div>
            </div>

            {/* Progress bars */}
            <GlassCard className="p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Progress</p>
              <div className="space-y-4">
                <Progress value={82} tone="primary" label="Primary — Óleo do motor" />
                <Progress value={65} tone="success" label="Success — Filtro de ar" />
                <Progress value={38} tone="warning" label="Warning — Pastilhas de freio" />
                <Progress value={12} tone="danger" label="Danger — Correia dentada" />
              </div>
            </GlassCard>

            {/* Avatars */}
            <GlassCard className="p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Avatar</p>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar name="Carlos Mendes" />
                <Avatar name="Ana Beatriz" />
                <Avatar name="Ricardo Fonseca" className="h-12 w-12 text-base" />
                <Avatar name="Luísa Costa" className="h-8 w-8 text-xs" />
                <div className="flex -space-x-3">
                  {["Carlos M", "Ana B", "Ricardo F", "Luísa C"].map((n) => (
                    <Avatar key={n} name={n} className="h-10 w-10 ring-2 ring-[var(--background)]" />
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Table with pagination */}
            <GlassCard className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">
                <p className="font-semibold">Histórico de serviços</p>
                <Badge tone="neutral">{TABLE_ROWS.length} registros</Badge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      {["Veículo", "Serviço", "Data", "Km", "Status", "Custo"].map((h) => (
                        <th
                          key={h}
                          className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-muted-foreground"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-white/[0.04] transition-colors last:border-0 hover:bg-white/[0.03]"
                      >
                        <td className="px-4 py-3 font-medium">{row.vehicle}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.service}</td>
                        <td className="px-4 py-3 font-mono text-xs">{row.date}</td>
                        <td className="px-4 py-3 font-mono text-xs">{row.km}</td>
                        <td className="px-4 py-3">{statusBadge(row.status)}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--accent)]">{row.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4">
                <p className="text-xs text-muted-foreground">
                  Mostrando {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, TABLE_ROWS.length)} de {TABLE_ROWS.length}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                        i === page
                          ? "accent-gradient text-white"
                          : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={page === totalPages - 1}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </DSSection>

        {/* ═══════════════════════════════════════════════════
            8. NAVIGATION
        ═══════════════════════════════════════════════════ */}
        <DSSection id="navigation" title="Navigation" icon={<Navigation size={18} />}>
          <GlassCard className="space-y-6 p-6">
            {/* Breadcrumbs */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Breadcrumbs</p>
              <Breadcrumbs
                items={[
                  { label: "AUTOHUB", to: "/" },
                  { label: "Garagem", to: "/" },
                  { label: "Volkswagen Polo 2024", to: "/" },
                  { label: "Manutenção" },
                ]}
              />
            </div>

            {/* Tabs */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tabs</p>
              <Tabs
                tabs={[
                  { id: "overview", label: "Visão geral", icon: <Car size={15} /> },
                  { id: "history", label: "Histórico", icon: <Car size={15} /> },
                  { id: "schedule", label: "Agenda", icon: <Car size={15} /> },
                  { id: "costs", label: "Custos", icon: <Car size={15} /> },
                ]}
                active={activeTab}
                onChange={setActiveTab}
              />
              <div className="mt-4 rounded-xl border border-white/[0.06] p-4 text-sm text-muted-foreground">
                Conteúdo da aba:{" "}
                <span className="font-semibold text-foreground capitalize">{activeTab}</span>
              </div>
            </div>
          </GlassCard>
        </DSSection>

        {/* Footer */}
        <div className="border-t border-white/[0.06] pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            AUTOHUB Design System · versão 1.0 · React + Tailwind v4
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground opacity-60">
            Tesla / Apple / Porsche aesthetic — dark-first, premium, precise
          </p>
        </div>
      </div>
    </div>
  );
}
