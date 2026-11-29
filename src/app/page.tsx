import Link from "next/link";

export default function Entrada() {
  return (
    <main className="flex-1 flex items-center justify-center bg-navy px-6 py-16 text-cream">
      <div className="w-full max-w-md flex flex-col gap-6">
        <p className="text-sm font-semibold tracking-[4px] uppercase text-orange">Marca que Vende</p>
        <h1 className="font-display text-7xl uppercase leading-none">
          BPO <span className="text-orange">Design</span>
        </h1>
        <p className="text-lg text-lilac">Você pede. A IA faz. O Olhar Criativo valida.</p>
        <div className="flex flex-col gap-3 mt-4">
          <Link href="/app" className="btn btn-primary">Entrar como cliente</Link>
          <Link href="/time" className="btn btn-ghost">Entrar como time</Link>
        </div>
        <p className="text-sm text-lilac">
          Versão de demonstração da etapa 1. O login com e-mail e senha e as artes geradas pela IA entram nas
          próximas etapas.
        </p>
      </div>
    </main>
  );
}
