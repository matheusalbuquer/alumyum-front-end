
import { useEffect, useState } from "react";
import {
    ShoppingCart,
    Package,
    AlertCircle,
} from "lucide-react";

const API_URL = "http://localhost:8080";

function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

// Converte caminhos relativos em URLs completas do backend
function obterUrlImagem(url) {
    if (!url) return null;

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

function ListaProdutos({ produtos, onAdicionar }) {
    const [variacoesSelecionadas, setVariacoesSelecionadas] = useState({});
    const [imagensComErro, setImagensComErro] = useState({});

    useEffect(() => {
        setVariacoesSelecionadas({});
        setImagensComErro({});
    }, [produtos]);

    function selecionarVariacao(produtoId, variacaoId) {
        setVariacoesSelecionadas((anterior) => ({
            ...anterior,
            [produtoId]: variacaoId,
        }));
    }

    function obterVariacaoSelecionada(produto) {
        const variacoesAtivas = (produto.variacoes || []).filter(
            (variacao) => variacao.ativo !== false
        );

        const idSelecionado = variacoesSelecionadas[produto.id];

        return (
            variacoesAtivas.find(
                (variacao) => String(variacao.id) === String(idSelecionado)
            ) ||
            variacoesAtivas.find(
                (variacao) => Number(variacao.estoque) > 0
            ) ||
            variacoesAtivas[0] ||
            null
        );
    }

    if (!produtos?.length) {
        return (
            <div className=" font-['Poppins'] flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5D5CD] bg-white p-8 text-center">
                <Package size={36} className="mb-3 text-[#C8A99B]" />

                <h3 className="font-semibold text-[#542719]">
                    Nenhum produto encontrado
                </h3>

                <p className="mt-1 text-sm text-[#9A8981]">
                    Tente pesquisar por outro nome ou SKU.
                </p>
            </div>
        );
    }

    return (
        <section className=" font-['Poppins'] space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="font-['Poppins'] text-lg font-semibold text-[#542719]">
                    Produtos disponíveis
                </h2>

                <span className="rounded-full bg-[#F8EEE9] px-3 py-1 text-xs font-medium text-[#A83212]">
                    {produtos.length} produtos
                </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {produtos.map((produto) => {
                    const variacoes = (produto.variacoes || []).filter(
                        (variacao) => variacao.ativo !== false
                    );

                    const variacao = obterVariacaoSelecionada(produto);

                    const estoqueTotal = variacoes.reduce(
                        (total, item) =>
                            total + Number(item.estoque || 0),
                        0
                    );

                    const preco = variacao
                        ? Number(variacao.preco ?? produto.preco ?? 0)
                        : Number(produto.preco || 0);

                    const semEstoque =
                        !variacao || Number(variacao.estoque) <= 0;

                    const imagemUrl = obterUrlImagem(produto.imagemUrl);

                    const imagemIndisponivel =
                        !imagemUrl || imagensComErro[produto.id];

                    return (
                        <article
                            key={produto.id}
                            className="overflow-hidden rounded-2xl border border-[#EEE5E1] bg-white transition hover:border-[#D9B8AA] hover:shadow-md"
                        >
                            <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#F8F1ED]">
                                {!imagemIndisponivel ? (
                                    <img
                                        src={imagemUrl}
                                        alt={produto.nome}
                                        onError={() =>
                                            setImagensComErro((anterior) => ({
                                                ...anterior,
                                                [produto.id]: true,
                                            }))
                                        }
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-[#C8A99B]">
                                        <Package
                                            size={48}
                                            strokeWidth={1.2}
                                        />
                                        <span className="text-xs">
                                            Imagem indisponível
                                        </span>
                                    </div>
                                )}

                                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#542719] shadow-sm">
                                    {estoqueTotal} em estoque
                                </span>
                            </div>

                            <div className="space-y-3 p-4">
                                <div>
                                    <h3 className="truncate font-semibold text-[#542719]">
                                        {produto.nome}
                                    </h3>

                                    <p className="mt-1 line-clamp-2 min-h-8 text-xs text-[#9A8981]">
                                        {produto.descricao || "Sem descrição"}
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor={`variacao-${produto.id}`}
                                        className="mb-1.5 block text-xs font-medium text-[#806B61]"
                                    >
                                        Cor / tamanho
                                    </label>

                                    <select
                                        id={`variacao-${produto.id}`}
                                        value={variacao?.id || ""}
                                        onChange={(event) =>
                                            selecionarVariacao(
                                                produto.id,
                                                event.target.value
                                            )
                                        }
                                        disabled={!variacoes.length}
                                        className="w-full rounded-xl border border-[#EEE5E1] bg-[#FFFCFA] px-3 py-2.5 text-sm text-[#542719] outline-none focus:border-[#A83212] disabled:opacity-50"
                                    >
                                        {!variacoes.length && (
                                            <option value="">
                                                Sem variações disponíveis
                                            </option>
                                        )}

                                        {variacoes.map((item) => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {[
                                                    item.cor,
                                                    item.tamanho,
                                                    `Estoque: ${item.estoque ?? 0}`,
                                                ]
                                                    .filter(Boolean)
                                                    .join(" • ")}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center justify-between gap-2">
                                    <div>
                                        <p className="text-xs text-[#9A8981]">
                                            Preço unitário
                                        </p>

                                        <p className="text-lg font-bold text-[#A83212]">
                                            {formatarMoeda(preco)}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        disabled={semEstoque}
                                        onClick={() =>
                                            onAdicionar(produto, variacao)
                                        }
                                        className="flex items-center gap-2 rounded-xl bg-[#A83212] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#86270F] disabled:cursor-not-allowed disabled:bg-[#D8C7BF]"
                                    >
                                        <ShoppingCart size={16} />

                                        {semEstoque
                                            ? "Indisponível"
                                            : "Adicionar"}
                                    </button>
                                </div>

                                {semEstoque && (
                                    <p className="flex items-center gap-1 text-xs text-red-500">
                                        <AlertCircle size={13} />
                                        Sem estoque nesta variação.
                                    </p>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default ListaProdutos;
