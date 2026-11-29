"use client";

import Link from "next/link";
import { reiniciarDemo, usePedidos } from "@/lib/store";

export default function Clientes() {
  const pedidos = usePedidos();
  const noSuporte = pedidos.filter((p) => p.status === "suporte").length;
  const aprovados = pedidos.filter((p) => p.status === "aprovado");
  const dePrimeira = aprovados.filter((p) => p.tentativas === 1).length;
  const numeros = [
    { nome: "Peças pedidas", valor: pedidos.length },
    { nome: "Aprovadas", valor: aprovados.length },
    { nome: "Aprovadas de primeira", valor: dePrimeira },
    { nome: "Na fila de suporte", valor: noSuporte },
  ];

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold">Clientes</h1>
        <p className="text-gray-600">Os números abaixo vêm dos pedidos de demonstração feitos neste navegador.</p>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {numeros.map((n) => (
          <li key={n.nome} className="card p-4">
            <p className="text-sm text-gray-600">{n.nome}</p>
            <p className="text-3xl font-bold">{n.valor}</p>
          </li>
        ))}
      </ul>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead className="text-sm text-gray-600">
            <tr><th className="p-4 font-semibold">Cliente</th><th className="p-4 font-semibold">Situação</th><th className="p-4 font-semibold">Acesso</th><th className="p-4 font-semibold">Ação</th></tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-100">
              <td className="p-4 font-semibold">Cliente Demonstração</td>
              <td className="p-4"><span className="pill bg-mist text-navy">Ativo</span></td>
              <td className="p-4 text-gray-600">Cobrança entra na etapa 3</td>
              <td className="p-4"><Link href="/time/onboarding" className="underline font-semibold">Ver onboarding</Link></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/time/onboarding" className="btn btn-primary">Novo cliente</Link>
        <button type="button" className="btn btn-ghost" onClick={reiniciarDemo}>Reiniciar dados de demonstração</button>
      </div>
    </>
  );
}
