"use client";

import { useState } from "react";
import { Arte } from "@/components/Arte";
import { usePedidos } from "@/lib/store";

const KIT = [
  { nome: "Logos", nota: "principal e versões" },
  { nome: "Cores", nota: "paleta da marca" },
  { nome: "Fontes", nota: "título e texto" },
];

export default function Biblioteca() {
  const aprovados = usePedidos().filter((p) => p.status === "aprovado");
  const [aviso, setAviso] = useState("");

  return (
    <>
      <div>
        <h1 className="text-xl font-bold">Biblioteca</h1>
        <p className="text-sm text-gray-600">Tudo que foi aprovado, pronto para baixar.</p>
      </div>

      {aprovados.length === 0 && <p className="text-sm text-gray-600">Nenhuma peça aprovada ainda.</p>}
      <ul className="grid grid-cols-2 gap-3">
        {aprovados.map((p) => (
          <li key={p.id} className="flex flex-col gap-2">
            <Arte pedido={p} versao={p.versao} className="h-36" />
            <button type="button" className="btn btn-ghost text-sm"
              onClick={() => setAviso("O download entra na etapa 2, quando as artes forem geradas de verdade.")}>
              Baixar
            </button>
          </li>
        ))}
      </ul>
      {aviso && <p role="status" className="text-sm rounded-xl bg-mist p-3">{aviso}</p>}

      <h2 className="text-xs font-bold tracking-wider uppercase text-gray-600 mt-2">Kit de Marca</h2>
      <ul className="grid grid-cols-3 gap-2">
        {KIT.map((k) => (
          <li key={k.nome} className="card p-3">
            <p className="text-sm font-bold">{k.nome}</p>
            <p className="text-xs text-gray-600">{k.nota}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
