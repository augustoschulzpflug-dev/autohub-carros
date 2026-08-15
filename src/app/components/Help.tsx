import { useState } from "react";
import {
  Search,
  AlertCircle,
  Clock,
  Wrench,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Car,
  Calculator,
  FileText,
  Bot,
  Info,
} from "lucide-react";
import { issues, helpCategories, tutorials } from "../data/helpData";
import {
  GlassCard,
  SectionHeading,
  Badge,
  Input,
  Tabs,
} from "./ui-kit";

export function Help() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"tutorials" | "issues">("tutorials");

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.symptoms.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      selectedCategory === "all" || issue.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredTutorials = tutorials.filter((tutorial) => {
    const matchesSearch =
      tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tutorial.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getTutorialIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      Car,
      Calculator,
      FileText,
      Bot,
      Info,
    };
    return icons[iconName] || BookOpen;
  };

  const getDifficultyTone = (
    difficulty: string
  ): "high" | "medium" | "low" => {
    if (difficulty === "Difícil") return "high";
    if (difficulty === "Médio") return "medium";
    return "low";
  };

  const issueCategories = helpCategories.filter((c) => c !== "Tutorial do Portal");

  const tabDefs = [
    { id: "tutorials", label: "Tutoriais do Portal", icon: <BookOpen size={16} /> },
    { id: "issues", label: "Problemas Automotivos", icon: <Wrench size={16} /> },
  ];

  return (
    <div className="relative max-w-5xl mx-auto space-y-8">
      <SectionHeading
        eyebrow="SUPORTE"
        title="Central de Ajuda"
        description="Tutoriais do portal e soluções para problemas automotivos comuns."
      />

      {/* Tab switcher */}
      <Tabs
        tabs={tabDefs}
        active={activeTab}
        onChange={(id) => {
          setActiveTab(id as "tutorials" | "issues");
          setSelectedCategory("all");
          setSearchTerm("");
        }}
      />

      {/* Search + category filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            icon={<Search size={16} />}
            type="text"
            placeholder={
              activeTab === "tutorials"
                ? "Buscar tutoriais..."
                : "Descreva o problema..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {activeTab === "issues" && (
          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setSelectedCategory("all")}
              className={
                selectedCategory === "all"
                  ? "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold bg-[rgba(59,110,255,0.14)] text-[#9FC0FF] border-[rgba(59,110,255,0.3)]"
                  : "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold bg-white/[0.06] text-muted-foreground border-white/10 hover:bg-white/[0.1] transition-colors"
              }
            >
              Todas
            </button>
            {issueCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={
                  selectedCategory === cat
                    ? "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold bg-[rgba(59,110,255,0.14)] text-[#9FC0FF] border-[rgba(59,110,255,0.3)]"
                    : "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold bg-white/[0.06] text-muted-foreground border-white/10 hover:bg-white/[0.1] transition-colors"
                }
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Result count */}
      <div className="flex items-center gap-2">
        <Badge tone="neutral">
          {activeTab === "tutorials"
            ? `${filteredTutorials.length} tutorial${filteredTutorials.length !== 1 ? "is" : ""}`
            : `${filteredIssues.length} problema${filteredIssues.length !== 1 ? "s" : ""}`}
        </Badge>
      </div>

      {/* Tutorials tab */}
      {activeTab === "tutorials" && (
        <div className="space-y-4">
          {filteredTutorials.map((tutorial) => {
            const Icon = getTutorialIcon(tutorial.icon);
            return (
              <GlassCard key={tutorial.id} hover className="p-6">
                <div className="flex items-start gap-4 mb-5">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[rgba(59,110,255,0.12)] text-[var(--primary)]">
                    <Icon size={24} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {tutorial.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{tutorial.description}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                    <BookOpen size={13} />
                    Passo a passo
                  </p>
                  <ol className="space-y-2.5">
                    {tutorial.steps.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(59,110,255,0.15)] text-[var(--primary)] text-xs font-bold font-mono">
                          {index + 1}
                        </span>
                        <span className="text-sm text-muted-foreground pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </GlassCard>
            );
          })}

          {filteredTutorials.length === 0 && (
            <GlassCard className="flex flex-col items-center justify-center py-16 text-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-muted-foreground">
                <BookOpen size={28} />
              </div>
              <p className="text-muted-foreground">Nenhum tutorial encontrado.</p>
            </GlassCard>
          )}

          {/* Tips banner */}
          <GlassCard className="p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(0,212,255,0.12)] text-[var(--accent)]">
                <Info size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">
                  Dicas para Navegar no Portal
                </p>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--accent)] mt-0.5 shrink-0">·</span>
                    Use a assistente virtual Ana (botão flutuante) para tirar dúvidas rapidamente
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--accent)] mt-0.5 shrink-0">·</span>
                    Todos os 691 modelos possuem especificações técnicas completas
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--accent)] mt-0.5 shrink-0">·</span>
                    A calculadora de impostos inclui IPI, ICMS, IPVA e taxas adicionais
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--accent)] mt-0.5 shrink-0">·</span>
                    Use os filtros para encontrar rapidamente o que você procura
                  </li>
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Issues tab */}
      {activeTab === "issues" && (
        <div className="space-y-3">
          {filteredIssues.map((issue) => {
            const isExpanded = expandedIssue === issue.id;
            const severityTone = getDifficultyTone(issue.difficulty);

            return (
              <GlassCard key={issue.id} className="overflow-hidden">
                <button
                  onClick={() =>
                    setExpandedIssue(isExpanded ? null : issue.id)
                  }
                  className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(255,176,32,0.1)] text-[#FFB020] mt-0.5">
                        <AlertCircle size={16} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground mb-2 leading-snug">
                          {issue.problem}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Badge tone="primary">{issue.category}</Badge>
                          <Badge tone={severityTone}>{issue.difficulty}</Badge>
                          <Badge tone="neutral" icon={<Clock size={11} />}>
                            {issue.estimatedTime}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <span className="flex-shrink-0 mt-1 text-muted-foreground">
                      {isExpanded ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-border px-5 pb-5 pt-4 space-y-5">
                    {/* Symptoms */}
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                        <AlertCircle size={13} className="text-[#FFB020]" />
                        Sintomas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {issue.symptoms.map((symptom, index) => (
                          <Badge key={index} tone="warning">
                            {symptom}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Solutions */}
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                        <Wrench size={13} className="text-[var(--primary)]" />
                        Soluções
                      </p>
                      <ol className="space-y-2.5">
                        {issue.solutions.map((solution, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(59,110,255,0.15)] text-[var(--primary)] text-xs font-bold font-mono">
                              {index + 1}
                            </span>
                            <span className="text-sm text-muted-foreground pt-0.5">
                              {solution}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {issue.difficulty === "Difícil" && (
                      <div className="flex items-start gap-3 rounded-xl border border-[rgba(255,77,94,0.25)] bg-[rgba(255,77,94,0.06)] p-4">
                        <AlertCircle size={16} className="text-[#FF4D5E] flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[#FF98A2]">
                          <strong>Atenção:</strong> Este problema pode exigir conhecimento técnico
                          avançado ou ferramentas especiais. Considere procurar um mecânico
                          profissional.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </GlassCard>
            );
          })}

          {filteredIssues.length === 0 && (
            <GlassCard className="flex flex-col items-center justify-center py-16 text-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04] text-muted-foreground">
                <AlertCircle size={28} />
              </div>
              <p className="text-muted-foreground">
                Nenhum problema encontrado com os filtros selecionados.
              </p>
            </GlassCard>
          )}

          {/* Disclaimer */}
          <GlassCard className="p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(255,176,32,0.12)] text-[#FFB020]">
                <AlertCircle size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground mb-2">Aviso Importante</p>
                <p className="text-sm text-muted-foreground mb-2">
                  As informações fornecidas são apenas para fins educacionais e orientação geral. Sempre:
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {[
                    "Consulte o manual do proprietário do seu veículo",
                    "Use equipamentos de segurança apropriados",
                    "Procure um profissional certificado se não tiver certeza do procedimento",
                    "Não tente reparos que estejam além do seu nível de habilidade",
                  ].map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#FFB020] mt-0.5 shrink-0">·</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
