
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function useProdutos(produtosRecebidos = []) {

    const [searchParams, setSearchParams] = useSearchParams();

    const pesquisa = searchParams.get("q") || "";

    const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
    const [tamanhoAtivo, setTamanhoAtivo] = useState("");
    const [precoMaximo, setPrecoMaximo] = useState(400);
    const [somenteEstoque, setSomenteEstoque] = useState(false);
    const [ordenacao, setOrdenacao] = useState("relevancia");

    const [favoritos, setFavoritos] = useState([]);
    const [paginaAtual, setPaginaAtual] = useState(1);

    const itensPorPagina = 8;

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

    // Filtrar produtos recebidos do backend
    const produtosFiltrados = useMemo(() => {

        let resultado = produtosRecebidos.filter((produto) => {

            const correspondePesquisa = [
                produto.nome || "",
                produto.categoria || "",
                produto.marca || "",
                produto.descricao || ""
            ].some((campo) =>
                campo.toLowerCase().includes(pesquisa.toLowerCase())
            );

            const tamanhos = produto.tamanhos || [];

            const correspondeCategoria =
                categoriaAtiva === "Todas" ||
                produto.categoria === categoriaAtiva;

            const correspondeTamanho =
                tamanhoAtivo === "" ||
                tamanhos.includes(tamanhoAtivo);

            const correspondePreco =
                Number(produto.preco) <= precoMaximo;

            const correspondeEstoque =
                !somenteEstoque ||
                Number(produto.estoque) > 0;

            return (
                correspondePesquisa &&
                correspondeCategoria &&
                correspondeTamanho &&
                correspondePreco &&
                correspondeEstoque
            );
        });

        if (ordenacao === "menor-preco") {
            resultado.sort((a, b) => Number(a.preco) - Number(b.preco));
        }

        if (ordenacao === "maior-preco") {
            resultado.sort((a, b) => Number(b.preco) - Number(a.preco));
        }

        if (ordenacao === "maior-avaliacao") {
            resultado.sort(
                (a, b) => Number(b.avaliacao || 0) - Number(a.avaliacao || 0)
            );
        }

        if (ordenacao === "nome") {
            resultado.sort((a, b) =>
                (a.nome || "").localeCompare(b.nome || "")
            );
        }

        return resultado;

    }, [
        produtosRecebidos,
        pesquisa,
        categoriaAtiva,
        tamanhoAtivo,
        precoMaximo,
        somenteEstoque,
        ordenacao
    ]);

    // Paginação no frontend
    const totalPaginas = Math.ceil(
        produtosFiltrados.length / itensPorPagina
    );

    const indiceInicial = (paginaAtual - 1) * itensPorPagina;

    const produtosPagina = produtosFiltrados.slice(
        indiceInicial,
        indiceInicial + itensPorPagina
    );

    function alternarFavorito(id) {
        setFavoritos((atuais) =>
            atuais.includes(id)
                ? atuais.filter((item) => item !== id)
                : [...atuais, id]
        );
    }

    function limparFiltros() {
        setPesquisa("");
        setCategoriaAtiva("Todas");
        setTamanhoAtivo("");
        setPrecoMaximo(400);
        setSomenteEstoque(false);
        setOrdenacao("relevancia");
        setPaginaAtual(1);
    }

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

        paginaAtual,
        setPaginaAtual,

        totalPaginas,
        produtosPagina,

        alternarFavorito,
        limparFiltros
    };
}
