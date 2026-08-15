import { useState } from "react";
import { useLocation } from "react-router";
import { Calculator, DollarSign, AlertCircle, Receipt, Percent } from "lucide-react";
import {
  GlassCard,
  SectionHeading,
  Badge,
  Button,
  Input,
  Progress,
  useToast,
} from "./ui-kit";

interface TaxResult {
  ipi: number;
  icms: number;
  ipva: number;
  licensing: number;
  insurance: number;
  total: number;
}

export function TaxCalculator() {
  const location = useLocation();
  const prefilledModel = location.state?.model;
  const { push } = useToast();

  const [vehiclePrice, setVehiclePrice] = useState<string>(
    prefilledModel?.price ? String(prefilledModel.price) : ""
  );
  const [vehicleType, setVehicleType] = useState(prefilledModel?.type || "Sedan");
  const [state, setState] = useState("SP");
  const [result, setResult] = useState<TaxResult | null>(null);
  const [loading, setLoading] = useState(false);

  const calculateTaxes = () => {
    const price = Number(vehiclePrice);
    if (!price || price <= 0) return;

    setLoading(true);

    const ipiRate = vehicleType.includes("Elétrico") ? 0 : 0.1;
    const icmsRate = state === "SP" ? 0.18 : 0.17;
    const ipvaRate = vehicleType.includes("Elétrico") ? 0.02 : 0.04;

    const ipi = price * ipiRate;
    const icms = price * icmsRate;
    const ipva = price * ipvaRate;
    const licensing = 150;
    const insurance = price * 0.03;
    const total = ipi + icms + ipva + licensing + insurance;

    setTimeout(() => {
      setResult({ ipi, icms, ipva, licensing, insurance, total });
      setLoading(false);
      push({ tone: "success", message: "Impostos calculados com sucesso!" });
    }, 400);
  };

  const fmt = (n: number) =>
    n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const taxRows: { label: string; key: keyof TaxResult; shortLabel: string }[] = [
    { label: "IPI — Imposto sobre Produtos Industrializados", shortLabel: "IPI", key: "ipi" },
    { label: "ICMS — Imposto sobre Circulação de Mercadorias", shortLabel: "ICMS", key: "icms" },
    { label: "IPVA — Imposto sobre Veículo Automotor", shortLabel: "IPVA", key: "ipva" },
    { label: "Licenciamento anual", shortLabel: "Licenciamento", key: "licensing" },
    { label: "Seguro obrigatório (estimado)", shortLabel: "Seguro", key: "insurance" },
  ];

  return (
    <div className="relative max-w-5xl mx-auto space-y-8">
      <SectionHeading
        eyebrow="SIMULADOR"
        title="Calculadora de Impostos"
        description="Estime todos os impostos e taxas relacionados à aquisição do seu veículo no Brasil."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input card */}
        <GlassCard className="p-6 space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(59,110,255,0.12)] text-[var(--primary)]">
              <Calculator size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Dados do Veículo
              </p>
              <h3 className="text-base font-bold text-foreground">Configuração</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">
                Valor do Veículo (R$)
              </label>
              <Input
                icon={<DollarSign size={16} />}
                type="number"
                value={vehiclePrice}
                onChange={(e) => setVehiclePrice(e.target.value)}
                placeholder="Ex: 100.000"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Tipo de Veículo</label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full rounded-xl border border-border bg-[var(--input)] text-foreground px-4 h-11 focus:outline-none focus:border-[rgba(59,110,255,0.5)] focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]"
              >
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Pickup">Pickup</option>
                <option value="Esportivo">Esportivo</option>
                <option value="Sedan Elétrico">Sedan Elétrico</option>
                <option value="SUV Elétrico">SUV Elétrico</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-muted-foreground">Estado</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl border border-border bg-[var(--input)] text-foreground px-4 h-11 focus:outline-none focus:border-[rgba(59,110,255,0.5)] focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]"
              >
                <option value="SP">São Paulo</option>
                <option value="RJ">Rio de Janeiro</option>
                <option value="MG">Minas Gerais</option>
                <option value="RS">Rio Grande do Sul</option>
                <option value="PR">Paraná</option>
                <option value="SC">Santa Catarina</option>
                <option value="BA">Bahia</option>
                <option value="DF">Distrito Federal</option>
              </select>
            </div>

            <div className="flex gap-3 pt-1">
              <Badge tone={vehicleType.includes("Elétrico") ? "accent" : "neutral"}>
                {vehicleType}
              </Badge>
              <Badge tone="primary">{state}</Badge>
            </div>

            <Button
              variant="primary"
              size="lg"
              loading={loading}
              icon={<Calculator size={18} />}
              onClick={calculateTaxes}
              disabled={!vehiclePrice || Number(vehiclePrice) <= 0}
              className="w-full"
            >
              Calcular impostos
            </Button>
          </div>
        </GlassCard>

        {/* Results card */}
        {result ? (
          <GlassCard className="p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(34,211,154,0.12)] text-[#22D39A]">
                <Receipt size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Resultado
                </p>
                <h3 className="text-base font-bold text-foreground">Breakdown de Impostos</h3>
              </div>
            </div>

            {/* Total highlight */}
            <div className="rounded-2xl border border-[rgba(59,110,255,0.2)] bg-[rgba(59,110,255,0.06)] p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                Total em Impostos
              </p>
              <p className="font-mono text-3xl font-bold text-gradient">
                R$ {fmt(result.total)}
              </p>
            </div>

            {/* Tax rows */}
            <div className="space-y-3">
              {taxRows.map(({ label, shortLabel, key }) => {
                const value = result[key];
                const pct = result.total > 0 ? (value / result.total) * 100 : 0;
                return (
                  <div key={key} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-muted-foreground leading-snug flex-1 min-w-0 truncate" title={label}>
                        {label}
                      </span>
                      <span className="font-mono text-sm font-semibold text-foreground shrink-0">
                        R$ {fmt(value)}
                      </span>
                    </div>
                    <Progress value={pct} tone="primary" />
                  </div>
                );
              })}
            </div>
          </GlassCard>
        ) : (
          <GlassCard className="flex flex-col items-center justify-center py-16 text-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] text-muted-foreground">
              <Percent size={32} />
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">Aguardando cálculo</p>
              <p className="text-sm text-muted-foreground max-w-[220px]">
                Preencha os dados e clique em "Calcular impostos" para ver o resultado.
              </p>
            </div>
          </GlassCard>
        )}
      </div>

      {/* Disclaimer */}
      <GlassCard className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(255,176,32,0.12)] text-[#FFB020]">
            <AlertCircle size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground mb-1">Aviso importante</p>
            <p className="text-sm text-muted-foreground">
              Os valores calculados são estimativas baseadas em alíquotas médias e podem variar de
              acordo com legislação específica, município, ano do veículo e outros fatores. Consulte
              sempre um contador ou órgão oficial para valores exatos.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
