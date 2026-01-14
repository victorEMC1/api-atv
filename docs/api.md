# Documentação da API de Produtos

## Listar todos os produtos

GET /products

## Buscar produto por ID

GET /products/1

Resposta erro:
Status 404
{
"message": "Produto não encontrado"
}

## Buscar produtos por categoria

GET /products/category/Periféricos

## Buscar produtos por preço máximo

GET /products/price/search?max=500
