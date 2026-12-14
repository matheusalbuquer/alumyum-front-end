
import { Palette, RotateCcw } from "lucide-react";

const cores = [
    {
        campo: "corPrimaria",
        titulo: "Cor principal",
        descricao: "Botões, links e elementos de destaque."
    },
    {
        campo: "corSecundaria",
        titulo: "Cor secundária",
        descricao: "Áreas de destaque e detalhes."
    },
    {
        campo: "corFundo",
        titulo: "Cor de fundo",
        descricao: "Fundo geral da vitrine."
    },
    {
        campo: "corTexto",
        titulo: "Cor dos textos",
        descricao: "Textos, títulos e informações."
    }
];

const paletaCabide = {
    corPrimaria: "#E8301F",
    corSecundaria: "#FFF0ED",
    corFundo: "#FFFFFF",
    corTexto: "#3B0A12"
};

const sugestoes = [
    {
        nome: "Cabide",
        cores: ["#E8301F", "#FFF0ED", "#FFFFFF", "#3B0A12"]
    },
    {
        nome: "Elegante",
        cores: ["#3B0A12", "#F5E8E8", "#FFFFFF", "#321D25"]
    },
    {
        nome: "Minimalista",
        cores: ["#292929", "#EAEAEA", "#FFFFFF", "#222222"]
    },
    {
        nome: "Natural",
        cores: ["#69765B", "#E9EDDF", "#FAFAF5", "#30392C"]
    }
];

export default function EditorCores({
    personalizacao,
    setPersonalizacao
}) {

    function alterarCor(campo, valor) {
        setPersonalizacao(prev => ({
            ...prev,
            [campo]: valor
        }));
    }

    function aplicarPaleta(paleta) {
        setPersonalizacao(prev => ({
            ...prev,
            corPrimaria: paleta.cores[0],
            corSecundaria: paleta.cores[1],
            corFundo: paleta.cores[2],
            corTexto: paleta.cores[3]
        }));
    }

    function restaurarPadrao() {
        setPersonalizacao(prev => ({
            ...prev,
            ...paletaCabide
        }));
    }

    return (
        <section className="rounded-2xl border border-[#F0E4E1] bg-white p-6">

            <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-[#FFF0ED] p-2.5">
                    <Palette size={20} className="text-[#E8301F]" />
                </div>

                <div>
                    <h2 className="font-semibold text-[#3B0A12]">
                        Identidade visual
                    </h2>

                    <p className="text-sm text-gray-500">
                        Personalize as cores da sua vitrine.
                    </p>
                </div>

            </div>

            {/* Paletas sugeridas */}

            <div className="mb-7">

                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#3B0A12]">
                        Combinações sugeridas
                    </h3>

                    <button
                        type="button"
                        onClick={restaurarPadrao}
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E8301F] transition hover:text-[#C92719]"
                    >
                        <RotateCcw size={13} />
                        Restaurar padrão
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                    {sugestoes.map(paleta => (
                        <button
                            key={paleta.nome}
                            type="button"
                            onClick={() => aplicarPaleta(paleta)}
                            className="rounded-xl border border-[#F0E4E1] p-3 text-left transition hover:border-[#E8301F] hover:bg-[#FFF8F6]"
                        >

                            <div className="mb-2 flex h-8 overflow-hidden rounded-lg">
                                {paleta.cores.map((cor, index) => (
                                    <div
                                        key={index}
                                        className="flex-1"
                                        style={{ backgroundColor: cor }}
                                    />
                                ))}
                            </div>

                            <span className="text-xs font-semibold text-[#3B0A12]">
                                {paleta.nome}
                            </span>

                        </button>
                    ))}

                </div>

            </div>

            <div className="mb-5 border-t border-[#F5EDEA]" />

            {/* Personalização individual */}

            <h3 className="mb-4 text-sm font-semibold text-[#3B0A12]">
                Personalizar cores
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {cores.map(cor => (

                    <div key={cor.campo}>

                        <label className="text-sm font-medium text-[#3B0A12]">
                            {cor.titulo}
                        </label>

                        <p className="mb-3 mt-1 text-xs text-gray-500">
                            {cor.descricao}
                        </p>

                        <div className="flex items-center gap-3 rounded-xl border border-[#F0E4E1] p-2.5 transition focus-within:border-[#E8301F]">

                            <input
                                type="color"
                                value={personalizacao[cor.campo] || "#FFFFFF"}
                                onChange={e =>
                                    alterarCor(cor.campo, e.target.value)
                                }
                                className="h-10 w-11 cursor-pointer rounded-lg border-0 bg-transparent"
                            />

                            <span className="text-sm font-medium uppercase text-[#3B0A12]">
                                {personalizacao[cor.campo]}
                            </span>

                            <div
                                className="ml-auto h-7 w-7 rounded-lg border border-black/10"
                                style={{
                                    backgroundColor: personalizacao[cor.campo]
                                }}
                            />

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}
