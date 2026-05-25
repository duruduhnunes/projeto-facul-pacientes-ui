"use client";

import Link from "next/link";
import {
  ArrowLeftOutlined,
  PlusOutlined,
  TeamOutlined,
  LoadingOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { VerPacientesHook } from "../hooks/ver-pacientes";

export default function VerPacientes() {
  const { pacientes, loading, error } = VerPacientesHook();

  return (
    <div className="flex flex-col items-center px-6 py-12 animate-fade-up">
      <div className="w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 transition-colors mb-8"
        >
          <ArrowLeftOutlined />
          Voltar ao início
        </Link>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Pacientes Cadastrados
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {pacientes.length > 0
                ? `${pacientes.length} paciente(s) encontrado(s)`
                : "Lista de todos os pacientes no sistema."}
            </p>
          </div>
          <Link
            href="/cadastro-de-pacientes"
            className="inline-flex items-center gap-2 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <PlusOutlined />
            Novo Paciente
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {loading && (
            <div className="flex items-center justify-center py-16 text-gray-400 text-sm gap-2">
              <LoadingOutlined style={{ fontSize: 16 }} />
              Carregando pacientes...
            </div>
          )}

          {error && !loading && (
            <div className="flex items-center justify-center py-16 text-center">
              <div className="flex flex-col items-center gap-2 text-red-500">
                <WarningOutlined style={{ fontSize: 32 }} />
                <p className="text-sm font-medium">{error}</p>
                <p className="text-xs text-gray-400">
                  Verifique se o backend está rodando em{" "}
                  {process.env.NEXT_PUBLIC_BACKEND}
                </p>
              </div>
            </div>
          )}

          {!loading && !error && pacientes.length === 0 && (
            <div className="flex items-center justify-center py-16 text-center">
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <TeamOutlined style={{ fontSize: 40 }} />
                <p className="text-sm font-medium">
                  Nenhum paciente cadastrado ainda.
                </p>
                <Link
                  href="/cadastro-de-pacientes"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Cadastrar o primeiro paciente
                </Link>
              </div>
            </div>
          )}

          {!loading && !error && pacientes.length > 0 && (
            <ul className="divide-y divide-gray-100">
              {pacientes.map((p: any) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {p.nome}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{p.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5"> id: {p.id}</p>
                  </div>
                  {p.telefone && (
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      {p.telefone}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
