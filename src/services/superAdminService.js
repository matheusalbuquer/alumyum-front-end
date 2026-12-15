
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

export async function listarLojas() {
    const response = await api("/api/super-admin/lojas");

    const dados = await interpretarResposta(
        response,
        "listar lojas"
    );

    if (Array.isArray(dados)) return dados;

    if (Array.isArray(dados?.content)) return dados.content;

    throw new Error("A API não retornou uma lista válida de lojas.");
}

export async function buscarLoja(id) {
    const response = await api(`/api/super-admin/lojas/${id}`);

    return interpretarResposta(response, "buscar loja");
}

export async function atualizarStatusLoja(id, ativa) {
    const response = await api(
        `/api/super-admin/lojas/${id}/status`,
        {
            method: "PATCH",
            body: JSON.stringify({ ativa }),
        }
    );

    return interpretarResposta(response, "atualizar status da loja");
}
export async function criarEmpresa(dados) {
    const response = await api("/onboard", {
        method: "POST",
        body: JSON.stringify(dados),
    });

    return interpretarResposta(response, "cadastrar empresa");
}