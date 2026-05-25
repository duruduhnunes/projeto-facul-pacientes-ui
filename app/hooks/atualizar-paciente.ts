import { useState } from "react";

export function AtualizarPacienteHook() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const atualizarPaciente = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ nome, telefone, email }),
        },
      );
      if (!response.ok) {
        throw new Error("Erro ao atualizar paciente");
      }
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    id,
    setId,
    email,
    setEmail,
    nome,
    setNome,
    telefone,
    setTelefone,
    loading,
    error,
    success,
    atualizarPaciente,
  };
}
