
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { produtos } from "../../../components/produtos/data/produtos";

export default function useProdutos() {

    // Estados dos filtros
    const [searchParams, setSearchParams] = useSearchParams();

    const pesquisa = searchParams.get("q") || "";

    function setPesquisa(valor) {
        const novosParametros = new URLSearchParams(searchParams);

        if (valor.trim()) {
            novosParametros.set("q", valor);
        } else {
            novosParametros.delete("q");
        }

        setSearchParams(novosParametros, { replace: true });
        setPaginaAtual(1);
    }
    const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
    const [tamanhoAtivo, setTamanhoAtivo] = useState("");
    const [precoMaximo, setPrecoMaximo] = useState(400);
    const [somenteEstoque, setSomenteEstoque] = useState(false);
    const [ordenacao, setOrdenacao] = useState("relevancia");

    // Estados de interação
    const [favoritos, setFavoritos] = useState([]);
    const [carrinho, setCarrinho] = useState([]);

    // Estado da paginação
    const [paginaAtual, setPaginaAtual] = useState(1);

    const itensPorPagina = 8;

    // Filtragem e ordenação
    const produtosFiltrados = useMemo(() => {

        let resultado = produtos.filter((produto) => {
            const correspondePesquisa = [
                produto.nome,
                produto.categoria,
                produto.marca || "",
            ].some((campo) =>
                campo.toLowerCase().includes(pesquisa.toLowerCase())
            );

            const correspondeCategoria =
                categoriaAtiva === "Todas" ||
                produto.categoria === categoriaAtiva;

            const correspondeTamanho =
                tamanhoAtivo === "" ||
                produto.tamanhos.includes(tamanhoAtivo);

            const correspondePreco =
                produto.preco <= precoMaximo;

            const correspondeEstoque =
                !somenteEstoque || produto.estoque;

            return (
                correspondePesquisa &&
                correspondeCategoria &&
                correspondeTamanho &&
                correspondePreco &&
                correspondeEstoque
            );
        });

        // Ordenação
        if (ordenacao === "menor-preco") {
            resultado.sort((a, b) => a.preco - b.preco);
        }

        if (ordenacao === "maior-preco") {
            resultado.sort((a, b) => b.preco - a.preco);
        }

        if (ordenacao === "maior-avaliacao") {
            resultado.sort((a, b) => b.avaliacao - a.avaliacao);
        }

        if (ordenacao === "nome") {
            resultado.sort((a, b) =>
                a.nome.localeCompare(b.nome)
            );
        }

        return resultado;

    }, [
        pesquisa,
        categoriaAtiva,
        tamanhoAtivo,
        precoMaximo,
        somenteEstoque,
        ordenacao,
    ]);

    // Paginação
    const totalPaginas = Math.ceil(
        produtosFiltrados.length / itensPorPagina
    );

    const indiceInicial = (paginaAtual - 1) * itensPorPagina;

    const produtosPagina = produtosFiltrados.slice(
        indiceInicial,
        indiceInicial + itensPorPagina
    );

    // Favoritos
    function alternarFavorito(id) {
        setFavoritos((atuais) =>
            atuais.includes(id)
                ? atuais.filter((item) => item !== id)
                : [...atuais, id]
        );
    }

    // Adicionar ao carrinho
    function adicionarCarrinho(id) {
        setCarrinho((atuais) => [...atuais, id]);
    }

    // Limpar filtros
    function limparFiltros() {
        setPesquisa("");
        setCategoriaAtiva("Todas");
        setTamanhoAtivo("");
        setPrecoMaximo(400);
        setSomenteEstoque(false);
        setOrdenacao("relevancia");
        setPaginaAtual(1);
    }

    // Retornar dados e funções para a página
    return {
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
        carrinho,

        paginaAtual,
        setPaginaAtual,

        totalPaginas,
        produtosPagina,

        alternarFavorito,
        adicionarCarrinho,
        limparFiltros,
    };
}
