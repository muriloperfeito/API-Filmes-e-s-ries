API REST simples para filmes e séries

## Pré-requisitos - Node.js instalado 

## Como rodar 

### Instalar dependências
bash

npm i
### Iniciar o servidor
bash

node index.js
### Acessar 
Abra o navegador em: http://localhost:3000 

### Endpoints 


## Filmes
 
| Método | Endpoint         | Descrição                     |
| ------ | ---------------- | ----------------------------- |
| GET    | `/filmes`        | Lista todos os filmes         |
| GET    | `/filmes?genre=` | Filtra filmes por gênero      |
| GET    | `/filmes/:id`    | Buscar um filme específico    |
| POST   | `/filmes`        | Criar um novo filme           |
 
---
 
## Séries
 
| Método | Endpoint         | Descrição                      |
| ------ | ---------------- | ------------------------------ |
| GET    | `/series`        | Lista todas as séries          |
| GET    | `/series?genre=` | Filtra séries por gênero       |
| GET    | `/series/:id`    | Buscar uma série específica    |
| POST   | `/series`        | Criar uma nova série           |
 
---

## Tecnologias 
- Node.js 
- Express.js

## Notas - 

Os dados são armazenados em memória (reiniciar o servidor apaga tudo)
