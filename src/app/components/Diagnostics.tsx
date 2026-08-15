import { useState } from "react";
import {
  GlassCard,
  SectionHeading,
  Button,
  Badge,
  StatCard,
  Progress,
  Modal,
  Breadcrumbs,
} from "./ui-kit";
import {
  Cpu,
  Thermometer,
  Zap,
  AlertTriangle,
  Activity,
  BarChart3,
  ChevronRight,
  Scan,
} from "lucide-react";

/* ── Symptom chip data ── */
const ALL_SYMPTOMS = [
  "Luz de injeção acesa",
  "Motor falhando",
  "Fumaça branca no escape",
  "Barulho ao frear",
  "Perda de potência",
  "Consumo elevado",
  "Superaquecimento",
  "Marcha lenta irregular",
  "Direção pesada",
  "Vibração ao acelerar",
  "Partida difícil",
  "Cheiro de queimado",
] as const;

type Symptom = (typeof ALL_SYMPTOMS)[number];

/* ── Fault knowledge base ── */
interface FaultDef {
  name: string;
  system: string;
  description: string;
  causes: string[];
  costRange: string;
  urgency: "Alta" | "Média" | "Baixa";
  weights: Partial<Record<Symptom, number>>;
}

const FAULT_DB: FaultDef[] = [
  {
    name: "Injeção Eletrônica",
    system: "Motor",
    description: "Falha no sistema de injeção de combustível.",
    causes: [
      "Bico injetor entupido ou com defeito",
      "Sensor MAP/MAF com leitura incorreta",
      "Bomba de combustível fraca",
      "ECU com software desatualizado",
    ],
    costRange: "R$ 400 – R$ 2.800",
    urgency: "Alta",
    weights: {
      "Luz de injeção acesa": 9,
      "Motor falhando": 8,
      "Marcha lenta irregular": 7,
      "Perda de potência": 7,
      "Consumo elevado": 6,
      "Partida difícil": 5,
    },
  },
  {
    name: "Sistema de Arrefecimento",
    system: "Arrefecimento",
    description: "Falha no sistema responsável por controlar a temperatura do motor.",
    causes: [
      "Radiador com entupimento ou fissura",
      "Termostato emperrado na posição fechada",
      "Bomba d'água com folga no impulsor",
      "Vazamento de fluido de arrefecimento",
    ],
    costRange: "R$ 300 – R$ 1.800",
    urgency: "Alta",
    weights: {
      Superaquecimento: 10,
      "Fumaça branca no escape": 8,
      "Perda de potência": 4,
      "Consumo elevado": 3,
    },
  },
  {
    name: "Freios",
    system: "Freios",
    description: "Desgaste ou falha nos componentes do sistema de frenagem.",
    causes: [
      "Pastilhas ou lonas desgastadas",
      "Disco de freio empenado",
      "Fluido de freio contaminado ou baixo",
      "Pinça de freio travada",
    ],
    costRange: "R$ 200 – R$ 1.200",
    urgency: "Alta",
    weights: {
      "Barulho ao frear": 10,
      "Vibração ao acelerar": 4,
      "Direção pesada": 2,
    },
  },
  {
    name: "Embreagem",
    system: "Transmissão",
    description: "Desgaste prematuro ou defeito no conjunto de embreagem.",
    causes: [
      "Disco de embreagem desgastado",
      "Plato com ressaltos danificados",
      "Rolamento de pressão com ruído",
      "Cabo ou atuador hidráulico com problema",
    ],
    costRange: "R$ 800 – R$ 2.500",
    urgency: "Média",
    weights: {
      "Marcha lenta irregular": 5,
      "Vibração ao acelerar": 7,
      "Partida difícil": 3,
      "Perda de potência": 5,
    },
  },
  {
    name: "Bateria / Alternador",
    system: "Elétrico",
    description: "Falha na geração ou armazenamento de energia elétrica.",
    causes: [
      "Bateria com vida útil esgotada",
      "Alternador com geração insuficiente",
      "Correia do alternador frouxe ou rompida",
      "Célula interna da bateria com defeito",
    ],
    costRange: "R$ 250 – R$ 1.400",
    urgency: "Média",
    weights: {
      "Partida difícil": 9,
      "Luz de injeção acesa": 4,
      "Marcha lenta irregular": 4,
      "Cheiro de queimado": 3,
    },
  },
  {
    name: "Suspensão",
    system: "Suspensão",
    description: "Componentes de suspensão com folga ou desgaste excessivo.",
    causes: [
      "Amortecedores com vazamento de gás/óleo",
      "Buchas de borracha desgastadas",
      "Terminais de direção com folga",
      "Barra estabilizadora com barulho",
    ],
    costRange: "R$ 350 – R$ 2.200",
    urgency: "Média",
    weights: {
      "Vibração ao acelerar": 8,
      "Direção pesada": 7,
      "Barulho ao frear": 3,
    },
  },
  {
    name: "Sensor de O2",
    system: "Escapamento",
    description: "Sonda lambda com leitura incorreta afetando a mistura ar-combustível.",
    causes: [
      "Sensor lambda envelhecido com resposta lenta",
      "Contaminação por óleo ou aditivos",
      "Fiação com mau contato ou ruptura",
    ],
    costRange: "R$ 180 – R$ 650",
    urgency: "Baixa",
    weights: {
      "Luz de injeção acesa": 6,
      "Consumo elevado": 8,
      "Fumaça branca no escape": 5,
      "Perda de potência": 4,
    },
  },
  {
    name: "Correia Dentada",
    system: "Motor",
    description: "Correia de distribuição com desgaste ou tensão incorreta.",
    causes: [
      "Correia com vida útil vencida",
      "Tensor hidráulico ou mecânico com folga",
      "Rolamento de polia auxiliar desgastado",
      "Falha na troca no prazo do fabricante",
    ],
    costRange: "R$ 600 – R$ 2.000",
    urgency: "Alta",
    weights: {
      "Motor falhando": 6,
      "Partida difícil": 6,
      "Barulho ao frear": 2,
      "Marcha lenta irregular": 4,
      "Perda de potência": 3,
      "Cheiro de queimado": 2,
    },
  },
];

