# Exemplos nesta API
## Get User By Id:
`````http://localhost:2006/motoraApi/api/User/:id`````
- Retorna um usuário simulado, variado e respeitando o ID passado
```JSON
{
	"id": "3c61fd2e-07d6-4e16-b424-b9f7b27477a0",
	"name": "Ana Clara Souza",
	"cpf": "741.852.963-20",
	"email": "maria.oliveira123@gmail.com",
	"profile": "Administrador",
	"createdAt": "14:21:10 01/04/2026",
	"isDeleted": false
} 
```


## Get Users
- Respeita o contrato de saída da API real, com o formato:
```JSON
{
    "data": [...],
    "totalRecords": 20,
    "currentPage": 1,
    "totalPages": 5
}
```

- Permite aplicar filtros, como na API real
- URL: http://localhost:2006/motoraApi/api/Users?search=victor
```JSON

{
    "data": [
        {
            "id": "ad0cbccc-bf3c-488e-83fd-0f66e1162bda",
            "name": "Maria Oliveira victor",
            "cpf": "451.723.908-44",
            "email": "cliente+vip@servico.net",
            "profile": "Administrador",
            "createdAt": "14:21:10 01/04/2026",
            "isDeleted": false
        },
        {
            "id": "1a42e621-a832-478e-b569-b760a9159925",
            "name": "Maria Clara victor",
            "cpf": "145.382.206-20",
            "email": "financeiro@negocio.com.br",
            "profile": "Administrador",
            "createdAt": "14:21:10 01/04/2026",
            "isDeleted": false
        }
    ],
    "totalRecords": 2,
    "currentPage": 1,
    "totalPages": 5
}
```

- Nesse caso, dentro de ```name```, foi adicionado **victor** permitindo, por exemplo, que no frontend fosse simulado um sistema de Highlight de busca


## Create User
- Basta enviar a estrutura. O sistema simula a resposta real, adicionando um ID e retornando a entidade criada

## Erros:
- Pode-se passar o parâmetro ```vss_isError=true```, nesse caso, será simulado um erro de usuário já existente
```JSON
{
    "status": 400,
    "message": "Usuário já existente",
    "details": null
} 
```
