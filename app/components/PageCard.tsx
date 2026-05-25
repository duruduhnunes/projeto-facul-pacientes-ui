"use client";

import Link from "next/link";
import { ArrowLeftOutlined } from "@ant-design/icons";

interface PageCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageCard({ title, description, children }: PageCardProps) {
  return (
    <div className="flex flex-col items-center px-6 py-12 animate-fade-up">
      <div className="w-full max-w-lg">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 transition-colors mb-8">
          <ArrowLeftOutlined />
          Voltar ao início
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
