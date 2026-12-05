
import { api } from "../../services/api";

// Adapta o formato do backend para o frontend
function adaptarProduto(produto) {

    const variacoes = (produto.variacoes || [])
        .filter(v => v.ativo);

    return {
        ...produto,

        imagem: produto.imagemUrl
        ? produto.imagemUrl.startsWith("http")
            ? produto.imagemUrl
            : `http://localhost:8080${produto.imagemUrl}`
        : "",

        estoque: Number(produto.estoque || 0),

        tamanhos: [
            ...new Set(
                variacoes
                    .map(v => v.tamanho)
                    .filter(Boolean)
            )
        ],

        variacoes
    };
}

export async function listarProdutosVitrine(slug) {

    const response = await api(
        `/api/publico/lojas/${encodeURIComponent(slug)}/produtos?page=0&size=100`,
        {
            method: "GET"
        }
    );

    if (!response.ok) {
        throw new Error(
            `Erro ao buscar produtos: ${response.status}`
        );
    }

    const dados = await response.json();

    if (Array.isArray(dados)) {
        return dados.map(adaptarProduto);
    }

    return {
        ...dados,
        content: (dados.content || []).map(adaptarProduto)
    };
}
