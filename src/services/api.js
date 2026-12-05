const API_URL = "http://localhost:8080";

export async function api(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const { publico, ...fetchOptions } = options;

    const headers = {
        ...fetchOptions.headers,
    };

    const temBody =
        fetchOptions.body !== undefined &&
        fetchOptions.body !== null;

    const ehFormData =
        temBody && fetchOptions.body instanceof FormData;

    if (temBody && !ehFormData) {
        headers["Content-Type"] = "application/json";
    }

    const endpointPublico =
        publico ?? endpoint.startsWith("/api/publico/");

    if (token && !endpointPublico) {
        headers.Authorization = `Bearer ${token}`;
    }

    return fetch(`${API_URL}${endpoint}`, {
        ...fetchOptions,
        headers,
    });
}