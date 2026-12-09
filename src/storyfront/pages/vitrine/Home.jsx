
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import BarraBusca from "../../components/produtos/BarraBusca";
import ListaProdutos from "../../components/produtos/ListaProdutos";
import PaginacaoProdutos from "../../components/produtos/PaginacaoProdutos";

import Navbar from "../../components/navbar/Navbar";
import Banner from "../../components/banner/Banner";
import Cards from "../../components/cards/Cards";

import useProdutos from "../../components/functions/produtos/useProdutos";
import { useCarrinho } from "../../context/CardContext";

import { listarProdutosVitrine } from "../../services/productVitrineService";
import { buscarPersonalizacaoPublica } from "../../../services/personalizacaoService";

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
const API_URL = "http://localhost:8080";

function normalizarUrl(url) {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
    }

    return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export default function Home() {
    const { slug } = useParams();

    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    const [personalizacao, setPersonalizacao] = useState(
        personalizacaoPadrao
    );

    const { itens, adicionarAoCarrinho } = useCarrinho();

    const {
        pesquisa,
        setPesquisa,
        categoriaAtiva,
        setCategoriaAtiva,
        tamanhoAtivo,
        setTamanhoAtivo,
        precoMaximo,
        setPrecoMaximo,
        somenteEstoque,
        setSomenteEstoque,
        ordenacao,
        setOrdenacao,
        favoritos,
        paginaAtual,
        setPaginaAtual,
        totalPaginas,
        produtosPagina,
        alternarFavorito,
        limparFiltros,
    } = useProdutos(produtos);

    // Carregar produtos da loja
    useEffect(() => {
        async function carregarProdutos() {
            try {
                setCarregando(true);
                setErro(null);

                const dados = await listarProdutosVitrine(slug);

                setProdutos(
                    Array.isArray(dados)
                        ? dados
                        : Array.isArray(dados?.content)
                            ? dados.content
                            : []
                );
            } catch (error) {
                console.error("Erro ao carregar produtos:", error);
                setErro("Não foi possível carregar os produtos.");
            } finally {
                setCarregando(false);
            }
        }

        if (slug) {
            carregarProdutos();
        }
    }, [slug]);

    // Carregar personalização da loja
    useEffect(() => {
        async function carregarPersonalizacao() {
            try {
                const dados = await buscarPersonalizacaoPublica(slug);

                setPersonalizacao({
                    ...personalizacaoPadrao,
                    ...dados,
                    logoUrl: normalizarUrl(dados.logoUrl),
                    bannerUrl: normalizarUrl(dados.bannerUrl),
                });
                            } catch (error) {
                console.error(
                    "Erro ao carregar personalização:",
                    error
                );

                setPersonalizacao(personalizacaoPadrao);
            }
        }

        if (slug) {
            carregarPersonalizacao();
        }
    }, [slug]);

    // Cores personalizadas da loja
    const estilosVitrine = {
        "--cor-primaria": personalizacao.corPrimaria,
        "--cor-secundaria": personalizacao.corSecundaria,
        "--cor-fundo": personalizacao.corFundo,
        "--cor-texto": personalizacao.corTexto,
    };

    return (
        <div
            style={estilosVitrine}
            className="min-h-screen bg-[var(--cor-fundo)] text-[var(--cor-texto)]"
        >
            {/* Cabeçalho da loja */}
            <Navbar personalizacao={personalizacao} />

            {/* Banner principal */}
            <main className="w-full font-['Poppins']">
                <Banner personalizacao={personalizacao} />

                {/* Conteúdo da loja */}
                <div className="mx-auto w-full max-w-[1280px] px-5 pb-12 pt-8 sm:px-8 lg:px-10">

                    {/* Produtos em destaque */}
                   <Cards
                        produtos={produtos}
                        carregando={carregando}
                        slug={slug}
                        setCategoriaAtiva={setCategoriaAtiva}
                        setPaginaAtual={setPaginaAtual}
                        personalizacao={personalizacao}
                    />

                    {/* Busca e ordenação */}
                    <div className="mt-8">
                        <BarraBusca
                            pesquisa={pesquisa}
                            setPesquisa={setPesquisa}
                            categoriaAtiva={categoriaAtiva}
                            setCategoriaAtiva={setCategoriaAtiva}
                            ordenacao={ordenacao}
                            setOrdenacao={setOrdenacao}
                            setPaginaAtual={setPaginaAtual}
                        />
                    </div>

                    

            {/* Catálogo */}
            {erro && (
                <p className="py-6 text-center text-red-600">
                    {erro}
                </p>
            )}

            <section id="produtos" className="mt-8 w-full">

                <div className="min-w-0 w-full">
                    <ListaProdutos
                        produtos={produtosPagina}
                        categoriaAtiva={categoriaAtiva}
                        favoritos={favoritos}
                        alternarFavorito={alternarFavorito}
                        adicionarCarrinho={(produto) =>
                            adicionarAoCarrinho(produto, slug)
                        }
                        carrinho={itens}
                        personalizacao={personalizacao}
                    />

                    <PaginacaoProdutos
                        paginaAtual={paginaAtual}
                        totalPaginas={totalPaginas}
                        setPaginaAtual={setPaginaAtual}
                    />
                </div>

            </section>


                </div>
            </main>
        </div>
    );
}
