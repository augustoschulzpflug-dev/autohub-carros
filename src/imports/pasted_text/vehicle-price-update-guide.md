IMPORTANTE — VALORES DOS VEÍCULOS:

Existe um problema no banco de dados atual: alguns preços dos carros estão incorretos, desatualizados ou podem não corresponder ao preço atual de venda do veículo.

Quero que você trate a parte dos PREÇOS como uma prioridade.

NÃO considere automaticamente os preços que já estão cadastrados no código como corretos.

Para cada veículo, faça uma verificação do preço atual antes de apresentar o valor como "preço atual".

PRIORIDADE DAS FONTES:

1. Site oficial da montadora no Brasil
2. Configurador oficial da montadora
3. Ofertas oficiais da própria montadora
4. Concessionárias oficiais da marca
5. Outras fontes confiáveis somente quando não houver informação oficial disponível

NÃO utilize como preço principal:
- Sites de anúncios de terceiros
- OLX
- Marketplace
- Preços de carros usados
- Preços de seminovos
- Valores antigos encontrados em páginas desatualizadas
- Preços fictícios
- Valores estimados pela IA

IMPORTANTE:
O site trabalha principalmente com veículos 0 km.

Portanto, o preço apresentado deve corresponder a um veículo NOVO/0 KM, quando essa informação estiver disponível.

--------------------------------------------------

TIPOS DE PREÇO

Não misture diferentes tipos de preço.

Cada valor deve possuir uma classificação:

- PREÇO DE TABELA
- PREÇO "A PARTIR DE"
- OFERTA
- VENDA DIRETA
- PREÇO DE CONCESSIONÁRIA
- NÃO CONFIRMADO

Exemplo:

Toyota Corolla 2026

Preço de tabela:
R$ XXX.XXX

Oferta:
R$ XXX.XXX

Fonte:
Toyota Brasil

Data da consulta:
13/08/2026

--------------------------------------------------

VALIDAÇÃO

Para cada carro, verificar:

- Se o modelo ainda é vendido no Brasil
- Se o ano/modelo está correto
- Se o veículo é 0 km
- Se o preço corresponde à versão correta
- Se o preço corresponde ao mercado brasileiro
- Se a fonte ainda está ativa
- Data em que o preço foi encontrado

Se o preço existente no banco estiver diferente do preço encontrado na fonte oficial:

NÃO manter o preço antigo.

Atualizar para o preço confirmado.

Porém, antes de substituir o valor, registrar o valor anterior no histórico.

Exemplo:

Preço anterior:
R$ 149.990

Novo preço confirmado:
R$ 154.990

Alteração:
+ R$ 5.000

Data:
13/08/2026

Fonte:
Site oficial da montadora

--------------------------------------------------

HISTÓRICO DE PREÇOS

Nunca simplesmente apague um preço antigo.

Criar/usar uma tabela de histórico:

historico_precos

com:

- carro_id
- preço anterior
- novo preço
- data da alteração
- fonte
- tipo do preço
- motivo da alteração

Assim será possível visualizar a evolução dos preços.

--------------------------------------------------

PREÇOS NÃO ENCONTRADOS

Se não for possível confirmar o preço atual de determinado veículo:

NÃO inventar um valor.

Nesse caso:

preco_brl = NULL

status_preco = "NÃO CONFIRMADO"

E mostrar no site:

"Preço não confirmado atualmente."

Também registrar:

"Última verificação: DD/MM/AAAA"

--------------------------------------------------

PREÇOS "A PARTIR DE"

Tomar cuidado especial com valores como:

"A partir de R$ 99.990"

Esse valor NÃO deve ser apresentado como se fosse o preço de todas as versões.

Mostrar:

"A partir de R$ 99.990"

e não simplesmente:

"R$ 99.990"

Quando houver versões diferentes, cadastrar cada versão separadamente sempre que possível.

Exemplo:

Toyota Corolla GLi
R$ XXX.XXX

Toyota Corolla XEi
R$ XXX.XXX

Toyota Corolla Altis
R$ XXX.XXX

--------------------------------------------------

CONCESSIONÁRIAS

Quando o preço vier de uma concessionária, registrar:

- Nome da concessionária
- Cidade/estado
- URL
- Data da consulta
- Preço
- Versão
- Condições da oferta

Não confundir uma promoção específica de uma concessionária com o preço oficial nacional da montadora.

--------------------------------------------------

DATA DE ATUALIZAÇÃO

Todo carro precisa possuir:

lastUpdated

A data deve representar a última vez em que o preço foi realmente verificado.

Exemplo:

Última atualização:
13/08/2026

Não utilizar uma data antiga simplesmente porque ela já estava cadastrada no banco.

--------------------------------------------------

STATUS DO PREÇO

Criar os seguintes status:

CONFIRMADO
OFERTA
A PARTIR DE
VENDA DIRETA
NÃO CONFIRMADO
DESATUALIZADO

No site, o usuário deve conseguir identificar quando um preço é uma oferta ou preço inicial.

--------------------------------------------------

ATUALIZAÇÃO AUTOMÁTICA FUTURA

Estruturar o banco para que futuramente uma IA possa executar:

1. Identificar o carro
2. Identificar a marca
3. Encontrar a fonte oficial
4. Consultar o preço atual
5. Comparar com o banco
6. Detectar alteração
7. Salvar o preço antigo no histórico
8. Atualizar o preço
9. Atualizar a data
10. Salvar a fonte
11. Classificar o tipo de preço
12. Atualizar o site

A IA NUNCA deve inventar um preço para preencher um campo vazio.

--------------------------------------------------

REGRA ABSOLUTA

PRECISÃO DOS VALORES É MAIS IMPORTANTE QUE TER TODOS OS CAMPOS PREENCHIDOS.

É preferível ter:

"Preço não confirmado"

do que apresentar:

"R$ 150.000"

quando esse valor não puder ser comprovado.

--------------------------------------------------

ORGANIZAÇÃO POR MARCA

Além da correção dos valores, mantenha a reorganização dos carros por suas respectivas marcas.

Usar o `brandId` existente no banco para relacionar cada veículo à sua marca.

Não criar relações manualmente pelo nome se já existir um ID.

A página deve ficar:

CARROS
↓
MARCAS
↓
MODELOS DA MARCA
↓
VERSÕES
↓
DETALHES DO VEÍCULO
↓
PREÇO + FONTE + DATA DA ATUALIZAÇÃO

--------------------------------------------------

ANTES DE FINALIZAR

Faça uma auditoria no banco atual e gere uma lista:

1. Carros com preço confirmado
2. Carros com preço alterado
3. Carros com preço desatualizado
4. Carros sem fonte
5. Carros cujo preço não pôde ser confirmado
6. Carros que não são mais vendidos como 0 km
7. Carros duplicados

NÃO exclua automaticamente os registros problemáticos.

Marque-os para revisão.

O objetivo é que o site tenha dados confiáveis e verificáveis, mesmo que isso signifique deixar alguns veículos temporariamente sem preço.