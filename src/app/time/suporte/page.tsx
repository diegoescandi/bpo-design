"use client";

import { useState } from "react";
import { salvar, usePedidos, type Pedido } from "@/lib/store";

export default function Suporte() {
  const fila = usePedidos().filter((p) => p.status === "suporte");
  const [aberto, setAberto] = useState<string | null>(null);
  const [motivo, setMotivo] = useState("");
  const [erro, setErro] = useState("");

  function devolver(p: Pedido) {
    if (!motivo.trim()) return setErro("Registre o que foi corrigido. É com isso que o Olhar Criativo aprende.");
    salvar({ ...p, status: "aprovar", correcao: motivo.trim() });
    setAberto(null);
    setMotivo("");
    setErro("");
  }

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold">Fila de suporte</h1>
        <p className="text-gray-600 max-w-2xl">
          Chega aqui o que o cliente não conseguiu resolver em 3 tentativas. Quem resolve é o designer do time, e cada
          correção fica registrada para o Olhar Criativo aprender.
        </p>
      </div>

      {fila.length === 0 && <p className="card p-6 text-gray-600">Fila vazia. Nenhum cliente chamou o suporte.</p>}

      <ul className="flex flex-col gap-4">
        {fila.map((p) => (
          <li key={p.id} className="card p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{p.cliente} · {p.tipo}</p>
                <p className="text-sm text-gray-600">{p.descricao}</p>
                <p className="text-sm mt-1"><b>Motivo:</b> {p.motivoSuporte}</p>
              </div>
              {aberto !== p.id && (
                <button type="button" className="btn btn-navy" onClick={() => { setAberto(p.id); setMotivo(""); setErro(""); }}>Assumir</button>
              )}
            </div>
            {aberto === p.id && (
              <div className="flex flex-col gap-2 rounded-xl bg-mist p-4">
                <label className="label" htmlFor={`m-${p.id}`}>O que foi corrigido e por quê?</label>
                <textarea id={`m-${p.id}`} rows={2} className="field" value={motivo}
                  onChange={(e) => { setMotivo(e.target.value); setErro(""); }} />
                {erro && <p role="alert" className="text-sm font-semibold text-red-700">{erro}</p>}
                <button type="button" className="btn btn-primary self-start" onClick={() => devolver(p)}>Devolver ao cliente</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
