
import { useEffect, useState } from "react";
import { listar } from "../daos/api";

export default function Formulario({
  campos,
  dadosIniciais,
  aoSalvar,
  aoCancelar
}) {
  const [dados, setDados] = useState(dadosIniciais || {});
  const [opcoes, setOpcoes] = useState({});

  useEffect(() => {
    setDados(dadosIniciais || {});
  }, [dadosIniciais]);

  useEffect(() => {
    async function carregarOpcoes() {
      const resultado = {};

      for (const campo of campos.filter(c => c.tipo === "relacao")) {
        try {
          resultado[campo.recurso] = await listar(campo.recurso);
        } catch {
          resultado[campo.recurso] = [];
        }
      }

      setOpcoes(resultado);
    }

    carregarOpcoes();
  }, [campos]);

  function alterar(campo, valor) {
    setDados(atual => ({ ...atual, [campo]: valor }));
  }

  function enviar(evento) {
    evento.preventDefault();
    aoSalvar(dados);
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      {campos.map(campo => (
        <div className="campo" key={campo.nome}>
          <label>{campo.label}</label>

          {campo.tipo === "relacao" ? (
            <select
              required={campo.obrigatorio}
              value={dados[campo.nome] ?? ""}
              onChange={e => alterar(campo.nome, e.target.value)}
            >
              <option value="">Selecione</option>
              {(opcoes[campo.recurso] || []).map(item => (
                <option key={item.id} value={item.id}>
                  {item.nome}
                </option>
              ))}
            </select>
          ) : campo.tipo === "select" ? (
            <select
              value={dados[campo.nome] || campo.opcoes[0]}
              onChange={e => alterar(campo.nome, e.target.value)}
            >
              {campo.opcoes.map(opcao => (
                <option key={opcao} value={opcao}>{opcao}</option>
              ))}
            </select>
          ) : (
            <input
              type={campo.tipo}
              required={campo.obrigatorio}
              value={dados[campo.nome] ?? ""}
              onChange={e => alterar(campo.nome, e.target.value)}
            />
          )}
        </div>
      ))}

      <div className="acoes-formulario">
        <button type="submit" className="botao-principal">
          Salvar
        </button>
        <button
          type="button"
          className="botao-secundario"
          onClick={aoCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
