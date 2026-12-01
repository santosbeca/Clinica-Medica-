
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api"
});

export async function listar(recurso) {
  const resposta = await api.get(`/${recurso}`);
  return resposta.data;
}

export async function criar(recurso, dados) {
  const resposta = await api.post(`/${recurso}`, dados);
  return resposta.data;
}

export async function atualizar(recurso, id, dados) {
  const resposta = await api.put(`/${recurso}/${id}`, dados);
  return resposta.data;
}

export async function excluir(recurso, id) {
  const resposta = await api.delete(`/${recurso}/${id}`);
  return resposta.data;
}
