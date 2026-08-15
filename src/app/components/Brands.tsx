import { Link } from "react-router";
import { useState } from "react";
import { Search, Globe, Calendar, ChevronRight } from "lucide-react";
import { brands } from "../data/carData";
import {
  GlassCard,
  SectionHeading,
  Badge,
  Input,
  Avatar,
} from "./ui-kit";

export function Brands() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");

  const countries = ["all", ...Array.from(new Set(brands.map((b) => b.country))).sort()];

  const filteredBrands = brands.filter((brand) => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === "all" || brand.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  const brandsByCountry = filteredBrands.reduce(
    (acc, brand) => {
      if (!acc[brand.country]) acc[brand.country] = [];
      acc[brand.country].push(brand);
      return acc;
    },
    {} as Record<string, typeof brands>
  );

  const sortedCountries = Object.keys(brandsByCountry).sort();

  return (
    <div className="space-y-10 pb-16">
      {/* ── Header ───────────────────────────────────────────────── */}
      <SectionHeading
        eyebrow="CATÁLOGO"
        title="Marcas de Carros"
        description={`Explore ${brands.length} marcas de veículos de todo o mundo, com modelos e especificações completas.`}
      />

      {/* ── Filters ──────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input
            icon={<Search size={16} />}
            type="text"
            placeholder="Buscar marca..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="h-11 rounded-xl border border-border bg-[var(--input)] px-4 text-sm text-foreground transition-all focus:border-[rgba(59,110,255,0.5)] focus:outline-none focus:ring-2 focus:ring-[rgba(59,110,255,0.25)]"
        >
          <option value="all">Todos os países</option>
          {countries.slice(1).map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>

      {/* ── Grouped results ──────────────────────────────────────── */}
      {sortedCountries.length > 0 ? (
        <div className="space-y-12">
          {sortedCountries.map((country) => {
            const countryBrands = brandsByCountry[country];
            return (
              <section key={country}>
                {/* Country header */}
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(59,110,255,0.12)] text-[var(--primary)]">
                    <Globe size={15} />
                  </span>
                  <h2 className="text-base font-semibold text-foreground">{country}</h2>
                  <Badge tone="neutral">{countryBrands.length}</Badge>
                  <div className="ml-2 h-px flex-1 bg-border" />
                </div>

                {/* Brand cards */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {countryBrands.map((brand) => (
                    <Link
                      key={brand.id}
                      to={`/brands/${brand.id}/models`}
                      className="group block"
                    >
                      <GlassCard hover className="flex flex-col gap-3 p-5">
                        {/* Monogram + arrow row */}
                        <div className="flex items-start justify-between">
                          <Avatar
                            name={brand.name}
                            className="h-10 w-10 text-sm"
                          />
                          <ChevronRight
                            size={15}
                            className="mt-0.5 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </div>

                        {/* Name */}
                        <div>
                          <p className="font-semibold leading-tight text-foreground transition-colors group-hover:text-[var(--primary)]">
                            {brand.name}
                          </p>
                        </div>

                        {/* Meta */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Globe size={11} />
                            <span className="truncate">{brand.country}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar size={11} />
                            <span>Est. {brand.founded}</span>
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-1 text-xs font-semibold text-[var(--primary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          Ver modelos →
                        </div>
                      </GlassCard>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <GlassCard className="py-20 text-center">
          <Globe size={40} className="mx-auto mb-4 text-muted-foreground opacity-40" />
          <p className="text-lg font-semibold text-foreground">Nenhuma marca encontrada</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Tente ajustar os filtros ou o termo de busca.
          </p>
        </GlassCard>
      )}
    </div>
  );
}
