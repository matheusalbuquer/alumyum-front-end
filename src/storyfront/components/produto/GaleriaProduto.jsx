
import { Heart } from "lucide-react";

export default function GaleriaProduto({
    imagens = [],
    imagemAtiva,
    setImagemAtiva,
    favorito,
    setFavorito,
    desconto,
}) {
    const imagemAtual = imagemAtiva || imagens[0];

    return (
        <div className="min-w-0">

            {/* Imagem principal */}
            <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-2xl border border-[#EEE5E1] bg-[#F8F6F5] p-5 sm:min-h-[480px]">

                {desconto > 0 && (
                    <span className="absolute left-5 top-5 z-10 rounded-md bg-[#B51B00] px-3 py-1.5 text-xs font-bold text-white">
                        -{desconto}% OFF
                    </span>
                )}

                <button
                    type="button"
                    onClick={() => setFavorito(!favorito)}
                    aria-label="Favoritar produto"
                    className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 text-gray-600 shadow-sm transition hover:text-[#B51B00]"
                >
                    <Heart
                        size={22}
                        fill={favorito ? "#B51B00" : "none"}
                        className={favorito ? "text-[#B51B00]" : ""}
                    />
                </button>

                {imagemAtual?.src ? (
                    <img
                        key={imagemAtual.id}
                        src={imagemAtual.src}
                        alt={imagemAtual.alt || "Imagem do produto"}
                        className="max-h-[430px] w-full object-contain"
                    />
                ) : (
                    <p className="text-sm text-gray-400">
                        Imagem indisponível
                    </p>
                )}

            </div>

            {/* Miniaturas */}
            <div className="mt-4 grid grid-cols-4 gap-3">

                {imagens.map((imagem) => (
                    <button
                        key={imagem.id}
                        type="button"
                        onClick={() => setImagemAtiva(imagem)}
                        className={`flex h-24 items-center justify-center overflow-hidden rounded-xl border-2 bg-[#F8F6F5] p-2 transition ${
                            imagemAtual?.id === imagem.id
                                ? "border-[#B51B00]"
                                : "border-[#EEE5E1] hover:border-[#D8A49B]"
                        }`}
                    >
                        <img
                            src={imagem.src}
                            alt={imagem.alt}
                            className="h-full w-full object-contain"
                            loading="lazy"
                        />
                    </button>
                ))}

            </div>

            <p className="mt-2 text-center text-xs text-gray-500">
                Selecione uma imagem para visualizar o produto.
            </p>

        </div>
    );
}
