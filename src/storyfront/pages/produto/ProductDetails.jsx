
import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { useCarrinho } from "../../context/CardContext";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

import BreadcrumbProduto from "../../components/produto/BreadcrumbProduto";
import GaleriaProduto from "../../components/produto/GaleriaProduto";
import InformacoesProduto from "../../components/produto/InformaçõesProduto";
import AbasProduto from "../../components/produto/AbasProduto";

// URL do backend
const BACKEND_URL = "http://localhost:8080";

// Normaliza os caminhos das imagens
function resolverImagem(url) {
    if (!url) return "";

    if (typeof url !== "string") return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${BACKEND_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export default function ProductDetails() {
    const location = useLocation();
    const { slug, id } = useParams();

    const { adicionarAoCarrinho, itens } = useCarrinho();

    const produto = location.state?.produto;

    // Prepara as imagens do produto
    const imagensOriginais = (
        Array.isArray(produto?.imagens) && produto.imagens.length > 0
            ? produto.imagens
            : [
                produto?.imagemUrl ||
                produto?.imagem ||
                produto?.img
            ].filter(Boolean)
    );

    // Padroniza todas as imagens
    const imagensProduto = imagensOriginais
        .map((imagem, index) => {
            const src = typeof imagem === "string"
                ? imagem
                : imagem?.src ||
                  imagem?.url ||
                  imagem?.imagemUrl ||
                  imagem?.caminho ||
                  imagem?.path;

            return {
                id: imagem?.id ?? index,
                src: resolverImagem(src),
                alt:
                    imagem?.alt ||
                    produto?.nome ||
                    "Imagem do produto",
            };
        })
        .filter(imagem => imagem.src);

    // Estados
    const [imagemAtiva, setImagemAtiva] = useState(
        () => imagensProduto[0] || null
    );

    const variacoes = (produto?.variacoes || []).filter(
        variacao => variacao.ativo !== false
    );

    const [tamanhoSelecionado, setTamanhoSelecionado] = useState(
        variacoes[0]?.tamanho || ""
    );

    const [quantidade, setQuantidade] = useState(1);
    const [favorito, setFavorito] = useState(false);

    // Atualiza a imagem quando o produto mudar
    useEffect(() => {
        setImagemAtiva(imagensProduto[0] || null);
    }, [produto]);

    // Atualiza o tamanho quando o produto mudar
    useEffect(() => {
        setTamanhoSelecionado(variacoes[0]?.tamanho || "");
        setQuantidade(1);
    }, [produto]);

    // Validação do produto
    if (!produto || String(produto.id) !== String(id)) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center font-['Poppins']">

                <h1 className="text-2xl font-bold text-[#211B1B]">
                    Produto não encontrado
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Não foi possível carregar os detalhes deste produto.
                </p>

                <Link
                    to={`/${slug}/products`}
                    className="mt-6 rounded-lg bg-[#B51B00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#941600]"
                >
                    Voltar aos produtos
                </Link>

            </main>
        );
    }

    // Localiza a variação selecionada
    const variacaoSelecionada = variacoes.find(
        variacao =>
            variacao.tamanho === tamanhoSelecionado
    );

    // Verifica se a variação está no carrinho
    const produtoNoCarrinho = itens.find(
        item =>
            String(item.variacaoProdutoId) ===
            String(variacaoSelecionada?.id)
    );

    const adicionado = Boolean(produtoNoCarrinho);

    const estoqueDisponivel = Number(
        variacaoSelecionada?.estoque ?? 0
    );

    // Alterar tamanho
    function alterarTamanho(tamanho) {
        setTamanhoSelecionado(tamanho);
        setQuantidade(1);
    }

    // Alterar quantidade
    function alterarQuantidade(valor) {
        setQuantidade(atual =>
            Math.min(
                estoqueDisponivel,
                Math.max(1, atual + valor)
            )
        );
    }

    // Adicionar ao carrinho
    function adicionarProduto() {
        if (!variacaoSelecionada) {
            alert("Selecione uma variação disponível.");
            return;
        }

        if (estoqueDisponivel <= 0) {
            alert("Esta variação está sem estoque.");
            return;
        }

        if (quantidade > estoqueDisponivel) {
            alert("Quantidade maior que o estoque disponível.");
            return;
        }

        for (let i = 0; i < quantidade; i++) {
            adicionarAoCarrinho(
                produto,
                variacaoSelecionada,
                slug
            );
        }
    }

    return (
        <div className="min-h-screen bg-white">

            <Navbar />

            <Sidebar />

            <main className="min-h-screen px-4 pb-10 pt-[90px] font-['Poppins'] lg:ml-[265px] lg:px-6">

                {/* Breadcrumb */}
                <BreadcrumbProduto
                    categoria={produto.categoria}
                    nome={produto.nome}
                />

                <section className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr]">

                    {/* Galeria */}
                    <GaleriaProduto
                        imagens={imagensProduto}
                        imagemAtiva={imagemAtiva}
                        setImagemAtiva={setImagemAtiva}
                        favorito={favorito}
                        setFavorito={setFavorito}
                        desconto={produto.desconto}
                    />

                    {/* Informações */}
                    <InformacoesProduto
                        produto={{
                            ...produto,
                            preco:
                                variacaoSelecionada?.preco ??
                                produto.preco,

                            estoque: estoqueDisponivel,

                            tamanhos: [
                                ...new Set(
                                    variacoes
                                        .map(v => v.tamanho)
                                        .filter(Boolean)
                                )
                            ]
                        }}
                        tamanhoSelecionado={tamanhoSelecionado}
                        setTamanhoSelecionado={alterarTamanho}
                        quantidade={quantidade}
                        alterarQuantidade={alterarQuantidade}
                        favorito={favorito}
                        setFavorito={setFavorito}
                        adicionado={adicionado}
                        adicionarCarrinho={adicionarProduto}
                    />

                </section>

                {/* Abas */}
                <AbasProduto produto={produto} />

            </main>

        </div>
    );
}
