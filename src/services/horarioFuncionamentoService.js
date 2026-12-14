
import { api } from "./api";

export async function buscarHorarios() {
    const response = await api("/horarios-funcionamento");

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Não foi possível buscar os horários.");
    }

    return data;
}

export async function atualizarHorarios(horarios) {
    const response = await api("/horarios-funcionamento", {
        method: "PUT",
        body: JSON.stringify({ horarios }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Não foi possível salvar os horários.");
    }

    return data;
}
