
import { api } from "./api";

export async function buscarDashboard() {
    const response = await api("/api/dashboard");

    if (!response.ok) {
        throw new Error("Não foi possível carregar os dados do dashboard.");
    }

    return response.json();
}
