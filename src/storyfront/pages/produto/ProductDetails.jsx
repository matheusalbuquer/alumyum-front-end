
import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { useCarrinho } from "../../context/CardContext";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

import BreadcrumbProduto from "../../components/produto/BreadcrumbProduto";
import GaleriaProduto from "../../components/produto/GaleriaProduto";
import InformacoesProduto from "../../components/produto/InformaçõesProduto";
import AbasProduto from "../../components/produto/AbasProduto";

import { buscarPersonalizacaoPublica } from "../../../services/personalizacaoService";

const BACKEND_URL = "http://localhost:8080";

const personalizacaoPadrao = {
    logoUrl: "",
    corPrimaria: "#873713",
    corSecundaria: "#F5EDE7",
    corFundo: "#FAF9F7",
    corTexto: "#321D15",
    bannerUrl: "",
    bannerTitulo: "Vista seu estilo.",
    bannerDescricao: "Descubra peças que combinam com você.",
    bannerBotaoTexto: "Comprar",
};

function resolverImagem(url) {
    if (!url || typeof url !== "string") return "";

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

    const [personalizacao, setPersonalizacao] = useState(
        personalizacaoPadrao
    );

    const [imagemAtiva, setImagemAtiva] = useState(null);
    const [tamanhoSelecionado, setTamanhoSelecionado] = useState("");
    const [quantidade, setQuantidade] = useState(1);
    const [favorito, setFavorito] = useState(false);

    // Carregar personalização pública da loja
    useEffect(() => {
        async function carregarPersonalizacao() {
            try {
                const dados = await buscarPersonalizacaoPublica(slug);

                setPersonalizacao({
                    ...personalizacaoPadrao,
                    ...dados,
                    logoUrl: resolverImagem(dados.logoUrl),
                    bannerUrl: resolverImagem(dados.bannerUrl),
                });
            } catch (error) {
                console.error("Erro ao carregar personalização:", error);
                setPersonalizacao(personalizacaoPadrao);
            }
        }

        if (slug) carregarPersonalizacao();
    }, [slug]);

    const imagensOriginais = (
        Array.isArray(produto?.imagens) && produto.imagens.length > 0
            ? produto.imagens
            : [
                produto?.imagemUrl ||
                produto?.imagem ||
                produto?.img
            ].filter(Boolean)
    );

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
                alt: imagem?.alt || produto?.nome || "Imagem do produto",
            };
        })
        .filter(imagem => imagem.src);

    const variacoes = (produto?.variacoes || []).filter(
        variacao => variacao.ativo !== false
    );

    // Atualizar imagem e variação ao trocar de produto
    useEffect(() => {
        setImagemAtiva(imagensProduto[0] || null);
        setTamanhoSelecionado(variacoes[0]?.tamanho || "");
        setQuantidade(1);
        setFavorito(false);
    }, [produto?.id]);

    if (!produto || String(produto.id) !== String(id)) {
        return (
            <main
                className="flex min-h-screen flex-col items-center justify-center px-4 text-center font-['Poppins']"
                style={{
                    backgroundColor: personalizacao.corFundo,
                    color: personalizacao.corTexto,
                }}
            >
                <h1 className="text-2xl font-bold">
                    Produto não encontrado
                </h1>

                <p className="mt-2 text-sm opacity-70">
                    Não foi possível carregar os detalhes deste produto.
                </p>

                <Link
                    to={`/${slug}`}
                    className="mt-6 rounded-xl px-6 py-3 text-sm font-semibold text-white"
                    style={{ backgroundColor: personalizacao.corPrimaria }}
                >
                    Voltar à loja
                </Link>
            </main>
        );
    }

    const variacaoSelecionada = variacoes.find(
        variacao => variacao.tamanho === tamanhoSelecionado
    );

    const produtoNoCarrinho = itens.find(
        item =>
            String(item.variacaoProdutoId) ===
            String(variacaoSelecionada?.id)
    );

    const adicionado = Boolean(produtoNoCarrinho);

    const estoqueDisponivel = Number(
        variacaoSelecionada?.estoque ?? 0
    );

    function alterarTamanho(tamanho) {
        setTamanhoSelecionado(tamanho);
        setQuantidade(1);
    }

    function alterarQuantidade(valor) {
        setQuantidade(atual =>
            Math.min(
                estoqueDisponivel,
                Math.max(1, atual + valor)
            )
        );
    }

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

    const estilosVitrine = {
        "--cor-primaria": personalizacao.corPrimaria,
        "--cor-secundaria": personalizacao.corSecundaria,
        "--cor-fundo": personalizacao.corFundo,
        "--cor-texto": personalizacao.corTexto,
    };

    return (
        <div
            style={{
                ...estilosVitrine,
                backgroundColor: "var(--cor-fundo)",
                color: "var(--cor-texto)",
            }}
            className="min-h-screen font-['Poppins']"
        >
            <Navbar personalizacao={personalizacao} />

           

            <main className="min-h-screen px-4 pb-10 pt-[90px] lg:ml-[265px] lg:px-6">

                <BreadcrumbProduto
                    categoria={produto.categoria}
                    nome={produto.nome}
                    personalizacao={personalizacao}
                />

                <section className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1fr]">

                    <GaleriaProduto
                        imagens={imagensProduto}
                        imagemAtiva={imagemAtiva}
                        setImagemAtiva={setImagemAtiva}
                        favorito={favorito}
                        setFavorito={setFavorito}
                        desconto={produto.desconto}
                        personalizacao={personalizacao}
                    />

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
                        personalizacao={personalizacao}
                    />

                </section>

                <AbasProduto
                    produto={produto}
                    personalizacao={personalizacao}
                />

            </main>
        </div>
    );
}
