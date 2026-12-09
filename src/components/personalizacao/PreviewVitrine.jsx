import { ExternalLink, ShoppingBag } from "lucide-react";

export default function PreviewVitrine({ personalizacao }) {

    return (
        <section className="overflow-hidden rounded-2xl border border-[#EEE5E1] bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-[#EEE5E1] p-5">

                <div>
                    <h2 className="font-semibold text-[#321D15]">
                        Prévia da vitrine
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                        Veja como sua loja está ficando.
                    </p>
                </div>

                <ExternalLink size={18} className="text-gray-400" />

            </div>

            <div
                style={{
                    backgroundColor: personalizacao.corFundo,
                    color: personalizacao.corTexto
                }}
                className="min-h-[450px] p-5"
            >

                <header className="flex items-center justify-between border-b border-black/10 pb-4">

                    <div className="flex items-center gap-2">

                        {personalizacao.logoUrl || personalizacao.logoArquivo ? (
                            <img
                                src={
                                    personalizacao.logoPreview ||
                                    personalizacao.logoUrl
                                }
                                alt="Logo"
                                className="h-9 max-w-24 object-contain"
                            />
                        ) : (
                            <span className="font-bold">
                                Minha loja
                            </span>
                        )}

                    </div>

                    <ShoppingBag size={20} />

                </header>

                <div
                    className="mt-5 overflow-hidden rounded-xl p-6"
                    style={{
                        backgroundColor: personalizacao.corSecundaria,
                        backgroundImage: `url(${personalizacao.bannerPreview || personalizacao.bannerUrl || ""})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                >

                    <div className="max-w-[220px]">

                        <h3 className="text-2xl font-bold">
                            {personalizacao.bannerTitulo}
                        </h3>

                        <p className="mt-2 text-sm">
                            {personalizacao.bannerDescricao}
                        </p>

                        <button
                            type="button"
                            style={{
                                backgroundColor: personalizacao.corPrimaria
                            }}
                            className="mt-5 rounded-lg px-4 py-2 text-xs font-medium text-white"
                        >
                            {personalizacao.bannerBotaoTexto}
                        </button>

                    </div>

                </div>

                <div className="mt-6">

                    <h3 className="font-semibold">
                        Nossos produtos
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-3">

                        {[1, 2].map(item => (
                            <div
                                key={item}
                                className="rounded-lg border border-black/10 bg-white p-3"
                            >
                                <div className="flex h-24 items-center justify-center rounded-md bg-[#F5EDE7]">
                                    <ShoppingBag className="text-[#873713]" />
                                </div>

                                <div className="mt-3 h-2 w-3/4 rounded bg-gray-200" />
                                <div className="mt-2 h-2 w-1/2 rounded bg-gray-100" />
                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}