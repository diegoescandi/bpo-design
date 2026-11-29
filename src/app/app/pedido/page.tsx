"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { novoId, salvar, simularValidacao } from "@/lib/store";

const TIPOS = ["Post", "Stories", "Carrossel", "Banner", "Comunicado", "Outro"];
const PRAZOS = ["Hoje", "Amanhã", "Outra data"];
const UNIDADES = ["px", "mm", "cm", "m"];

export default function NovoPedido() {
  const router = useRouter();
  const [tipo, setTipo] = useState("Post");
  const [largura, setLargura] = useState("");
  const [altura, setAltura] = useState("");
  const [unidade, setUnidade] = useState("px");
  const [descricao, setDescricao] = useState("");
  const [prazo, setPrazo] = useState("Hoje");
  const [data, setData] = useState("");
  const [foto, setFoto] = useState("");
  const [gravando, setGravando] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [erro, setErro] = useState("");
  const gravador = useRef<MediaRecorder | null>(null);

  async function alternarAudio() {
    if (gravando) {
      gravador.current?.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const partes: Blob[] = [];
      rec.ondataavailable = (e) => partes.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setAudioUrl(URL.createObjectURL(new Blob(partes, { type: rec.mimeType })));
        setGravando(false);
      };
      gravador.current = rec;
      rec.start();
      setGravando(true);
      setErro("");
    } catch {
      setErro("Não consegui acessar o microfone. Libere a permissão no navegador ou escreva o pedido.");
    }
  }

  function enviar() {
    if (!descricao.trim() && !audioUrl) return setErro("Escreva ou grave o que você precisa.");
    if (tipo === "Outro" && (!largura || !altura)) return setErro("Informe a largura e a altura da peça.");
    if (prazo === "Outra data" && !data) return setErro("Escolha a data de entrega.");
    const id = novoId();
    salvar({
      id,
      cliente: "Cliente Demonstração",
      tipo,
      descricao: descricao.trim() || "Pedido enviado por áudio",
      medidas: tipo === "Outro" ? `${largura} x ${altura} ${unidade}` : undefined,
      audio: Boolean(audioUrl),
      prazo: prazo === "Outra data" ? data : prazo,
      status: "validando",
      tentativas: 1,
    });
    simularValidacao(id);
    router.push("/app");
  }

  const chip = (ativo: boolean) =>
    `min-h-11 rounded-[10px] border-[1.5px] text-sm ${ativo ? "border-orange bg-cream text-orange-dark font-bold" : "border-gray-300 bg-white font-medium"}`;

  return (
    <>
      <h1 className="text-xl font-bold">Novo pedido</h1>

      <p className="label">Que peça você precisa?</p>
      <div className="grid grid-cols-3 gap-2">
        {TIPOS.map((t) => (
          <button key={t} type="button" aria-pressed={tipo === t} className={chip(tipo === t)} onClick={() => setTipo(t)}>{t}</button>
        ))}
      </div>

      {tipo === "Outro" && (
        <fieldset className="rounded-xl border-[1.5px] border-lilac bg-mist p-3 flex flex-col gap-2">
          <legend className="text-sm font-bold px-1">Medidas da peça</legend>
          <div className="grid grid-cols-3 gap-2">
            <label className="flex flex-col gap-1 text-xs text-gray-600">Largura
              <input className="field" inputMode="decimal" value={largura} onChange={(e) => setLargura(e.target.value)} placeholder="0" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-gray-600">Altura
              <input className="field" inputMode="decimal" value={altura} onChange={(e) => setAltura(e.target.value)} placeholder="0" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-gray-600">Unidade
              <select className="field" value={unidade} onChange={(e) => setUnidade(e.target.value)}>
                {UNIDADES.map((u) => <option key={u}>{u}</option>)}
              </select>
            </label>
          </div>
        </fieldset>
      )}

      <label className="label" htmlFor="descricao">Explique o que você precisa</label>
      <textarea id="descricao" rows={3} className="field" value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Digite aqui ou grave um áudio" />

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className={`btn ${gravando ? "btn-primary" : "btn-navy"}`} onClick={alternarAudio}>
          {gravando ? "Parar gravação" : audioUrl ? "Gravar de novo" : "Gravar áudio"}
        </button>
        <label className="btn btn-ghost">
          {foto ? "Trocar foto" : "Enviar foto"}
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => setFoto(e.target.files?.[0]?.name ?? "")} />
        </label>
      </div>
      {audioUrl && <audio controls src={audioUrl} className="w-full" />}
      {foto && <p className="text-sm text-gray-600">Foto: {foto}</p>}
      <p className="text-sm text-gray-600 rounded-xl bg-gray-100 p-3">
        Sem tempo de digitar? Grave. Na próxima etapa a IA transcreve o áudio e pergunta só o que faltar.
      </p>

      <p className="label">Para quando?</p>
      <div className="grid grid-cols-3 gap-2">
        {PRAZOS.map((p) => (
          <button key={p} type="button" aria-pressed={prazo === p} className={chip(prazo === p)} onClick={() => setPrazo(p)}>{p}</button>
        ))}
      </div>
      {prazo === "Outra data" && (
        <label className="flex flex-col gap-1 text-sm">Data de entrega
          <input type="date" className="field" value={data} onChange={(e) => setData(e.target.value)} />
        </label>
      )}

      {erro && <p role="alert" className="text-sm font-semibold text-red-700">{erro}</p>}
      <button type="button" className="btn btn-primary" onClick={enviar}>Enviar pedido</button>
    </>
  );
}
