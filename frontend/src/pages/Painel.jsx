
import { useEffect, useState } from "react";
import {
  listar,
  criar,
  atualizar,
  excluir
} from "../daos/api";

import { recursos } from "../models/recursos";
import Formulario from "../components/Formulario";

import {
  Users,
  Stethoscope,
  ClipboardList,
  CalendarDays,
  Plus,
  Pencil,
  Trash2
} from "lucide-react";

const icones = {
  pacientes: Users,
  medicos: Stethoscope,
  especialidades: ClipboardList,
  consultas: CalendarDays
};

export default function Painel() {
  const [aba, setAba] = useState("pacientes");
  const [registros, setRegistros] = useState([]);
  const [editando, setEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const configuracao = recursos[aba];
  const Icone = icones[aba];

  async function carregar() {
    try {
      setErro("");
      const dados = await listar(aba);
      setRegistros(dados);
    } catch {
      setErro("Não foi possível carregar os dados. Verifique se o backend está funcionando.");
    }
  }

  useEffect(() => {
    carregar();
    setEditando(null);
    setMostrarFormulario(false);
  }, [aba]);

  async function salvar(dados) {
    try {
      const convertidos = { ...dados };

      configuracao.campos
        .filter(campo => campo.tipo === "relacao")
        .forEach(campo => {
          if (convertidos[campo.nome] !== undefined) {
            convertidos[campo.nome] = Number(convertidos[campo.nome]);
          }
        });

      if (editando) {
        await atualizar(aba, editando.id, convertidos);
        setMensagem("Cadastro atualizado com sucesso!");
      } else {
        await criar(aba, convertidos);
        setMensagem("Cadastro realizado com sucesso!");
      }

      setMostrarFormulario(false);
      setEditando(null);
      await carregar();
    } catch (error) {
      setErro(error.response?.data?.erro || "Erro ao salvar cadastro.");
    }
  }

  async function remover(id) {
    if (!window.confirm("Deseja realmente excluir este registro?")) return;

    try {
      await excluir(aba, id);
      setMensagem("Registro excluído com sucesso!");
      await carregar();
    } catch (error) {
      setErro(error.response?.data?.erro || "Não foi possível excluir.");
    }
  }

  function iniciarEdicao(registro) {
    const dados = { ...registro };

    configuracao.campos
      .filter(campo => campo.tipo === "relacao")
      .forEach(campo => {
        dados[campo.nome] = String(dados[campo.nome] ?? "");
      });

    setEditando(dados);
    setMostrarFormulario(true);
  }

  return (
    <div className="aplicacao">
      <aside className="menu-lateral">
        <div className="marca">
          <div className="marca-icone">
            <Stethoscope size={25} />
          </div>
          <div>
            <h2>Clínica Médica</h2>
            <span>Gestão de atendimento</span>
          </div>
        </div>

        <p className="menu-titulo">MENU PRINCIPAL</p>

        {Object.entries(recursos).map(([chave, item]) => {
          const ItemIcone = icones[chave];

          return (
            <button
              key={chave}
              className={`item-menu ${aba === chave ? "ativo" : ""}`}
              onClick={() => {
                setAba(chave);
                setMensagem("");
                setErro("");
              }}
            >
              <ItemIcone size={19} />
              {item.titulo}
            </button>
          );
        })}

        <div className="menu-rodape">
          Sistema de Gerenciamento
          <br />
          Clínica Médica
        </div>
      </aside>

      <main className="conteudo">
        <header className="cabecalho">
          <div>
            <span className="subtitulo">PAINEL DE CONTROLE</span>
            <h1>{configuracao.titulo}</h1>
          </div>

          <button
            className="botao-principal"
            onClick={() => {
              setEditando(null);
              setMostrarFormulario(true);
              setMensagem("");
              setErro("");
            }}
          >
            <Plus size={19} />
            Novo cadastro
          </button>
        </header>

        <section className="cartao-resumo">
          <div className="resumo-icone">
            <Icone size={26} />
          </div>
          <div>
            <span>Total de registros</span>
            <strong>{registros.length}</strong>
          </div>
        </section>

        {mensagem && <div className="mensagem sucesso">{mensagem}</div>}
        {erro && <div className="mensagem erro">{erro}</div>}

        {mostrarFormulario && (
          <section className="painel-formulario">
            <h2>{editando ? "Editar cadastro" : "Novo cadastro"}</h2>

            <Formulario
              campos={configuracao.campos}
              dadosIniciais={editando}
              aoSalvar={salvar}
              aoCancelar={() => {
                setMostrarFormulario(false);
                setEditando(null);
              }}
            />
          </section>
        )}

        <section className="painel-tabela">
          <div className="titulo-tabela">
            <h2>Lista de {configuracao.titulo.toLowerCase()}</h2>
            <p>Gerencie os registros cadastrados no sistema.</p>
          </div>

          <div className="tabela-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  {configuracao.campos.map(campo => (
                    <th key={campo.nome}>{campo.label}</th>
                  ))}
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {registros.map(registro => (
                  <tr key={registro.id}>
                    <td>{registro.id}</td>

                    {configuracao.campos.map(campo => (
                      <td key={campo.nome}>
                        {registro[campo.nome] ?? "-"}
                      </td>
                    ))}

                    <td>
                      <div className="botoes-tabela">
                        <button
                          className="editar"
                          title="Editar"
                          onClick={() => iniciarEdicao(registro)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="excluir"
                          title="Excluir"
                          onClick={() => remover(registro.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {registros.length === 0 && (
                  <tr>
                    <td
                      colSpan={configuracao.campos.length + 2}
                      className="vazio"
                    >
                      Nenhum registro encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

