
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function useProdutos() {
    const [searchParams, setSearchParams] = useSearchParams();

    const pesquisa = searchParams.get("q") || "";

    const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
    const [tamanhoAtivo, setTamanhoAtivo] = useState("");
    const [precoMaximo, setPrecoMaximo] = useState(400);
    const [somenteEstoque, setSomenteEstoque] = useState(false);
    const [ordenacao, setOrdenacao] = useState("relevancia");

    const [favoritos, setFavoritos] = useState([]);
    const [paginaAtual, setPaginaAtual] = useState(1);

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
        alternarFavorito,
        limparFiltros,
    };
}
