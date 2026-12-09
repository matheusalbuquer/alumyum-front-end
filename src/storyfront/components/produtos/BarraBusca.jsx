
import {
    Search,
    X,
    ArrowUpDown,
    ChevronDown,
} from "lucide-react";

import { categorias } from "./data/produtos";

export default function BarraBusca({
    pesquisa,
    setPesquisa,
    categoriaAtiva,
    setCategoriaAtiva,
    ordenacao,
    setOrdenacao,
    setPaginaAtual,
}) {
    function mudarCategoria(categoria) {
        setCategoriaAtiva(categoria);
        setPaginaAtual(1);
    }

    return (
        <section className="space-y-5">

            {/* Pesquisa e ordenação */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="relative w-full sm:max-w-md">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        value={pesquisa}
                        onChange={(e) => {
                            setPesquisa(e.target.value);
                            setPaginaAtual(1);
                        }}
                        placeholder="Buscar produtos..."
                        className="h-12 w-full rounded-xl border border-[#E8DEDA] bg-white pl-11 pr-10 text-sm text-[#321D15] outline-none transition placeholder:text-gray-400 focus:border-[#B51B00]"
                    />

                    {pesquisa && (
                        <button
                            type="button"
                            onClick={() => {
                                setPesquisa("");
                                setPaginaAtual(1);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                            <X size={17} />
                        </button>
                    )}
                </div>

                <div className="relative w-full sm:w-60">
                    <ArrowUpDown
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B51B00]"
                    />

                    <select
                        value={ordenacao}
                        onChange={(e) => {
                            setOrdenacao(e.target.value);
                            setPaginaAtual(1);
                        }}
                        className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-[#E8DEDA] bg-white pl-11 pr-10 text-sm text-gray-700 outline-none focus:border-[#B51B00]"
                    >
                        <option value="relevancia">Mais relevantes</option>
                        <option value="menor-preco">Menor preço</option>
                        <option value="maior-preco">Maior preço</option>
                        <option value="maior-avaliacao">Melhor avaliados</option>
                        <option value="nome">Ordem alfabética</option>
                    </select>

                    <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                </div>
            </div>

            {/* Categorias */}
            <div className="flex flex-wrap items-center gap-2">
                {categorias.map((categoria) => (
                    <button
                        key={categoria}
                        type="button"
                        onClick={() => mudarCategoria(categoria)}
                        className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                            categoriaAtiva === categoria
                                ? "border-[#B51B00] bg-[#B51B00] text-white"
                                : "border-[#E8DEDA] bg-white text-gray-600 hover:border-[#B51B00] hover:text-[#B51B00]"
                        }`}
                    >
                        {categoria}
                    </button>
                ))}
            </div>

        </section>
    );
}
