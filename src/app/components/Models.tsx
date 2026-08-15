import { useParams, Link } from "react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Tag,
  ExternalLink,
  Search,
  Globe,
  Layers,
  TrendingUp,
  Car,
  Info,
} from "lucide-react";
import { brands, models } from "../data/carData";
import type { CarModel } from "../data/carData";
import {
  GlassCard,
  SectionHeading,
  Breadcrumbs,
  Button,
  Badge,
  StatCard,
  Input,
  Avatar,
} from "./ui-kit";

/* ── Helpers ──────────────────────────────────────────────────────── */

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function formatBRLCompact(value: number): string {
  if (value >= 1_000_000) return `R$ ${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `R$ ${(value / 1_000).toFixed(0)}k`;
  return formatBRL(value);
}

function modelTypeTone(type: string): "primary" | "accent" | "high" | "neutral" | "success" {
  const t = type.toLowerCase();
  if (t.includes("elétrico") || t.includes("eletrico")) return "accent";
  if (t.includes("esportivo") || t.includes("superesportivo")) return "high";
  if (t.includes("suv") || t.includes("sedan")) return "primary";
  if (t.includes("híbrido") || t.includes("hibrido")) return "success";
  return "neutral";
}

/* ── Not found state ─────────────────────────────────────────────── */
function BrandNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(255,77,94,0.1)] text-[var(--destructive)]">
        <Car size={32} />
      </div>
      <div>
        <h2 className="mb-2 text-2xl font-bold text-foreground">Marca não encontrada</h2>
        <p className="text-muted-foreground">Esta marca não existe no nosso catálogo.</p>
      </div>
      <Link to="/brands">
        <Button variant="secondary" icon={<ArrowLeft size={16} />}>
          Voltar para Marcas
        </Button>
      </Link>
    </div>
  );
}

/* ── Model card ──────────────────────────────────────────────────── */
function ModelCard({ model }: { model: CarModel }) {
  return (
    <GlassCard hover className="flex flex-col gap-4 p-5">
      {/* Top: name + type badge */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold leading-snug text-foreground">{model.name}</h3>
        <Badge tone={modelTypeTone(model.type)} className="shrink-0">
          {model.type}
        </Badge>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Calendar size={12} className="text-[var(--primary)]" />
          <span>{model.year}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Tag size={12} className="text-[var(--primary)]" />
          <span>{model.type}</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-center gap-2 rounded-xl border border-border bg-white/[0.03] px-3 py-2.5">
        <DollarSign size={14} className="shrink-0 text-[var(--accent)]" />
        <span className="font-mono text-base font-bold text-foreground">
          {formatBRL(model.price)}
        </span>
      </div>

      {/* Source / updated */}
      {(model.priceSource || model.lastUpdated) && (
        <div className="flex items-start gap-1.5 rounded-lg border border-border bg-white/[0.02] px-3 py-2 text-xs text-muted-foreground">
          <Info size={11} className="mt-0.5 shrink-0" />
          <div className="space-y-0.5">
            {model.priceSource && <div>Fonte: {model.priceSource}</div>}
            {model.lastUpdated && <div>Atualizado: {model.lastUpdated}</div>}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex flex-col gap-2 border-t border-border pt-3">
        <Link
          to="/tax-calculator"
          state={{ model }}
          className="flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] transition-opacity hover:opacity-80"
        >
          <span>Calcular impostos</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
        <Link
          to="/specs"
          className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          Ver especificações →
        </Link>
      </div>
    </GlassCard>
  );
}

/* ── Main component ──────────────────────────────────────────────── */
export function Models() {
  const { brandId } = useParams<{ brandId: string }>();
  const [search, setSearch] = useState("");

  const brand = brands.find((b) => b.id === brandId);
  const brandModels = models.filter((m) => m.brandId === brandId);

  if (!brand) return <BrandNotFound />;

  /* KPI calculations */
  const prices = brandModels.map((m) => m.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const latestYear = prices.length ? Math.max(...brandModels.map((m) => m.year)) : 0;
  const bodyTypes = new Set(brandModels.map((m) => m.type));

  /* Search filter (only if >5 models) */
  const displayModels =
    brandModels.length > 5 && search
      ? brandModels.filter(
          (m) =>
            m.name.toLowerCase().includes(search.toLowerCase()) ||
            m.type.toLowerCase().includes(search.toLowerCase())
        )
      : brandModels;

  return (
    <div className="space-y-10 pb-16">
      {/* ── Breadcrumbs ──────────────────────────────────────────── */}
      <Breadcrumbs
        items={[
          { label: "Marcas", to: "/brands" },
          { label: brand.name },
        ]}
      />

      {/* ── Brand Hero ───────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl">
        <GlassCard className="glass-strong relative overflow-hidden px-8 py-10 sm:px-12">
          {/* Glow accents */}
          <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--primary)] opacity-10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-6">
              {/* Large monogram avatar */}
              <Avatar name={brand.name} className="h-20 w-20 text-2xl" />

              <div>
                <h1
                  className="text-gradient mb-1 text-4xl font-bold sm:text-5xl"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {brand.name}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Globe size={13} />
                    {brand.country}
                  </span>
                  <span className="text-border">·</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    Fundada em {brand.founded}
                  </span>
                  <span className="text-border">·</span>
                  <span className="flex items-center gap-1.5">
                    <Car size={13} />
                    {brandModels.length} modelos
                  </span>
                </div>
              </div>
            </div>

            {brand.website && (
              <a href={brand.website} target="_blank" rel="noreferrer">
                <Button variant="secondary" size="sm" icon={<ExternalLink size={14} />}>
                  Site oficial
                </Button>
              </a>
            )}
          </div>
        </GlassCard>
      </div>

      {/* ── KPI Row ──────────────────────────────────────────────── */}
      {brandModels.length > 0 && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            label="Modelos"
            value={<span className="font-mono">{brandModels.length}</span>}
            sub="disponíveis"
            icon={<Layers size={18} />}
          />
          <StatCard
            label="Faixa de Preço"
            value={
              <span className="font-mono text-xl leading-tight">
                {formatBRLCompact(minPrice)}
              </span>
            }
            sub={`até ${formatBRLCompact(maxPrice)}`}
            icon={<DollarSign size={18} />}
          />
          <StatCard
            label="Ano Mais Recente"
            value={<span className="font-mono">{latestYear}</span>}
            sub="no catálogo"
            icon={<TrendingUp size={18} />}
          />
          <StatCard
            label="Tipos de Carroceria"
            value={<span className="font-mono">{bodyTypes.size}</span>}
            sub="categorias"
            icon={<Tag size={18} />}
          />
        </div>
      )}

      {/* ── Brand DNA ────────────────────────────────────────────── */}
      <GlassCard className="flex items-start gap-4 px-6 py-5">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[rgba(0,212,255,0.1)] text-[var(--accent)]">
          <Info size={16} />
        </span>
        <div>
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            DNA da Marca
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {brand.name}, fundada em {brand.founded} na {brand.country}, está presente no catálogo AUTOHUB com{" "}
            {brandModels.length} modelo{brandModels.length !== 1 ? "s" : ""}
            {bodyTypes.size > 0 && ` distribuídos em ${bodyTypes.size} tipo${bodyTypes.size !== 1 ? "s" : ""} de carroceria`}
            {latestYear > 0 && `, com o modelo mais recente de ${latestYear}`}.
            {brand.website && (
              <>
                {" "}
                Acesse o{" "}
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--primary)] underline-offset-2 hover:underline"
                >
                  site oficial
                </a>{" "}
                para mais informações.
              </>
            )}
          </p>
        </div>
      </GlassCard>

      {/* ── Models section ───────────────────────────────────────── */}
      {brandModels.length > 0 ? (
        <section className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SectionHeading
              eyebrow="LINEUP"
              title={`Modelos ${brand.name}`}
            />
            {brandModels.length > 5 && (
              <div className="w-full sm:w-72">
                <Input
                  icon={<Search size={15} />}
                  type="text"
                  placeholder="Filtrar por nome ou tipo..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            )}
          </div>

          {displayModels.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displayModels.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          ) : (
            <GlassCard className="py-16 text-center">
              <Search size={32} className="mx-auto mb-3 text-muted-foreground opacity-40" />
              <p className="font-semibold text-foreground">Nenhum modelo encontrado</p>
              <p className="mt-1 text-sm text-muted-foreground">Tente outro termo de busca.</p>
            </GlassCard>
          )}
        </section>
      ) : (
        <GlassCard className="py-20 text-center">
          <Car size={40} className="mx-auto mb-4 text-muted-foreground opacity-30" />
          <p className="text-lg font-semibold text-foreground">Nenhum modelo cadastrado</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ainda não há modelos para {brand.name} no catálogo.
          </p>
        </GlassCard>
      )}
    </div>
  );
}
