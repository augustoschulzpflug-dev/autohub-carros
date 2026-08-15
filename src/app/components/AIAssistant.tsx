import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

const tutorialResponses: Record<string, string> = {
  "calculadora": "Para usar a calculadora de impostos, acesse a seção 'Calculadora de Impostos' no menu lateral. Informe o valor do veículo e o sistema calculará automaticamente o IPI (10%), ICMS (12%), IPVA (4%), licenciamento (R$ 150) e seguro obrigatório (R$ 100).",
  "impostos": "Os impostos calculados incluem: IPI (Imposto sobre Produtos Industrializados - 10%), ICMS (Imposto sobre Circulação de Mercadorias e Serviços - 12%), IPVA (Imposto sobre a Propriedade de Veículos Automotores - 4%), taxa de licenciamento (R$ 150) e seguro obrigatório (R$ 100).",
  "marcas": "Nosso catálogo possui 78 marcas automotivas do mundo inteiro! Incluindo alemãs (BMW, Mercedes, Audi, Volkswagen), japonesas (Toyota, Honda, Nissan), americanas (Ford, Chevrolet, Tesla), italianas (Ferrari, Lamborghini, Fiat), chinesas (BYD, Chery, GWM) e muitas outras!",
  "modelos": "Temos 691 modelos de carros cadastrados no portal! Você pode filtrar por marca, tipo de veículo (hatchback, sedan, SUV, pickup, elétrico, híbrido, esportivo), ano e faixa de preço.",
  "especificações": "Na seção 'Especificações Técnicas' você encontra 10 especificações completas de TODOS os 691 modelos: motor, potência, torque, transmissão, tipo de combustível, consumo, aceleração 0-100km/h, velocidade máxima, capacidade de passageiros e capacidade do porta-malas.",
  "specs": "Consulte as especificações técnicas completas na seção 'Especificações Técnicas' no menu. Todos os 691 modelos possuem dados completos de motor, potência, consumo e muito mais!",
  "ajuda": "A Central de Ajuda agora possui duas seções: 'Tutoriais do Portal' com guias passo a passo sobre como usar o site, e 'Problemas Automotivos' com soluções para mais de 20 problemas comuns de veículos organizados em 12 categorias (motor, freios, suspensão, elétrica, transmissão, ar condicionado, combustível, pneus, carroceria, direção, sistema de injeção).",
  "tutorial": "Na Central de Ajuda, a aba 'Tutoriais do Portal' ensina você a: buscar marcas e modelos, usar a calculadora de impostos, consultar especificações técnicas, usar esta assistente virtual, e entender os diferentes tipos de veículos!",
  "problemas": "Na Central de Ajuda temos mais de 20 soluções para problemas automotivos comuns! Cada problema tem sintomas detalhados, soluções passo a passo, nível de dificuldade e tempo estimado. Categorias: motor, freios, suspensão, elétrica, transmissão, ar condicionado, combustível, pneus, carroceria, direção e sistema de injeção.",
  "olá": "Olá! 👋 Sou a Ana, sua assistente virtual do Auto Portal. Estou aqui para ajudar você a navegar pelo site e esclarecer dúvidas sobre veículos, impostos, especificações técnicas e muito mais!",
  "oi": "Oi! 👋 Como posso ajudar você hoje? Posso explicar sobre as 78 marcas, 691 modelos, cálculo de impostos, especificações técnicas ou qualquer outra funcionalidade do Auto Portal.",
  "quantos": "O Auto Portal possui 78 marcas de carros de todo o mundo e 691 modelos cadastrados, todos com especificações técnicas completas! Também temos mais de 20 soluções para problemas automotivos na Central de Ajuda.",
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Olá! Sou a Ana, sua assistente virtual do Auto Portal. Como posso ajudar você hoje?",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const messageLower = userMessage.toLowerCase();

    for (const [keyword, response] of Object.entries(tutorialResponses)) {
      if (messageLower.includes(keyword)) {
        return response;
      }
    }

    if (messageLower.includes("como") || messageLower.includes("usar")) {
      return "Você pode navegar pelas diferentes seções usando o menu lateral: Marcas de Carros, Calculadora de Impostos, Especificações Técnicas e Central de Ajuda. Cada seção possui busca e filtros para facilitar sua navegação. Sobre o que gostaria de saber mais?";
    }

    if (messageLower.includes("quanto") || messageLower.includes("preço") || messageLower.includes("valor")) {
      return "Para consultar valores e impostos de veículos, use nossa Calculadora de Impostos. Informe o valor do veículo e veja todos os custos envolvidos na aquisição.";
    }

    if (messageLower.includes("modelo") || messageLower.includes("carro")) {
      return "Você pode explorar todos os 691 modelos de carros na seção 'Marcas de Carros'. Lá você encontra informações detalhadas sobre cada modelo, incluindo tipo, ano e faixa de preço. Todos possuem especificações técnicas completas!";
    }

    if (messageLower.includes("motor") || messageLower.includes("potência") || messageLower.includes("consumo") || messageLower.includes("técnica")) {
      return "Consulte a seção 'Especificações Técnicas' para ver detalhes completos de cada veículo: motor, potência, torque, transmissão, consumo de combustível, aceleração 0-100 km/h, velocidade máxima e muito mais! Todos os 691 modelos possuem especificações completas!";
    }

    if (messageLower.includes("problema") || messageLower.includes("defeito") || messageLower.includes("conserto") || messageLower.includes("reparo")) {
      return "Acesse a Central de Ajuda e vá na aba 'Problemas Automotivos'! Lá temos mais de 20 soluções para problemas comuns organizados em 12 categorias diferentes, com sintomas, soluções passo a passo e tempo estimado.";
    }

    return "Interessante pergunta! Para informações específicas, recomendo navegar pelas seções do portal ou verificar os tutoriais na Central de Ajuda. Você também pode reformular sua pergunta incluindo palavras-chave como: marcas, impostos, especificações, ajuda, calculadora, tutorial, problemas, etc.";
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText),
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 z-50 group"
        >
          <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            !
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Ana - Assistente Virtual</h3>
                <p className="text-xs text-blue-100">Online agora</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {message.sender === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-white text-gray-800 rounded-tl-none shadow-sm border border-gray-100"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === "user" ? "text-blue-100" : "text-gray-400"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua pergunta..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Digite palavras-chave: marcas, impostos, especificações, ajuda, tutorial, problemas
            </p>
          </div>
        </div>
      )}
    </>
  );
}
