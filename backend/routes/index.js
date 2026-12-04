
const express = require("express");
const controller = require("../controllers/crudController");

const router = express.Router();

const recursos = [
  "pacientes",
  "medicos",
  "especialidades",
  "consultas"
];

recursos.forEach(recurso => {
  const definirRecurso = (req, res, next) => {
    req.recurso = recurso;
    next();
  };

  router.get(`/${recurso}`, definirRecurso, controller.listar);
  router.get(`/${recurso}/:id`, definirRecurso, controller.buscar);
  router.post(`/${recurso}`, definirRecurso, controller.criar);
  router.put(`/${recurso}/:id`, definirRecurso, controller.atualizar);
  router.delete(`/${recurso}/:id`, definirRecurso, controller.excluir);
});

module.exports = router;
