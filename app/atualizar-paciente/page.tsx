"use client";
import PageCard from "../components/PageCard";
import { AtualizarPacienteHook } from "../hooks/atualizar-paciente";

export default function AtualizarPaciente() {
  const {
    id,
    setId,
    nome,
    setNome,
    email,
    setEmail,
    telefone,
    setTelefone,
    success,
    error,
    loading,
    atualizarPaciente,
  } = AtualizarPacienteHook();
  return (
    <PageCard
      title="Atualizar Paciente"
      description="Informe o id do paciente e os novos dados para atualizar as informações no sistema."
    >
      <form className="flex flex-col gap-5" onSubmit={atualizarPaciente}>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="id"
            className="text-sm font-medium text-gray-700"
          ></label>
          <input
            type="text"
            id="id"
            name="id"
            placeholder="ID do paciente (Ex: 12345)"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="nome" className="text-sm font-medium text-gray-700">
            Nome completo
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Ex: João da Silva"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email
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

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="telefone"
            className="text-sm font-medium text-gray-700"
          >
            Telefone
          </label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            placeholder="Ex: (11) 99999-9999"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {success && (
          <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Paciente atualizado com sucesso!
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Atualizando..." : "Atualizar Paciente"}
        </button>
      </form>
    </PageCard>
  );
}
