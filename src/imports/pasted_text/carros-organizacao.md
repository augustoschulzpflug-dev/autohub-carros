Quero que você faça uma reorganização completa da seção de CARROS do meu site, sem remover nenhum carro que já existe no banco de dados.

OBJETIVO PRINCIPAL:
Organizar todos os carros existentes por suas respectivas MARCAS, deixando a navegação muito mais fácil e profissional.

ESTRUTURA DA PÁGINA:

1. Página "Carros"
Ao entrar na página, mostrar todas as marcas disponíveis em uma grade organizada.

Cada marca deve aparecer como um card contendo:
- Logo da marca
- Nome da marca
- Quantidade de carros cadastrados
- Botão "Ver carros"

Exemplo:

CHEVROLET
12 carros
[Ver carros]

TOYOTA
15 carros
[Ver carros]

VOLKSWAGEN
18 carros
[Ver carros]

2. Ao clicar em uma marca:
Abrir uma página/seção específica daquela marca.

Exemplo:

CHEVROLET

"Modelos Chevrolet disponíveis"

[Pesquisar modelo...]

Cards dos carros:

┌─────────────────────────────┐
│ Imagem do carro             │
│ Chevrolet Onix              │
│ 2026                        │
│ 1.0 Flex                    │
│ R$ 101.790                  │
│                             │
│ [Ver detalhes]              │
└─────────────────────────────┘

3. Cada marca deve mostrar SOMENTE os carros pertencentes a ela.

Não misturar carros de marcas diferentes.

A relação deve ser feita pelo `brandId`/ID da marca existente no banco de dados, e não apenas pelo nome digitado.

4. Manter todos os dados que os carros já possuem.

Não apagar:
- ID
- Marca
- Modelo
- Ano
- Tipo
- Preço
- Motor
- Potência
- Torque
- Câmbio
- Combustível
- Consumo
- Aceleração
- Velocidade máxima
- Número de lugares
- Porta-malas
- Fonte do preço
- Data de atualização
- Nível de confiança
- URL oficial
- URL da concessionária

5. ADICIONAR FILTROS

Na página de carros, criar filtros para:

- Marca
- Modelo
- Ano
- Tipo de carro
- Combustível
- Faixa de preço

Também adicionar uma barra de pesquisa:

"Digite marca ou modelo..."

A pesquisa deve funcionar em tempo real.

6. ORGANIZAÇÃO

Ordenar as marcas alfabeticamente.

Dentro de cada marca, ordenar os carros por:
1. Modelo
2. Ano

Criar uma opção para alterar a ordenação:

- A-Z
- Z-A
- Menor preço
- Maior preço
- Mais recentes
- Mais antigos

7. CONTADOR

Mostrar no topo:

"78 marcas"
"691 carros cadastrados"

Esses números devem ser calculados automaticamente pelo banco de dados, e NÃO escritos manualmente.

Se existirem novos carros futuramente, o contador deve atualizar automaticamente.

8. URL/NAVEGAÇÃO

Criar URLs organizadas, por exemplo:

/carros
/carros/chevrolet
/carros/toyota
/carros/volkswagen
/carros/ford

E para o modelo:

/carros/chevrolet/onix
/carros/toyota/corolla

9. PÁGINA DE DETALHES

Ao clicar em "Ver detalhes", abrir uma página completa do veículo contendo:

- Imagem
- Marca
- Modelo
- Ano
- Preço
- Motor
- Potência
- Torque
- Câmbio
- Combustível
- Consumo
- Aceleração
- Velocidade máxima
- Lugares
- Porta-malas
- Fonte do preço
- Data da última atualização

Também mostrar:

"Preço atualizado em: DD/MM/AAAA"

E um botão:

"Ver fonte do preço"

que deve abrir a URL oficial cadastrada para aquele veículo.

10. DESIGN

Manter o design atual do site, mas deixar essa seção mais profissional, organizada e moderna.

Usar:
- Cards modernos
- Boa hierarquia visual
- Logos das marcas
- Imagens dos veículos
- Espaçamento adequado
- Responsividade
- Animações leves
- Hover nos cards
- Layout adaptável para computador, tablet e celular

11. IMPORTANTE SOBRE O BANCO DE DADOS

Utilize os dados existentes no meu projeto.

NÃO recrie uma lista fictícia de carros.

NÃO duplique carros.

NÃO remova carros existentes.

NÃO altere preços automaticamente nesta etapa.

A relação entre marca e carro deve utilizar o ID da marca (`brandId`) existente no banco.

Se houver carros sem uma marca correspondente, NÃO exclua esses carros. Crie uma lista de "Carros pendentes de classificação" para que possam ser corrigidos posteriormente.

12. PREPARAÇÃO PARA ATUALIZAÇÃO AUTOMÁTICA

Estruture o código de forma que futuramente seja possível conectar um sistema de atualização de preços.

Cada carro deve continuar tendo:

- `price`
- `priceSource`
- `lastUpdated`
- `dataConfidence`
- `officialUrl`
- `dealerSearchUrl`

Não remover esses campos.

13. IMPORTANTE

Antes de alterar o código:

1. Analise a estrutura atual do projeto.
2. Identifique onde estão os 691 carros e as marcas.
3. Identifique como `brandId` está relacionado aos carros.
4. Verifique se existem outros carros em arquivos diferentes.
5. Não substitua dados existentes sem necessidade.
6. Faça a alteração de forma compatível com a estrutura atual.

Depois implemente a nova organização.

RESULTADO ESPERADO:

Quando o usuário entrar em "Carros", ele verá primeiro as marcas.

Exemplo:

🚗 CARROS

[Pesquisar marca ou modelo...]

78 MARCAS

[Chevrolet] [Fiat] [Ford] [Honda]
[Toyota] [Volkswagen] [BMW] [Audi]
[Mercedes-Benz] [Hyundai] [Nissan]
...

Ao clicar em Chevrolet:

CHEVROLET
12 carros encontrados

[Pesquisar Chevrolet...]

[Onix] [Onix Plus] [Tracker] [Montana]
[Spin] [S10] [Trailblazer] ...

Ao clicar em um modelo:

CHEVROLET ONIX
2026

R$ XXX.XXX

[Ver especificações]

A implementação deve ser dinâmica e baseada no banco de dados, para que qualquer alteração futura nos carros ou nas marcas seja refletida automaticamente no site.