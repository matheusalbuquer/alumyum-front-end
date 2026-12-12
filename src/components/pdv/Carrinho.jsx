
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
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F5F4F1]">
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
                    className="text-[#B9B5AD]"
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
        <section className="overflow-hidden rounded-2xl border border-[#EAE9E5] bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-[#F0EFEC] px-5 py-4">
                <div className="flex items-center gap-2.5">
                    <ShoppingCart
                        size={19}
                        className="text-[#A64B30]"
                        strokeWidth={1.7}
                    />

                    <h2 className="text-sm font-semibold text-[#33332F]">
                        Carrinho
                    </h2>
                </div>

                <span className="rounded-full bg-[#F5F3EF] px-3 py-1 text-xs font-medium text-[#68665F]">
                    {itens.length} {itens.length === 1 ? "produto" : "produtos"}
                </span>
            </div>

            {!itens.length ? (
                <div className="flex min-h-52 flex-col items-center justify-center p-6 text-center">
                    <ShoppingBag
                        size={36}
                        strokeWidth={1.3}
                        className="mb-3 text-[#C5C1B9]"
                    />

                    <p className="text-sm font-semibold text-[#383832]">
                        Seu carrinho está vazio
                    </p>

                    <p className="mt-1 text-xs text-[#929088]">
                        Adicione produtos para iniciar uma venda.
                    </p>
                </div>
            ) : (
                <div className="max-h-[440px] divide-y divide-[#F0EFEC] overflow-y-auto">

                    {itens.map((item) => (
                        <div
                            key={item.variacaoProdutoId}
                            className="space-y-3.5 p-4"
                        >
                            <div className="flex items-start gap-3">

                                <FotoProduto
                                    src={item.imagemUrl}
                                    alt={item.nomeProduto}
                                />

                                <div className="min-w-0 flex-1 pt-0.5">
                                    <p className="truncate text-sm font-semibold text-[#33332F]">
                                        {item.nomeProduto}
                                    </p>

                                    <p className="mt-1 text-xs text-[#85837B]">
                                        {[item.cor, item.tamanho]
                                            .filter(Boolean)
                                            .join(" • ") || item.sku}
                                    </p>

                                    <p className="mt-2 text-sm font-semibold text-[#A64B30]">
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

                            <div className="flex items-center justify-between">

                                <div className="flex items-center gap-1 rounded-lg border border-[#EAE9E5] p-1">
                                    <button
                                        type="button"
                                        disabled={item.quantidade <= 1}
                                        onClick={() =>
                                            onAlterarQuantidade(
                                                item.variacaoProdutoId,
                                                item.quantidade - 1
                                            )
                                        }
                                        className="rounded-md p-1.5 text-[#55544E] hover:bg-[#F3F2EE] disabled:opacity-30"
                                    >
                                        <Minus size={14} />
                                    </button>

                                    <span className="min-w-6 text-center text-sm font-medium text-[#33332F]">
                                        {item.quantidade}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={item.quantidade >= item.estoque}
                                        onClick={() =>
                                            onAlterarQuantidade(
                                                item.variacaoProdutoId,
                                                item.quantidade + 1
                                            )
                                        }
                                        className="rounded-md p-1.5 text-[#55544E] hover:bg-[#F3F2EE] disabled:opacity-30"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>

                                <p className="text-sm font-semibold text-[#33332F]">
                                    {formatarMoeda(
                                        item.precoUnitario * item.quantidade
                                    )}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Carrinho;
