import React from 'react';
import { useNavigate } from 'react-router';
import { AlertTriangle } from 'lucide-react';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-in fade-in">
      <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8 text-rose-500" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-2">404</h1>
      <h2 className="text-xl text-white/70 mb-8">Página não encontrada</h2>
      <p className="text-white/40 max-w-md mx-auto mb-8">
        A rota que você tentou acessar não existe ou está indisponível no momento.
      </p>
      <button 
        onClick={() => navigate('/')}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
      >
        Voltar para a página inicial
      </button>
    </div>
  );
}