/* ── Compute fault probabilities ── */
interface FaultResult extends FaultDef {
  probability: number; // 0-100
}

function computeFaults(selected: Set<Symptom>): FaultResult[] {
  if (selected.size === 0) return [];

  const scores = FAULT_DB.map((fault) => {
    let score = 0;
    selected.forEach((symptom) => {
      score += fault.weights[symptom] ?? 0;
    });
    return { ...fault, score };
  }).filter((f) => f.score > 0);

  const maxScore = Math.max(...scores.map((f) => f.score), 1);
  const results: FaultResult[] = scores
    .map((f) => ({ ...f, probability: Math.round((f.score / maxScore) * 100) }))
    .sort((a, b) => b.probability - a.probability);

  return results;
}

function progressTone(p: number): "danger" | "warning" | "primary" {
  if (p >= 75) return "danger";
  if (p >= 50) return "warning";
  return "primary";
}

function urgencyTone(u: "Alta" | "Média" | "Baixa"): "high" | "medium" | "low" {
  return u === "Alta" ? "high" : u === "Média" ? "medium" : "low";
}

/* ── Scanner animation ── */
function ScannerAnimation() {
  return (
    <GlassCard className="relative overflow-hidden p-8 flex flex-col items-center justify-center gap-4 min-h-[200px]">
      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 rounded-full opacity-30"
        style={{
          width: 300,
          height: 300,
          background: "radial-gradient(circle, #00D4FF 0%, transparent 70%)",
          animation: "pulse 2s ease-in-out infinite",
        }}
      />
      {/* Scanning bar */}
      <div className="relative w-full max-w-sm h-32 rounded-xl overflow-hidden border border-[rgba(0,212,255,0.2)] bg-[rgba(0,212,255,0.03)]">
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: 3,
            background: "linear-gradient(90deg, transparent, #00D4FF, transparent)",
            boxShadow: "0 0 16px 4px #00D4FF",
            animation: "scanBar 1.4s ease-in-out infinite",
          }}
        />
        {/* horizontal grid lines */}
        {[20, 40, 60, 80].map((top) => (
          <div
            key={top}
            className="absolute left-0 right-0 border-t border-[rgba(0,212,255,0.08)]"
            style={{ top: `${top}%` }}
          />
        ))}
      </div>
      <p className="text-sm text-[var(--accent)] font-mono tracking-widest animate-pulse">
        ANALISANDO SINTOMAS...
      </p>
      <style>{`
        @keyframes scanBar {
          0% { top: 0; }
          50% { top: calc(100% - 3px); }
          100% { top: 0; }
        }
      `}</style>
    </GlassCard>
  );
}

