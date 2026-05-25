import { useState } from "react";

interface Paciente {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
}

export function BuscarPeloEmailHook() {
  const [email, setEmail] = useState("");
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buscarPeloEmail(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPaciente(null);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes/email/${email}`,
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

  return { email, setEmail, paciente, loading, error, buscarPeloEmail };
}
