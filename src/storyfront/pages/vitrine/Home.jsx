import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";


import BarraBusca from "../../components/produtos/BarraBusca";
import FiltrosProdutos from "../../components/produtos/FiltrosProdutos";
import ListaProdutos from "../../components/produtos/ListaProdutos";
import PaginacaoProdutos from "../../components/produtos/PaginacaoProdutos";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Banner from "../../components/banner/Banner";
import Cards from "../../components/cards/Cards";

import useProdutos from "../../components/functions/produtos/useProdutos";
import { useCarrinho } from "../../context/CardContext";

// Ajuste o caminho conforme a localização real da sua função.
import { listarProdutosVitrine } from "../../services/productVitrineService";

export default function Home() {

    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    const { slug } = useParams();

    // Carrinho compartilhado
    const { itens, adicionarAoCarrinho } = useCarrinho();

    // Estados e funções dos produtos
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
                        : Array.isArray(dados.content)
                            ? dados.content
                            : []
                );

            } catch (error) {

                console.error(error);
                setErro("Não foi possível carregar os produtos.");

            } finally {

                setCarregando(false);

            }
        }

        carregarProdutos();

    }, [slug]);

    // Quantidade total do carrinho
    const quantidadeCarrinho = itens.reduce(
        (total, item) => total + Number(item.quantidade || 0),
        0
    );

    return (

        <div className="min-h-screen bg-[#FAF9F8]">

            <Navbar />

            <Sidebar />

            <main className="min-h-screen px-4 pb-10 pt-[90px] font-['Poppins'] lg:ml-[265px] lg:px-6">

                <Banner />

                {/* Mensagem de erro */}
                {erro && (
                    <p className="py-6 text-center text-red-600">
                        {erro}
                    </p>
                )}

                {/* Cartões */}
                <Cards
                    produtos={produtos}
                    carregando={carregando}
                    slug={slug}
                />

                {/* Cabeçalho dos produtos */}

                {/* Busca */}
                <BarraBusca
                    pesquisa={pesquisa}
                    setPesquisa={setPesquisa}
                    categoriaAtiva={categoriaAtiva}
                    setCategoriaAtiva={setCategoriaAtiva}
                    ordenacao={ordenacao}
                    setOrdenacao={setOrdenacao}
                    setPaginaAtual={setPaginaAtual}
                />

                {/* Conteúdo */}
                <section id="produtos" className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[245px_minmax(0,1fr)]">

                    {/* Filtros */}
                    <FiltrosProdutos
                        categoriaAtiva={categoriaAtiva}
                        setCategoriaAtiva={setCategoriaAtiva}
                        tamanhoAtivo={tamanhoAtivo}
                        setTamanhoAtivo={setTamanhoAtivo}
                        precoMaximo={precoMaximo}
                        setPrecoMaximo={setPrecoMaximo}
                        somenteEstoque={somenteEstoque}
                        setSomenteEstoque={setSomenteEstoque}
                        setPaginaAtual={setPaginaAtual}
                        limparFiltros={limparFiltros}
                    />

                    {/* Lista */}
                    <div className="min-w-0">
                        <ListaProdutos
                            produtos={produtosPagina}
                            categoriaAtiva={categoriaAtiva}
                            favoritos={favoritos}
                            alternarFavorito={alternarFavorito}
                            adicionarCarrinho={(produto) =>
                                adicionarAoCarrinho(produto, slug)
                            }
                            carrinho={itens}
                        />

                        {/* Paginação */}
                        <PaginacaoProdutos
                            paginaAtual={paginaAtual}
                            totalPaginas={totalPaginas}
                            setPaginaAtual={setPaginaAtual}
                        />

                    </div>

                </section>

            </main>

        </div>

    );
}