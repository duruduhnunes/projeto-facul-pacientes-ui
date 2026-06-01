"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftOutlined,
  PlusOutlined,
  TeamOutlined,
  LoadingOutlined,
  WarningOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  CloseOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { VerPacientesHook } from "../hooks/ver-pacientes";
import { AtualizarPacienteHook } from "../hooks/atualizar-paciente";
import { DeletarPacienteHook } from "../hooks/deletar-paciente";

interface Paciente {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
}

type SearchMode = "email" | "id";

export default function VerPacientes() {
  const { pacientes, loading, error, fetchPacientes } = VerPacientesHook();
  const {
    atualizarPaciente,
    loading: savingUpdate,
    error: updateError,
  } = AtualizarPacienteHook();
  const {
    deletarPaciente,
    loading: savingDelete,
    error: deleteError,
  } = DeletarPacienteHook();

  const [searchMode, setSearchMode] = useState<SearchMode>("email");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    nome: "",
    email: "",
    telefone: "",
  });
  const [actionError, setActionError] = useState<string | null>(null);

  const pacientesFiltrados = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return pacientes as Paciente[];
    return (pacientes as Paciente[]).filter((p) => {
      const campo = searchMode === "email" ? p.email : String(p.id);
      return campo.toLowerCase().includes(term);
    });
  }, [pacientes, searchTerm, searchMode]);

  function abrirEdicao(p: Paciente) {
    setExpandedId(p.id);
    setConfirmDeleteId(null);
    setActionError(null);
    setEditForm({
      nome: p.nome ?? "",
      email: p.email ?? "",
      telefone: p.telefone ?? "",
    });
  }

  function fecharEdicao() {
    setExpandedId(null);
    setActionError(null);
  }

  async function salvarEdicao(id: string) {
    setActionError(null);
    const ok = await atualizarPaciente(id, editForm);
    if (ok) {
      await fetchPacientes();
      setExpandedId(null);
    }
  }

  async function confirmarExclusao(id: string) {
    setActionError(null);
    const ok = await deletarPaciente(id);
    if (ok) {
      await fetchPacientes();
      setConfirmDeleteId(null);
      setExpandedId(null);
    }
  }

  return (
    <div className="flex flex-col items-center px-6 py-12 animate-fade-up">
      <div className="w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 transition-colors mb-8"
        >
          <ArrowLeftOutlined />
          Voltar ao início
        </Link>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Pacientes Cadastrados
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {pacientesFiltrados.length > 0
                ? `${pacientesFiltrados.length} paciente(s) ${searchTerm ? "encontrado(s)" : "no total"}`
                : "Lista de todos os pacientes no sistema."}
            </p>
          </div>
          <Link
            href="/cadastro-de-pacientes"
            className="inline-flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <PlusOutlined />
            Novo Paciente
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-4 flex flex-col sm:flex-row gap-3">
          <div className="inline-flex bg-gray-100 rounded-lg p-1 self-start">
            <button
              type="button"
              onClick={() => setSearchMode("email")}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                searchMode === "email"
                  ? "bg-white shadow-sm text-blue-600 font-medium"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Email
            </button>
            <button
              type="button"
              onClick={() => setSearchMode("id")}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                searchMode === "id"
                  ? "bg-white shadow-sm text-blue-600 font-medium"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              ID
            </button>
          </div>
          <div className="relative flex-1">
            <SearchOutlined
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              style={{ fontSize: 14 }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                searchMode === "email"
                  ? "Buscar por email..."
                  : "Buscar por ID..."
              }
              className="w-full pl-9 pr-9 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Limpar busca"
              >
                <CloseOutlined style={{ fontSize: 12 }} />
              </button>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {loading && (
            <div className="flex items-center justify-center py-16 text-gray-400 text-sm gap-2">
              <LoadingOutlined style={{ fontSize: 16 }} />
              Carregando pacientes...
            </div>
          )}

          {error && !loading && (
            <div className="flex items-center justify-center py-16 text-center">
              <div className="flex flex-col items-center gap-2 text-red-500">
                <WarningOutlined style={{ fontSize: 32 }} />
                <p className="text-sm font-medium">{error}</p>
                <p className="text-xs text-gray-400">
                  Verifique se o backend está rodando em{" "}
                  {process.env.NEXT_PUBLIC_BACKEND}
                </p>
              </div>
            </div>
          )}

          {!loading && !error && pacientes.length === 0 && (
            <div className="flex items-center justify-center py-16 text-center">
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <TeamOutlined style={{ fontSize: 40 }} />
                <p className="text-sm font-medium">
                  Nenhum paciente cadastrado ainda.
                </p>
                <Link
                  href="/cadastro-de-pacientes"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Cadastrar o primeiro paciente
                </Link>
              </div>
            </div>
          )}

          {!loading &&
            !error &&
            pacientes.length > 0 &&
            pacientesFiltrados.length === 0 && (
              <div className="flex items-center justify-center py-12 text-center">
                <p className="text-sm text-gray-400">
                  Nenhum paciente encontrado para "{searchTerm}".
                </p>
              </div>
            )}

          {!loading && !error && pacientesFiltrados.length > 0 && (
            <ul className="divide-y divide-gray-100">
              {pacientesFiltrados.map((p) => {
                const isExpanded = expandedId === p.id;
                const isConfirmingDelete = confirmDeleteId === p.id;
                return (
                  <li
                    key={p.id}
                    className="px-6 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {p.nome}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">
                          {p.email}
                        </p>
                        {p.telefone && (
                          <p className="text-xs text-gray-400 mt-0.5">
                            {p.telefone}
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-0.5">
                          id: {p.id}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {!isExpanded ? (
                          <>
                            <button
                              type="button"
                              onClick={() => abrirEdicao(p)}
                              className="inline-flex items-center gap-1 text-xs text-blue-600 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors"
                            >
                              <EditOutlined />
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteId(p.id);
                                setExpandedId(null);
                                setActionError(null);
                              }}
                              className="inline-flex items-center gap-1 text-xs text-red-600 hover:bg-red-50 px-2 py-1 rounded-md transition-colors"
                            >
                              <DeleteOutlined />
                              Excluir
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={fecharEdicao}
                            className="inline-flex items-center gap-1 text-xs text-gray-500 hover:bg-gray-100 px-2 py-1 rounded-md transition-colors"
                          >
                            <CloseOutlined />
                            Cancelar
                          </button>
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">
                            Nome
                          </label>
                          <input
                            type="text"
                            value={editForm.nome}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                nome: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                email: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1">
                            Telefone
                          </label>
                          <input
                            type="text"
                            value={editForm.telefone}
                            onChange={(e) =>
                              setEditForm((f) => ({
                                ...f,
                                telefone: e.target.value,
                              }))
                            }
                            className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                          />
                        </div>
                        <div className="sm:col-span-3 flex items-center justify-end gap-2">
                          {(updateError || actionError) && (
                            <span className="text-xs text-red-500 mr-auto">
                              {updateError ?? actionError}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => salvarEdicao(p.id)}
                            disabled={savingUpdate}
                            className="inline-flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 disabled:opacity-60 transition-colors"
                          >
                            {savingUpdate ? (
                              <LoadingOutlined />
                            ) : (
                              <CheckOutlined />
                            )}
                            Salvar alterações
                          </button>
                        </div>
                      </div>
                    )}

                    {isConfirmingDelete && (
                      <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-end">
                        <p className="text-sm text-gray-600 mr-auto">
                          Excluir <strong>{p.nome}</strong>? Esta ação não pode
                          ser desfeita.
                        </p>
                        {(deleteError || actionError) && (
                          <span className="text-xs text-red-500">
                            {deleteError ?? actionError}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            setActionError(null);
                          }}
                          className="text-sm text-gray-500 hover:bg-gray-100 px-3 py-1.5 rounded-md transition-colors"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={() => confirmarExclusao(p.id)}
                          disabled={savingDelete}
                          className="inline-flex items-center gap-1 text-sm bg-red-600 text-white px-3 py-1.5 rounded-md hover:bg-red-700 disabled:opacity-60 transition-colors"
                        >
                          {savingDelete ? (
                            <LoadingOutlined />
                          ) : (
                            <DeleteOutlined />
                          )}
                          Confirmar exclusão
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
