import type { Pedido } from "@/lib/store";

// Arte de demonstração. Na etapa 2 entra aqui a peça gerada pelo motor no template do Kit de Marca.
export function Arte({ pedido, versao = "A", className = "" }: { pedido: Pedido; versao?: "A" | "B"; className?: string }) {
  const escura = versao === "A";
  return (
    <div
      role="img"
      aria-label={`Arte de demonstração, versão ${versao}: ${pedido.tipo}`}
      className={`flex flex-col justify-between rounded-xl p-4 overflow-hidden ${escura ? "bg-navy text-cream" : "bg-cream text-navy"} ${className}`}
    >
      <span className={`text-[11px] font-semibold tracking-[3px] uppercase ${escura ? "text-orange" : "text-orange-dark"}`}>
        {pedido.tipo} · versão {versao}
      </span>
      <span className="font-display uppercase leading-tight text-2xl line-clamp-3">{pedido.descricao}</span>
      <span className="text-[11px] opacity-80">{pedido.medidas ?? "Formato padrão"} · arte simulada</span>
    </div>
  );
}
