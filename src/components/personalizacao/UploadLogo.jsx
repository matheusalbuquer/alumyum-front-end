
import { useRef, useState, useEffect } from "react";
import { ImagePlus, Upload, X } from "lucide-react";

export default function UploadLogo({
    personalizacao,
    setPersonalizacao
}) {

    const inputRef = useRef(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    function selecionarImagem(event) {
        const arquivo = event.target.files?.[0];

        if (!arquivo) return;

        if (!["image/png", "image/jpeg", "image/webp"].includes(arquivo.type)) {
            alert("Selecione uma imagem PNG, JPG ou WebP.");
            event.target.value = "";
            return;
        }

        if (arquivo.size > 5 * 1024 * 1024) {
            alert("A imagem deve ter no máximo 5 MB.");
            event.target.value = "";
            return;
        }

        const imagemUrl = URL.createObjectURL(arquivo);

        setPreview(imagemUrl);

        setPersonalizacao(prev => ({
            ...prev,
            logoArquivo: arquivo,
            logoPreview: imagemUrl
        }));
    }

    function removerImagem() {
        setPreview(null);

        setPersonalizacao(prev => ({
            ...prev,
            logoArquivo: null,
            logoPreview: null,
            logoUrl: ""
        }));

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    const imagemAtual = preview || personalizacao.logoPreview || personalizacao.logoUrl;

    return (
        <section className="rounded-2xl border border-[#F0E4E1] bg-white p-6">

            <div className="mb-5">
                <h2 className="font-semibold text-[#3B0A12]">
                    Logo da loja
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Adicione a identidade visual da sua marca.
                </p>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#F3B9AF] bg-[#FFF8F6]">

                    {imagemAtual ? (
                        <img
                            src={imagemAtual}
                            alt="Logo da loja"
                            className="h-full w-full object-contain p-2"
                        />
                    ) : (
                        <div className="flex flex-col items-center gap-2">
                            <ImagePlus
                                size={30}
                                className="text-[#E8301F]"
                            />
                            <span className="text-[10px] font-medium text-gray-400">
                                Sua logo
                            </span>
                        </div>
                    )}

                </div>

                <div className="flex-1">

                    <p className="text-sm font-semibold text-[#3B0A12]">
                        Sua marca
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                        PNG, JPG ou WebP. Recomendado: imagem quadrada.
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                        Tamanho máximo: 5 MB.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="flex items-center gap-2 rounded-lg bg-[#E8301F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C92719] active:scale-[0.98]"
                        >
                            <Upload size={16} />
                            Selecionar imagem
                        </button>

                        {imagemAtual && (
                            <button
                                type="button"
                                onClick={removerImagem}
                                className="flex items-center gap-2 rounded-lg border border-[#F0E4E1] px-3 py-2.5 text-sm font-medium text-[#3B0A12] transition hover:border-[#E8301F] hover:bg-[#FFF0ED]"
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
