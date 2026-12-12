
import { api } from "./api";

const ENDPOINT = "/endereco-loja";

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
        const erro = new Error(
            dados?.message ||
            dados?.mensagem ||
            `Erro na requisição: ${response.status}`
        );

        erro.status = response.status;
        throw erro;
    }

    return dados;
}

export async function buscarEnderecoLoja() {
    const response = await api(ENDPOINT, {
        method: "GET"
    });

    return tratarResposta(response);
}

export async function cadastrarEnderecoLoja(dados) {
    const response = await api(ENDPOINT, {
        method: "POST",
        body: JSON.stringify(dados)
    });

    return tratarResposta(response);
}

export async function atualizarEnderecoLoja(dados) {
    const response = await api(ENDPOINT, {
        method: "PUT",
        body: JSON.stringify(dados)
    });

    return tratarResposta(response);
}

async function carregarEndereco() {
    try {
        const dados = await buscarEnderecoLoja();

        if (dados) {
            setForm({
                ...enderecoInicial,
                ...dados,
                latitude: dados.latitude ?? "",
                longitude: dados.longitude ?? ""
            });

            setExisteEndereco(true);
        } else {
            setExisteEndereco(false);
        }

    } catch (error) {
        if (error.status !== 404) {
            setMensagem("Não foi possível carregar o endereço.");
            console.error("Erro ao buscar endereço:", error);
        }

        setExisteEndereco(false);
    } finally {
        setCarregando(false);
    }
}
