export interface Issue {
  id: string;
  category: string;
  problem: string;
  symptoms: string[];
  solutions: string[];
  difficulty: "Fácil" | "Médio" | "Difícil";
  estimatedTime: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  steps: string[];
  icon: string;
}

export const helpCategories = [
  "Tutorial do Portal",
  "Motor",
  "Freios",
  "Suspensão",
  "Elétrica",
  "Transmissão",
  "Ar Condicionado",
  "Combustível",
  "Pneus",
  "Carroceria e Pintura",
  "Direção",
  "Sistema de Injeção",
];

export const tutorials: Tutorial[] = [
  {
    id: "how-to-search-brands",
    title: "Como buscar marcas e modelos",
    description: "Aprenda a navegar pelo catálogo de 78 marcas e 691 modelos",
    steps: [
      "Acesse a seção 'Marcas de Carros' no menu lateral",
      "Use a barra de busca para filtrar marcas pelo nome",
      "Clique em uma marca para ver todos os modelos disponíveis",
      "Use os filtros de tipo de veículo, ano e faixa de preço para refinar sua busca",
      "Clique em um modelo para ver detalhes completos incluindo preço e especificações"
    ],
    icon: "Car"
  },
  {
    id: "how-to-use-tax-calculator",
    title: "Como usar a Calculadora de Impostos",
    description: "Calcule todos os impostos e taxas na compra de um veículo",
    steps: [
      "Acesse 'Calculadora de Impostos' no menu lateral",
      "Informe o valor do veículo no campo indicado",
      "O sistema calculará automaticamente: IPI (10%), ICMS (12%), IPVA (4%)",
      "Visualize também as taxas de licenciamento (R$ 150) e seguro obrigatório (R$ 100)",
      "Veja o custo total incluindo todos os impostos e taxas"
    ],
    icon: "Calculator"
  },
  {
    id: "how-to-view-specs",
    title: "Como consultar Especificações Técnicas",
    description: "Encontre dados técnicos completos de qualquer modelo",
    steps: [
      "Acesse 'Especificações Técnicas' no menu lateral",
      "Use os filtros para selecionar marca e tipo de veículo",
      "Ou use a busca para encontrar um modelo específico",
      "Veja 10 especificações detalhadas: motor, potência, torque, transmissão, combustível",
      "Consulte também consumo, aceleração 0-100km/h, velocidade máxima, lugares e porta-malas"
    ],
    icon: "FileText"
  },
  {
    id: "how-to-use-ai-assistant",
    title: "Como usar a Assistente Virtual Ana",
    description: "Tire dúvidas rapidamente com nossa IA",
    steps: [
      "Clique no botão azul flutuante no canto inferior direito",
      "Digite sua pergunta na caixa de texto",
      "Use palavras-chave como: marcas, impostos, especificações, calculadora, ajuda",
      "A Ana responderá instantaneamente com informações sobre o portal",
      "Continue a conversa para esclarecer suas dúvidas"
    ],
    icon: "Bot"
  },
  {
    id: "understanding-vehicle-types",
    title: "Entendendo os Tipos de Veículos",
    description: "Conheça as categorias disponíveis no portal",
    steps: [
      "Hatchback: carros compactos de 3 ou 5 portas, ideais para cidade",
      "Sedan: carros de 4 portas com porta-malas separado, conforto e espaço",
      "SUV: veículos utilitários esportivos, altos com tração nas quatro rodas",
      "Pickup: caminhonetes com caçamba, para trabalho e lazer",
      "Elétrico: veículos movidos apenas por energia elétrica",
      "Híbrido: combinam motor a combustão com motor elétrico",
      "Esportivo: carros de alta performance focados em velocidade",
      "Minivan/Van: veículos para 7+ passageiros, espaço interno amplo",
      "Coupé: carros de 2 portas com design esportivo"
    ],
    icon: "Info"
  }
];

