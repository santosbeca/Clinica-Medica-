
const {
  Paciente,
  Especialidade,
  Medico,
  Consulta
} = require("../models");

const modelos = {
  pacientes: Paciente,
  especialidades: Especialidade,
  medicos: Medico,
  consultas: Consulta
};

function obterModelo(recurso) {
  const modelo = modelos[recurso];

  if (!modelo) {
    throw new Error("Recurso não encontrado.");
  }

  return modelo;
}

async function listar(recurso) {
  const Modelo = obterModelo(recurso);

  return await Modelo.findAll({
    order: [["id", "DESC"]]
  });
}

async function buscarPorId(recurso, id) {
  const Modelo = obterModelo(recurso);
  return await Modelo.findByPk(id);
}

async function criar(recurso, dados) {
  const Modelo = obterModelo(recurso);
  return await Modelo.create(dados);
}

async function atualizar(recurso, id, dados) {
  const Modelo = obterModelo(recurso);
  const registro = await Modelo.findByPk(id);

  if (!registro) return null;

  await registro.update(dados);
  return registro;
}

async function excluir(recurso, id) {
  const Modelo = obterModelo(recurso);
  const registro = await Modelo.findByPk(id);

  if (!registro) return false;

  await registro.destroy();
  return true;
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir
};
