
import {
    Heart,
    ShoppingCart,
    Star,
    Check,
} from "lucide-react";

import { NavLink, useParams } from "react-router-dom";
import { formatarPreco } from "./data/produtos";

const API_BASE_URL = "http://localhost:8080";

const obterUrlImagem = (produto) => {
    const imagem =
        produto.imagemUrl ||
        produto.imagem ||
        produto.img;

    if (!imagem) return "/images/sem-imagem.png";

    if (imagem.startsWith("http")) return imagem;

    return `${API_BASE_URL}${imagem}`;
};

export default function CardProduto({
    produto,
    favorito,
    alternarFavorito,
    adicionarCarrinho,
    adicionado,
    personalizacao = {},
}) {
    const { slug } = useParams();

    const linkProduto = `/${slug}/product/${produto.id}`;
    const temEstoque = Number(produto.estoque) > 0;
    const avaliacao = Number(produto.avaliacao || 0);

    const corPrimaria = personalizacao.corPrimaria || "#873713";

    return (
        <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EEE5DF] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Imagem do produto */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#F5F1ED]">

                <NavLink
                    to={linkProduto}
                    state={{ produto }}
                    className="flex h-full w-full items-center justify-center p-2 sm:p-4"
                >
                    <img
                        src={obterUrlImagem(produto)}
                        alt={produto.nome}
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/images/sem-imagem.png";
                        }}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                </NavLink>

                {/* Selo de destaque */}
                {produto.destaque && (
                    <span
                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[9px] font-semibold sm:text-[10px] ${
                            produto.destaque === "Novo"
                                ? "bg-[#FCE8D8] text-[#A83E17]"
                                : produto.destaque === "Edição Especial"
                                    ? "bg-[#FCE8E6] text-[#B51B00]"
                                    : "bg-[#EAE5F8] text-[#6044A5]"
                        }`}
                    >
                        {produto.destaque}
                    </span>
                )}

                {/* Favorito */}
                <button
                    type="button"
                    onClick={() => alternarFavorito(produto.id)}
                    aria-label={
                        favorito
                            ? "Remover dos favoritos"
                            : "Adicionar aos favoritos"
                    }
                    className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#49372E] shadow-sm transition hover:scale-110 hover:text-red-500"
                >
                    <Heart
                        size={19}
                        fill={favorito ? "#DC2626" : "none"}
                        className={favorito ? "text-red-600" : ""}
                    />
                </button>

                {/* Estoque */}
                <span
                    className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[10px] font-medium ${
                        temEstoque
                            ? "bg-[#E3F3E5] text-[#347343]"
                            : "bg-white text-gray-500"
                    }`}
                >
                    {temEstoque ? "Em estoque" : "Indisponível"}
                </span>

            </div>

            {/* Informações */}
            <div className="flex flex-1 flex-col p-3 sm:p-4">

                {/* Nome */}
                <NavLink
                    to={linkProduto}
                    state={{ produto }}
                    className="block"
                >
                    <h3 className="min-h-[38px] text-xs font-medium leading-relaxed text-[#45342B] transition hover:text-[#A83E17] sm:text-sm">
                        {produto.nome}
                    </h3>
                </NavLink>

                {/* Avaliação */}
                {avaliacao > 0 && (
                    <div className="mt-2 flex items-center gap-1 text-xs">
                        <Star
                            size={13}
                            fill="#E9A23B"
                            className="text-[#E9A23B]"
                        />

                        <span className="font-semibold text-[#57483F]">
                            {avaliacao.toFixed(1)}
                        </span>

                        <span className="text-gray-400">
                            Avaliação
                        </span>
                    </div>
                )}

                {/* Preço */}
                <div className="mt-3">

                    {Number(produto.precoAntigo) > 0 && (
                        <p className="text-xs text-gray-400 line-through">
                            {formatarPreco(produto.precoAntigo)}
                        </p>
                    )}

                    <p className="text-base font-bold tracking-tight text-black sm:text-lg">
                        {formatarPreco(produto.preco)}
                    </p>

                    <p className="mt-1 text-[10px] text-[#88766B] sm:text-xs">
                        ou em até 3x sem juros
                    </p>

                </div>

                {/* Tamanhos */}
                {Array.isArray(produto.tamanhos) &&
                    produto.tamanhos.length > 0 && (
                        <div className="mt-4 border-t border-[#F0E5DE] pt-3">

                            <p className="mb-2 text-[10px] font-medium text-[#88766B]">
                                Tamanhos disponíveis
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {produto.tamanhos.map((tamanho) => (
                                    <span
                                        key={tamanho}
                                        className="rounded-md border border-[#E9DDD4] bg-[#FAF7F4] px-2.5 py-1 text-[10px] font-medium text-[#574337]"
                                    >
                                        {tamanho}
                                    </span>
                                ))}
                            </div>

                        </div>
                    )}

                {/* Carrinho */}
                <button
                    type="button"
                    disabled={!temEstoque}
                    onClick={() => adicionarCarrinho(produto)}
                    className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:brightness-90 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-300"
                    style={{
                        backgroundColor: temEstoque ? corPrimaria : undefined,
                    }}
                >
                    {adicionado ? (
                        <>
                            <Check size={16} />
                            Adicionado
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={16} />
                            Adicionar ao carrinho
                        </>
                    )}
                </button>

            </div>

        </article>
    );
}