export const issues: Issue[] = [
  {
    id: "car-wont-start",
    category: "Elétrica",
    problem: "Carro não liga",
    symptoms: [
      "Motor de arranque não gira",
      "Luzes do painel fracas ou apagadas",
      "Ruído de clique ao girar a chave",
    ],
    solutions: [
      "Verifique se a bateria está carregada (use um multímetro)",
      "Limpe os terminais da bateria",
      "Verifique se os cabos da bateria estão bem conectados",
      "Teste o motor de arranque",
      "Se necessário, carregue ou substitua a bateria",
    ],
    difficulty: "Fácil",
    estimatedTime: "30-60 minutos",
  },
  {
    id: "engine-overheating",
    category: "Motor",
    problem: "Motor superaquecendo",
    symptoms: [
      "Ponteiro da temperatura no vermelho",
      "Vapor saindo do capô",
      "Cheiro de queimado",
      "Perda de potência",
    ],
    solutions: [
      "Desligue o motor imediatamente e deixe esfriar",
      "Verifique o nível do líquido de arrefecimento",
      "Inspecione mangueiras em busca de vazamentos",
      "Verifique se o ventilador está funcionando",
      "Cheque a bomba d'água",
      "Verifique se há obstruções no radiador",
    ],
    difficulty: "Médio",
    estimatedTime: "1-2 horas",
  },
  {
    id: "brake-noise",
    category: "Freios",
    problem: "Freio fazendo barulho",
    symptoms: [
      "Rangido ou chiado ao frear",
      "Vibração no pedal",
      "Pedal muito macio ou muito duro",
    ],
    solutions: [
      "Verifique o desgaste das pastilhas de freio",
      "Inspecione os discos de freio",
      "Verifique o nível do fluido de freio",
      "Substitua pastilhas se estiverem gastas",
      "Considere retificar ou trocar os discos",
    ],
    difficulty: "Médio",
    estimatedTime: "2-3 horas",
  },
  {
    id: "ac-not-cooling",
    category: "Ar Condicionado",
    problem: "Ar condicionado não gela",
    symptoms: [
      "Ar quente saindo das saídas",
      "Compressor não liga",
      "Ruído estranho no sistema",
    ],
    solutions: [
      "Verifique o nível de gás refrigerante",
      "Inspecione o compressor do ar condicionado",
      "Verifique se há vazamentos no sistema",
      "Limpe o filtro de cabine",
      "Verifique o funcionamento do ventilador",
      "Procure um especialista em ar condicionado automotivo",
    ],
    difficulty: "Difícil",
    estimatedTime: "3-4 horas",
  },
  {
    id: "flat-tire",
    category: "Pneus",
    problem: "Pneu furado",
    symptoms: [
      "Pneu visivelmente murcho",
      "Carro puxando para um lado",
      "Luz de pressão dos pneus acesa",
    ],
    solutions: [
      "Estacione em local seguro e plano",
      "Afrouxe levemente as porcas da roda",
      "Use o macaco para levantar o carro",
      "Remova as porcas e o pneu furado",
      "Coloque o estepe",
      "Aperte as porcas em padrão de estrela",
      "Abaixe o carro e aperte as porcas completamente",
      "Leve o pneu furado para conserto o mais rápido possível",
    ],
    difficulty: "Fácil",
    estimatedTime: "15-30 minutos",
  },
  {
    id: "transmission-slip",
    category: "Transmissão",
    problem: "Câmbio patinando",
    symptoms: [
      "RPM aumenta mas carro não acelera proporcionalmente",
      "Dificuldade para trocar marchas",
      "Ruídos ao engatar marchas",
      "Cheiro de queimado",
    ],
    solutions: [
      "Verifique o nível do óleo da transmissão",
      "Inspecione a cor do óleo (deve ser vermelho/rosa, não marrom/preto)",
      "Procure vazamentos no câmbio",
      "Verifique o estado da embreagem (carros manuais)",
      "Considere trocar o óleo da transmissão",
      "Leve a um especialista em transmissões",
    ],
    difficulty: "Difícil",
    estimatedTime: "Variável",
  },
  {
    id: "fuel-economy",
    category: "Combustível",
    problem: "Consumo excessivo de combustível",
    symptoms: [
      "Autonomia menor que o normal",
      "Necessidade de abastecer com frequência",
    ],
    solutions: [
      "Verifique a pressão dos pneus",
      "Substitua o filtro de ar",
      "Troque as velas de ignição",
      "Verifique o sensor de oxigênio",
      "Limpe os bicos injetores",
      "Evite acelerar bruscamente",
      "Reduza o peso no porta-malas",
      "Faça manutenção preventiva regular",
    ],
    difficulty: "Médio",
    estimatedTime: "1-3 horas",
  },
  {
    id: "suspension-noise",
    category: "Suspensão",
    problem: "Barulho na suspensão",
    symptoms: [
      "Batidas ou estalos em lombadas",
      "Ruído ao fazer curvas",
      "Carro balançando demais",
    ],
    solutions: [
      "Verifique os amortecedores",
      "Inspecione os coxins e buchas",
      "Verifique as bandejas da suspensão",
      "Cheque as molas",
      "Verifique o aperto das porcas e parafusos",
      "Substitua componentes gastos",
    ],
    difficulty: "Médio",
    estimatedTime: "2-4 horas",
  },
  {
    id: "battery-drain",
    category: "Elétrica",
    problem: "Bateria descarregando rápido",
    symptoms: [
      "Bateria descarrega quando carro fica parado",
      "Luzes fracas ao ligar",
      "Dificuldade para dar partida",
    ],
    solutions: [
      "Teste a bateria com multímetro (deve marcar 12.6V)",
      "Verifique o alternador",
      "Procure por consumo parasita (luzes que ficam acesas)",
      "Verifique se há fuga de corrente",
      "Teste todos os fusíveis",
      "Verifique o sistema de som e acessórios",
    ],
    difficulty: "Médio",
    estimatedTime: "1-2 horas",
  },
  {
    id: "steering-problems",
    category: "Direção",
    problem: "Direção pesada ou dura",
    symptoms: [
      "Dificuldade para virar o volante",
      "Ruído ao girar a direção",
      "Volante vibra ao dirigir",
    ],
    solutions: [
      "Verifique o nível do fluido da direção hidráulica",
      "Inspecione a bomba da direção hidráulica",
      "Verifique a correia da direção",
      "Cheque a pressão dos pneus",
      "Verifique o alinhamento e balanceamento",
      "Inspecione a caixa de direção",
    ],
    difficulty: "Médio",
    estimatedTime: "1-3 horas",
  },
  {
    id: "engine-stalling",
    category: "Motor",
    problem: "Motor morrendo ou falhando",
    symptoms: [
      "Motor para em marcha lenta",
      "Falhas durante aceleração",
      "Perda súbita de potência",
      "Luz de injeção acesa",
    ],
    solutions: [
      "Verifique o filtro de combustível",
      "Limpe ou substitua as velas de ignição",
      "Verifique o filtro de ar",
      "Teste a bomba de combustível",
      "Verifique sensores de oxigênio e MAF",
      "Faça uma leitura de códigos de erro com scanner",
    ],
    difficulty: "Médio",
    estimatedTime: "2-3 horas",
  },
  {
    id: "oil-leak",
    category: "Motor",
    problem: "Vazamento de óleo do motor",
    symptoms: [
      "Manchas de óleo no chão",
      "Nível de óleo baixando rapidamente",
      "Cheiro de óleo queimado",
      "Fumaça azulada no escapamento",
    ],
    solutions: [
      "Identifique a fonte do vazamento (junta do cárter, retentores, válvulas)",
      "Verifique a junta do cárter",
      "Inspecione os retentores do virabrequim",
      "Verifique a tampa de válvulas",
      "Substitua juntas e retentores danificados",
      "Complete o nível de óleo até o conserto definitivo",
    ],
    difficulty: "Difícil",
    estimatedTime: "3-5 horas",
  },
  {
    id: "windshield-problems",
    category: "Carroceria e Pintura",
    problem: "Limpador de para-brisa não funciona",
    symptoms: [
      "Palhetas não se movem",
      "Movimento lento ou travado",
      "Limpador para em posição estranha",
    ],
    solutions: [
      "Verifique o fusível do limpador",
      "Inspecione as palhetas (podem estar gastas)",
      "Verifique o motor do limpador",
      "Teste o interruptor do limpador",
      "Verifique as articulações e braços",
      "Substitua palhetas se estiverem ressecadas",
    ],
    difficulty: "Fácil",
    estimatedTime: "30 minutos - 1 hora",
  },
  {
    id: "fuel-pump-failure",
    category: "Combustível",
    problem: "Bomba de combustível com defeito",
    symptoms: [
      "Carro não liga mesmo com bateria boa",
      "Motor engasga em altas velocidades",
      "Perda de potência sob carga",
      "Ruído de zumbido vindo do tanque",
    ],
    solutions: [
      "Ouça o som da bomba ao ligar a ignição",
      "Verifique a pressão do combustível com manômetro",
      "Teste o relé da bomba de combustível",
      "Verifique o filtro de combustível",
      "Inspecione conexões elétricas da bomba",
      "Substitua a bomba se necessário",
    ],
    difficulty: "Difícil",
    estimatedTime: "3-4 horas",
  },
  {
    id: "exhaust-smoke",
    category: "Motor",
    problem: "Fumaça excessiva no escapamento",
    symptoms: [
      "Fumaça branca (problema no líquido de arrefecimento)",
      "Fumaça azul (queima de óleo)",
      "Fumaça preta (mistura rica de combustível)",
    ],
    solutions: [
      "Identifique a cor da fumaça",
      "Fumaça branca: verifique junta do cabeçote e radiador",
      "Fumaça azul: verifique anéis de pistão e guias de válvula",
      "Fumaça preta: verifique bicos injetores e filtro de ar",
      "Faça teste de compressão do motor",
      "Considere revisão geral do motor se necessário",
    ],
    difficulty: "Difícil",
    estimatedTime: "Variável",
  },
  {
    id: "check-engine-light",
    category: "Sistema de Injeção",
    problem: "Luz de injeção acesa no painel",
    symptoms: [
      "Luz amarela do motor acesa",
      "Possível perda de desempenho",
      "Aumento no consumo",
    ],
    solutions: [
      "Use um scanner OBD2 para ler o código de erro",
      "Anote o código (exemplo: P0420, P0171, etc.)",
      "Pesquise o significado do código específico",
      "Verifique sensores relacionados ao código",
      "Limpe ou substitua componentes defeituosos",
      "Apague o código e teste novamente",
    ],
    difficulty: "Médio",
    estimatedTime: "1-3 horas",
  },
  {
    id: "rust-treatment",
    category: "Carroceria e Pintura",
    problem: "Ferrugem na lataria",
    symptoms: [
      "Pontos de oxidação visíveis",
      "Bolhas na pintura",
      "Buracos na chapa",
    ],
    solutions: [
      "Lixe a área afetada até remover toda ferrugem",
      "Aplique removedor de ferrugem químico",
      "Use massa plástica para nivelar se necessário",
      "Aplique primer anticorrosivo",
      "Pinte com tinta automotiva compatível",
      "Finalize com verniz protetor",
      "Para danos graves, considere solda de chapas novas",
    ],
    difficulty: "Médio",
    estimatedTime: "4-8 horas",
  },
  {
    id: "abs-problem",
    category: "Freios",
    problem: "Sistema ABS não funciona",
    symptoms: [
      "Luz ABS acesa no painel",
      "Pedal de freio vibra anormalmente",
      "Freios travam as rodas",
    ],
    solutions: [
      "Verifique o nível do fluido de freio",
      "Inspecione sensores de velocidade das rodas",
      "Limpe os sensores ABS",
      "Verifique fusíveis e relés do sistema ABS",
      "Faça leitura de códigos com scanner específico",
      "Leve a uma oficina especializada em sistemas ABS",
    ],
    difficulty: "Difícil",
    estimatedTime: "2-4 horas",
  },
  {
    id: "ignition-coil",
    category: "Sistema de Injeção",
    problem: "Bobina de ignição com defeito",
    symptoms: [
      "Motor falhando em um ou mais cilindros",
      "Perda de potência",
      "Aumento no consumo",
      "Luz de injeção acesa",
    ],
    solutions: [
      "Identifique qual cilindro está falhando",
      "Teste a bobina com multímetro",
      "Verifique as velas de ignição",
      "Inspecione cabos de vela (se houver)",
      "Substitua a bobina defeituosa",
      "Limpe os códigos de erro",
    ],
    difficulty: "Médio",
    estimatedTime: "1-2 horas",
  },
  {
    id: "turbo-problems",
    category: "Motor",
    problem: "Turbo com problema",
    symptoms: [
      "Perda de potência significativa",
      "Ruído de assobio ou chiado",
      "Fumaça azul ou preta no escapamento",
      "Consumo de óleo aumentado",
    ],
    solutions: [
      "Verifique vazamentos nas mangueiras do turbo",
      "Inspecione o intercooler",
      "Verifique o nível e qualidade do óleo",
      "Teste a pressão do turbo (boost)",
      "Inspecione a turbina em busca de folgas",
      "Considere recondicionamento ou troca do turbo",
    ],
    difficulty: "Difícil",
    estimatedTime: "4-6 horas",
  },
];
