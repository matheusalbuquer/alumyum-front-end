
import { SlidersHorizontal, X } from "lucide-react";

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
    const temFiltrosAtivos =
        categoriaAtiva !== "Todas" ||
        tamanhoAtivo !== "" ||
        precoMaximo < 400 ||
        somenteEstoque;

    return (
        <aside className="w-full rounded-2xl border border-[#EEE5E1] bg-white p-5">

            {/* Cabeçalho */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal
                        size={19}
                        className="text-[#B51B00]"
                    />

                    <h2 className="font-bold text-[#211B1B]">
                        Filtrar produtos
                    </h2>
                </div>

                {temFiltrosAtivos && (
                    <button
                        type="button"
                        onClick={limparFiltros}
                        className="flex items-center gap-1 text-xs font-semibold text-[#B51B00] transition hover:underline"
                    >
                        <X size={14} />
                        Limpar filtros
                    </button>
                )}
            </div>

            {/* Categorias */}
            <div className="mb-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Categorias
                </h3>

                <div className="flex flex-wrap gap-2">
                    {categorias.map((categoria) => {
                        const quantidade =
                            categoria === "Todas"
                                ? produtos.length
                                : produtos.filter(
                                      (p) => p.categoria === categoria
                                  ).length;

                        const ativa = categoriaAtiva === categoria;

                        return (
                            <button
                                key={categoria}
                                type="button"
                                onClick={() => {
                                    setCategoriaAtiva(categoria);
                                    setPaginaAtual(1);
                                }}
                                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                                    ativa
                                        ? "border-[#B51B00] bg-[#B51B00] text-white"
                                        : "border-[#EEE5E1] bg-white text-gray-600 hover:border-[#B51B00] hover:text-[#B51B00]"
                                }`}
                            >
                                {categoria}

                                <span
                                    className={`text-[10px] ${
                                        ativa
                                            ? "text-white/75"
                                            : "text-gray-400"
                                    }`}
                                >
                                    {quantidade}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="h-px bg-[#F0EAE7]" />

            {/* Outros filtros */}
            <div className="grid grid-cols-1 gap-6 pt-5 sm:grid-cols-2 lg:grid-cols-3">

                {/* Tamanhos */}
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                        Tamanho
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {tamanhos.map((tamanho) => {
                            const ativo = tamanhoAtivo === tamanho;

                            return (
                                <button
                                    key={tamanho}
                                    type="button"
                                    onClick={() => {
                                        setTamanhoAtivo(
                                            ativo ? "" : tamanho
                                        );
                                        setPaginaAtual(1);
                                    }}
                                    className={`flex h-9 min-w-10 items-center justify-center rounded-lg border px-3 text-xs font-semibold transition ${
                                        ativo
                                            ? "border-[#B51B00] bg-[#B51B00] text-white"
                                            : "border-[#E8DEDA] text-gray-600 hover:border-[#B51B00] hover:text-[#B51B00]"
                                    }`}
                                >
                                    {tamanho}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Preço */}
                <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">
                            Faixa de preço
                        </h3>

                        <span className="text-xs font-semibold text-[#B51B00]">
                            Até {formatarPreco(precoMaximo)}
                        </span>
                    </div>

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

                    <div className="mt-1 flex justify-between text-[11px] text-gray-400">
                        <span>R$ 0</span>
                        <span>R$ 400+</span>
                    </div>
                </div>

                {/* Disponibilidade */}
                <div>
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                        Disponibilidade
                    </h3>

                    <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm text-gray-600">
                        <input
                            type="checkbox"
                            checked={somenteEstoque}
                            onChange={(e) => {
                                setSomenteEstoque(e.target.checked);
                                setPaginaAtual(1);
                            }}
                            className="h-4 w-4 accent-[#B51B00]"
                        />

                        Somente em estoque
                    </label>
                </div>
            </div>
        </aside>
    );
}
