
import { useState } from "react";
import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ShoppingBag,
} from "lucide-react";

const API_URL = "http://localhost:8080";

function obterUrlImagem(url) {
    if (!url) return null;

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

function FotoProduto({ src, alt }) {
    const [erro, setErro] = useState(false);

    const imagem = obterUrlImagem(src);

    return (
        <div className=" font-['Poppins']  flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F8F1ED]">
            {imagem && !erro ? (
                <img
                    src={imagem}
                    alt={alt}
                    onError={() => setErro(true)}
                    className="h-full w-full object-cover"
                />
            ) : (
                <ShoppingBag
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#C8A99B]"
                />
            )}
        </div>
    );
}

function Carrinho({
    itens,
    onAlterarQuantidade,
    onRemover,
}) {
    return (
        <section className=" font-['Poppins']  overflow-hidden rounded-2xl border border-[#EEE5E1] bg-white shadow-sm">

            {/* CABEÇALHO */}
            <div className="flex items-center justify-between border-b border-[#F0E8E4] px-5 py-4">
                <div className="flex items-center gap-2.5">
                    <ShoppingCart
                        size={19}
                        className="text-[#A83212]"
                        strokeWidth={1.8}
                    />

                    <h2 className="text-sm font-semibold text-[#542719]">
                        Carrinho
                    </h2>
                </div>

                <span className="rounded-full bg-[#F8EEE9] px-3 py-1 text-xs font-medium text-[#A83212]">
                    {itens.length} {itens.length === 1 ? "produto" : "produtos"}
                </span>
            </div>

            {/* CARRINHO VAZIO */}
            {!itens.length ? (
                <div className="flex min-h-52 flex-col items-center justify-center p-6 text-center">
                    <ShoppingBag
                        size={36}
                        strokeWidth={1.3}
                        className="mb-3 text-[#C8A99B]"
                    />

                    <p className="text-sm font-semibold text-[#542719]">
                        Seu carrinho está vazio
                    </p>

                    <p className="mt-1 text-xs text-[#9A8981]">
                        Adicione produtos para iniciar uma venda.
                    </p>
                </div>
            ) : (

                /* PRODUTOS */
                <div className="max-h-[440px] divide-y divide-[#F0E8E4] overflow-y-auto">

                    {itens.map((item) => {
                        const estoque = Number(item.estoque || 0);
                        const quantidade = Number(item.quantidade || 0);

                        return (
                            <div
                                key={item.variacaoProdutoId}
                                className="space-y-3.5 p-4"
                            >
                                <div className="flex items-start gap-3">

                                    <FotoProduto
                                        key={`${item.variacaoProdutoId}-${item.imagemUrl || ""}`}
                                        src={item.imagemUrl}
                                        alt={item.nomeProduto}
                                    />

                                    <div className="min-w-0 flex-1 pt-0.5">
                                        <p className="truncate text-sm font-semibold text-[#542719]">
                                            {item.nomeProduto}
                                        </p>

                                        <p className="mt-1 text-xs text-[#9A8981]">
                                            {[item.cor, item.tamanho]
                                                .filter(Boolean)
                                                .join(" • ") || item.sku}
                                        </p>

                                        <p className="mt-2 text-sm font-semibold text-[#A83212]">
                                            {formatarMoeda(item.precoUnitario)}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            onRemover(item.variacaoProdutoId)
                                        }
                                        aria-label={`Remover ${item.nomeProduto}`}
                                        className="rounded-lg p-2 text-[#A6A39B] transition hover:bg-red-50 hover:text-red-500"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                {/* QUANTIDADE E SUBTOTAL */}
                                <div className="flex items-center justify-between">

                                    <div className="flex items-center gap-1 rounded-lg border border-[#EEE5E1] p-1">

                                        <button
                                            type="button"
                                            disabled={quantidade <= 1}
                                            onClick={() =>
                                                onAlterarQuantidade(
                                                    item.variacaoProdutoId,
                                                    quantidade - 1
                                                )
                                            }
                                            className="rounded-md p-1.5 text-[#542719] transition hover:bg-[#F8EEE9] disabled:opacity-30"
                                        >
                                            <Minus size={14} />
                                        </button>

                                        <span className="min-w-6 text-center text-sm font-medium text-[#542719]">
                                            {quantidade}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={quantidade >= estoque}
                                            onClick={() =>
                                                onAlterarQuantidade(
                                                    item.variacaoProdutoId,
                                                    quantidade + 1
                                                )
                                            }
                                            className="rounded-md p-1.5 text-[#542719] transition hover:bg-[#F8EEE9] disabled:opacity-30"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    <p className="text-sm font-semibold text-[#542719]">
                                        {formatarMoeda(
                                            item.precoUnitario * quantidade
                                        )}
                                    </p>
                                </div>

                                <p className="text-[11px] text-[#9A8981]">
                                    Estoque disponível: {estoque} unidades
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default Carrinho;
