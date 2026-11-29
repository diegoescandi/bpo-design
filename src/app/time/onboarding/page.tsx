"use client";

import { useState } from "react";

const ARQUIVOS = [
  { id: "manual", nome: "Manual de marca (PDF)", obrigatorio: true },
  { id: "logos", nome: "Logos (SVG ou PNG)", obrigatorio: true },
  { id: "fontes", nome: "Fontes", obrigatorio: true },
  { id: "fotos", nome: "Fotos do cliente e dos produtos", obrigatorio: true },
  { id: "videos", nome: "Vídeos brutos", obrigatorio: false },
  { id: "referencias", nome: "Peças antigas de referência", obrigatorio: false },
];

export default function Onboarding() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [enviados, setEnviados] = useState<Record<string, number>>({});
  const [implantacaoPaga, setImplantacaoPaga] = useState(false);
  const [ate, setAte] = useState("");
  const [msg, setMsg] = useState("");

  const faltam = ARQUIVOS.filter((a) => a.obrigatorio && !enviados[a.id]);

  function liberar() {
    if (!nome.trim() || !email.trim()) return setMsg("Preencha o nome do cliente e o e-mail de acesso.");
    if (faltam.length) return setMsg(`Faltam arquivos: ${faltam.map((f) => f.nome).join(", ")}.`);
    if (!implantacaoPaga) return setMsg("Marque a implantação como paga antes de liberar.");
    setMsg(`Tudo certo para ${nome}. O envio do convite e a criação do Kit de Marca entram na etapa 2.`);
  }

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold">Onboarding do cliente</h1>
        <p className="text-gray-600">Feito uma vez pelo time. Depois disso, o cliente pede sozinho.</p>
      </div>

      <section className="card p-6 grid md:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1 label">Nome do cliente
          <input className="field" value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>
        <label className="flex flex-col gap-1 label">E-mail de acesso do cliente
          <input type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@cliente.com.br" />
        </label>
      </section>

      <section className="card p-6 flex flex-col gap-3">
        <h2 className="text-lg font-bold">Arquivos da marca</h2>
        <p className="text-sm text-gray-600">Na etapa 2 a IA lê estes arquivos e monta o Kit de Marca para o time revisar.</p>
        <ul className="flex flex-col">
          {ARQUIVOS.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-gray-100">
              <span>{a.nome} {!a.obrigatorio && <span className="text-sm text-gray-600">(opcional)</span>}</span>
              <span className="flex items-center gap-3">
                <span className={`pill ${enviados[a.id] ? "bg-mist text-navy" : "bg-gray-100 text-gray-600"}`}>
                  {enviados[a.id] ? `${enviados[a.id]} arquivo(s)` : "Pendente"}
                </span>
                <label className="btn btn-ghost text-sm">
                  Escolher
                  <input type="file" multiple className="sr-only" aria-label={`Escolher arquivos: ${a.nome}`}
                    onChange={(e) => setEnviados((v) => ({ ...v, [a.id]: e.target.files?.length ?? 0 }))} />
                </label>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-6 flex flex-col gap-4">
        <h2 className="text-lg font-bold">Liberação de acesso</h2>
        <label className="flex items-center gap-3">
          <input type="checkbox" className="size-5" checked={implantacaoPaga} onChange={(e) => setImplantacaoPaga(e.target.checked)} />
          Implantação paga (negociada direto com o cliente)
        </label>
        <label className="flex flex-col gap-1 label max-w-xs">Acesso liberado até (para anuidade negociada)
          <input type="date" className="field" value={ate} onChange={(e) => setAte(e.target.value)} />
        </label>
        <p className="text-sm text-gray-600">Deixe a data em branco para o cliente pagar a mensalidade no cartão dentro da plataforma.</p>
        {msg && <p role="status" className="text-sm font-semibold rounded-xl bg-mist p-3">{msg}</p>}
        <button type="button" className="btn btn-primary self-start" onClick={liberar}>Liberar acesso ao cliente</button>
      </section>
    </>
  );
}
