
const dao = require("../daos/crudDAO");

async function listar(req, res) {
  try {
    const dados = await dao.listar(req.recurso);
    res.json(dados);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
}

async function buscar(req, res) {
  try {
    const registro = await dao.buscarPorId(req.recurso, req.params.id);

    if (!registro) {
      return res.status(404).json({ erro: "Registro não encontrado." });
    }

    res.json(registro);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
}

async function criar(req, res) {
  try {
    const registro = await dao.criar(req.recurso, req.body);
    res.status(201).json(registro);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
}

async function atualizar(req, res) {
  try {
    const registro = await dao.atualizar(
      req.recurso,
      req.params.id,
      req.body
    );

    if (!registro) {
      return res.status(404).json({ erro: "Registro não encontrado." });
    }

    res.json(registro);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
}

async function excluir(req, res) {
  try {
    const resultado = await dao.excluir(req.recurso, req.params.id);

    if (!resultado) {
      return res.status(404).json({ erro: "Registro não encontrado." });
    }

    res.json({ mensagem: "Registro excluído com sucesso." });
  } catch (erro) {
    res.status(400).json({
      erro: "Não foi possível excluir. Verifique os relacionamentos."
    });
  }
}

module.exports = { listar, buscar, criar, atualizar, excluir };
