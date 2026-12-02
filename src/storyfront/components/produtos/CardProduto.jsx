
import {
    Heart,
    ShoppingCart,
    Star,
    Check,
} from "lucide-react";

import { NavLink, useParams } from "react-router-dom";
import { formatarPreco } from "./data/produtos";

export default function CardProduto({
    produto,
    favorito,
    alternarFavorito,
    adicionarCarrinho,
    adicionado,
}) {
    const { slug } = useParams();

    const linkProduto = `/${slug}/product/${produto.id}`;

    return (
        <article className="group relative min-w-0 overflow-hidden rounded-xl border border-[#EAE4E1] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#E0B6AB] hover:shadow-lg">

            {/* Imagem */}
            <div className="relative flex h-[175px] items-center justify-center overflow-hidden bg-[#F8F7F6] p-3 sm:h-[220px]">

                {produto.destaque && (
                    <span
                        className={`absolute left-2 top-2 z-10 rounded-full px-2.5 py-1 text-[9px] font-bold sm:text-[10px] ${produto.destaque === "Novo"
                            ? "bg-[#FFF0DB] text-[#B85B00]"
                            : produto.destaque === "Edição Especial"
                                ? "bg-[#FCE8E6] text-[#B51B00]"
                                : "bg-[#E9E5FF] text-[#6044A5]"
                            }`}
                    >
                        {produto.destaque}
                    </span>
                )}

                {/* Favorito */}
                <button
                    type="button"
                    onClick={() => alternarFavorito(produto.id)}
                    aria-label="Favoritar produto"
                    className="absolute right-2 top-2 z-10 rounded-full bg-white p-2 text-gray-500 shadow-sm transition hover:text-[#B51B00]"
                >
                    <Heart
                        size={18}
                        fill={favorito ? "#B51B00" : "none"}
                        className={favorito ? "text-[#B51B00]" : ""}
                    />
                </button>

                {/* Link para detalhes */}
                <NavLink
                    to={linkProduto}
                    state={{ produto }}
                    className="flex h-full w-full items-center justify-center"
                >
                    <img
                        src={produto.imagem || produto.img}
                        alt={produto.nome}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                </NavLink>

            </div>

            {/* Informações */}
            <div className="p-3 sm:p-4">

                {/* Estoque */}
                <div className="mb-2">
                    <span
                        className={`rounded-md px-2 py-1 text-[9px] font-semibold sm:text-[10px] ${Number(produto.estoque) > 0
                            ? "bg-[#E0F8E9] text-[#168A46]"
                            : "bg-gray-100 text-gray-500"
                            }`}
                    >
                        {Number(produto.estoque) > 0
                            ? "Em estoque"
                            : "Indisponível"}
                    </span>
                </div>

                {/* Nome com link para detalhes */}
                <NavLink
                    to={linkProduto}
                    state={{ produto }}
                    className="block"
                >
                    <h3 className="min-h-[40px] text-xs font-semibold leading-5 text-[#211B1B] transition group-hover:text-[#B51B00] sm:text-sm">
                        {produto.nome}
                    </h3>
                </NavLink>

                {/* Avaliação */}
                <div className="mt-2 flex items-center gap-1 text-xs">

                    <Star
                        size={13}
                        fill="#F5A623"
                        className="text-[#F5A623]"
                    />

                    <span className="font-semibold text-gray-700">
                        {Number(produto.avaliacao ?? 0).toFixed(1)}
                    </span>

                    <span className="text-gray-400">
                        (avaliações)
                    </span>

                </div>

                {/* Preço */}
                <div className="mt-3">

                    {Number(produto.precoAntigo) > 0 && (
                        <p className="text-[10px] text-gray-400 line-through sm:text-xs">
                            {formatarPreco(produto.precoAntigo)}
                        </p>
                    )}

                    <p className="text-base font-extrabold text-[#B51B00] sm:text-lg">
                        {formatarPreco(produto.preco)}
                    </p>

                    <p className="mt-0.5 text-[10px] text-gray-500">
                        ou em até 3x sem juros
                    </p>

                </div>

                {/* Tamanhos */}
                {Array.isArray(produto.tamanhos) &&
                    produto.tamanhos.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1">

                            {produto.tamanhos.map((tamanho) => (
                                <span
                                    key={tamanho}
                                    className="rounded border border-[#EEE5E1] px-1.5 py-0.5 text-[9px] text-gray-500"
                                >
                                    {tamanho}
                                </span>
                            ))}

                        </div>
                    )}

                {/* Carrinho */}
                <button
                    type="button"
                    disabled={Number(produto.estoque) <= 0}
                    onClick={() => adicionarCarrinho(produto)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B51B00] py-2.5 text-xs font-bold text-white transition hover:bg-[#941600] disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                    {adicionado ? (
                        <>
                            <Check size={16} />
                            Adicionado
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={16} />
                            Adicionar
                        </>
                    )}
                </button>

            </div>

        </article>
    );
}
