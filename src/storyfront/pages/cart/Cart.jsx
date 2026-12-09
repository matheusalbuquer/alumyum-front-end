
import { useEffect, useState } from "react";
import { Link, useParams, NavLink } from "react-router-dom";

import {
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    ArrowLeft,
} from "lucide-react";

import { useCarrinho } from "../../context/CardContext";
import Navbar from "../../components/navbar/Navbar";
import { buscarPersonalizacaoPublica } from "../../../services/personalizacaoService";

const API_URL = "http://localhost:8080";

const personalizacaoPadrao = {
    logoUrl: "",
    corPrimaria: "#873713",
    corSecundaria: "#F5EDE7",
    corFundo: "#FAF9F7",
    corTexto: "#321D15",
};

function normalizarUrl(url) {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export default function Cart() {
    const {
        itens,
        alterarQuantidade,
        removerDoCarrinho,
        limparCarrinho,
        total,
        quantidadeTotal,
    } = useCarrinho();

    const { slug } = useParams();

    const [personalizacao, setPersonalizacao] = useState(
        personalizacaoPadrao
    );

    useEffect(() => {
        async function carregarPersonalizacao() {
            try {
                const dados = await buscarPersonalizacaoPublica(slug);

                setPersonalizacao({
                    ...personalizacaoPadrao,
                    ...dados,
                    logoUrl: normalizarUrl(dados.logoUrl),
                });
            } catch (error) {
                console.error("Erro ao carregar personalização:", error);
            }
        }

        if (slug) {
            carregarPersonalizacao();
        }
    }, [slug]);

    const formatarPreco = (valor) =>
        Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });

    const estilosLoja = {
        "--cor-primaria": personalizacao.corPrimaria,
        "--cor-secundaria": personalizacao.corSecundaria,
        "--cor-fundo": personalizacao.corFundo,
        "--cor-texto": personalizacao.corTexto,
    };

    return (
        <div
            style={estilosLoja}
            className="min-h-screen bg-[var(--cor-fundo)] font-['Poppins'] text-[var(--cor-texto)]"
        >
            <Navbar
                personalizacao={personalizacao}
                nomeLoja={personalizacao.nomeLoja}
            />

            <main className="px-4 pb-12 pt-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">

                    {/* Cabeçalho */}
                    <div className="mb-8">
                        <Link
                            to={`/${slug}`}
                            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-600 transition hover:opacity-70"
                        >
                            <ArrowLeft size={18} />
                            Continuar comprando
                        </Link>

                        <h1
                            className="text-3xl font-bold"
                            style={{ color: personalizacao.corPrimaria }}
                        >
                            Meu carrinho
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            {quantidadeTotal}{" "}
                            {quantidadeTotal === 1
                                ? "produto adicionado"
                                : "produtos adicionados"}
                        </p>
                    </div>

                    {/* Carrinho vazio */}
                    {itens.length === 0 ? (
                        <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
                            <ShoppingBag
                                size={55}
                                className="mx-auto mb-4 text-gray-300"
                            />

                            <h2 className="text-xl font-semibold text-gray-800">
                                Seu carrinho está vazio
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Explore os produtos da loja e adicione seus favoritos.
                            </p>

                            <Link
                                to={`/${slug}`}
                                className="mt-6 inline-flex rounded-lg px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                                style={{
                                    backgroundColor: personalizacao.corPrimaria,
                                }}
                            >
                                Ver produtos
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                            {/* Lista de produtos */}
                            <section className="space-y-4 lg:col-span-2">
                                {itens.map((produto) => {
                                    const subtotal =
                                        Number(produto.preco) *
                                        Number(produto.quantidade);

                                    const imagem = normalizarUrl(
                                        produto.imagemUrl ||
                                        produto.imagem ||
                                        produto.img
                                    );

                                    return (
                                        <article
                                            key={produto.id}
                                            className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row"
                                        >
                                            {/* Imagem */}
                                            <img
                                                src={imagem || "/images/sem-imagem.png"}
                                                alt={produto.nome}
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = "/images/sem-imagem.png";
                                                }}
                                                className="h-28 w-full rounded-lg bg-white object-contain sm:w-28"
                                            />

                                            <div className="flex flex-1 flex-col justify-between">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">
                                                        {produto.nome}
                                                    </h3>

                                                    <p className="mt-1 text-sm text-gray-500">
                                                        {formatarPreco(produto.preco)} / unidade
                                                    </p>
                                                </div>

                                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                                                    {/* Quantidade */}
                                                    <div
                                                        className="flex items-center gap-3 rounded-lg border px-2 py-1"
                                                        style={{
                                                            borderColor: personalizacao.corSecundaria,
                                                        }}
                                                    >
                                                        <button
                                                            type="button"
                                                            disabled={produto.quantidade <= 1}
                                                            onClick={() =>
                                                                alterarQuantidade(
                                                                    produto.id,
                                                                    Number(produto.quantidade) - 1
                                                                )
                                                            }
                                                            className="cursor-pointer rounded-md p-1 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                                                            aria-label="Diminuir quantidade"
                                                        >
                                                            <Minus size={16} />
                                                        </button>

                                                        <span className="min-w-6 text-center text-sm font-semibold">
                                                            {produto.quantidade}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            disabled={produto.quantidade >= 99}
                                                            onClick={() =>
                                                                alterarQuantidade(
                                                                    produto.id,
                                                                    Number(produto.quantidade) + 1
                                                                )
                                                            }
                                                            className="cursor-pointer rounded-md p-1 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
                                                            aria-label="Aumentar quantidade"
                                                        >
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>

                                                    {/* Remover */}
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removerDoCarrinho(produto.id)
                                                        }
                                                        className="flex cursor-pointer items-center gap-1 text-sm text-red-600 transition hover:text-red-800"
                                                    >
                                                        <Trash2 size={16} />
                                                        Remover
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Subtotal */}
                                            <div className="font-bold text-gray-900 sm:text-right">
                                                {formatarPreco(subtotal)}
                                            </div>
                                        </article>
                                    );
                                })}

                                {/* Limpar carrinho */}
                                <button
                                    type="button"
                                    onClick={limparCarrinho}
                                    className="cursor-pointer text-sm text-red-600 hover:underline"
                                >
                                    Limpar carrinho
                                </button>
                            </section>

                            {/* Resumo */}
                            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6">
                                <h2 className="text-lg font-bold text-gray-900">
                                    Resumo do pedido
                                </h2>

                                <div className="mt-6 flex justify-between text-sm text-gray-600">
                                    <span>
                                        Produtos ({quantidadeTotal})
                                    </span>

                                    <span>{formatarPreco(total)}</span>
                                </div>

                                <div className="mt-4 flex justify-between border-t border-gray-200 pt-4">
                                    <span className="font-semibold text-gray-900">
                                        Total
                                    </span>

                                    <span
                                        className="text-xl font-bold"
                                        style={{
                                            color: personalizacao.corPrimaria,
                                        }}
                                    >
                                        {formatarPreco(total)}
                                    </span>
                                </div>

                                <NavLink
                                    to={`/${slug}/finalizar`}
                                    className="mt-6 flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                                    style={{
                                        backgroundColor: personalizacao.corPrimaria,
                                    }}
                                >
                                    Finalizar pedido
                                </NavLink>

                                <p className="mt-3 text-center text-xs text-gray-500">
                                    Frete e pagamento serão definidos na próxima etapa.
                                </p>
                            </aside>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
