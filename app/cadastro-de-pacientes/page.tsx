"use client";

import PageCard from "../components/PageCard";
import { CriarPacienteHook } from "../hooks/criar-paciente";

export default function CadastroDePacientes() {
  const {
    nome, setNome,
    email, setEmail,
    telefone, setTelefone,
    success, error, loading,
    criarPaciente,
  } = CriarPacienteHook();

  return (
    <PageCard
      title="Cadastrar Novo Paciente"
      description="Preencha os dados abaixo para adicionar um paciente ao sistema."
    >
      <form className="flex flex-col gap-5" onSubmit={criarPaciente}>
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
          <label htmlFor="telefone" className="text-sm font-medium text-gray-700">
            Telefone
          </label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            placeholder="Ex: 11999999999"
            required
            minLength={8}
            maxLength={15}
            pattern="\d{8,15}"
            inputMode="numeric"
            title="Digite apenas números, no mínimo 8 dígitos."
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            value={telefone}
            onChange={(e) =>
              setTelefone(e.target.value.replace(/\D/g, ""))
            }
          />
        </div>

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {success && (
          <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Paciente cadastrado com sucesso!
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Cadastrando..." : "Cadastrar Paciente"}
        </button>
      </form>
    </PageCard>
  );
}