/* ── Detail Modal ── */
function FaultModal({
  fault,
  open,
  onClose,
}: {
  fault: FaultResult | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!fault) return null;
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        <span className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-[var(--accent)]" />
          {fault.name}
        </span>
      }
      footer={
        <Button variant="secondary" size="sm" onClick={onClose}>
          Fechar
        </Button>
      }
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone={urgencyTone(fault.urgency)}>Urgência: {fault.urgency}</Badge>
          <Badge tone="accent">{fault.system}</Badge>
          <span className="font-mono text-2xl font-bold text-[var(--accent)]">
            {fault.probability}%
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{fault.description}</p>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Causas prováveis
          </p>
          <ul className="space-y-1.5">
            {fault.causes.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <ChevronRight size={14} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-white/[0.03] p-4">
          <p className="text-xs text-muted-foreground mb-1">Custo estimado de reparo</p>
          <p className="font-mono text-xl font-bold text-foreground">{fault.costRange}</p>
        </div>
      </div>
    </Modal>
  );
}

/* ══ MAIN COMPONENT ══ */
export function Diagnostics() {
  const [selected, setSelected] = useState<Set<Symptom>>(new Set());
  const [scanning, setScanning] = useState(false);
  const [faults, setFaults] = useState<FaultResult[]>([]);
  const [hasScanned, setHasScanned] = useState(false);
  const [modalFault, setModalFault] = useState<FaultResult | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  function toggleSymptom(s: Symptom) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });
    // reset scan if user changes symptoms after scanning
    if (hasScanned) {
      setHasScanned(false);
      setFaults([]);
    }
  }

  function handleScan() {
    if (selected.size === 0) return;
    setScanning(true);
    setHasScanned(false);
    setFaults([]);
    setTimeout(() => {
      const results = computeFaults(selected);
      setFaults(results);
      setScanning(false);
      setHasScanned(true);
    }, 1600);
  }

  const avgConfidence =
    faults.length > 0
      ? Math.round(faults.reduce((s, f) => s + f.probability, 0) / faults.length)
      : 0;

  return (
    <div className="relative min-h-screen space-y-10 pb-20">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div
          className="glow-orb"
          style={{ width: 500, height: 500, left: -120, top: -80, background: "#3B6EFF" }}
        />
        <div
          className="glow-orb"
          style={{ width: 380, height: 380, right: 0, top: 120, background: "#00D4FF", opacity: 0.22 }}
        />
      </div>

      <Breadcrumbs items={[{ label: "AutoHub", to: "/" }, { label: "Diagnóstico IA" }]} />

      <SectionHeading
        eyebrow="INTELIGÊNCIA ARTIFICIAL"
        title="Central de Diagnóstico IA"
        description="Selecione os sintomas do veículo e deixe a IA identificar as prováveis falhas com análise probabilística."
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Sintomas Selecionados"
          value={<span className="font-mono">{selected.size}</span>}
          sub="de 12 disponíveis"
          icon={<Activity size={18} />}
        />
        <StatCard
          label="Falhas Detectadas"
          value={<span className="font-mono">{faults.length}</span>}
          sub={hasScanned ? "após escaneamento" : "aguardando scan"}
          icon={<AlertTriangle size={18} />}
        />
        <StatCard
          label="Confiança Média"
          value={<span className="font-mono">{hasScanned ? `${avgConfidence}%` : "—"}</span>}
          sub={hasScanned ? "probabilidade acumulada" : "aguardando scan"}
          icon={<BarChart3 size={18} />}
        />
      </div>

      {/* Symptom selection */}
      <GlassCard className="p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-1">
              Seleção de Sintomas
            </p>
            <p className="text-sm text-muted-foreground">
              Clique nos sintomas que o veículo está apresentando
            </p>
          </div>
          {selected.size > 0 && (
            <button
              className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
              onClick={() => {
                setSelected(new Set());
                setHasScanned(false);
                setFaults([]);
              }}
            >
              Limpar tudo
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {ALL_SYMPTOMS.map((symptom) => {
            const isSelected = selected.has(symptom);
            return (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={[
                  "rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200",
                  isSelected
                    ? "border-[rgba(0,212,255,0.5)] bg-[rgba(0,212,255,0.14)] text-[#7EE9FF] shadow-[0_0_12px_0_rgba(0,212,255,0.25)]"
                    : "border-border bg-white/[0.04] text-muted-foreground hover:border-[rgba(59,110,255,0.4)] hover:text-foreground hover:bg-white/[0.07]",
                ].join(" ")}
              >
                {isSelected && <span className="mr-1.5">✓</span>}
                {symptom}
              </button>
            );
          })}
        </div>

        <div className="flex justify-end pt-2">
          <Button
            variant="primary"
            size="lg"
            icon={<Scan size={18} />}
            loading={scanning}
            disabled={selected.size === 0}
            onClick={handleScan}
          >
            {scanning ? "Escaneando..." : "Escanear Veículo"}
          </Button>
        </div>
      </GlassCard>

      {/* Scanner animation */}
      {scanning && <ScannerAnimation />}

      {/* Results */}
      {!scanning && hasScanned && (
        <div className="space-y-6">
          {faults.length === 0 ? (
            <GlassCard className="p-10 text-center">
              <Cpu size={40} className="mx-auto mb-4 text-[var(--accent)] opacity-50" />
              <p className="text-muted-foreground">
                Nenhuma falha identificada com os sintomas selecionados.
              </p>
            </GlassCard>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  ● FALHAS PROVÁVEIS
                </span>
                <span className="text-xs text-muted-foreground">
                  ordenadas por probabilidade
                </span>
              </div>

              <div className="space-y-4">
                {faults.map((fault, idx) => {
                  const tone = progressTone(fault.probability);
                  return (
                    <GlassCard
                      key={fault.name}
                      hover
                      className="p-5 flex flex-col gap-4 sm:flex-row sm:items-center"
                    >
                      {/* Rank indicator */}
                      <div className="flex shrink-0 h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] border border-border">
                        <span className="font-mono text-lg font-bold text-muted-foreground">
                          #{idx + 1}
                        </span>
                      </div>

                      {/* Main info */}
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-semibold">{fault.name}</span>
                          <Badge tone="accent">{fault.system}</Badge>
                          <Badge tone={urgencyTone(fault.urgency)}>
                            Urgência: {fault.urgency}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{fault.description}</p>
                        <Progress
                          value={fault.probability}
                          tone={tone}
                          label="Probabilidade"
                        />
                      </div>

                      {/* Probability + action */}
                      <div className="flex shrink-0 flex-col items-end gap-3">
                        <span
                          className={[
                            "font-mono text-3xl font-bold",
                            tone === "danger"
                              ? "text-[#FF98A2]"
                              : tone === "warning"
                              ? "text-[#FFD27A]"
                              : "text-[#9FC0FF]",
                          ].join(" ")}
                        >
                          {fault.probability}%
                        </span>
                        <Button
                          variant="secondary"
                          size="sm"
                          icon={<ChevronRight size={14} />}
                          onClick={() => {
                            setModalFault(fault);
                            setModalOpen(true);
                          }}
                        >
                          Ver detalhes
                        </Button>
                      </div>
                    </GlassCard>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Empty state — no scan yet */}
      {!scanning && !hasScanned && (
        <GlassCard className="p-12 flex flex-col items-center gap-4 text-center">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl"
            style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)" }}
          >
            <Cpu size={36} style={{ color: "var(--accent)" }} />
          </div>
          <p className="text-lg font-semibold">Selecione os sintomas</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Escolha um ou mais sintomas acima e pressione "Escanear Veículo" para a IA identificar as falhas prováveis.
          </p>
        </GlassCard>
      )}

      <FaultModal
        fault={modalFault}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
