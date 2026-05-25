import { useState, useEffect } from "react";

export function VerPacientesHook() {
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPacientes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND}/pacientes`,
      );
      if (!response.ok) {
        throw new Error("Erro ao buscar pacientes");
      }
      const data = await response.json();
      setPacientes(data.pacientes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPacientes();
  }, []);

  return { pacientes, loading, error, fetchPacientes };
}
