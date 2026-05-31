"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MedicineBoxFilled,
  HomeOutlined,
  TeamOutlined,
  PlusOutlined,
} from "@ant-design/icons";

const navLinks = [
  { href: "/", label: "Início", icon: <HomeOutlined /> },
  { href: "/ver-pacientes", label: "Pacientes", icon: <TeamOutlined /> },
];

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-200/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-lg tracking-tight group"
        >
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow [&>.anticon]:flex">
            <MedicineBoxFilled style={{ fontSize: 18 }} />
          </span>
          <span className="text-gray-900 group-hover:text-blue-600 transition-colors">
            Sistema<span className="text-blue-600">Pacientes</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md transition-colors [&>.anticon]:flex ${
                  active
                    ? "text-blue-600 bg-blue-50 font-medium"
                    : "text-gray-500 hover:text-blue-600 hover:bg-blue-50/60"
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}

          <span className="mx-2 h-5 w-px bg-gray-200" aria-hidden />

          <Link
            href="/cadastro-de-pacientes"
            className="inline-flex items-center gap-1.5 text-sm bg-blue-600 text-white px-3.5 py-1.5 rounded-md hover:bg-blue-700 shadow-sm hover:shadow transition-all [&>.anticon]:flex"
          >
            <PlusOutlined />
            Novo Paciente
          </Link>
        </nav>
      </div>
    </header>
  );
}
