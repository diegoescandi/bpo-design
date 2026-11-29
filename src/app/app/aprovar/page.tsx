"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Arte } from "@/components/Arte";
import { MAX_TENTATIVAS, salvar, simularValidacao, usePedidos } from "@/lib/store";

const CRITERIOS = ["Marca", "Leitura", "Estética", "Faz sentido"];

export default function Aprovar() {
  const router = useRouter();
  const pedidos = usePedidos();
  const [id, setId] = useState<string | null>(null);
  const [versao, setVersao] = useState<"A" | "B">("A");
  const [ajuste, setAjuste] = useState("");
  const [pedindo, setPedindo] = useState(false);

  useEffect(() => {
    // lê o pedido escolhido do endereço da página
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setId(new URLSearchParams(window.location.search).get("id") ?? "");
  }, []);

  const pedido = pedidos.find((p) => p.id === id);
  if (id === null) return <p className="text-sm text-gray-600">Carregando...</p>;
  if (!pedido || pedido.status !== "aprovar")
    return (
      <>
        <p>Este pedido não está aguardando aprovação.</p>
        <Link href="/app" className="btn btn-ghost">Voltar ao início</Link>
      </>
    );

  const ultima = pedido.tentativas >= MAX_TENTATIVAS;

  function aprovar() {
    salvar({ ...pedido!, status: "aprovado", versao });
    router.push("/app/biblioteca");
  }
  function pedirAjuste() {
    if (!ajuste.trim()) return;
    salvar({ ...pedido!, status: "validando", tentativas: pedido!.tentativas + 1, correcao: ajuste.trim() });
    simularValidacao(pedido!.id);
    router.push("/app");
  }
  function chamarSuporte() {
    salvar({ ...pedido!, status: "suporte", motivoSuporte: ajuste.trim() || "Cliente chamou o suporte após a 3ª tentativa" });
    router.push("/app");
  }

  return (
    <>
      <div>
        <h1 className="text-xl font-bold">{pedido.tipo}</h1>
        <p className="text-sm text-gray-600">{pedido.descricao}</p>
      </div>

      <Arte pedido={pedido} versao={versao} className="h-64" />
      <div className="grid grid-cols-2 gap-2">
        {(["A", "B"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={versao === v} onClick={() => setVersao(v)}
            className={`min-h-11 rounded-[10px] border-[1.5px] text-sm ${versao === v ? "border-orange bg-cream text-orange-dark font-bold" : "border-gray-300 font-semibold"}`}>
            Versão {v}
          </button>
        ))}
      </div>

      <div className="rounded-xl border-[1.5px] border-orange bg-cream p-4">
        <p className="text-sm font-bold text-orange-dark mb-2">Validado pelo Olhar Criativo</p>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
          {CRITERIOS.map((c) => <li key={c}>✓ {c}</li>)}
        </ul>
      </div>

      <button type="button" className="btn btn-primary" onClick={aprovar}>Aprovar e baixar</button>

      {!pedindo && !ultima && (
        <button type="button" className="btn btn-ghost" onClick={() => setPedindo(true)}>Pedir ajuste</button>
      )}
      {(pedindo || ultima) && (
        <div className="rounded-xl border-[1.5px] border-navy bg-mist p-4 flex flex-col gap-2">
          <p className="text-sm">
            <b>Tentativa {pedido.tentativas} de {MAX_TENTATIVAS}.</b>{" "}
            {ultima ? "Ainda não saiu como você precisa? O time assume daqui." : "Diga o que precisa mudar."}
          </p>
          <label className="sr-only" htmlFor="ajuste">O que precisa mudar</label>
          <textarea id="ajuste" rows={2} className="field" value={ajuste} onChange={(e) => setAjuste(e.target.value)} placeholder="O que precisa mudar?" />
          {ultima ? (
            <button type="button" className="btn btn-navy" onClick={chamarSuporte}>Chamar o suporte do time</button>
          ) : (
            <button type="button" className="btn btn-navy" onClick={pedirAjuste} disabled={!ajuste.trim()}>Enviar ajuste</button>
          )}
        </div>
      )}
    </>
  );
}
