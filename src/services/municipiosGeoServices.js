
const API_LOCALIDADES =
    "https://servicodados.ibge.gov.br/api/v1/localidades";

const API_MALHAS =
    "https://servicodados.ibge.gov.br/api/v3/malhas";

const CODIGOS_UF = {
    AC: 12, AL: 27, AP: 16, AM: 13,
    BA: 29, CE: 23, DF: 53, ES: 32,
    GO: 52, MA: 21, MT: 51, MS: 50,
    MG: 31, PA: 15, PB: 25, PR: 41,
    PE: 26, PI: 22, RJ: 33, RN: 24,
    RS: 43, RO: 11, RR: 14, SC: 42,
    SP: 35, SE: 28, TO: 17
};

const cacheMalhas = new Map();

export async function buscarMalhaMunicipio(cidade, estado) {
    const nomeCidade = cidade.trim();
    const uf = estado.trim().toUpperCase();

    const codigoUF = CODIGOS_UF[uf];

    if (!codigoUF) {
        throw new Error(`UF inválida: ${uf}`);
    }

    const chave = `${nomeCidade.toLowerCase()}-${uf}`;

    if (cacheMalhas.has(chave)) {
        return cacheMalhas.get(chave);
    }

    // 1. Buscar municípios do estado
    const respostaMunicipios = await fetch(
        `${API_LOCALIDADES}/estados/${codigoUF}/municipios`
    );

    if (!respostaMunicipios.ok) {
        throw new Error(
            `Erro ao consultar municípios do estado ${uf}.`
        );
    }

    const municipios = await respostaMunicipios.json();

    const municipio = municipios.find(
        item =>
            item.nome.trim().toLowerCase() ===
            nomeCidade.toLowerCase()
    );

    if (!municipio) {
        throw new Error(
            `Município ${nomeCidade}/${uf} não encontrado no IBGE.`
        );
    }

    console.log(
        `[IBGE] Município encontrado: ${municipio.nome}`,
        municipio.id
    );

    // 2. Buscar GeoJSON
    const parametros = new URLSearchParams({
        formato: "application/vnd.geo+json",
        qualidade: "minima"
    });

    const respostaMalha = await fetch(
        `${API_MALHAS}/municipios/${municipio.id}?${parametros}`
    );

    if (!respostaMalha.ok) {
        throw new Error(
            `Erro ao buscar limite geográfico de ${nomeCidade}.`
        );
    }

    const geoJson = await respostaMalha.json();

    // 3. Validar GeoJSON
    const geometriaValida =
        geoJson?.type === "Feature" &&
        geoJson.geometry;

    const colecaoValida =
        geoJson?.type === "FeatureCollection" &&
        Array.isArray(geoJson.features) &&
        geoJson.features.length > 0;

    if (!geometriaValida && !colecaoValida) {
        console.error("[IBGE] GeoJSON inválido:", geoJson);

        throw new Error(
            `O IBGE não retornou um GeoJSON válido para ${nomeCidade}.`
        );
    }

    console.log(
        `[IBGE] Malha carregada: ${nomeCidade}/${uf}`,
        geoJson
    );

    cacheMalhas.set(chave, geoJson);

    return geoJson;
}
