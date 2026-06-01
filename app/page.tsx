"use client";

import Link from "next/link";
import { TeamOutlined, UserAddOutlined } from "@ant-design/icons";

const actions = [
  {
    href: "/ver-pacientes",
    label: "Ver Pacientes",
    description:
      "Consulte, busque, edite ou exclua pacientes cadastrados no sistema.",
    color: "blue",
    icon: <TeamOutlined style={{ fontSize: 28 }} />,
  },
  {
    href: "/cadastro-de-pacientes",
    label: "Cadastrar Paciente",
    description: "Adicione um novo paciente ao sistema.",
    color: "green",
    icon: <UserAddOutlined style={{ fontSize: 28 }} />,
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
  green: "bg-green-50 text-green-600 group-hover:bg-green-100",
};

export default function Home() {
  return (
    <div className="flex flex-col items-center px-6 py-16 animate-fade-up">
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Sistema de Gerenciamento de Pacientes
        </h1>
        <p className="text-lg text-gray-500">
          Gerencie cadastros, consulte informações e mantenha os dados dos seus
          pacientes atualizados.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="group flex flex-col items-center text-center gap-4 bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200"
          >
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center leading-none [&>.anticon]:flex transition-colors ${colorMap[action.color]}`}
            >
              {action.icon}
            </div>
            <div>
              <h2 className="font-semibold text-gray-800 text-base mb-1">
                {action.label}
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
