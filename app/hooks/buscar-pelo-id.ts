import { useState } from "react";

interface Paciente {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
}

export function BuscarPeloIdHook() {
  const [id, setId] = useState("");
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buscarPeloId(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPaciente(null);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes/${id}`,
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error("Paciente não encontrado");
      }
      setPaciente(data.paciente ?? data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return { id, setId, paciente, loading, error, buscarPeloId };
}
