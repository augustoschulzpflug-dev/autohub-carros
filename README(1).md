# Banco do projeto automotivo

Arquivo de origem: Documento sem título.pdf

Foram encontrados:
- 78 marcas
- 691 modelos/registros de carros

A estrutura original do PDF foi preservada: IDs, marcas, modelos, anos, tipos,
preços e especificações foram extraídos sem substituir valores por dados externos.

## Atenção
O arquivo contém registros com anos 2022/2024 e vários preços sem fonte oficial.
Por isso, o banco cria `status_verificacao`:
- `com_fonte`: possui elementos de fonte no arquivo
- `verificar`: precisa ser conferido antes de ser apresentado como preço atual de 0 km

Isso é importante para o teu projeto: o banco não deve chamar de "preço atualizado"
um valor antigo só porque ele existe no código original.

Arquivos:
- banco_projeto_automotivo.sql
- carros_691_extraidos.csv
- carros_691_extraidos.json
- marcas_78_extraidas.csv
