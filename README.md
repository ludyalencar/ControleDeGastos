# Controle de Gastos Residenciais

Sistema para gerenciamento de gastos residenciais, permitindo o cadastro de pessoas, o registro de suas transações financeiras (receitas e despesas) e a consulta de totais consolidados.

## Sobre o projeto

O sistema foi desenvolvido como desafio técnico, com foco em:

- Cadastro de pessoas (criação, listagem e remoção)
- Cadastro de transações financeiras (criação e listagem), vinculadas a uma pessoa
- Consulta de totais de receitas, despesas e saldo, por pessoa e de forma geral
- Regra de negócio: pessoas menores de 18 anos só podem cadastrar despesas

## Tecnologias utilizadas

**Back-end**
- .NET / C#
- ASP.NET Core Web API
- Entity Framework Core
- SQLite (persistência local em arquivo)
- Swagger (documentação e teste dos endpoints)

**Front-end**
- React
- TypeScript
- Vite
- Bootstrap 5 (estilização)
- Bootstrap Icons

## Estrutura do projeto

```
ControleDeGastos/
├── Backend/
│   └── ControleGastos.Api/
│       ├── Controllers/       # Endpoints da API (Pessoas e Transações)
│       ├── Services/          # Regras de negócio
│       ├── Models/            # Entidades do banco de dados
│       ├── DTOs/               # Objetos de transferência de dados
│       ├── Data/               # Contexto do banco (EF Core)
│       ├── Exceptions/         # Exceções customizadas de regras de negócio
│       └── Program.cs
│
└── Frontend/
    └── controle-gastos-frontend/
        ├── src/
        │   ├── pages/           # Telas: Pessoas, Transações, Totais
        │   ├── api.ts           # Chamadas à API do back-end
        │   ├── types.ts         # Tipos TypeScript (espelham os DTOs)
        │   └── App.tsx
        └── public/
            └── favicon.svg
```

## Funcionalidades

### Cadastro de pessoas
- Criação de pessoa (nome e idade)
- Listagem de todas as pessoas cadastradas
- Remoção de pessoa (remove também, em cascata, todas as suas transações)

### Cadastro de transações
- Criação de transação (descrição, valor, data, tipo e pessoa vinculada)
- Listagem de todas as transações cadastradas
- Validação: pessoas menores de 18 anos só podem cadastrar despesas

### Consulta de totais
- Total de receitas, despesas e saldo por pessoa
- Total geral, somando todas as pessoas cadastradas

## Como executar o projeto

### Pré-requisitos
- [.NET SDK](https://dotnet.microsoft.com/download) instalado
- [Node.js](https://nodejs.org/) instalado (inclui o npm)

### Back-end

```bash
cd Backend/ControleGastos.Api
dotnet run
```

A API sobe por padrão em `http://localhost:5129`. A documentação interativa (Swagger) fica disponível em:

```
http://localhost:5129/swagger
```

O banco de dados SQLite (`controlegastos.db`) é criado automaticamente na primeira execução, garantindo a persistência dos dados entre execuções.

### Front-end

Em outro terminal:

```bash
cd Frontend/controle-gastos-frontend
npm install
npm run dev
```

A aplicação sobe por padrão em `http://localhost:5173`.

> **Importante:** o back-end precisa estar rodando para que o front-end funcione corretamente, já que todas as telas consomem dados da API.

## Regras de negócio implementadas

- Toda transação precisa estar vinculada a uma pessoa já cadastrada.
- Pessoas menores de 18 anos só podem ter despesas cadastradas em seu nome; uma tentativa de cadastrar receita para um menor de idade retorna erro.
- Ao remover uma pessoa, todas as transações associadas a ela são removidas automaticamente (cascade delete).

## Autor

Desenvolvido por Ludmyla.
