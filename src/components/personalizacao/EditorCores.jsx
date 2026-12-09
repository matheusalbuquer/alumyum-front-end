import { Palette } from "lucide-react";

const cores = [
    {
        campo: "corPrimaria",
        titulo: "Cor principal",
        descricao: "Botões e elementos de destaque."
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
        descricao: "Textos e títulos."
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

    return (
        <section className="rounded-2xl border border-[#EEE5E1] bg-white p-6">

            <div className="mb-6 flex items-center gap-3">

                <div className="rounded-lg bg-[#F5EDE7] p-2">
                    <Palette size={20} className="text-[#873713]" />
                </div>

                <div>
                    <h2 className="font-semibold text-[#321D15]">
                        Identidade visual
                    </h2>

                    <p className="text-sm text-gray-500">
                        Escolha as cores da sua loja.
                    </p>
                </div>

            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {cores.map(cor => (
                    <div key={cor.campo}>

                        <label className="text-sm font-medium text-[#321D15]">
                            {cor.titulo}
                        </label>

                        <p className="mb-3 mt-1 text-xs text-gray-500">
                            {cor.descricao}
                        </p>

                        <div className="flex items-center gap-3 rounded-lg border border-[#EEE5E1] p-2">

                            <input
                                type="color"
                                value={personalizacao[cor.campo]}
                                onChange={e =>
                                    alterarCor(cor.campo, e.target.value)
                                }
                                className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent"
                            />

                            <span className="text-sm font-medium text-gray-600">
                                {personalizacao[cor.campo]}
                            </span>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}