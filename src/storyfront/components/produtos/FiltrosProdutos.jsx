
import { SlidersHorizontal } from "lucide-react";

import {
    categorias,
    tamanhos,
    produtos,
    formatarPreco,
} from "./data/produtos";

export default function FiltrosProdutos({
    categoriaAtiva,
    setCategoriaAtiva,
    tamanhoAtivo,
    setTamanhoAtivo,
    precoMaximo,
    setPrecoMaximo,
    somenteEstoque,
    setSomenteEstoque,
    setPaginaAtual,
    limparFiltros,
}) {
    return (
        <aside className="h-fit rounded-2xl border border-[#EEE5E1] bg-white p-5">

            <div className="mb-5 flex items-center justify-between">

                <h2 className="flex items-center gap-2 font-bold text-[#211B1B]">
                    <SlidersHorizontal
                        size={19}
                        className="text-[#B51B00]"
                    />
                    Filtros
                </h2>

                <button
                    type="button"
                    onClick={limparFiltros}
                    className="text-xs font-semibold text-[#B51B00] hover:underline"
                >
                    Limpar
                </button>

            </div>

            {/* Categorias */}
            <div className="border-b border-[#F0EAE7] pb-5">

                <h3 className="mb-3 text-sm font-bold text-[#211B1B]">
                    Categorias
                </h3>

                <div className="space-y-3">

                    {categorias.map((categoria) => (
                        <label
                            key={categoria}
                            className="flex cursor-pointer items-center justify-between gap-2 text-sm text-gray-600"
                        >
                            <span className="flex items-center gap-2">

                                <input
                                    type="radio"
                                    name="categoria-filtro"
                                    checked={categoriaAtiva === categoria}
                                    onChange={() => {
                                        setCategoriaAtiva(categoria);
                                        setPaginaAtual(1);
                                    }}
                                    className="accent-[#B51B00]"
                                />

                                {categoria}

                            </span>

                            <span className="text-xs text-gray-400">
                                {categoria === "Todas"
                                    ? produtos.length
                                    : produtos.filter(
                                        (p) => p.categoria === categoria
                                    ).length}
                            </span>

                        </label>
                    ))}

                </div>

            </div>

            {/* Tamanhos */}
            <div className="border-b border-[#F0EAE7] py-5">

                <h3 className="mb-3 text-sm font-bold text-[#211B1B]">
                    Tamanho
                </h3>

                <div className="flex  flex-wrap gap-2">

                    {tamanhos.map((tamanho) => (
                        <button
                            key={tamanho}
                            type="button"
                            onClick={() => {
                                setTamanhoAtivo(
                                    tamanhoAtivo === tamanho ? "" : tamanho
                                );
                                setPaginaAtual(1);
                            }}
                            className={`flex cursor-pointer h-9 min-w-10 items-center justify-center rounded-lg border px-3 text-xs font-semibold transition ${tamanhoAtivo === tamanho
                                ? "border-[#B51B00] bg-[#B51B00] text-white"
                                : "border-[#E8DEDA] text-gray-600 hover:border-[#B51B00]"
                                }`}
                        >
                            {tamanho}
                        </button>
                    ))}

                </div>

            </div>

            {/* Preço */}
            <div className="border-b border-[#F0EAE7] py-5">

                <h3 className="mb-4 text-sm font-bold text-[#211B1B]">
                    Faixa de preço
                </h3>

                <input
                    type="range"
                    min="0"
                    max="400"
                    step="10"
                    value={precoMaximo}
                    onChange={(e) => {
                        setPrecoMaximo(Number(e.target.value));
                        setPaginaAtual(1);
                    }}
                    className="w-full cursor-pointer accent-[#B51B00]"
                />

                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span>R$ 0</span>

                    <strong className="text-[#B51B00]">
                        Até {formatarPreco(precoMaximo)}
                    </strong>
                </div>

            </div>

            {/* Estoque */}
            <div className="pt-5">

                <h3 className="mb-3 text-sm font-bold text-[#211B1B]">
                    Disponibilidade
                </h3>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">

                    <input
                        type="checkbox"
                        checked={somenteEstoque}
                        onChange={(e) => {
                            setSomenteEstoque(e.target.checked);
                            setPaginaAtual(1);
                        }}
                        className="h-4 w-4 accent-[#B51B00]"
                    />

                    Somente produtos em estoque

                </label>

            </div>

        </aside>
    );
}
