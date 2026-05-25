"use client";

import { UserOutlined } from "@ant-design/icons";
import PageCard from "../components/PageCard";
import { BuscarPeloIdHook } from "../hooks/buscar-pelo-id";

export default function BuscarPeloId() {
  const { error, paciente, loading, setId, buscarPeloId } = BuscarPeloIdHook();
  return (
    <PageCard
      title="Buscar Paciente por ID"
      description="Digite o ID para localizar as informações do paciente."
    >
      <form className="flex flex-col gap-5" onSubmit={buscarPeloId}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="id" className="text-sm font-medium text-gray-700">
            ID do paciente
          </label>
          <input
            type="text"
            id="id"
            name="id"
            placeholder="Ex: 12345"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="mt-2 w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all"
        >
          Buscar Paciente
        </button>
      </form>

      {error && (
        <p className="mt-4 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {paciente && (
        <div className="mt-6 border border-gray-200 rounded-xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <UserOutlined />
            </div>
            <h3 className="font-semibold text-gray-800">{paciente.nome}</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-xs text-gray-400">ID</p>
              <p className="text-gray-700 font-mono text-xs">{paciente.id}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Email</p>
              <p className="text-gray-700">{paciente.email}</p>
            </div>
            {paciente.telefone && (
              <div>
                <p className="text-xs text-gray-400">Telefone</p>
                <p className="text-gray-700">{paciente.telefone}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </PageCard>
  );
}
