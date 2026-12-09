import { useRef, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";

export default function UploadLogo({
    personalizacao,
    setPersonalizacao
}) {

    const inputRef = useRef(null);
    const [preview, setPreview] = useState(null);

    function selecionarImagem(event) {
        const arquivo = event.target.files[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith("image/")) {
            alert("Selecione um arquivo de imagem.");
            return;
        }

        const imagemUrl = URL.createObjectURL(arquivo);

        setPreview(imagemUrl);

        setPersonalizacao(prev => ({
            ...prev,
            logoArquivo: arquivo
        }));
    }

    function removerImagem() {
        setPreview(null);

        setPersonalizacao(prev => ({
            ...prev,
            logoArquivo: null
        }));

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    return (
        <section className="rounded-2xl border border-[#EEE5E1] bg-white p-6">

            <div className="mb-5">
                <h2 className="font-semibold text-[#321D15]">
                    Logo da loja
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Adicione a identidade visual da sua marca.
                </p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D8C7BD] bg-[#FAF9F7]">

                    {preview || personalizacao.logoUrl ? (
                        <img
                            src={preview || personalizacao.logoUrl}
                            alt="Logo da loja"
                            className="h-full w-full object-contain p-2"
                        />
                    ) : (
                        <ImagePlus size={32} className="text-[#873713]" />
                    )}

                </div>

                <div className="flex-1">

                    <p className="text-sm font-medium text-[#321D15]">
                        Sua marca
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        PNG, JPG ou WebP. Recomendado: imagem quadrada.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                        <button
                            type="button"
                            onClick={() => inputRef.current.click()}
                            className="flex items-center gap-2 rounded-lg bg-[#873713] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#6F2C0F]"
                        >
                            <Upload size={16} />
                            Selecionar imagem
                        </button>

                        {preview && (
                            <button
                                type="button"
                                onClick={removerImagem}
                                className="flex items-center gap-2 rounded-lg border border-[#EEE5E1] px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                            >
                                <X size={16} />
                                Remover
                            </button>
                        )}

                    </div>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={selecionarImagem}
                        className="hidden"
                    />

                </div>

            </div>

        </section>
    );
}