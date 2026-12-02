
import { api } from "./api";

// Converte a resposta HTTP em JSON e trata erros.
async function executarRequisicao(endpoint, options = {}) {
    const response = await api(endpoint, options);

    if (response.status === 204) {
        return null;
    }

    const texto = await response.text();

    let dados = null;

    if (texto) {
        try {
            dados = JSON.parse(texto);
        } catch {
            dados = texto;
        }
    }

    if (!response.ok) {
        const mensagem =
            typeof dados === "object" && dados !== null
                ? dados.message || dados.mensagem || dados.error
                : dados;

        throw new Error(
            mensagem || `Erro na requisição: ${response.status}`
        );
    }

    return dados;
}

// ENDEREÇO DA LOJA
export async function buscarEnderecoLoja() {
    return executarRequisicao("/endereco-loja");
}

export async function cadastrarEnderecoLoja(dados) {
    return executarRequisicao("/endereco-loja", {
        method: "POST",
        body: JSON.stringify(dados)
    });
}

export async function atualizarEnderecoLoja(dados) {
    return executarRequisicao("/endereco-loja", {
        method: "PUT",
        body: JSON.stringify(dados)
    });
}

// FAIXAS DE ENTREGA
export async function listarFaixasEntrega() {
    return executarRequisicao("/faixas-entrega");
}

export async function cadastrarFaixaEntrega(dados) {
    return executarRequisicao("/faixas-entrega", {
        method: "POST",
        body: JSON.stringify(dados)
    });
}

export async function atualizarFaixaEntrega(id, dados) {
    return executarRequisicao(`/faixas-entrega/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados)
    });
}

export async function alterarStatusFaixaEntrega(id, ativo) {
    return executarRequisicao(
        `/faixas-entrega/${id}/status?ativo=${ativo}`,
        {
            method: "PATCH"
        }
    );
}

export async function excluirFaixaEntrega(id) {
    return executarRequisicao(`/faixas-entrega/${id}`, {
        method: "DELETE"
    });
}
// REGIÕES DE ENTREGA

export async function listarRegioesEntrega() {
    return executarRequisicao("/api/regioes-entrega");
}

export async function buscarRegiaoEntrega(id) {
    return executarRequisicao(`/api/regioes-entrega/${id}`);
}

export async function cadastrarRegiaoEntrega(dados) {
    return executarRequisicao("/api/regioes-entrega", {
        method: "POST",
        body: JSON.stringify(dados)
    });
}

export async function atualizarRegiaoEntrega(id, dados) {
    return executarRequisicao(`/api/regioes-entrega/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados)
    });
}

export async function alterarStatusRegiaoEntrega(id, ativo) {
    return executarRequisicao(`/api/regioes-entrega/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ ativo })
    });
}

export async function excluirRegiaoEntrega(id) {
    return executarRequisicao(`/api/regioes-entrega/${id}`, {
        method: "DELETE"
    });
}