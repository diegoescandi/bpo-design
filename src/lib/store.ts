"use client";

import { useMemo, useSyncExternalStore } from "react";

// Dados de demonstração da etapa 1: ficam salvos só no navegador de quem usa.
// Na etapa 2 este arquivo passa a falar com o banco de dados.

export type Status = "validando" | "aprovar" | "aprovado" | "suporte";

export type Pedido = {
  id: string;
  cliente: string;
  tipo: string;
  descricao: string;
  medidas?: string;
  audio?: boolean;
  prazo: string;
  status: Status;
  tentativas: number;
  versao?: "A" | "B";
  motivoSuporte?: string;
  correcao?: string;
};

export const MAX_TENTATIVAS = 3;

const KEY = "bpo-pedidos-v1";

const SEED: Pedido[] = [
  { id: "p1", cliente: "Cliente Demonstração", tipo: "Post", descricao: "Promoção de fim de semana para clientes novos", prazo: "Hoje", status: "aprovar", tentativas: 1 },
  { id: "p2", cliente: "Cliente Demonstração", tipo: "Stories", descricao: "Novidade da semana na loja", prazo: "Amanhã", status: "aprovado", tentativas: 1, versao: "A" },
  { id: "p3", cliente: "Cliente Demonstração", tipo: "Carrossel", descricao: "Cinco produtos mais vendidos do mês", prazo: "Hoje", status: "aprovado", tentativas: 2, versao: "B" },
];

const SEED_JSON = JSON.stringify(SEED);
let cache = SEED_JSON;
const listeners = new Set<() => void>();

function getSnapshot(): string {
  try {
    const salvo = localStorage.getItem(KEY);
    if (salvo && salvo !== cache) cache = salvo;
  } catch {
    // sem armazenamento disponível: segue com o que está na memória
  }
  return cache;
}

function write(lista: Pedido[]) {
  cache = JSON.stringify(lista);
  try {
    localStorage.setItem(KEY, cache);
  } catch {
    // idem
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function getPedidos(): Pedido[] {
  return JSON.parse(getSnapshot());
}

export function usePedidos(): Pedido[] {
  const json = useSyncExternalStore(subscribe, getSnapshot, () => SEED_JSON);
  return useMemo(() => JSON.parse(json) as Pedido[], [json]);
}

export function salvar(p: Pedido) {
  const lista = getPedidos();
  const i = lista.findIndex((x) => x.id === p.id);
  if (i >= 0) lista[i] = p;
  else lista.unshift(p);
  write(lista);
}

// Simula o motor e o Olhar Criativo: depois de alguns segundos a peça fica pronta para aprovar.
export function simularValidacao(id: string) {
  setTimeout(() => {
    const p = getPedidos().find((x) => x.id === id);
    if (p && p.status === "validando") salvar({ ...p, status: "aprovar" });
  }, 5000);
}

export function retomarValidacoes() {
  getPedidos()
    .filter((p) => p.status === "validando")
    .forEach((p) => simularValidacao(p.id));
}

export function reiniciarDemo() {
  write(SEED);
}

export const ROTULO: Record<Status, string> = {
  validando: "Olhar Criativo conferindo",
  aprovar: "Pronto para aprovar",
  aprovado: "Aprovado",
  suporte: "Com o suporte do time",
};

export function novoId(): string {
  return `p${Date.now()}`;
}
