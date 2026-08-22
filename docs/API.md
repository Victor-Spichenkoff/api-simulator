# Pasta APIs

- Está pasta é usada para simular efetivamente os serviços
- Tudo dentro dela é exclusivamente para o serviço criado
- Cada serviço deve ficar dentro de sua respectiva pasta


# Estrutura de uma API
- Importante: O nome dos arquivos dentro desta pasta segue a regra: [nome].[nomeDaApi].ts
- Exemplos:
```ts
//válidos
user.motoraApi.ts
userController.motoraApi.ts
teste.apiDeTeste.ts

//inválidos
user.ts
motoraApiUser.ts
testeApiDeTeste.ts
```



## Pastas
- Este é o exemplo de um serviço:
```
motoraApi
    ├───controllers
    ├───entities
    ├───middlewares
    └───services
```

- Controllers
    - Contém a lógica HTTP e definições de rotas, muito importante para swagger
- Services
    - Contém a lógica real para cada endpoint
- Entities
    - Define entidades, como user, driver...
    - Pode incluir filtros, DTOs, mapeamentos de respostas
    - Nesta pasta, são definidos as tipagens de entrada e saída
    - Prefira usar interfaces para melhor suporte com a lib TSOA
- Middlewares
