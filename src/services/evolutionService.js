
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

    // Criar instância
    async criarInstancia(nome) {
        const response = await api.post(
            "/api/evolution/instancias",
            null,
            {
                params: { nome },
            }
        );

        return response.data;
    },

    // Gerar QR Code
    async conectarInstancia(nome) {
        const response = await api.get(
            `/api/evolution/instancias/${encodeURIComponent(nome)}/conectar`
        );

        return response.data;
    },

    // Consultar status
    async consultarEstado(nome) {
        const response = await api.get(
            `/api/evolution/instancias/${encodeURIComponent(nome)}/status`
        );

        return response.data;
    },
};

export default evolutionService;
