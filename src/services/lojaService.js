
import { api } from "./api";

const ENDPOINT = "/lojas/minha-loja";

async function tratarResposta(response) {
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
        throw new Error(
            dados?.message ||
            dados?.mensagem ||
            `Erro ao processar solicitação (${response.status})`
        );
    }

    return dados;
}

export async function buscarMinhaLoja() {
    const response = await api(ENDPOINT, {
        method: "GET"
    });

    return tratarResposta(response);
}

export async function atualizarMinhaLoja(dados) {
    const response = await api(ENDPOINT, {
        method: "PUT",
        body: JSON.stringify(dados)
    });

    return tratarResposta(response);
}
