import { useState } from "react";
import { Search, Filter, Package, DollarSign, CheckCircle, XCircle } from "lucide-react";
import { parts, partCategories } from "../data/partsData";

export function Parts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  const allCompatibility = Array.from(
    new Set(parts.flatMap((p) => p.compatibility))
  ).sort();

  const filteredParts = parts.filter((part) => {
    const matchesSearch =
      part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      part.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || part.category === selectedCategory;
    const matchesBrand =
      selectedBrand === "all" ||
      part.compatibility.includes(selectedBrand) ||
      part.compatibility.includes("Universal");

    return matchesSearch && matchesCategory && matchesBrand;
  });

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="mb-4">Catálogo de Peças</h1>
        <p className="text-gray-600">
          Encontre {parts.length} peças automotivas para seu veículo
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar peças..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="all">Todas as categorias</option>
          {partCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="all">Todas as marcas</option>
          {allCompatibility.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
        <Filter size={16} />
        <span>
          {filteredParts.length} peça{filteredParts.length !== 1 ? "s" : ""} encontrada
          {filteredParts.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredParts.map((part) => (
          <div
            key={part.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition-all p-6 border border-gray-200"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="flex-1">{part.name}</h3>
              <Package size={24} className="text-blue-600 flex-shrink-0" />
            </div>

            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                {part.category}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4">{part.description}</p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Compatibilidade:</span>
                <span className="font-medium">
                  {part.compatibility.length === 1 && part.compatibility[0] === "Universal"
                    ? "Universal"
                    : `${part.compatibility.length} marca${part.compatibility.length > 1 ? "s" : ""}`}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Estoque:</span>
                <span className={`flex items-center gap-1 ${part.stock > 20 ? "text-green-600" : "text-orange-600"}`}>
                  {part.stock > 0 ? (
                    <>
                      <CheckCircle size={16} />
                      {part.stock} unidades
                    </>
                  ) : (
                    <>
                      <XCircle size={16} />
                      Indisponível
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
              <div className="flex items-center gap-1">
                <DollarSign size={18} className="text-green-600" />
                <span className="font-bold text-lg">
                  R$ {part.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                </span>
              </div>

              {part.stock > 0 && (
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Adicionar
                </button>
              )}
            </div>

            {part.compatibility.length > 0 && part.compatibility[0] !== "Universal" && (
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-gray-500 mb-2">Compatível com:</p>
                <div className="flex flex-wrap gap-1">
                  {part.compatibility.map((brand) => (
                    <span
                      key={brand}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredParts.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <Package size={48} className="text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Nenhuma peça encontrada com os filtros selecionados</p>
        </div>
      )}
    </div>
  );
}
