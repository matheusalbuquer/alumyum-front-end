
import { api } from "./api";

async function interpretarResposta(response, operacao) {
    const texto = await response.text();

    if (!response.ok) {
        throw new Error(
            `Erro ao ${operacao} (${response.status}): ${texto.slice(0, 300)}`
        );
    }

    if (!texto.trim()) return null;

    try {
        return JSON.parse(texto);
    } catch {
        throw new Error("O backend retornou uma resposta inválida.");
    }
}

export async function obterUsuarioLogado() {
    const response = await api("/usuarios/me");
    return interpretarResposta(response, "buscar usuário");
}

export async function listarProdutosPDV(termo = "", categoriaId = "") {
    const params = new URLSearchParams();

    if (termo.trim()) {
        params.append("termo", termo.trim());
    }

    if (categoriaId) {
        params.append("categoriaId", categoriaId);
    }

    const query = params.toString();

    const response = await api(
        `/produtos/pdv${query ? `?${query}` : ""}`
    );

    const dados = await interpretarResposta(
        response,
        "buscar produtos do PDV"
    );

    if (Array.isArray(dados)) return dados;

    if (Array.isArray(dados?.content)) return dados.content;

    throw new Error("A API não retornou uma lista válida de produtos.");
}

export async function criarVendaPDV(lojaId, venda) {
    if (!lojaId) {
        throw new Error("Não foi possível identificar a loja.");
    }

    const response = await api(`/api/lojas/${lojaId}/pedidos/pdv`, {
        method: "POST",
        body: JSON.stringify(venda),
    });

    return interpretarResposta(response, "registrar venda");
}
