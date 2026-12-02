import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { useCarrinho } from "../../context/CardContext";

import Navbar from "../../components/navbar/Navbar";
import Sidebar from "../../components/sidebar/Sidebar";

import BreadcrumbProduto from "../../components/produto/BreadcrumbProduto";
import GaleriaProduto from "../../components/produto/GaleriaProduto";
import InformacoesProduto from "../../components/produto/InformaçõesProduto";
import AbasProduto from "../../components/produto/AbasProduto";

export default function ProductDetails() {
    const location = useLocation();
    const { slug, id } = useParams();

    const { adicionarAoCarrinho, itens } = useCarrinho();

    // Produto enviado pelo CardProduto
    const produto = location.state?.produto;

    const [imagemAtiva, setImagemAtiva] = useState(
        produto?.imagem || produto?.img || ""
    );

    const [tamanhoSelecionado, setTamanhoSelecionado] = useState(
        produto?.tamanhos?.[0] || ""
    );

    const [quantidade, setQuantidade] = useState(1);

    const [favorito, setFavorito] = useState(false);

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

    // Imagens do produto
    const imagensProduto =
        Array.isArray(produto.imagens) && produto.imagens.length > 0
            ? produto.imagens
            : [produto.imagem || produto.img].filter(Boolean);

    // Verifica se o produto já está no carrinho
    const produtoNoCarrinho = itens.find(
        (item) => String(item.id) === String(produto.id)
    );

    const adicionado = Boolean(produtoNoCarrinho);

    // Altera a quantidade selecionada
    function alterarQuantidade(valor) {
        setQuantidade((atual) =>
            Math.min(
                Number(produto.estoque),
                Math.max(1, atual + valor)
            )
        );
    }

    // Adiciona a quantidade selecionada ao carrinho
    function adicionarProduto() {
        for (let i = 0; i < quantidade; i++) {
            adicionarAoCarrinho(produto, slug);
        }
    }

    // Alterna favorito
    function alternarFavorito() {
        setFavorito((atual) => !atual);
    }

    return (
        <div className="min-h-screen bg-white">

            <Navbar />

            <Sidebar />

            <main className="min-h-screen px-4 pb-10 pt-[90px] font-['Poppins'] lg:ml-[265px] lg:px-6">

                {/* Caminho de navegação */}
                <BreadcrumbProduto
                    categoria={produto.categoria}
                    nome={produto.nome}
                />

                {/* Informações principais */}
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

                    {/* Informações de compra */}
                    <InformacoesProduto
                        produto={produto}
                        tamanhoSelecionado={tamanhoSelecionado}
                        setTamanhoSelecionado={setTamanhoSelecionado}
                        quantidade={quantidade}
                        alterarQuantidade={alterarQuantidade}
                        favorito={favorito}
                        setFavorito={setFavorito}
                        adicionado={adicionado}
                        adicionarCarrinho={adicionarProduto}
                    />

                </section>

                {/* Descrição e informações gerais */}
                <AbasProduto produto={produto} />

            </main>

        </div>
    );
}