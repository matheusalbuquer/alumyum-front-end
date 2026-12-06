
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
});

// Adiciona o JWT automaticamente
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

const evolutionService = {

    // Conectar WhatsApp da loja autenticada
    async conectarMinhaLoja() {
        const response = await api.post(
            "/api/evolution/minha-loja/conectar"
        );

        return response.data;
    },

    // Consultar status do WhatsApp da loja autenticada
    async consultarStatusMinhaLoja() {
        const response = await api.get(
            "/api/evolution/minha-loja/status"
        );

        return response.data;
    },

    // Enviar mensagem pelo WhatsApp da loja autenticada
    async enviarMensagemMinhaLoja(numero, mensagem) {
        const response = await api.post(
            "/api/evolution/minha-loja/mensagem",
            {
                numero,
                mensagem,
            }
        );

        return response.data;
    },
};

export default evolutionService;
