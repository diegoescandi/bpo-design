"use client";

import Link from "next/link";
import { useState } from "react";
import { novoId, ROTULO, salvar, simularValidacao, usePedidos } from "@/lib/store";

const PAUTAS = [
  { id: "s1", tipo: "Post", descricao: "Data comemorativa do mês", nota: "Tema e texto já sugeridos" },
  { id: "s2", tipo: "Stories", descricao: "Promoção da semana", nota: "Usa as fotos do Kit de Marca" },
];

export default function Inicio() {
  const pedidos = usePedidos();
  const [dispensadas, setDispensadas] = useState<string[]>([]);
  const abertos = pedidos.filter((p) => p.status !== "aprovado");

  function aprovarPauta(s: (typeof PAUTAS)[number]) {
    const id = novoId();
    salvar({ id, cliente: "Cliente Demonstração", tipo: s.tipo, descricao: s.descricao, prazo: "Hoje", status: "validando", tentativas: 1 });
    simularValidacao(id);
    setDispensadas((d) => [...d, s.id]);
  }

  return (
    <>
      <Link href="/app/pedido" className="btn btn-primary">+ Novo pedido</Link>

      <h2 className="text-xs font-bold tracking-wider uppercase text-gray-600 mt-2">A IA sugere para este mês</h2>
      {PAUTAS.filter((s) => !dispensadas.includes(s.id)).map((s) => (
        <div key={s.id} className="rounded-xl border-[1.5px] border-orange/40 bg-cream p-4 flex flex-col gap-1">
          <p className="font-bold">{s.tipo}: {s.descricao}</p>
          <p className="text-sm text-gray-600">{s.nota}</p>
          <div className="flex gap-2 mt-2">
            <button type="button" className="btn btn-primary" onClick={() => aprovarPauta(s)}>Aprovar pauta</button>
            <button type="button" className="btn btn-ghost" onClick={() => setDispensadas((d) => [...d, s.id])}>Dispensar</button>
          </div>
        </div>
      ))}

      <h2 className="text-xs font-bold tracking-wider uppercase text-gray-600 mt-2">Em andamento</h2>
      {abertos.length === 0 && <p className="text-sm text-gray-600">Nenhum pedido em andamento.</p>}
      <ul className="flex flex-col">
        {abertos.map((p) => {
          const linha = (
            <span className="flex items-center justify-between gap-3 py-3 border-b border-gray-200">
              <span className="min-w-0">
                <span className="block font-semibold truncate">{p.tipo}</span>
                <span className="block text-sm text-gray-600 truncate">{p.descricao}</span>
              </span>
              <span className={`pill shrink-0 ${p.status === "aprovar" ? "bg-cream text-orange-dark" : "bg-mist text-navy"}`}>{ROTULO[p.status]}</span>
            </span>
          );
          return <li key={p.id}>{p.status === "aprovar" ? <Link href={`/app/aprovar?id=${p.id}`}>{linha}</Link> : linha}</li>;
        })}
      </ul>
    </>
  );
}
