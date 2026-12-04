
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Paciente = sequelize.define("Paciente", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cpf: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  telefone: DataTypes.STRING,
  email: DataTypes.STRING
});

const Especialidade = sequelize.define("Especialidade", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descricao: DataTypes.STRING
});

const Medico = sequelize.define("Medico", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  crm: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
});

const Consulta = sequelize.define("Consulta", {
  data: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  horario: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Agendada", "Realizada", "Cancelada"),
    defaultValue: "Agendada"
  }
});

Especialidade.hasMany(Medico, {
  foreignKey: { name: "EspecialidadeId", allowNull: false }
});

Medico.belongsTo(Especialidade, {
  foreignKey: { name: "EspecialidadeId", allowNull: false }
});

Paciente.hasMany(Consulta, {
  foreignKey: { name: "PacienteId", allowNull: false }
});

Consulta.belongsTo(Paciente, {
  foreignKey: { name: "PacienteId", allowNull: false }
});

Medico.hasMany(Consulta, {
  foreignKey: { name: "MedicoId", allowNull: false }
});

Consulta.belongsTo(Medico, {
  foreignKey: { name: "MedicoId", allowNull: false }
});

module.exports = {
  sequelize,
  Paciente,
  Especialidade,
  Medico,
  Consulta
};
