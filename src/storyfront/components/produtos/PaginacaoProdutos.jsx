
import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

export default function PaginacaoProdutos({
    paginaAtual,
    totalPaginas,
    setPaginaAtual,
}) {
    if (totalPaginas <= 1) return null;

    return (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEE5E1] pt-5">

            <p className="text-xs text-gray-500">
                Página {paginaAtual} de {totalPaginas}
            </p>

            <div className="flex items-center gap-2">

                <button
                    type="button"
                    disabled={paginaAtual === 1}
                    onClick={() => setPaginaAtual((p) => p - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DEDA] text-gray-600 transition hover:border-[#B51B00] hover:text-[#B51B00] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft size={18} />
                </button>

                {Array.from(
                    { length: totalPaginas },
                    (_, index) => index + 1
                ).map((pagina) => (
                    <button
                        key={pagina}
                        type="button"
                        onClick={() => setPaginaAtual(pagina)}
                        className={`h-9 w-9 rounded-lg text-xs font-bold transition ${paginaAtual === pagina
                                ? "bg-[#B51B00] text-white"
                                : "border border-[#E8DEDA] text-gray-600 hover:border-[#B51B00] hover:text-[#B51B00]"
                            }`}
                    >
                        {pagina}
                    </button>
                ))}

                <button
                    type="button"
                    disabled={paginaAtual === totalPaginas}
                    onClick={() => setPaginaAtual((p) => p + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DEDA] text-gray-600 transition hover:border-[#B51B00] hover:text-[#B51B00] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronRight size={18} />
                </button>

            </div>

        </div>
    );
}
