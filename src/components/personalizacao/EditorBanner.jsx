
import { ImagePlus, Upload, Image } from "lucide-react";

export default function EditorBanner({
    personalizacao,
    setPersonalizacao
}) {

    function alterarCampo(campo, valor) {
        setPersonalizacao(prev => ({
            ...prev,
            [campo]: valor
        }));
    }

    function selecionarImagem(e) {
        const arquivo = e.target.files?.[0];

        if (arquivo) {
            alterarCampo("bannerArquivo", arquivo);
            alterarCampo(
                "bannerPreview",
                URL.createObjectURL(arquivo)
            );
        }
    }

    return (
        <section className="rounded-2xl border border-[#F0E4E1] bg-white p-6">

            <div className="mb-6">
                <h2 className="font-semibold text-[#3B0A12]">
                    Banner principal
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Personalize a primeira seção da sua vitrine.
                </p>
            </div>

            <div className="space-y-5">

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#3B0A12]">
                        Título
                    </label>

                    <input
                        type="text"
                        value={personalizacao.bannerTitulo}
                        onChange={e =>
                            alterarCampo("bannerTitulo", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#F0E4E1] px-4 py-3 text-sm text-[#3B0A12] outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                        placeholder="Ex: Vista seu estilo."
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#3B0A12]">
                        Descrição
                    </label>

                    <textarea
                        rows={3}
                        value={personalizacao.bannerDescricao}
                        onChange={e =>
                            alterarCampo("bannerDescricao", e.target.value)
                        }
                        className="w-full resize-none rounded-lg border border-[#F0E4E1] px-4 py-3 text-sm text-[#3B0A12] outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                        placeholder="Descreva sua loja..."
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#3B0A12]">
                        Texto do botão
                    </label>

                    <input
                        type="text"
                        value={personalizacao.bannerBotaoTexto}
                        onChange={e =>
                            alterarCampo("bannerBotaoTexto", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#F0E4E1] px-4 py-3 text-sm text-[#3B0A12] outline-none transition focus:border-[#E8301F] focus:ring-2 focus:ring-[#E8301F]/10"
                        placeholder="Explorar agora"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#3B0A12]">
                        Imagem do banner
                    </label>

                    <label className="flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#F3B9AF] bg-[#FFF8F6] transition hover:border-[#E8301F] hover:bg-[#FFF0ED]">

                        {personalizacao.bannerPreview ? (
                            <div className="w-full">
                                <img
                                    src={personalizacao.bannerPreview}
                                    alt="Prévia do banner"
                                    className="h-48 w-full object-cover"
                                />

                                <div className="flex items-center justify-center gap-2 p-4">
                                    <ImagePlus
                                        size={18}
                                        className="text-[#E8301F]"
                                    />
                                    <span className="text-sm font-medium text-[#3B0A12]">
                                        Alterar imagem
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center p-8">
                                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0ED]">
                                    <ImagePlus
                                        size={25}
                                        className="text-[#E8301F]"
                                    />
                                </div>

                                <span className="text-sm font-semibold text-[#3B0A12]">
                                    Selecionar imagem
                                </span>

                                <span className="mt-1 text-xs text-gray-500">
                                    JPG, PNG ou WebP
                                </span>

                                <span className="mt-3 flex items-center gap-1 text-xs font-medium text-[#E8301F]">
                                    <Upload size={14} />
                                    Enviar imagem
                                </span>
                            </div>
                        )}

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={selecionarImagem}
                        />

                    </label>

                    <p className="mt-2 text-xs text-gray-400">
                        Recomendamos uma imagem horizontal para melhor
                        visualização na vitrine.
                    </p>
                </div>

            </div>

        </section>
    );
}
