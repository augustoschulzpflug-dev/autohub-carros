import { useState } from "react";
import { Search, Gauge, Fuel, Cog, Users, Package, Zap, TrendingUp } from "lucide-react";
import { models, brands } from "../data/carData";
import {
  GlassCard,
  SectionHeading,
  Badge,
  Input,
} from "./ui-kit";

export function Specs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedType, setSelectedType] = useState("");

  // Filtrar apenas modelos que possuem especificações técnicas
  const modelsWithSpecs = models.filter((m) => m.specs);

  const uniqueBrands = Array.from(new Set(modelsWithSpecs.map((m) => m.brandId)))
    .map((id) => brands.find((b) => b.id === id))
    .filter(Boolean)
    .sort((a, b) => a!.name.localeCompare(b!.name));

  const uniqueTypes = Array.from(new Set(modelsWithSpecs.map((m) => m.type))).sort();

  const filteredModels = models.filter((model) => {
    const brand = brands.find((b) => b.id === model.brandId);
    const matchesSearch =
      model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = !selectedBrand || model.brandId === selectedBrand;
    const matchesType = !selectedType || model.type === selectedType;
    return matchesSearch && matchesBrand && matchesType && model.specs;
  });

  const getSpecIcon = (key: string) => {
    const icons: Record<string, any> = {
      engine: Cog,
      horsepower: Zap,
      torque: TrendingUp,
      transmission: Cog,
      fuelType: Fuel,
      consumption: Gauge,
      acceleration: TrendingUp,
      topSpeed: Gauge,
      seatingCapacity: Users,
      trunkCapacity: Package,
    };
    return icons[key] || Cog;
  };

  const getSpecLabel = (key: string): string => {
    const labels: Record<string, string> = {
      engine: "Motor",
      horsepower: "Potência",
      torque: "Torque",
      transmission: "Transmissão",
      fuelType: "Combustível",
      consumption: "Consumo",
      acceleration: "0-100 km/h",
      topSpeed: "Vel. Máxima",
      seatingCapacity: "Lugares",
      trunkCapacity: "Porta-malas",
    };
    return labels[key] || key;
  };

  const getTypeTone = (type: string): "primary" | "accent" | "neutral" => {
    if (type.includes("Elétrico") || type.includes("Híbrido")) return "accent";
    if (type === "Esportivo" || type === "SUV") return "primary";
    return "neutral";
  };

  return (
    <div className="relative max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <SectionHeading
        eyebrow="FICHA TÉCNICA"
        title="Especificações Técnicas"
        description="Consulte especificações, valores de referência e fonte do preço dos modelos disponíveis no catálogo."
        right={
          <Badge tone="primary">
            {filteredModels.length} modelo{filteredModels.length !== 1 ? "s" : ""}
          </Badge>
        }
      />

      {/* Filter toolbar */}
      <GlassCard className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input
            icon={<Search size={16} />}
            type="text"
            placeholder="Buscar por modelo ou marca..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="rounded-xl border border-border bg-[var(--input)] text-foreground px-4 h-11 focus:outline-none focus:border-[rgba(59,110,255,0.5)] focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]"
          >
            <option value="">Todas as Marcas</option>
            {uniqueBrands.map((brand) => (
              <option key={brand!.id} value={brand!.id}>
                {brand!.name}
              </option>
            ))}
          </select>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="rounded-xl border border-border bg-[var(--input)] text-foreground px-4 h-11 focus:outline-none focus:border-[rgba(59,110,255,0.5)] focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]"
          >
            <option value="">Todos os Tipos</option>
            {uniqueTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* Results grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredModels.map((model) => {
          const brand = brands.find((b) => b.id === model.brandId);
          if (!model.specs) return null;

          return (
            <GlassCard key={model.id} hover className="flex flex-col overflow-hidden">
              {/* Card header */}
              <div className="p-5 border-b border-border">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-0.5">
                      {brand?.name}
                    </p>
                    <h3 className="text-lg font-bold text-foreground leading-tight truncate">
                      {model.name}
                    </h3>
                  </div>
                  <Badge tone={getTypeTone(model.type)}>{model.type}</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-bold text-gradient">
                    R$ {model.price.toLocaleString("pt-BR")}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">{model.year}</span>
                </div>
                {model.priceSource && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Fonte: {model.priceSource}
                    {model.lastUpdated && <> · {model.lastUpdated}</>}
                  </p>
                )}
              </div>

              {/* Specs grid */}
              <div className="p-4 grid grid-cols-2 gap-2 flex-1">
                {Object.entries(model.specs).map(([key, value]) => {
                  const Icon = getSpecIcon(key);
                  return (
                    <div
                      key={key}
                      className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] transition-colors"
                    >
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(59,110,255,0.1)] text-[var(--primary)]">
                        <Icon size={14} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-0.5">
                          {getSpecLabel(key)}
                        </p>
                        <p className="font-mono text-xs font-semibold text-foreground truncate">
                          {value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}

        {filteredModels.length === 0 && (
          <div className="col-span-full">
            <GlassCard className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.04] text-muted-foreground">
                <Search size={32} />
              </div>
              <h3 className="mb-2 text-foreground">Nenhum modelo encontrado</h3>
              <p className="text-muted-foreground max-w-sm">
                Tente ajustar os filtros ou o termo de busca para encontrar o que procura.
              </p>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
