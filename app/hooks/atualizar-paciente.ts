import { useState } from "react";

interface AtualizarPayload {
  nome: string;
  email: string;
  telefone?: string;
}

export function AtualizarPacienteHook() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function atualizarPaciente(id: string, dados: AtualizarPayload) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        },
      );
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const msg = Array.isArray(data?.message)
          ? data.message.join(", ")
          : (data?.message ?? "Erro ao atualizar paciente");
        throw new Error(msg);
      }
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, atualizarPaciente };
}
