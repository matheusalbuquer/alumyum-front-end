
import { Search, X } from "lucide-react";

function BuscaProdutos({ termo, onChange }) {
    return (
        <div className=" font-['Poppins'] rounded-2xl border border-[#EEE5E1] bg-white p-4">
            <h1
                htmlFor="busca-pdv"
                className="mb-3 block text-sm font-bold text-[#542719]"
            >
                Buscar produtos
            </h1>

            <div className="relative">
                <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A83212]"
                />

                <input
                    id="busca-pdv"
                    type="search"
                    value={termo}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="Digite o nome do produto ou SKU..."
                    className="w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] py-3 pl-12 pr-11 text-sm text-[#542719] outline-none transition placeholder:text-[#B5A49C] focus:border-[#A83212] focus:ring-2 focus:ring-[#A83212]/10"
                />

                {termo && (
                    <button
                        type="button"
                        onClick={() => onChange("")}
                        aria-label="Limpar pesquisa"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#9A8981] transition hover:bg-[#F5EAE5] hover:text-[#A83212]"
                    >
                        <X size={17} />
                    </button>
                )}
            </div>

            <p className="mt-2 text-xs text-[#9A8981]">
                Pesquise pelo nome, descrição ou código SKU.
            </p>
        </div>
    );
}

export default BuscaProdutos;
