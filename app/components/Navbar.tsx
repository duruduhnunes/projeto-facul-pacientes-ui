"use client";

import Link from "next/link";
import { FileTextOutlined } from "@ant-design/icons";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-blue-600 text-lg tracking-tight hover:text-blue-700 transition-colors"
        >
          <FileTextOutlined style={{ fontSize: 20 }} />
          SistemaPacientes
        </Link>
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-md transition-colors"
          >
            Início
          </Link>
          <Link
            href="/ver-pacientes"
            className="text-sm text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-md transition-colors"
          >
            Pacientes
          </Link>
          <Link
            href="/cadastro-de-pacientes"
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition-colors"
          >
            Novo Paciente
          </Link>
        </nav>
      </div>
    </header>
  );
}
