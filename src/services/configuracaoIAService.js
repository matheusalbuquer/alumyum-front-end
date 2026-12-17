
import { api } from "./api";

// Busca as configurações da IA da loja autenticada
export async function buscarConfiguracaoIA() {
    const response = await api("/configuracao-ia");

    if (!response.ok) {
        throw new Error(
            "Não foi possível carregar as configurações da IA."
        );
    }

    const data = await response.json();

    let configuracoes = {};

    if (data.configuracoes) {
        try {
            configuracoes =
                typeof data.configuracoes === "string"
                    ? JSON.parse(data.configuracoes)
                    : data.configuracoes;
        } catch {
            throw new Error(
                "As configurações da IA possuem um formato inválido."
            );
        }
    }

    return {
        ativa: data.ativa ?? true,
        nomeBot: configuracoes.nomeBot ?? "Assistente de vendas",
        mensagemInicial: configuracoes.mensagemInicial ?? "",
        estiloMensagem: (
            configuracoes.estiloMensagem ?? "NEUTRO"
        ).toLowerCase()
    };
}

// Salva as configurações da IA
export async function salvarConfiguracaoIA(dados) {
    const payload = {
        ativa: dados.ativa,
        configuracoes: JSON.stringify({
            nomeBot: dados.nomeBot?.trim() ?? "",
            mensagemInicial: dados.mensagemInicial?.trim() ?? "",
            estiloMensagem: (
                dados.estiloMensagem ?? "neutro"
            ).toUpperCase()
        })
    };

    const response = await api("/configuracao-ia", {
        method: "PUT",
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        let mensagem = "Não foi possível salvar as configurações.";

        try {
            const erro = await response.json();

            mensagem =
                erro.message ||
                erro.mensagem ||
                mensagem;
        } catch {
            // Mantém a mensagem padrão
        }

        throw new Error(mensagem);
    }

    const data = await response.json();

    return {
        ativa: data.ativa,
        configuracoes: data.configuracoes
    };
}
