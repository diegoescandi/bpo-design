"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { retomarValidacoes } from "@/lib/store";

const ABAS = [
  { href: "/app", nome: "Início" },
  { href: "/app/pedido", nome: "Pedir" },
  { href: "/app/biblioteca", nome: "Biblioteca" },
];

export default function AreaDoCliente({ children }: { children: React.ReactNode }) {
  const caminho = usePathname();
  useEffect(() => {
    retomarValidacoes();
  }, []);
  return (
    <div className="flex-1 flex justify-center bg-navy-deep">
      <div className="w-full max-w-md min-h-screen flex flex-col bg-white">
        <header className="flex items-center justify-between gap-3 px-5 py-4 bg-navy text-cream">
          <div>
            <p className="text-xs text-lilac">Cliente Demonstração</p>
            <p className="text-lg font-bold">BPO Design</p>
          </div>
          <Link href="/" className="text-sm text-lilac underline">Sair</Link>
        </header>
        <main className="flex-1 flex flex-col gap-4 px-5 py-5">{children}</main>
        <nav className="sticky bottom-0 grid grid-cols-3 border-t border-gray-200 bg-white">
          {ABAS.map((a) => {
            const ativa = caminho === a.href;
            return (
              <Link
                key={a.href}
                href={a.href}
                aria-current={ativa ? "page" : undefined}
                className={`flex items-center justify-center min-h-14 text-sm ${ativa ? "font-bold text-orange-dark border-t-2 border-orange" : "text-gray-600"}`}
              >
                {a.nome}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
