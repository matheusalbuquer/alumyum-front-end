import { ImagePlus } from "lucide-react";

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

    return (
        <section className="rounded-2xl border border-[#EEE5E1] bg-white p-6">

            <div className="mb-6">
                <h2 className="font-semibold text-[#321D15]">
                    Banner principal
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Personalize a primeira seção da sua vitrine.
                </p>
            </div>

            <div className="space-y-5">

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#321D15]">
                        Título
                    </label>

                    <input
                        type="text"
                        value={personalizacao.bannerTitulo}
                        onChange={e =>
                            alterarCampo("bannerTitulo", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#EEE5E1] px-4 py-3 text-sm outline-none focus:border-[#873713]"
                        placeholder="Ex: Vista seu estilo."
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#321D15]">
                        Descrição
                    </label>

                    <textarea
                        rows={3}
                        value={personalizacao.bannerDescricao}
                        onChange={e =>
                            alterarCampo("bannerDescricao", e.target.value)
                        }
                        className="w-full resize-none rounded-lg border border-[#EEE5E1] px-4 py-3 text-sm outline-none focus:border-[#873713]"
                        placeholder="Descreva sua loja..."
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#321D15]">
                        Texto do botão
                    </label>

                    <input
                        type="text"
                        value={personalizacao.bannerBotaoTexto}
                        onChange={e =>
                            alterarCampo("bannerBotaoTexto", e.target.value)
                        }
                        className="w-full rounded-lg border border-[#EEE5E1] px-4 py-3 text-sm outline-none focus:border-[#873713]"
                        placeholder="Explorar agora"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-[#321D15]">
                        Imagem do banner
                    </label>

                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#D8C7BD] bg-[#FAF9F7] p-8 transition hover:bg-[#F5EDE7]">

                        <ImagePlus size={28} className="mb-2 text-[#873713]" />

                        <span className="text-sm font-medium text-[#321D15]">
                            Selecionar imagem
                        </span>

                        <span className="mt-1 text-xs text-gray-500">
                            JPG, PNG ou WebP
                        </span>

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={e => {
                                const arquivo = e.target.files[0];

                                if (arquivo) {
                                    alterarCampo(
                                        "bannerArquivo",
                                        arquivo
                                    );

                                    alterarCampo(
                                        "bannerPreview",
                                        URL.createObjectURL(arquivo)
                                    );
                                }
                            }}
                        />

                    </label>
                </div>

            </div>

        </section>
    );
}