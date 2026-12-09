
const API_URL = "http://localhost:8080";

function obterToken() {
    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Token não encontrado. Faça login novamente.");
    }

    return token;
}

async function interpretarResposta(response, operacao) {
    const texto = await response.text();

    if (!response.ok) {
        throw new Error(
            `Erro ao ${operacao} (${response.status}): ${texto.slice(0, 300)}`
        );
    }

    if (!texto.trim()) {
        return null;
    }

    try {
        return JSON.parse(texto);
    } catch (error) {
        console.error(`Resposta inválida ao ${operacao}:`, texto);
        throw new Error("O backend retornou uma resposta inválida.");
    }
}

// =====================================================
// BUSCAR PERSONALIZAÇÃO DO ADMIN AUTENTICADO
// =====================================================

export async function buscarPersonalizacao() {
    const response = await fetch(
        `${API_URL}/api/vitrine/personalizacao/minha`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
                Authorization: `Bearer ${obterToken()}`
            }
        }
    );

    return interpretarResposta(response, "buscar personalização");
}

// =====================================================
// ATUALIZAR CORES E TEXTOS
// =====================================================

export async function atualizarPersonalizacao(dados) {
    const response = await fetch(
        `${API_URL}/api/vitrine/personalizacao/minha`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                Authorization: `Bearer ${obterToken()}`
            },
            body: JSON.stringify(dados)
        }
    );

    return interpretarResposta(response, "atualizar personalização");
}

// =====================================================
// ENVIAR LOGO
// =====================================================

export async function enviarLogo(arquivo) {
    if (!arquivo) {
        throw new Error("Selecione uma imagem para enviar.");
    }

    const formData = new FormData();
    formData.append("arquivo", arquivo);

    const response = await fetch(
        `${API_URL}/api/vitrine/personalizacao/minha/logo`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${obterToken()}`
            },
            body: formData
        }
    );

    return interpretarResposta(response, "enviar logo");
}

// =====================================================
// ENVIAR BANNER
// =====================================================

export async function enviarBanner(arquivo) {
    if (!arquivo) {
        throw new Error("Selecione uma imagem para enviar.");
    }

    const formData = new FormData();
    formData.append("arquivo", arquivo);

    const response = await fetch(
        `${API_URL}/api/vitrine/personalizacao/minha/banner`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${obterToken()}`
            },
            body: formData
        }
    );

    return interpretarResposta(response, "enviar banner");
}

// =====================================================
// BUSCAR PERSONALIZAÇÃO PÚBLICA DA VITRINE
// =====================================================

export async function buscarPersonalizacaoPublica(slug) {
    const response = await fetch(
        `${API_URL}/api/vitrine/${slug}/personalizacao`,
        {
            method: "GET",
            headers: {
                Accept: "application/json"
            }
        }
    );

    return interpretarResposta(response, "buscar personalização pública");
}
