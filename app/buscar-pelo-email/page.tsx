"use client";

import PageCard from "../components/PageCard";
import { BuscarPeloEmailHook } from "../hooks/buscar-pelo-email";
import { LoadingOutlined, UserOutlined } from "@ant-design/icons";

export default function BuscarPeloEmail() {
  const { buscarPeloEmail, email, setEmail, paciente, loading, error } = BuscarPeloEmailHook();

  return (
    <PageCard
      title="Buscar Paciente por Email"
      description="Digite o email para localizar as informações do paciente."
    >
      <form className="flex flex-col gap-5" onSubmit={buscarPeloEmail}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email do paciente
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Ex: joao@email.com"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? <><LoadingOutlined /> Buscando...</> : "Buscar Paciente"}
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
