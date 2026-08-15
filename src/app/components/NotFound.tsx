import { Link } from "react-router";
import { AlertCircle, Home } from "lucide-react";

export function NotFound() {
  return (
    <div className="max-w-2xl mx-auto text-center py-20">
      <AlertCircle size={80} className="text-gray-400 mx-auto mb-6" />
      <h1 className="mb-4">Página não encontrada</h1>
      <p className="text-gray-600 mb-8">
        A página que você está procurando não existe ou foi removida.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Home size={20} />
        Voltar para a página inicial
      </Link>
    </div>
  );
}
