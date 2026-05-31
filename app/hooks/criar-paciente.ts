import { useState } from "react";

export function CriarPacienteHook() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const criarPaciente = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ nome, email, telefone }),
        },
      );
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const msg = Array.isArray(data?.message)
          ? data.message.join(", ")
          : (data?.message ?? "Erro ao criar paciente");
        throw new Error(msg);
      }
      setSuccess(true);
      setNome("");
      setEmail("");
      setTelefone("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    nome,
    setNome,
    email,
    setEmail,
    telefone,
    setTelefone,
    loading,
    error,
    success,
    criarPaciente,
  };
}
