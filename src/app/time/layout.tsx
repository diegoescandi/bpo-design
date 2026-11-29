"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/time", nome: "Clientes" },
  { href: "/time/onboarding", nome: "Onboarding" },
  { href: "/time/suporte", nome: "Suporte" },
];

export default function AreaDoTime({ children }: { children: React.ReactNode }) {
  const caminho = usePathname();
  return (
    <div className="flex-1 flex flex-wrap">
      <nav className="w-full md:w-60 bg-navy text-cream p-5 flex md:flex-col flex-wrap gap-2">
        <div className="w-full mb-2">
          <p className="text-lg font-bold">BPO Design</p>
          <p className="text-xs text-lilac">Área do time</p>
        </div>
        {MENU.map((m) => {
          const ativo = caminho === m.href;
          return (
            <Link key={m.href} href={m.href} aria-current={ativo ? "page" : undefined}
              className={`px-3 py-2 rounded-lg text-sm ${ativo ? "bg-orange text-navy-deep font-bold" : "text-cream"}`}>
              {m.nome}
            </Link>
          );
        })}
        <Link href="/" className="px-3 py-2 text-sm text-lilac underline md:mt-auto">Sair</Link>
      </nav>
      <main className="flex-1 min-w-0 basis-[560px] p-6 md:p-10 flex flex-col gap-6 max-w-5xl">{children}</main>
    </div>
  );
}
