
# Sistema de Gerenciamento de Clínica Médica

## Descrição

Sistema desenvolvido para gerenciar pacientes,
médicos, especialidades e consultas médicas.

## Tecnologias

### Frontend
- React
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express
- Sequelize
- SQLite

## Funcionalidades

- Cadastrar pacientes.
- Listar pacientes.
- Editar pacientes.
- Excluir pacientes.
- Cadastrar médicos.
- Gerenciar especialidades.
- Agendar consultas.
- Editar consultas.
- Excluir consultas.

## Relacionamentos

- Uma especialidade possui vários médicos.
- Um médico pertence a uma especialidade.
- Um paciente possui várias consultas.
- Um médico pode realizar várias consultas.

## Como executar

### Backend

Entre na pasta backend:

```bash
cd backend
npm install
npm run dev
```

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

## Banco de dados

O projeto utiliza SQLite com Sequelize.
O banco é criado automaticamente na inicialização
do servidor.



Aplicar conceitos de CRUD, DAO, Models,
Controllers, Routes e relacionamentos entre objetos.
