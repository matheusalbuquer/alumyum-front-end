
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


export async function listarProdutosVitrine(
    slug,
    pagina = 0,
    tamanho = 12,
    busca = ""
) {
    const params = new URLSearchParams({
        page: String(pagina),
        size: String(tamanho),
        sort: "nome,asc",
    });

    if (busca.trim()) {
        params.set("busca", busca.trim());
    }

    const response = await api(
        `/api/publico/lojas/${encodeURIComponent(slug)}/produtos?${params.toString()}`,
        { method: "GET" }
    );

    if (!response.ok) {
        throw new Error(
            `Erro ao buscar produtos: ${response.status}`
        );
    }

    const dados = await response.json();

    if (Array.isArray(dados)) {
        return {
            content: dados.map(adaptarProduto),
            totalPages: 1,
            totalElements: dados.length,
            number: 0,
            first: true,
            last: true,
        };
    }

    return {
        ...dados,
        content: (dados.content || []).map(adaptarProduto),
    };
}
