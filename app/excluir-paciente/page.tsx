"use client";

import PageCard from "../components/PageCard";
import { WarningOutlined } from "@ant-design/icons";
import { DeletarPacienteHook } from "../hooks/deletar-paciente";

export default function ExcluirPaciente() {
  const { deletarPaciente, error, id, loading, setId, success } =
    DeletarPacienteHook();
  return (
    <PageCard
      title="Excluir Paciente"
      description="Informe o ID do paciente que deseja remover do sistema."
    >
      <form className="flex flex-col gap-5" onSubmit={deletarPaciente}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="id" className="text-sm font-medium text-gray-700">
            ID do paciente
          </label>
          <input
            type="text"
            id="id"
            name="id"
            placeholder="Ex: 12345"
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2.5 items-start">
          <WarningOutlined className="text-red-500 mt-0.5 shrink-0" />
          <p className="text-xs text-red-600 leading-relaxed">
            Esta ação é permanente e não pode ser desfeita. O paciente será
            removido do sistema.
          </p>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 active:scale-95 transition-all"
        >
          Excluir Paciente
        </button>
        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {success && (
          <p className="text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            Paciente excluído com sucesso!
          </p>
        )}
      </form>
    </PageCard>
  );
}
