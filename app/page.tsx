"use client";

import Link from "next/link";
import {
  TeamOutlined,
  UserAddOutlined,
  MailOutlined,
  SearchOutlined,
  UserDeleteOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";

const actions = [
  {
    href: "/ver-pacientes",
    label: "Ver Pacientes",
    description: "Consulte a lista completa de pacientes cadastrados.",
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
  {
    href: "/buscar-pelo-email",
    label: "Buscar por Email",
    description: "Encontre um paciente pelo seu endereço de email.",
    color: "purple",
    icon: <MailOutlined style={{ fontSize: 28 }} />,
  },
  {
    href: "/buscar-pelo-id",
    label: "Buscar por ID",
    description: "Localize um paciente diretamente pelo seu ID.",
    color: "indigo",
    icon: <SearchOutlined style={{ fontSize: 28 }} />,
  },
  {
    href: "/excluir-paciente",
    label: "Excluir Paciente",
    description: "Remova um paciente do sistema pelo email.",
    color: "red",
    icon: <UserDeleteOutlined style={{ fontSize: 28 }} />,
  },
  {
    href: "/atualizar-paciente",
    label: "Atualizar Paciente",
    description: "Atualize as informações de um paciente existente.",
    color: "indigo",
    icon: <UsergroupAddOutlined style={{ fontSize: 28 }} />,
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
  green: "bg-green-50 text-green-600 group-hover:bg-green-100",
  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100",
  red: "bg-red-50 text-red-600 group-hover:bg-red-100",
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-4xl">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="group flex flex-col gap-4 bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200"
          >
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${colorMap[action.color]}`}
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
