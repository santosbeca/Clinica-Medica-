
export const recursos = {
  pacientes: {
    titulo: "Pacientes",
    campos: [
      { nome: "nome", label: "Nome", tipo: "text", obrigatorio: true },
      { nome: "cpf", label: "CPF", tipo: "text", obrigatorio: true },
      { nome: "telefone", label: "Telefone", tipo: "text" },
      { nome: "email", label: "E-mail", tipo: "email" }
    ]
  },

  especialidades: {
    titulo: "Especialidades",
    campos: [
      { nome: "nome", label: "Nome da especialidade", tipo: "text", obrigatorio: true },
      { nome: "descricao", label: "Descrição", tipo: "text" }
    ]
  },

  medicos: {
    titulo: "Médicos",
    campos: [
      { nome: "nome", label: "Nome do médico", tipo: "text", obrigatorio: true },
      { nome: "crm", label: "CRM", tipo: "text", obrigatorio: true },
      {
        nome: "EspecialidadeId",
        label: "Especialidade",
        tipo: "relacao",
        recurso: "especialidades",
        obrigatorio: true
      }
    ]
  },

  consultas: {
    titulo: "Consultas",
    campos: [
      {
        nome: "PacienteId",
        label: "Paciente",
        tipo: "relacao",
        recurso: "pacientes",
        obrigatorio: true
      },
      {
        nome: "MedicoId",
        label: "Médico",
        tipo: "relacao",
        recurso: "medicos",
        obrigatorio: true
      },
      { nome: "data", label: "Data", tipo: "date", obrigatorio: true },
      { nome: "horario", label: "Horário", tipo: "time", obrigatorio: true },
      {
        nome: "status",
        label: "Status",
        tipo: "select",
        opcoes: ["Agendada", "Realizada", "Cancelada"]
      }
    ]
  }
};
