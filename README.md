# API Suporte

---

# Como rodar
- Clone o repositório localmente
- Baixe as dependências:
```
npm i
```
- Adicionar rotas e swagger:
```
npm run tsoa:update
```
- Rodar:
```
npm run dev
```

---


# Informações gerais
- A API roda em localhost, na porta 2006, por padrão
- Swagger disponível no endpoint ```/docs```


# Estrutura de pastas
```
API_SUPORTE
├── docs
├── src
│   ├── APIs
│   ├── common
│   ├── routes
│   ├── swagger
│   ├── types
│   └── app.ts
├── package.json
├── tsconfig.json
└── README.md
```

- ``APIs`` Pasta onde os Mocks são realizados
- ``common`` Itens usados em mais de um serviço
- ``routes`` e ``swagger`` Pastas criadas automaticamente pela lib TSOA, não é preciso modificar


## Pasta Common
- Informações, funções, utils utilizados por mais de 1 serviço
- ```data``` Contém:
  - Nomes
  - Emails
  - CPFs formatados
- ````middleware````
  - Middlewares que podem ser usadas em todos os fluxos
- ````helpers````
  - Funções auxiliares
  - Funções de suporte


# Swagger
- Há suporte nativo para documentação swagger
- Disponível em: ``/docs``
- ⚠️ATENÇÃO:
    - Para documentação swagger, utiliza-se a biblioteca TSOA + swagger
    - Em caso de atualização nos tipos de entrada/saída ou endpoint, é preciso rodar:
```
npm run tsoa:update
```



# Vantagem em desenvolvimento
- Em um frontend, por exemplo, é possível alterar rapidamente entre API, sem alterar o código real
```dotenv
# Para usar API de suporte (permite edição em tempo real)
API_URL=http://localhost:2006/motoraApi

# Para testar com API real, mas rodando localmente
#API_URL=https://localhost:5051

# Para testar API em produção/homologação
#API_URL=https://motora.api.com

```
- O código permanecerá intocado mesmo alterando a URL:
```ts
const get = async () => await axios(`${API_URL}/api/users?page=1&search=victor`)
```
